"""
======================================================================
 GREEN — Router Drone (Proxy CORS)
======================================================================
 Ce router sert de proxy entre l'application web et le drone.
 Le navigateur ne peut PAS communiquer directement avec le drone
 à cause de la politique CORS. Toutes les commandes passent par
 ce backend FastAPI qui relaie les requêtes HTTP au drone.
 
 Architecture (cf. AgriDrone_IA_Guide_Technique.pdf, Section 8) :
   Navigateur → FastAPI (ce fichier) → Drone WiFi (192.168.10.1)
 
 Endpoints :
 - POST /drone/takeoff    → Décollage
 - POST /drone/land       → Atterrissage
 - POST /drone/rth        → Return to Home (urgence)
 - POST /drone/move       → Contrôle des axes de vol
 - GET  /drone/photo      → Prendre une photo
 - POST /drone/record     → Démarrer/arrêter l'enregistrement vidéo
 - GET  /drone/status     → État du drone (batterie, GPS, signal)
 - GET  /drone/stream     → Proxy du flux MJPEG
======================================================================
"""

import httpx
import asyncio
from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import StreamingResponse
from typing import Optional

router = APIRouter(prefix="/drone", tags=["Drone"])

# ======================================================================
# CONFIGURATION DU DRONE
# ======================================================================
# TODO: À REMPLIR MANUELLEMENT — Adaptez l'IP et le port selon votre drone
DRONE_IP = "192.168.10.1"
DRONE_HTTP_PORT = 80
DRONE_STREAM_PORT = 8080
DRONE_BASE_URL = f"http://{DRONE_IP}:{DRONE_HTTP_PORT}"
DRONE_STREAM_URL = f"http://{DRONE_IP}:{DRONE_STREAM_PORT}/"

# Timeout pour les requêtes HTTP vers le drone (en secondes)
DRONE_TIMEOUT = 5.0

# État simulé du drone (utilisé quand le drone n'est pas connecté)
# TODO: À REMPLIR MANUELLEMENT — En production, ces valeurs viendront du drone
drone_state = {
    "connected": False,
    "battery": 87,
    "gps_satellites": 12,
    "gps_lat": 4.0511,
    "gps_lon": 9.7085,
    "altitude": 0.0,
    "speed": 0.0,
    "signal_strength": 4,  # Sur 5
    "temperature": 28,
    "is_flying": False,
    "is_recording": False,
}


# ======================================================================
# FONCTIONS UTILITAIRES
# ======================================================================
async def send_drone_command(endpoint: str, params: dict = None) -> dict:
    """
    Envoie une commande HTTP au drone via le réseau WiFi.
    Retourne la réponse ou un état simulé si le drone est hors ligne.
    
    En cas d'échec de connexion, retourne un état simulé pour
    permettre le développement sans drone physique.
    """
    try:
        async with httpx.AsyncClient(timeout=DRONE_TIMEOUT) as client:
            url = f"{DRONE_BASE_URL}{endpoint}"
            response = await client.get(url, params=params)
            drone_state["connected"] = True
            return {"status": "ok", "data": response.text}
    except (httpx.ConnectError, httpx.TimeoutException):
        # Le drone n'est pas accessible — mode simulation
        drone_state["connected"] = False
        return {"status": "simulated", "message": "Drone non connecté — mode simulation"}


# ======================================================================
# ENDPOINTS DE CONTRÔLE DE VOL
# ======================================================================

@router.post("/takeoff")
async def takeoff():
    """
    Commande de décollage du drone.
    Le drone monte à une altitude de sécurité (~2m par défaut).
    
    SÉCURITÉ : En production, cette commande doit être confirmée
    par l'utilisateur (modal de confirmation côté frontend).
    """
    # TODO: À REMPLIR MANUELLEMENT — Le format exact dépend de votre drone
    # Exemple pour drones GPS XM/RC : /?custom=1&cmd=takeoff
    result = await send_drone_command("/?custom=1&cmd=takeoff")
    drone_state["is_flying"] = True
    drone_state["altitude"] = 2.0
    return {"status": "takeoff_commanded", "drone": result}


@router.post("/land")
async def land():
    """
    Commande d'atterrissage du drone.
    Le drone descend doucement jusqu'au sol.
    """
    result = await send_drone_command("/?custom=1&cmd=land")
    drone_state["is_flying"] = False
    drone_state["altitude"] = 0.0
    return {"status": "land_commanded", "drone": result}


@router.post("/rth")
async def return_to_home():
    """
    Return to Home (RTH) — Bouton d'URGENCE.
    Le drone retourne à sa position de décollage automatiquement.
    C'est le fail-safe le plus important.
    """
    result = await send_drone_command("/?custom=1&cmd=rth")
    return {"status": "rth_commanded", "drone": result}


@router.post("/move")
async def move(
    throttle: int = Query(0, ge=-100, le=100, description="Altitude (-100 à 100)"),
    yaw: int = Query(0, ge=-100, le=100, description="Rotation (-100 à 100)"),
    pitch: int = Query(0, ge=-100, le=100, description="Avant/Arrière (-100 à 100)"),
    roll: int = Query(0, ge=-100, le=100, description="Gauche/Droite (-100 à 100)")
):
    """
    Contrôle des axes de vol du drone.
    Valeurs de -100 à 100 pour chaque axe :
    - throttle : monter (+) / descendre (-)
    - yaw : tourner à droite (+) / gauche (-)
    - pitch : avancer (+) / reculer (-)
    - roll : droite (+) / gauche (-)
    
    Envoyé en continu depuis le joystick virtuel du frontend.
    """
    # TODO: À REMPLIR MANUELLEMENT — Le format exact dépend du firmware du drone
    params = {
        "throttle": throttle,
        "yaw": yaw,
        "pitch": pitch,
        "roll": roll
    }
    result = await send_drone_command("/cgi-bin/cmd.cgi", params)
    
    # Mise à jour de l'état simulé
    drone_state["altitude"] = max(0, drone_state["altitude"] + throttle * 0.1)
    drone_state["speed"] = abs(pitch) * 0.5
    
    return {"status": "move_sent", "params": params, "drone": result}


# ======================================================================
# ENDPOINTS CAMÉRA
# ======================================================================

@router.get("/photo")
async def take_photo():
    """
    Prend une photo avec la caméra du drone.
    La photo est stockée sur la carte SD du drone.
    """
    # TODO: À REMPLIR MANUELLEMENT — cmd=1001 est un exemple courant
    result = await send_drone_command("/?custom=1&cmd=1001")
    return {"status": "photo_taken", "drone": result}


@router.post("/record")
async def toggle_recording(start: bool = True):
    """
    Démarre ou arrête l'enregistrement vidéo.
    - start=True  → démarre l'enregistrement
    - start=False → arrête l'enregistrement
    """
    par = 1 if start else 0
    result = await send_drone_command(f"/?custom=1&cmd=2001&par={par}")
    drone_state["is_recording"] = start
    return {
        "status": "recording_started" if start else "recording_stopped",
        "drone": result
    }


# ======================================================================
# FLUX VIDÉO MJPEG (PROXY)
# ======================================================================

@router.get("/stream")
async def stream_video():
    """
    Proxy du flux vidéo MJPEG du drone.
    
    Le navigateur ne peut pas accéder directement au stream du drone
    à cause de CORS. Ce endpoint relaie le flux MJPEG en temps réel.
    
    Le frontend affiche ce flux via une balise <img> :
      <img src="/drone/stream" />
    
    Ou via un élément <img> mis à jour par JavaScript.
    
    Si le drone n'est pas connecté, retourne un placeholder.
    """
    async def generate_stream():
        """Générateur asynchrone qui relaie les frames MJPEG du drone."""
        try:
            async with httpx.AsyncClient(timeout=None) as client:
                async with client.stream("GET", DRONE_STREAM_URL) as response:
                    async for chunk in response.aiter_bytes(chunk_size=4096):
                        yield chunk
        except (httpx.ConnectError, httpx.TimeoutException):
            # Drone non connecté — on ne génère rien
            # Le frontend affichera un message "Drone hors ligne"
            pass

    return StreamingResponse(
        generate_stream(),
        media_type="multipart/x-mixed-replace; boundary=frame"
    )


# ======================================================================
# ÉTAT DU DRONE
# ======================================================================

@router.get("/status")
async def get_status():
    """
    Retourne l'état actuel du drone.
    
    En mode connecté : interroge le drone via HTTP.
    En mode déconnecté : retourne l'état simulé.
    
    Le frontend poll cet endpoint toutes les 5 secondes
    pour mettre à jour les indicateurs (batterie, GPS, signal, etc.).
    """
    # Tenter de récupérer l'état réel du drone
    try:
        async with httpx.AsyncClient(timeout=2.0) as client:
            # TODO: À REMPLIR MANUELLEMENT — L'URL pour récupérer le statut
            # varie selon le modèle de drone
            response = await client.get(f"{DRONE_BASE_URL}/?custom=1&cmd=status")
            drone_state["connected"] = True
            # TODO: Parser la réponse du drone pour extraire batterie, GPS, etc.
    except (httpx.ConnectError, httpx.TimeoutException):
        drone_state["connected"] = False

    return drone_state


@router.post("/speed")
async def set_speed(level: str = "medium"):
    """
    Change la vitesse du drone.
    Niveaux : "slow" (lent), "medium" (moyen), "fast" (rapide)
    """
    speed_map = {"slow": 30, "medium": 60, "fast": 100}
    speed = speed_map.get(level, 60)
    result = await send_drone_command(f"/?custom=1&cmd=speed&par={speed}")
    return {"status": "speed_set", "level": level, "drone": result}

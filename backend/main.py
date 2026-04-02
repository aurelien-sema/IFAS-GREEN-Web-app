"""
======================================================================
 GREEN — Point d'Entrée FastAPI
======================================================================
 Serveur backend principal de l'application GREEN.
 
 Rôles :
 1. Servir l'API REST (auth, parcelles, rapports, chat)
 2. Proxy CORS vers le drone (contourne les restrictions navigateur)
 3. Relayer le flux vidéo MJPEG du drone
 4. Endpoint optionnel /predict pour l'inférence IA côté serveur
 
 Démarrage :
   cd backend/
   pip install -r requirements.txt
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
 
 Documentation Swagger : http://localhost:8000/docs
======================================================================
"""

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from contextlib import asynccontextmanager
import numpy as np
import io
import traceback

from models.database import init_db
from routers import auth, drone, parcelles, rapports, chat, weather


# ======================================================================
# LIFECYCLE — Initialisation au démarrage
# ======================================================================
@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Gestionnaire de cycle de vie du serveur.
    - Au démarrage : initialise la base de données SQLite
    - À l'arrêt : nettoyage (si nécessaire)
    """
    print("🌱 GREEN Backend — Initialisation...")
    init_db()
    print("✅ Base de données initialisée")
    print("📡 Serveur prêt sur http://localhost:8000")
    print("📖 Documentation : http://localhost:8000/docs")
    yield
    print("🛑 GREEN Backend — Arrêt")


# ======================================================================
# APPLICATION FASTAPI
# ======================================================================
app = FastAPI(
    title="GREEN — API Drone Agricole Intelligent",
    description="""
    API backend pour l'application GREEN de contrôle de drone agricole.
    
    Fonctionnalités :
    - 🔐 Authentification JWT
    - 🚁 Proxy commandes drone (WiFi)
    - 📡 Flux vidéo MJPEG temps réel
    - 🌾 Gestion des parcelles agricoles
    - 📊 Rapports d'analyse IA
    - 🤖 Chatbot Green Bot
    - 🧠 Inférence IA (optionnel)
    """,
    version="1.0.0",
    lifespan=lifespan,
)


# ======================================================================
# MIDDLEWARE CORS
# ======================================================================
# Permet au frontend (sur un port différent) de communiquer avec le backend
app.add_middleware(
    CORSMiddleware,
    # TODO: À REMPLIR MANUELLEMENT — En production, remplacer "*" par
    # l'URL exacte de votre frontend (ex: "https://green.votre-domaine.com")
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ======================================================================
# MONTAGE DES ROUTERS
# ======================================================================
app.include_router(auth.router)
app.include_router(drone.router)
app.include_router(parcelles.router)
app.include_router(rapports.router)
app.include_router(chat.router)
app.include_router(weather.router)


# ======================================================================
# EXCEPTION HANDLERS
# ======================================================================
@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Gestionnaire global des exceptions — affiche l'erreur au client."""
    print(f"❌ ERREUR: {type(exc).__name__}: {exc}")
    traceback.print_exc()
    return JSONResponse(
        status_code=500,
        content={
            "detail": f"{type(exc).__name__}: {str(exc)}",
            "error_type": type(exc).__name__,
        }
    )


# ======================================================================
# ENDPOINT RACINE
# ======================================================================
@app.get("/")
def root():
    """
    Endpoint racine — vérifie que le serveur est en ligne.
    Utile pour les health checks.
    """
    return {
        "app": "GREEN — Drone Agricole Intelligent",
        "version": "1.0.0",
        "status": "online",
        "docs": "/docs",
    }


# ======================================================================
# ENDPOINT IA — Prédiction côté serveur (PyTorch)
# ======================================================================
# Le frontend envoie l'image ici pour être analysée par le modèle PyTorch.
# 
# TODO: À REMPLIR MANUELLEMENT — Pour activer ce endpoint :
# 1. Installez PyTorch : pip install torch torchvision
# 2. Placez votre modèle dans backend/models/modele_maladies_plantes.pth
# 3. Décommentez le code d'inférence réel

# import torch
# import torchvision.transforms as transforms
# from PIL import Image

# # Simulation du chargement du modèle
# device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
# model = CustomResNet50() # Votre architecture
# model.load_state_dict(torch.load('models/modele_maladies_plantes.pth', map_location=device))
# model.eval()

# Classes de maladies (SANS ravageurs — conformément aux instructions)
CLASSES = ['sain', 'mildiou', 'rouille', 'tache_noire', 'brulure', 'carence']

# transform = transforms.Compose([
#     transforms.Resize((224, 224)),
#     transforms.ToTensor(),
#     transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
# ])

@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    """
    Endpoint de prédiction IA avec PyTorch.
    Reçoit une image depuis le frontend et retourne l'analyse.
    """
    try:
        img_bytes = await file.read()
        
        # --- VERSION SIMULÉE (sans modèle) ---
        # Génération de scores réalistes pour la démo
        scores = np.random.dirichlet(np.ones(len(CLASSES))).tolist()
        idx = int(np.argmax(scores))
        
        return JSONResponse({
            "label": CLASSES[idx],
            "confidence": float(scores[idx]),
            "all_scores": {c: round(s, 4) for c, s in zip(CLASSES, scores)},
            "note": "Mode simulation PyTorch actif"
        })
        
        # --- VERSION RÉELLE (avec modèle PyTorch) ---
        # img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
        # input_tensor = transform(img).unsqueeze(0).to(device)
        # 
        # with torch.no_grad():
        #     output = model(input_tensor)
        #     probabilities = torch.nn.functional.softmax(output[0], dim=0)
        # 
        #     confidence, predicted_idx = torch.max(probabilities, 0)
        # 
        # return JSONResponse({
        #     "label": CLASSES[predicted_idx.item()],
        #     "confidence": float(confidence.item()),
        #     "all_scores": {c: round(float(p), 4) for c, p in zip(CLASSES, probabilities.tolist())},
        # })
        
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )

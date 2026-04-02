"""
======================================================================
 GREEN — Router Rapports d'Analyse
======================================================================
 Gestion des rapports générés après les scans drone.
 
 Endpoints :
 - GET    /rapports/              → Liste des rapports
 - POST   /rapports/              → Créer un nouveau rapport
 - GET    /rapports/{id}          → Détails d'un rapport
 - DELETE /rapports/{id}          → Supprimer un rapport
 - GET    /rapports/stats         → Statistiques globales
======================================================================
"""

from fastapi import APIRouter, HTTPException, Depends, Query
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import desc
import json

from models.database import get_db, Rapport, Parcelle
from routers.auth import get_current_user, User

router = APIRouter(prefix="/rapports", tags=["Rapports"])


# ======================================================================
# Schémas Pydantic
# ======================================================================
class RapportCreate(BaseModel):
    """Schéma pour la création d'un rapport."""
    parcelle_id: int
    pct_sain: float = 0.0
    pct_attention: float = 0.0
    pct_maladie: float = 0.0
    pct_carence: float = 0.0  # Remplace "ravageurs"
    score_gravite: int = 0
    recommandations: Optional[str] = None  # JSON string
    nb_images: int = 0
    confiance_moyenne: float = 0.0
    duree_vol: int = 0
    heatmap_data: Optional[str] = None  # JSON string de la grille


class RapportResponse(BaseModel):
    """Schéma de réponse pour un rapport."""
    id: int
    parcelle_id: int
    parcelle_nom: Optional[str] = None
    pct_sain: float
    pct_attention: float
    pct_maladie: float
    pct_carence: float
    score_gravite: int
    niveau_gravite: str
    recommandations: Optional[str]
    nb_images: int
    confiance_moyenne: float
    duree_vol: int
    heatmap_data: Optional[str]
    date_creation: datetime


# ======================================================================
# FONCTIONS UTILITAIRES
# ======================================================================
def calculer_niveau_gravite(score: int) -> str:
    """
    Calcule le niveau de gravité textuel à partir du score (0-100).
    Conforme aux spécifications : faible / modéré / élevé / critique.
    """
    if score <= 25:
        return "faible"
    elif score <= 50:
        return "modere"
    elif score <= 75:
        return "eleve"
    else:
        return "critique"


def generer_recommandations_bio(pct_maladie: float, pct_carence: float) -> list:
    """
    Génère des recommandations bio/organiques (PAS de fongicides ni insecticides).
    Basé sur les pourcentages de maladie et de carence nutritive.
    
    NOTE : Les recommandations sont bio/organiques uniquement.
    Aucun fongicide, insecticide ou pesticide chimique n'est recommandé.
    """
    recommandations = []
    
    if pct_maladie > 20:
        recommandations.append({
            "texte": "Appliquer un traitement biologique (purin d'ortie ou décoction de prêle) sur les zones affectées",
            "priorite": "urgente",
            "icone": "🌿"
        })
        recommandations.append({
            "texte": "Retirer et détruire les feuilles infectées pour limiter la propagation",
            "priorite": "urgente",
            "icone": "✂️"
        })
    elif pct_maladie > 10:
        recommandations.append({
            "texte": "Surveillance renforcée des zones à risque — prévoir un scan supplémentaire dans 3 jours",
            "priorite": "moyenne",
            "icone": "🔍"
        })
    
    if pct_carence > 15:
        recommandations.append({
            "texte": "Apport en compost organique ou fumier bien décomposé pour corriger les carences nutritives",
            "priorite": "moyenne",
            "icone": "🌱"
        })
        recommandations.append({
            "texte": "Analyser le pH du sol — un déséquilibre peut empêcher l'absorption des nutriments",
            "priorite": "moyenne",
            "icone": "🧪"
        })
    
    # Recommandation d'irrigation basée sur l'état global
    if pct_maladie < 10 and pct_carence < 5:
        recommandations.append({
            "texte": "Cultures en bonne santé — maintenir le programme d'irrigation actuel",
            "priorite": "faible",
            "icone": "💧"
        })
    else:
        recommandations.append({
            "texte": "Réduire l'irrigation de 15% dans les zones humides pour limiter le développement fongique",
            "priorite": "moyenne",
            "icone": "💧"
        })
    
    return recommandations


# ======================================================================
# ENDPOINTS
# ======================================================================

@router.get("/stats")
def get_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retourne les statistiques globales de l'utilisateur.
    Utilisé par le tableau de bord (Dashboard).
    """
    rapports = db.query(Rapport).filter(Rapport.user_id == current_user.id).all()
    parcelles = db.query(Parcelle).filter(Parcelle.user_id == current_user.id).all()
    
    total_ha = sum(p.surface_ha for p in parcelles)
    nb_rapports = len(rapports)
    
    # Moyennes
    if rapports:
        avg_sain = sum(r.pct_sain for r in rapports) / nb_rapports
        avg_maladie = sum(r.pct_maladie for r in rapports) / nb_rapports
        avg_carence = sum(r.pct_carence for r in rapports) / nb_rapports
    else:
        avg_sain = avg_maladie = avg_carence = 0
    
    # Alertes actives (rapports avec gravité élevée ou critique)
    alertes = [r for r in rapports if r.score_gravite > 50]
    
    return {
        "nb_parcelles": len(parcelles),
        "nb_rapports": nb_rapports,
        "nb_alertes": len(alertes),
        "total_hectares": round(total_ha, 1),
        "avg_sain": round(avg_sain, 1),
        "avg_maladie": round(avg_maladie, 1),
        "avg_carence": round(avg_carence, 1),
    }


@router.get("/", response_model=List[RapportResponse])
def list_rapports(
    parcelle_id: Optional[int] = None,
    niveau: Optional[str] = None,
    limit: int = Query(20, le=100),
    offset: int = 0,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Liste les rapports de l'utilisateur avec filtres optionnels.
    - parcelle_id : filtrer par parcelle
    - niveau : filtrer par niveau de gravité (faible/modere/eleve/critique)
    - limit/offset : pagination
    """
    query = db.query(Rapport).filter(Rapport.user_id == current_user.id)
    
    if parcelle_id:
        query = query.filter(Rapport.parcelle_id == parcelle_id)
    if niveau:
        query = query.filter(Rapport.niveau_gravite == niveau)
    
    rapports = query.order_by(desc(Rapport.date_creation)).offset(offset).limit(limit).all()
    
    result = []
    for r in rapports:
        # Récupérer le nom de la parcelle
        parcelle = db.query(Parcelle).filter(Parcelle.id == r.parcelle_id).first()
        result.append(RapportResponse(
            id=r.id, parcelle_id=r.parcelle_id,
            parcelle_nom=parcelle.nom if parcelle else "Inconnue",
            pct_sain=r.pct_sain, pct_attention=r.pct_attention,
            pct_maladie=r.pct_maladie, pct_carence=r.pct_carence,
            score_gravite=r.score_gravite, niveau_gravite=r.niveau_gravite,
            recommandations=r.recommandations,
            nb_images=r.nb_images, confiance_moyenne=r.confiance_moyenne,
            duree_vol=r.duree_vol, heatmap_data=r.heatmap_data,
            date_creation=r.date_creation
        ))
    
    return result


@router.post("/", response_model=RapportResponse)
def create_rapport(
    data: RapportCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Crée un nouveau rapport d'analyse.
    Génère automatiquement :
    - Le niveau de gravité (à partir du score)
    - Les recommandations bio/organiques
    Met à jour l'état de la parcelle associée.
    """
    # Vérifier que la parcelle existe et appartient à l'utilisateur
    parcelle = db.query(Parcelle).filter(
        Parcelle.id == data.parcelle_id,
        Parcelle.user_id == current_user.id
    ).first()
    if not parcelle:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")
    
    # Calculer le niveau de gravité
    niveau = calculer_niveau_gravite(data.score_gravite)
    
    # Générer les recommandations bio si non fournies
    if not data.recommandations:
        recos = generer_recommandations_bio(data.pct_maladie, data.pct_carence)
        recommandations_json = json.dumps(recos, ensure_ascii=False)
    else:
        recommandations_json = data.recommandations
    
    # Créer le rapport
    rapport = Rapport(
        parcelle_id=data.parcelle_id,
        user_id=current_user.id,
        pct_sain=data.pct_sain,
        pct_attention=data.pct_attention,
        pct_maladie=data.pct_maladie,
        pct_carence=data.pct_carence,
        score_gravite=data.score_gravite,
        niveau_gravite=niveau,
        recommandations=recommandations_json,
        nb_images=data.nb_images,
        confiance_moyenne=data.confiance_moyenne,
        duree_vol=data.duree_vol,
        heatmap_data=data.heatmap_data,
    )
    db.add(rapport)
    
    # Mettre à jour l'état de la parcelle
    parcelle.pct_sain = data.pct_sain
    parcelle.pct_attention = data.pct_attention
    parcelle.pct_maladie = data.pct_maladie
    parcelle.pct_carence = data.pct_carence
    parcelle.dernier_scan = datetime.utcnow()
    
    db.commit()
    db.refresh(rapport)
    
    return RapportResponse(
        id=rapport.id, parcelle_id=rapport.parcelle_id,
        parcelle_nom=parcelle.nom,
        pct_sain=rapport.pct_sain, pct_attention=rapport.pct_attention,
        pct_maladie=rapport.pct_maladie, pct_carence=rapport.pct_carence,
        score_gravite=rapport.score_gravite, niveau_gravite=rapport.niveau_gravite,
        recommandations=rapport.recommandations,
        nb_images=rapport.nb_images, confiance_moyenne=rapport.confiance_moyenne,
        duree_vol=rapport.duree_vol, heatmap_data=rapport.heatmap_data,
        date_creation=rapport.date_creation
    )


@router.get("/{rapport_id}", response_model=RapportResponse)
def get_rapport(
    rapport_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retourne les détails complets d'un rapport."""
    rapport = db.query(Rapport).filter(
        Rapport.id == rapport_id,
        Rapport.user_id == current_user.id
    ).first()
    if not rapport:
        raise HTTPException(status_code=404, detail="Rapport non trouvé")
    
    parcelle = db.query(Parcelle).filter(Parcelle.id == rapport.parcelle_id).first()
    
    return RapportResponse(
        id=rapport.id, parcelle_id=rapport.parcelle_id,
        parcelle_nom=parcelle.nom if parcelle else "Inconnue",
        pct_sain=rapport.pct_sain, pct_attention=rapport.pct_attention,
        pct_maladie=rapport.pct_maladie, pct_carence=rapport.pct_carence,
        score_gravite=rapport.score_gravite, niveau_gravite=rapport.niveau_gravite,
        recommandations=rapport.recommandations,
        nb_images=rapport.nb_images, confiance_moyenne=rapport.confiance_moyenne,
        duree_vol=rapport.duree_vol, heatmap_data=rapport.heatmap_data,
        date_creation=rapport.date_creation
    )


@router.delete("/{rapport_id}")
def delete_rapport(
    rapport_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Supprime un rapport."""
    rapport = db.query(Rapport).filter(
        Rapport.id == rapport_id,
        Rapport.user_id == current_user.id
    ).first()
    if not rapport:
        raise HTTPException(status_code=404, detail="Rapport non trouvé")
    
    db.delete(rapport)
    db.commit()
    return {"status": "deleted", "rapport_id": rapport_id}

"""
======================================================================
 GREEN — Router Parcelles (CRUD)
======================================================================
 Gestion complète des parcelles agricoles.
 
 Endpoints :
 - GET    /parcelles/       → Liste des parcelles de l'utilisateur
 - POST   /parcelles/       → Créer une nouvelle parcelle
 - GET    /parcelles/{id}   → Détails d'une parcelle
 - PUT    /parcelles/{id}   → Modifier une parcelle
 - DELETE /parcelles/{id}   → Supprimer une parcelle
======================================================================
"""

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from sqlalchemy.orm import Session

from models.database import get_db, Parcelle
from routers.auth import get_current_user, User

router = APIRouter(prefix="/parcelles", tags=["Parcelles"])


# ======================================================================
# Schémas Pydantic
# ======================================================================
class ParcellCreate(BaseModel):
    """Schéma pour la création d'une parcelle."""
    nom: str
    culture: str
    surface_ha: float = 1.0
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    description: Optional[str] = None


class ParcellUpdate(BaseModel):
    """Schéma pour la modification d'une parcelle."""
    nom: Optional[str] = None
    culture: Optional[str] = None
    surface_ha: Optional[float] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    description: Optional[str] = None


class ParcellResponse(BaseModel):
    """Schéma de réponse pour une parcelle."""
    id: int
    nom: str
    culture: str
    surface_ha: float
    latitude: Optional[float]
    longitude: Optional[float]
    description: Optional[str]
    pct_sain: float
    pct_attention: float
    pct_maladie: float
    pct_carence: float
    date_creation: datetime
    dernier_scan: Optional[datetime]


# ======================================================================
# ENDPOINTS
# ======================================================================

@router.get("/", response_model=List[ParcellResponse])
def list_parcelles(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Liste toutes les parcelles de l'utilisateur connecté.
    Triées par date de création décroissante.
    """
    parcelles = db.query(Parcelle).filter(
        Parcelle.user_id == current_user.id
    ).order_by(Parcelle.date_creation.desc()).all()

    return [
        ParcellResponse(
            id=p.id, nom=p.nom, culture=p.culture,
            surface_ha=p.surface_ha,
            latitude=p.latitude, longitude=p.longitude,
            description=p.description,
            pct_sain=p.pct_sain, pct_attention=p.pct_attention,
            pct_maladie=p.pct_maladie, pct_carence=p.pct_carence,
            date_creation=p.date_creation,
            dernier_scan=p.dernier_scan
        )
        for p in parcelles
    ]


@router.post("/", response_model=ParcellResponse)
def create_parcelle(
    data: ParcellCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Crée une nouvelle parcelle pour l'utilisateur connecté.
    Les champs requis sont : nom, culture, surface_ha.
    """
    parcelle = Parcelle(
        nom=data.nom,
        culture=data.culture,
        surface_ha=data.surface_ha,
        latitude=data.latitude,
        longitude=data.longitude,
        description=data.description,
        user_id=current_user.id,
    )
    db.add(parcelle)
    db.commit()
    db.refresh(parcelle)

    return ParcellResponse(
        id=parcelle.id, nom=parcelle.nom, culture=parcelle.culture,
        surface_ha=parcelle.surface_ha,
        latitude=parcelle.latitude, longitude=parcelle.longitude,
        description=parcelle.description,
        pct_sain=parcelle.pct_sain, pct_attention=parcelle.pct_attention,
        pct_maladie=parcelle.pct_maladie, pct_carence=parcelle.pct_carence,
        date_creation=parcelle.date_creation,
        dernier_scan=parcelle.dernier_scan
    )


@router.get("/{parcelle_id}", response_model=ParcellResponse)
def get_parcelle(
    parcelle_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retourne les détails d'une parcelle spécifique.
    Vérifie que la parcelle appartient à l'utilisateur connecté.
    """
    parcelle = db.query(Parcelle).filter(
        Parcelle.id == parcelle_id,
        Parcelle.user_id == current_user.id
    ).first()

    if not parcelle:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")

    return ParcellResponse(
        id=parcelle.id, nom=parcelle.nom, culture=parcelle.culture,
        surface_ha=parcelle.surface_ha,
        latitude=parcelle.latitude, longitude=parcelle.longitude,
        description=parcelle.description,
        pct_sain=parcelle.pct_sain, pct_attention=parcelle.pct_attention,
        pct_maladie=parcelle.pct_maladie, pct_carence=parcelle.pct_carence,
        date_creation=parcelle.date_creation,
        dernier_scan=parcelle.dernier_scan
    )


@router.put("/{parcelle_id}", response_model=ParcellResponse)
def update_parcelle(
    parcelle_id: int,
    data: ParcellUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Met à jour une parcelle existante.
    Seuls les champs fournis sont modifiés.
    """
    parcelle = db.query(Parcelle).filter(
        Parcelle.id == parcelle_id,
        Parcelle.user_id == current_user.id
    ).first()

    if not parcelle:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")

    # Mettre à jour uniquement les champs fournis
    update_data = data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(parcelle, field, value)

    db.commit()
    db.refresh(parcelle)

    return ParcellResponse(
        id=parcelle.id, nom=parcelle.nom, culture=parcelle.culture,
        surface_ha=parcelle.surface_ha,
        latitude=parcelle.latitude, longitude=parcelle.longitude,
        description=parcelle.description,
        pct_sain=parcelle.pct_sain, pct_attention=parcelle.pct_attention,
        pct_maladie=parcelle.pct_maladie, pct_carence=parcelle.pct_carence,
        date_creation=parcelle.date_creation,
        dernier_scan=parcelle.dernier_scan
    )


@router.delete("/{parcelle_id}")
def delete_parcelle(
    parcelle_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Supprime une parcelle et tous ses rapports associés.
    Action IRRÉVERSIBLE — le frontend doit demander confirmation.
    """
    parcelle = db.query(Parcelle).filter(
        Parcelle.id == parcelle_id,
        Parcelle.user_id == current_user.id
    ).first()

    if not parcelle:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")

    db.delete(parcelle)
    db.commit()
    return {"status": "deleted", "parcelle_id": parcelle_id}

"""
======================================================================
 GREEN — Router Authentification (JWT)
======================================================================
 Gère l'inscription, la connexion et la vérification des tokens JWT.
 
 Endpoints :
 - POST /auth/register  → Inscription d'un nouvel utilisateur
 - POST /auth/login     → Connexion et retour du token JWT
 - GET  /auth/me        → Infos de l'utilisateur connecté
 
 Sécurité :
 - Mots de passe hashés avec bcrypt via passlib
 - Tokens JWT signés avec HS256 (clé secrète configurable)
======================================================================
"""

from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from models.database import SessionLocal, User, get_db
from sqlalchemy.orm import Session

router = APIRouter(prefix="/auth", tags=["Authentification"])

# --- Configuration JWT ---
# TODO: À REMPLIR MANUELLEMENT — Changez cette clé secrète en production !
SECRET_KEY = "green-ifas-secret-key-2026-changez-moi-en-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24

# --- Hashage des mots de passe ---
# Utiliser argon2 comme premier choix, avec bcrypt en fallback
try:
    pwd_context = CryptContext(
        schemes=["argon2", "bcrypt"],
        deprecated="auto",
        argon2__time_cost=2,
        argon2__memory_cost=65536,
        argon2__parallelism=4,
        bcrypt__rounds=12,
    )
except:
    # Fallback si argon2 n'est pas disponible  
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto", bcrypt__rounds=12)

# --- Sécurité Bearer Token ---
security = HTTPBearer()


# ======================================================================
# Schémas Pydantic (validation des données)
# ======================================================================
class RegisterRequest(BaseModel):
    """Schéma pour l'inscription d'un utilisateur."""
    prenom: str
    nom: str
    statut: str = "agriculteur"  # "agriculteur", "entreprise", "chercheur"
    email: str
    telephone: Optional[str] = None
    password: str


class LoginRequest(BaseModel):
    """Schéma pour la connexion."""
    identifiant: str  # Email, téléphone ou username
    password: str


class TokenResponse(BaseModel):
    """Schéma de réponse avec le token JWT."""
    access_token: str
    token_type: str = "bearer"
    user: dict


class UserResponse(BaseModel):
    """Schéma de réponse pour les infos utilisateur."""
    id: int
    prenom: str
    nom: str
    statut: str
    email: str
    telephone: Optional[str]
    avatar_url: Optional[str]
    region: Optional[str]
    langue: str
    theme: str
    date_inscription: datetime


class ProfileUpdateRequest(BaseModel):
    prenom: Optional[str] = None
    nom: Optional[str] = None
    telephone: Optional[str] = None
    avatar_url: Optional[str] = None # Base64 Image
    region: Optional[str] = None


# ======================================================================
# Fonctions utilitaires
# ======================================================================
def hash_password(password: str) -> str:
    """Hashe un mot de passe en clair avec bcrypt."""
    # Limiter la longueur du mot de passe à 72 caractères (limite de bcrypt)
    password = password[:72]
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Vérifie un mot de passe en clair contre son hash."""
    # Limiter la longueur du mot de passe à 72 caractères (limite de bcrypt)
    plain_password = plain_password[:72]
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data: dict) -> str:
    """
    Crée un token JWT avec une expiration.
    Le payload contient l'ID utilisateur sous la clé 'sub'.
    """
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    """
    Dépendance FastAPI : extraire l'utilisateur courant depuis le token JWT.
    Utilisé dans les endpoints protégés : Depends(get_current_user)
    """
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Token invalide")
    except JWTError:
        raise HTTPException(status_code=401, detail="Token invalide ou expiré")

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    return user


# ======================================================================
# ENDPOINTS
# ======================================================================

@router.post("/register", response_model=TokenResponse)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    """
    Inscription d'un nouvel utilisateur.
    - Vérifie que l'email n'est pas déjà utilisé
    - Hashe le mot de passe
    - Crée l'utilisateur en base
    - Retourne immédiatement un token JWT
    """
    # Vérifier si l'email existe déjà
    existing = db.query(User).filter(User.email == request.email).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail="Un compte avec cet email existe déjà"
        )

    # Créer l'utilisateur
    new_user = User(
        prenom=request.prenom,
        nom=request.nom,
        statut=request.statut,
        email=request.email,
        telephone=request.telephone,
        password_hash=hash_password(request.password),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Générer le token
    token = create_access_token({"sub": new_user.id})

    return TokenResponse(
        access_token=token,
        user={
            "id": new_user.id,
            "prenom": new_user.prenom,
            "nom": new_user.nom,
            "email": new_user.email,
            "statut": new_user.statut,
        }
    )


@router.post("/login", response_model=TokenResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    """
    Connexion d'un utilisateur existant.
    - Recherche par email OU téléphone
    - Vérifie le mot de passe
    - Retourne un token JWT
    """
    # Chercher l'utilisateur par email ou téléphone
    user = db.query(User).filter(
        (User.email == request.identifiant) |
        (User.telephone == request.identifiant)
    ).first()

    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=401,
            detail="Identifiant ou mot de passe incorrect"
        )

    # Mettre à jour la dernière connexion
    user.derniere_connexion = datetime.utcnow()
    db.commit()

    # Générer le token
    token = create_access_token({"sub": user.id})

    return TokenResponse(
        access_token=token,
        user={
            "id": user.id,
            "prenom": user.prenom,
            "nom": user.nom,
            "email": user.email,
            "statut": user.statut,
            "avatar_url": user.avatar_url,
        }
    )


@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    """
    Retourne les informations de l'utilisateur connecté.
    Nécessite un token JWT valide dans le header Authorization.
    """
    return {
        "id": current_user.id,
        "prenom": current_user.prenom,
        "nom": current_user.nom,
        "statut": current_user.statut,
        "email": current_user.email,
        "telephone": current_user.telephone,
        "avatar_url": current_user.avatar_url,
        "region": current_user.region,
        "bio": current_user.bio,
        "langue": current_user.langue,
        "theme": current_user.theme,
        "date_inscription": current_user.date_inscription.isoformat(),
        "derniere_connexion": current_user.derniere_connexion.isoformat(),
    }


@router.put("/me")
def update_profile(
    request: ProfileUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """ Met à jour le profil de l'utilisateur. """
    if request.prenom is not None: current_user.prenom = request.prenom
    if request.nom is not None: current_user.nom = request.nom
    if request.telephone is not None: current_user.telephone = request.telephone
    if request.avatar_url is not None: current_user.avatar_url = request.avatar_url
    if request.region is not None: current_user.region = request.region
    
    db.commit()
    db.refresh(current_user)
    
    return {"status": "success", "message": "Profil mis à jour"}


@router.delete("/me")
def delete_account(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """ Supprime le compte utilisateur et toutes ses données. """
    db.delete(current_user)
    db.commit()
    return {"status": "success", "message": "Compte supprimé avec succès"}

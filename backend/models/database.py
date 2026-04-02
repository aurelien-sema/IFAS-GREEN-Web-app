"""
======================================================================
 GREEN — Modèles de Base de Données (SQLAlchemy + SQLite)
======================================================================
 Ce fichier définit tous les modèles de la base de données.
 On utilise SQLAlchemy avec un backend SQLite asynchrone (aiosqlite).
 
 Tables :
 - User : Utilisateurs de l'application
 - Parcelle : Parcelles agricoles
 - Rapport : Rapports d'analyse générés
 - ChatConversation : Conversations du chatbot
 - ChatMessage : Messages individuels du chatbot
======================================================================
"""

from sqlalchemy import (
    Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey,
    create_engine
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker
from datetime import datetime

# --- Configuration de la base de données ---
# SQLite stockée dans le dossier backend/
DATABASE_URL = "sqlite:///./green_database.db"

# Création du moteur SQLAlchemy (synchrone pour simplicité)
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base déclarative pour tous les modèles
Base = declarative_base()


def get_db():
    """
    Générateur de session de base de données.
    Utilisé comme dépendance FastAPI (Depends(get_db)).
    Assure la fermeture propre de la session après chaque requête.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ======================================================================
# MODÈLE : Utilisateur
# ======================================================================
class User(Base):
    """
    Table des utilisateurs.
    Champs conformes au formulaire d'inscription de Détails.md :
    - prénom, nom, statut, email, téléphone, mot de passe hashé
    """
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    prenom = Column(String(100), nullable=False)
    nom = Column(String(100), nullable=False)
    # Statut : "agriculteur", "entreprise", "chercheur"
    statut = Column(String(50), default="agriculteur")
    email = Column(String(255), unique=True, index=True)
    telephone = Column(String(20), unique=True, nullable=True)
    # Mot de passe hashé avec passlib/bcrypt
    password_hash = Column(String(255), nullable=False)
    # Avatar (chemin vers l'image uploadée)
    avatar_url = Column(String(500), nullable=True)
    # Région de l'utilisateur (ex: "Littoral, Douala")
    region = Column(String(200), nullable=True)
    # Bio optionnelle
    bio = Column(Text, nullable=True)
    # Préférences
    langue = Column(String(10), default="fr")
    theme = Column(String(10), default="clair")  # "clair", "sombre", "auto"
    # Dates
    date_inscription = Column(DateTime, default=datetime.utcnow)
    derniere_connexion = Column(DateTime, default=datetime.utcnow)

    # Relations
    parcelles = relationship("Parcelle", back_populates="proprietaire")
    rapports = relationship("Rapport", back_populates="auteur")
    conversations = relationship("ChatConversation", back_populates="utilisateur")


# ======================================================================
# MODÈLE : Parcelle
# ======================================================================
class Parcelle(Base):
    """
    Table des parcelles agricoles.
    Chaque parcelle appartient à un utilisateur et contient :
    - nom, culture, surface en hectares
    - coordonnées GPS (latitude, longitude)
    - état de santé global (pourcentage sain)
    """
    __tablename__ = "parcelles"

    id = Column(Integer, primary_key=True, index=True)
    nom = Column(String(200), nullable=False)
    # Culture principale (ex: "Maïs", "Tomate", "Manioc")
    culture = Column(String(100), nullable=False)
    # Surface en hectares
    surface_ha = Column(Float, default=0.0)
    # Coordonnées GPS
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    # Description optionnelle
    description = Column(Text, nullable=True)
    # État de santé (% de zones saines, mis à jour après chaque scan)
    pct_sain = Column(Float, default=100.0)
    pct_attention = Column(Float, default=0.0)
    pct_maladie = Column(Float, default=0.0)
    # Remplace "ravageurs" par "carence" (pas de ravageurs dans GREEN)
    pct_carence = Column(Float, default=0.0)
    # Dates
    date_creation = Column(DateTime, default=datetime.utcnow)
    dernier_scan = Column(DateTime, nullable=True)

    # Clé étrangère vers l'utilisateur
    user_id = Column(Integer, ForeignKey("users.id"))
    proprietaire = relationship("User", back_populates="parcelles")

    # Relations
    rapports = relationship("Rapport", back_populates="parcelle")


# ======================================================================
# MODÈLE : Rapport d'Analyse
# ======================================================================
class Rapport(Base):
    """
    Table des rapports d'analyse.
    Généré après un scan drone, contient les statistiques
    et les recommandations (bio/organiques uniquement).
    """
    __tablename__ = "rapports"

    id = Column(Integer, primary_key=True, index=True)
    # Statistiques globales (%)
    pct_sain = Column(Float, default=0.0)
    pct_attention = Column(Float, default=0.0)
    pct_maladie = Column(Float, default=0.0)
    pct_carence = Column(Float, default=0.0)
    # Score de gravité (0-100)
    score_gravite = Column(Integer, default=0)
    # Niveau de gravité : "faible", "modere", "eleve", "critique"
    niveau_gravite = Column(String(20), default="faible")
    # Recommandations (stockées en JSON string)
    recommandations = Column(Text, nullable=True)
    # Nombre d'images analysées
    nb_images = Column(Integer, default=0)
    # Confiance moyenne du modèle IA (%)
    confiance_moyenne = Column(Float, default=0.0)
    # Durée du vol drone (secondes)
    duree_vol = Column(Integer, default=0)
    # Données de la carte de chaleur (JSON string — grille de couleurs)
    heatmap_data = Column(Text, nullable=True)
    # Date de création
    date_creation = Column(DateTime, default=datetime.utcnow)

    # Clés étrangères
    parcelle_id = Column(Integer, ForeignKey("parcelles.id"))
    user_id = Column(Integer, ForeignKey("users.id"))

    parcelle = relationship("Parcelle", back_populates="rapports")
    auteur = relationship("User", back_populates="rapports")


# ======================================================================
# MODÈLE : Conversation Chatbot
# ======================================================================
class ChatConversation(Base):
    """
    Table des conversations chatbot.
    Chaque conversation contient plusieurs messages.
    """
    __tablename__ = "chat_conversations"

    id = Column(Integer, primary_key=True, index=True)
    titre = Column(String(200), default="Nouvelle conversation")
    date_creation = Column(DateTime, default=datetime.utcnow)
    date_derniere_activite = Column(DateTime, default=datetime.utcnow)

    # Clé étrangère
    user_id = Column(Integer, ForeignKey("users.id"))
    utilisateur = relationship("User", back_populates="conversations")

    # Messages
    messages = relationship("ChatMessage", back_populates="conversation")


# ======================================================================
# MODÈLE : Message Chatbot
# ======================================================================
class ChatMessage(Base):
    """
    Table des messages individuels du chatbot.
    Chaque message est soit de l'utilisateur, soit du bot.
    """
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    # "user" ou "bot"
    role = Column(String(10), nullable=False)
    # Contenu du message (texte)
    contenu = Column(Text, nullable=False)
    # Fichier joint (chemin, optionnel)
    fichier_url = Column(String(500), nullable=True)
    # Type de fichier joint : "image", "audio", "document", null
    fichier_type = Column(String(20), nullable=True)
    # Horodatage
    date_creation = Column(DateTime, default=datetime.utcnow)

    # Clé étrangère
    conversation_id = Column(Integer, ForeignKey("chat_conversations.id"))
    conversation = relationship("ChatConversation", back_populates="messages")


# ======================================================================
# Initialisation de la base de données
# ======================================================================
def init_db():
    """
    Crée toutes les tables si elles n'existent pas encore.
    Appelée au démarrage du serveur FastAPI.
    """
    Base.metadata.create_all(bind=engine)

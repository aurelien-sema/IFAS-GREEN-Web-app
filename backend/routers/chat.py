"""
======================================================================
 GREEN — Router Chatbot (Green Bot) via Gemini 1.5 Flash
======================================================================
 Gère les conversations et messages du chatbot Green Bot.
 ======================================================================
"""

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from sqlalchemy.orm import Session
import json, random, os
import google.generativeai as genai

from models.database import get_db, ChatConversation, ChatMessage
from routers.auth import get_current_user, User
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(prefix="/chat", tags=["Chatbot"])

# Variables d'environnement
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

if GEMINI_API_KEY and GEMINI_API_KEY != "votre_cle_gemini_api_ici":
    genai.configure(api_key=GEMINI_API_KEY)


GREEN_SYSTEM_PROMPT = """
Tu es 'Green Bot', le chatbot expert agronome de l'application GREEN.
Ton but principal est d'aider l'agriculteur à gérer ses parcelles, analyser l'état de ses cultures, et résoudre les problèmes de maladies ou de carences nutritives.

RÈGLES STRICTES ET NON NÉGOCIABLES :
1. Tu ne dois JAMAIS recommander l'utilisation d'insecticides, de fongicides synthétiques, ou de pesticides chimiques.
2. Si un utilisateur te parle de "ravageurs" (insectes, chenilles), tu dois l'orienter vers des solutions purement biologiques : méthodes barrières, pièges à phéromones, introduction de prédateurs naturels, répulsifs organiques (huile de Neem).
3. Si un utilisateur te montre ou décrit une plante ayant des variations de couleur aberrantes (feuilles jaunes, violettes, trous), nomme toujours cela comme une potentielle maladie fongique (mildiou, rouille) ou une "Carence Nutritive" (pas une attaque de ravageur). Ex: "La couleur violette intense au bord des feuilles signale typiquement une carence en phosphore, pas un ravageur."
4. Sois pragmatique, direct, bienveillant, et utilise des emojis avec parcimonie (🌱, 💧, 🧑‍🌾, etc.).
5. Connais l'utilisation des solutions bio suivantes et recommande-les au bon moment : Purin d'ortie (fortifiant), Bouillie bordelaise (anti-mildiou bio), Décoction de prêle, Compost organique pur.
"""

# ======================================================================
# Schémas Pydantic
# ======================================================================
class MessageRequest(BaseModel):
    contenu: str
    fichier_url: Optional[str] = None # Support B64 si image
    fichier_type: Optional[str] = None

class ConversationResponse(BaseModel):
    id: int
    titre: str
    date_creation: datetime
    date_derniere_activite: datetime
    nb_messages: int


# ======================================================================
# IA & LOGIQUE LOCALE
# ======================================================================
def generer_reponse_gemini(message: str, image_b64: str = None) -> dict:
    """ Appel à Google Gemini 1.5 Flash """
    if not GEMINI_API_KEY or GEMINI_API_KEY == "votre_cle_gemini_api_ici":
        # Mode hors-ligne / fallback si Gemini n'est pas configuré
        return process_offline_chat(message)

    try:
        model = genai.GenerativeModel(
            model_name="gemini-1.5-flash",
            system_instruction=GREEN_SYSTEM_PROMPT
        )
        
        contents = [message]
        
        if image_b64:
            # Séparer "data:image/jpeg;base64," du contenu réel
            if "," in image_b64:
                prefix, base64_data = image_b64.split(",", 1)
                mime = prefix.split(":")[1].split(";")[0]
            else:
                base64_data = image_b64
                mime = "image/jpeg"
                
            import base64
            image_bytes = base64.b64decode(base64_data)
            contents.insert(0, {
                "mime_type": mime,
                "data": image_bytes
            })
            
        response = model.generate_content(contents)
        return {
            "reponse": response.text,
            "suggestions": []
        }
    except Exception as e:
        return {
            "reponse": f"❌ Erreur lors de la communication avec Gemini : {str(e)}",
            "suggestions": []
        }

def process_offline_chat(user_message: str):
    """Fallback RAG simulé si l'API Gemini n'est pas dispo."""
    lower = user_message.lower()
    response = "Je suis en mode hors-ligne pour le moment (Clé Gemini manquante). Cependant, je reste à votre disposition pour des conseils bio de base."
    if 'mildiou' in lower:
        response = "Pour le mildiou, je recommande un traitement bio exclusif :\n1. Appliquer une décoction de prêle pour renforcer la plante.\n2. Utiliser de la bouillie bordelaise (autorisée en agriculture bio) si l'infection est modérée.\n3. Éviter les fongicides de synthèse et assurer un bon espacement entre les plants."
    elif 'rapport' in lower:
        response = "Le dernier rapport du drone indique une 'Carence Nutritive'. Recommandation : Apport en compost organique au pied des plants."
    elif 'chenille' in lower or 'criquet' in lower or 'insecte' in lower:
        response = "Pour contrôler ces populations naturellement :\n1. Favoriser l'installation d'oiseaux insectivores (nichoirs).\n2. Utiliser des pièges à phéromones.\n3. L'application d'huile de Neem est une solution bio efficace. Aucun insecticide chimique n'est recommandé."
    return {"reponse": response, "suggestions": ["Mildiou traitement", "Recommandation Neem"]}


# ======================================================================
# ENDPOINTS
# ======================================================================

@router.get("/conversations")
def list_conversations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    convs = db.query(ChatConversation).filter(
        ChatConversation.user_id == current_user.id
    ).order_by(ChatConversation.date_derniere_activite.desc()).all()
    
    result = []
    for c in convs:
        nb = db.query(ChatMessage).filter(ChatMessage.conversation_id == c.id).count()
        result.append({
            "id": c.id,
            "titre": c.titre,
            "date_creation": c.date_creation.isoformat(),
            "date_derniere_activite": c.date_derniere_activite.isoformat(),
            "nb_messages": nb
        })
    return result

@router.post("/conversations")
def create_conversation(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = ChatConversation(
        titre="Nouvelle conversation",
        user_id=current_user.id,
    )
    db.add(conv)
    db.commit()
    db.refresh(conv)
    
    welcome = ChatMessage(
        role="bot",
        contenu=f"Bonjour {current_user.prenom} ! 👋 Je suis **Green Bot**, votre assistant agricole IA (Gemini). Comment puis-je vous aider aujourd'hui ?",
        conversation_id=conv.id,
    )
    db.add(welcome)
    db.commit()
    
    return {
        "id": conv.id,
        "titre": conv.titre,
        "date_creation": conv.date_creation.isoformat(),
    }

@router.get("/conversations/{conv_id}")
def get_conversation_messages(
    conv_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = db.query(ChatConversation).filter(
        ChatConversation.id == conv_id,
        ChatConversation.user_id == current_user.id
    ).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation non trouvée")
    
    messages = db.query(ChatMessage).filter(
        ChatMessage.conversation_id == conv_id
    ).order_by(ChatMessage.date_creation).all()
    
    return {
        "conversation": {
            "id": conv.id,
            "titre": conv.titre,
        },
        "messages": [
            {
                "id": m.id,
                "role": m.role,
                "contenu": m.contenu,
                "fichier_url": m.fichier_url,
                "fichier_type": m.fichier_type,
                "date_creation": m.date_creation.isoformat(),
            }
            for m in messages
        ]
    }

@router.post("/conversations/{conv_id}")
def send_message(
    conv_id: int,
    data: MessageRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = db.query(ChatConversation).filter(
        ChatConversation.id == conv_id,
        ChatConversation.user_id == current_user.id
    ).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation non trouvée")
    
    # 1. Save user msg
    user_msg = ChatMessage(
        role="user",
        contenu=data.contenu,
        fichier_url=data.fichier_url if data.fichier_type != "image" else "[IMAGE B64 UPLOADED]",
        fichier_type=data.fichier_type,
        conversation_id=conv_id,
    )
    db.add(user_msg)
    
    # 2. Call Gemini
    image_b64_data = data.fichier_url if data.fichier_type == "image" else None
    bot_data = generer_reponse_gemini(data.contenu, image_b64=image_b64_data)
    
    bot_msg = ChatMessage(
        role="bot",
        contenu=bot_data["reponse"],
        conversation_id=conv_id,
    )
    db.add(bot_msg)
    
    if conv.titre == "Nouvelle conversation":
        conv.titre = data.contenu[:50] + ("..." if len(data.contenu) > 50 else "")
    
    conv.date_derniere_activite = datetime.utcnow()
    db.commit()
    db.refresh(user_msg)
    db.refresh(bot_msg)
    
    return {
        "user_message": {
            "id": user_msg.id,
            "role": "user",
            "contenu": user_msg.contenu,
            "fichier_url": user_msg.fichier_url,
            "date_creation": user_msg.date_creation.isoformat(),
        },
        "bot_message": {
            "id": bot_msg.id,
            "role": "bot",
            "contenu": bot_msg.contenu,
            "date_creation": bot_msg.date_creation.isoformat(),
        },
        "suggestions": bot_data.get("suggestions", [])
    }

@router.delete("/conversations/{conv_id}")
def delete_conversation(
    conv_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conv = db.query(ChatConversation).filter(
        ChatConversation.id == conv_id,
        ChatConversation.user_id == current_user.id
    ).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation non trouvée")
    
    db.query(ChatMessage).filter(ChatMessage.conversation_id == conv_id).delete()
    db.delete(conv)
    db.commit()
    
    return {"status": "deleted", "conversation_id": conv_id}

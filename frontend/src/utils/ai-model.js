/**
 * IA Model Utility (PyTorch Backend Inférence)
 * Envoie les images au serveur FastAPI pour inférence avec PyTorch
 */

// URL vers le endpoint FastAPI qui gère l'inférence PyTorch
const API_PREDICT_URL = '/api/predict';

export const aiModel = {
  /**
   * Analyse une image provenant d'un élément vidéo ou Image
   */
  async predict(imageElement) {
    try {
      // 1. Extraire l'image du canvas/video et la convertir en Blob
      const blob = await this._getBlobFromElement(imageElement);
      
      // 2. Préparer le FormData pour l'envoi HTTP
      const formData = new FormData();
      formData.append('file', blob, 'capture.jpg');
      
      // 3. Envoyer l'image au serveur FastAPI (PyTorch)
      const response = await fetch(API_PREDICT_URL, {
        method: 'POST',
        body: formData,
        // Les tokens d'authentification s'il y en a, peuvent être ajoutés ici (voir api.js)
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('green_jwt') || ''}`
        }
      });
      
      if (!response.ok) {
        throw new Error("Erreur lors de la prédiction du modèle");
      }
      
      const result = await response.json();
      return result; // Format = { label, confidence, all_scores }
      
    } catch (error) {
      console.error('Erreur API PyTorch:', error);
      throw error;
    }
  },
  
  /**
   * Utilitaire pour récupérer l'image d'un élément DOM en tant que Blob
   * @private 
   */
  _getBlobFromElement(element) {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      canvas.width = element.videoWidth || element.width || 640;
      canvas.height = element.videoHeight || element.height || 480;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(element, 0, 0, canvas.width, canvas.height);
      
      // Convertir en JPEG
      canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/jpeg', 0.8);
    });
  }
};

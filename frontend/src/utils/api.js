/**
 * Greene API Client
 */

const API_BASE = '/api';

export const api = {
  // Config
  getToken() {
    return localStorage.getItem('green_jwt');
  },
  
  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = this.getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  },

  // Auth
  async login(identifiant, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiant, password })
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    localStorage.setItem('green_jwt', data.access_token);
    localStorage.setItem('green_user', JSON.stringify(data.user));
    return data;
  },

  async register(userData) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    localStorage.setItem('green_jwt', data.access_token);
    localStorage.setItem('green_user', JSON.stringify(data.user));
    return data;
  },

  logout() {
    localStorage.removeItem('green_jwt');
    localStorage.removeItem('green_user');
    window.location.hash = '/login';
  },

  // Parcelles
  async getParcelles() {
    const res = await fetch(`${API_BASE}/parcelles/`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Erreur récupération parcelles');
    return res.json();
  },

  // Rapports
  async getRapports() {
    const res = await fetch(`${API_BASE}/rapports/`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Erreur récupération rapports');
    return res.json();
  },
  
  async getStats() {
    const res = await fetch(`${API_BASE}/rapports/stats`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Erreur récupération statistiques');
    return res.json();
  },

  // Profil
  async updateProfile(data) {
    const res = await fetch(`${API_BASE}/auth/me`, { 
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Erreur mise à jour profil');
    
    // Mettre à jour obj local
    const u = JSON.parse(localStorage.getItem('green_user') || '{}');
    localStorage.setItem('green_user', JSON.stringify({...u, ...data}));
    return res.json();
  },
  
  async deleteAccount() {
    const res = await fetch(`${API_BASE}/auth/me`, { 
      method: 'DELETE',
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Erreur suppression compte');
    this.logout();
  },

  // Météo
  async getWeather(lat = null, lon = null) {
    let url = `${API_BASE}/weather?`;
    if (lat && lon) url += `lat=${lat}&lon=${lon}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Erreur récupération météo');
    return res.json();
  },

  // Chat
  async getConversations() {
    const res = await fetch(`${API_BASE}/chat/conversations`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Erreur recup. conversations');
    return res.json();
  },
  
  async createConversation() {
    const res = await fetch(`${API_BASE}/chat/conversations`, { 
      method: 'POST', 
      headers: this.getHeaders() 
    });
    if (!res.ok) throw new Error('Erreur création conv');
    return res.json();
  },

  async getConversationMessages(convId) {
    const res = await fetch(`${API_BASE}/chat/conversations/${convId}`, { headers: this.getHeaders() });
    if (!res.ok) throw new Error('Erreur recup. messages');
    return res.json();
  },

  async sendChatMessage(convId, message, imageB64 = null) {
    const res = await fetch(`${API_BASE}/chat/conversations/${convId}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        contenu: message,
        fichier_url: imageB64,
        fichier_type: imageB64 ? 'image' : null
      })
    });
    if (!res.ok) throw new Error('Erreur envoi message');
    return res.json();
  }
};

import { renderLayout } from '../components/layout.js';
import { api } from '../utils/api.js';

export function renderProfile(container) {
  // Récupérer form data depuis localStorage
  const userStr = localStorage.getItem('green_user');
  const user = userStr ? JSON.parse(userStr) : { prenom: 'Utilisateur', nom: '', email: '', telephone: '', region: '' };

  const avatarSrc = user.avatar_url || 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

  const content = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="margin-bottom: 32px;">
        <h2 style="margin-bottom: 8px;">Mon Profil</h2>
        <p style="color: var(--color-neutral-500);">Gérez vos informations personnelles</p>
      </div>

      <div class="card" style="margin-bottom: 24px; display: flex; align-items: center; gap: 24px;">
        <div style="position: relative;">
          <img id="profile-avatar" src="${avatarSrc}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid var(--color-neutral-100);">
          <label style="position: absolute; bottom: 0; right: 0; background: var(--color-primary); color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 2px solid white;">
            <i data-lucide="camera" style="width: 16px;"></i>
            <input type="file" id="avatar-upload" accept="image/*" style="display: none;">
          </label>
        </div>
        <div>
          <h3 style="margin-bottom: 4px; font-size: 24px;">${user.prenom} ${user.nom}</h3>
          <p style="color: var(--color-neutral-500); margin-bottom: 12px;">${user.email}</p>
          <span class="badge badge-success">${user.statut || 'Agriculteur'}</span>
        </div>
      </div>

      <form id="profile-form" class="card" style="margin-bottom: 24px;">
        <h3 style="font-size: 18px; margin-bottom: 24px;">Informations Personnelles</h3>
        
        <div class="grid grid-cols-2 gap-md" style="margin-bottom: 16px;">
          <div class="form-group">
            <label class="form-label">Prénom</label>
            <input type="text" class="form-input" id="prof-prenom" value="${user.prenom}">
          </div>
          <div class="form-group">
            <label class="form-label">Nom</label>
            <input type="text" class="form-input" id="prof-nom" value="${user.nom}">
          </div>
        </div>

        <div class="form-group">
           <label class="form-label">Téléphone</label>
           <input type="text" class="form-input" id="prof-tel" value="${user.telephone || ''}">
        </div>

        <div class="form-group">
           <label class="form-label">Région Agricole</label>
           <input type="text" class="form-input" id="prof-region" value="${user.region || ''}" placeholder="Ex: Douala, Ouest...">
        </div>
        
        <div id="prof-msg" style="color: var(--color-success); font-size: 14px; margin-bottom: 16px; display: none;">Profil mis à jour avec succès.</div>
        
        <button type="submit" class="btn btn-primary">Enregistrer les modifications</button>
      </form>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/profile');
  initProfileInteractions();
}

function initProfileInteractions() {
  // Upload base64
  document.getElementById('avatar-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const b64 = e.target.result;
        document.getElementById('profile-avatar').src = b64;
        try {
          await api.updateProfile({ avatar_url: b64 });
        } catch(err) {
          console.error("Échec upload avatar", err);
        }
      };
      reader.readAsDataURL(file);
    }
  });

  // Profil Form
  document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      prenom: document.getElementById('prof-prenom').value,
      nom: document.getElementById('prof-nom').value,
      telephone: document.getElementById('prof-tel').value,
      region: document.getElementById('prof-region').value,
    };

    try {
      await api.updateProfile(data);
      const msg = document.getElementById('prof-msg');
      msg.style.display = 'block';
      setTimeout(() => msg.style.display = 'none', 3000);
      
      // Update header greeting if present
      const u = JSON.parse(localStorage.getItem('green_user') || '{}');
      const greet = document.getElementById('user-greeting');
      if (greet) greet.textContent = `Bonjour, ${u.prenom}! 👋`;
      
    } catch(err) {
      alert("Erreur: " + err.message);
    }
  });
}

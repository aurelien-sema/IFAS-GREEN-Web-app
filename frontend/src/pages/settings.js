export function renderSettings(container) {
  const content = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <!-- Header -->
      <div style="margin-bottom: 32px;">
        <h2 style="margin-bottom: 8px;">Paramètres</h2>
        <p style="color: var(--color-neutral-500);">Gérez votre compte et vos préférences</p>
      </div>

      <div class="card" style="margin-bottom: 24px;">
        <h3 style="font-size: 18px; margin-bottom: 24px; border-bottom: 1px solid var(--color-neutral-200); padding-bottom: 12px;">Apparence & Préférences</h3>
        
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
          <div>
            <div style="font-weight: 500;">Thème Sombre</div>
            <div style="font-size: 12px; color: var(--color-neutral-500);">Activer le mode nuit (Beta)</div>
          </div>
          <input type="checkbox" id="theme-toggle" style="width: 20px; height: 20px; accent-color: var(--color-primary);">
        </div>

        <div class="form-group">
          <label class="form-label">Langue de l'application</label>
          <select class="form-input" style="background: white;">
            <option value="fr">Français</option>
            <option value="en">English (Bientôt)</option>
          </select>
        </div>
      </div>

      <div class="card" style="margin-bottom: 24px;">
        <h3 style="font-size: 18px; margin-bottom: 24px; border-bottom: 1px solid var(--color-neutral-200); padding-bottom: 12px;">Drone & Connexion</h3>
        
        <div class="form-group">
          <label class="form-label">Adresse IP du drone (Défaut: 192.168.10.1)</label>
          <div style="display: flex; gap: 12px;">
            <input type="text" class="form-input" value="192.168.10.1" style="flex: 1;">
            <button class="btn btn-secondary"><i data-lucide="refresh-cw" style="width:16px;"></i> Tester</button>
          </div>
        </div>
        
        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 24px; padding: 16px; background: var(--color-neutral-50); border-radius: 8px;">
          <div>
            <div style="font-weight: 500;">Sécurité Vol</div>
            <div style="font-size: 12px; color: var(--color-neutral-500);">Altitude maximale (m)</div>
          </div>
          <input type="number" class="form-input" value="30" style="width: 80px; text-align: center;">
        </div>
      </div>

      <div class="card" style="margin-bottom: 24px;">
        <h3 style="font-size: 18px; margin-bottom: 16px;">À Propos d'IFAS-GREEN</h3>
        <p style="font-size: 14px; color: var(--color-neutral-700); line-height: 1.6;">
          Développé pour révolutionner l'agriculture locale en intégrant des drones intelligents et une analyse IA respectueuse de l'environnement.<br>
          <strong>Version :</strong> 1.0.0 (Phase 2)<br>
          <strong>Contraintes strictes :</strong> 100% Biologique.
        </p>
      </div>

      <div class="card" style="margin-bottom: 32px; border-color: var(--color-danger); border-width: 1px; border-style: solid;">
         <h3 style="font-size: 18px; margin-bottom: 16px; color: var(--color-danger);">Zone Dangereuse</h3>
         <p style="font-size: 14px; margin-bottom: 16px; color: var(--color-neutral-700);">Une fois votre compte supprimé, toutes vos parcelles, historiques de vol et rapports seront définitivement effacés.</p>
         <button id="btn-delete-acc" class="btn btn-danger" style="background: white; color: var(--color-danger); border: 1px solid var(--color-danger);">Supprimer mon compte</button>
      </div>

    </div>
  `;

  import('../components/layout.js').then(module => {
    container.innerHTML = module.renderLayout(content, '/settings');
    initSettingsInteractions();
    if (window.lucide) window.lucide.createIcons();
  });
}

function initSettingsInteractions() {
  import('../utils/api.js').then(({api}) => {
    document.getElementById('btn-delete-acc').addEventListener('click', async () => {
      if(confirm("Êtes-vous sûr de vouloir supprimer définitivement votre compte  ? Cette action est irréversible.")) {
        try {
          await api.deleteAccount();
        } catch(e) {
          alert(e.message);
        }
      }
    });
  });

  const themeToggle = document.getElementById('theme-toggle');
  if(document.body.classList.contains('dark')) themeToggle.checked = true;
  
  themeToggle.addEventListener('change', (e) => {
    if(e.target.checked) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  });
}

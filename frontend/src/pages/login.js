import { api } from '../utils/api.js';

export function renderLogin(container) {
  container.innerHTML = `
    <div style="display: flex; min-height: 100vh; width: 100%; align-items: center; justify-content: center; background: var(--grad-hero);">
      <div class="card" style="width: 100%; max-width: 400px; padding: 32px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="display: inline-flex; justify-content: center; align-items: center; width: 64px; height: 64px; border-radius: 16px; background: var(--grad-primary); margin-bottom: 16px; box-shadow: var(--shadow-md);">
            <i data-lucide="leaf" style="color: white; width: 32px; height: 32px;"></i>
          </div>
          <h2 style="font-family: var(--font-heading); color: var(--color-neutral-900);">GREEN</h2>
          <p style="color: var(--color-neutral-500);">Bon retour ! Connectez-vous.</p>
        </div>

        <form id="login-form">
          <div id="login-error" style="color: white; background: var(--color-danger); padding: 8px; border-radius: 4px; display: none; margin-bottom: 16px; text-align: center; font-size: 14px;"></div>
          
          <div class="form-group">
            <label class="form-label">Email ou Téléphone</label>
            <div style="position: relative;">
              <i data-lucide="user" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <input type="text" id="login-id" class="form-input" style="padding-left: 40px;" placeholder="Entrez votre identifiant" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <div style="position: relative;">
              <i data-lucide="lock" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <input type="password" id="login-pwd" class="form-input" style="padding-left: 40px;" placeholder="••••••••" required>
            </div>
          </div>

          <button type="submit" id="login-btn" class="btn btn-primary" style="width: 100%; margin-top: 24px; padding: 14px;">
            Se connecter <i data-lucide="log-in"></i>
          </button>
        </form>

        <div style="text-align: center; margin-top: 24px; font-size: 14px; color: var(--color-neutral-500);">
          Pas encore de compte ? <a href="#/register" style="color: var(--color-primary-dark); font-weight: 600; text-decoration: none;">S'inscrire</a>
        </div>
      </div>
    </div>
  `;

  // Init event listener
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('login-btn');
    const errObj = document.getElementById('login-error');
    const identifiant = document.getElementById('login-id').value;
    const password = document.getElementById('login-pwd').value;
    
    errObj.style.display = 'none';
    btn.innerHTML = 'Connexion...';
    btn.disabled = true;
    
    try {
      await api.login(identifiant, password);
      // Connecté !
      window.location.hash = '/dashboard';
    } catch(err) {
      errObj.textContent = "Identifiants incorrects.";
      errObj.style.display = 'block';
    } finally {
      btn.innerHTML = 'Se connecter <i data-lucide="log-in"></i>';
      btn.disabled = false;
      if (window.lucide) window.lucide.createIcons();
    }
  });
}

import { api } from '../utils/api.js';

export function renderRegister(container) {
  container.innerHTML = `
    <div style="display: flex; min-height: 100vh; width: 100%; align-items: center; justify-content: center; background: var(--grad-hero); padding: 24px 0;">
      <div class="card" style="width: 100%; max-width: 480px; padding: 32px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <div style="display: inline-flex; justify-content: center; align-items: center; width: 48px; height: 48px; border-radius: 12px; background: var(--grad-primary); margin-bottom: 16px; box-shadow: var(--shadow-sm);">
            <i data-lucide="leaf" style="color: white; width: 24px; height: 24px;"></i>
          </div>
          <h2 style="font-family: var(--font-heading); color: var(--color-neutral-900);">Créer un compte</h2>
        </div>

        <form id="register-form">
          <div id="reg-error" style="color: white; background: var(--color-danger); padding: 8px; border-radius: 4px; display: none; margin-bottom: 16px; text-align: center; font-size: 14px;"></div>

          <div style="display: flex; gap: 16px; margin-bottom: 16px;">
            <div class="form-group" style="flex: 1; margin: 0;">
              <label class="form-label">Prénom</label>
              <input type="text" id="reg-prenom" class="form-input" required>
            </div>
            <div class="form-group" style="flex: 1; margin: 0;">
              <label class="form-label">Nom</label>
              <input type="text" id="reg-nom" class="form-input" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Statut</label>
            <div style="position: relative;">
              <i data-lucide="briefcase" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <select id="reg-statut" class="form-input" style="padding-left: 40px; appearance: none; background: white;" required>
                <option value="agriculteur">Agriculteur</option>
                <option value="entreprise">Entreprise</option>
                <option value="chercheur">Chercheur</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Email ou Téléphone</label>
            <div style="position: relative;">
              <i data-lucide="mail" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <input type="text" id="reg-email" class="form-input" style="padding-left: 40px;" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <div style="position: relative;">
              <i data-lucide="lock" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <input type="password" id="reg-pwd" class="form-input" style="padding-left: 40px;" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Confirmer le mot de passe</label>
            <div style="position: relative;">
              <i data-lucide="check-circle" style="position: absolute; left: 12px; top: 12px; color: var(--color-neutral-400); width: 20px; height: 20px;"></i>
              <input type="password" id="reg-pwd2" class="form-input" style="padding-left: 40px;" required>
            </div>
          </div>

          <div style="margin-top: 16px; display: flex; align-items: center; gap: 8px;">
            <input type="checkbox" id="cgu" required style="accent-color: var(--color-primary); width: 16px; height: 16px;">
            <label for="cgu" style="font-size: 14px; color: var(--color-neutral-700);">J'accepte les conditions d'utilisation</label>
          </div>

          <button type="submit" id="reg-btn" class="btn btn-primary" style="width: 100%; margin-top: 24px; padding: 14px;">
            S'inscrire <i data-lucide="user-plus"></i>
          </button>
        </form>

        <div style="text-align: center; margin-top: 24px; font-size: 14px; color: var(--color-neutral-500);">
          Déjà un compte ? <a href="#/login" style="color: var(--color-primary-dark); font-weight: 600; text-decoration: none;">Se connecter</a>
        </div>
      </div>
    </div>
  `;

  // Init event listener
  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('reg-btn');
    const errObj = document.getElementById('reg-error');
    
    const prenom = document.getElementById('reg-prenom').value;
    const nom = document.getElementById('reg-nom').value;
    const statut = document.getElementById('reg-statut').value;
    const email = document.getElementById('reg-email').value;
    const pwd1 = document.getElementById('reg-pwd').value;
    const pwd2 = document.getElementById('reg-pwd2').value;

    errObj.style.display = 'none';

    if (pwd1 !== pwd2) {
      errObj.textContent = "Les mots de passe ne correspondent pas.";
      errObj.style.display = 'block';
      return;
    }
    
    btn.innerHTML = 'Inscription...';
    btn.disabled = true;

    try {
      const isEmail = email.includes('@');
      await api.register({
        prenom,
        nom,
        statut,
        email: isEmail ? email : email + '@green.local', // mock email if tel provided
        telephone: isEmail ? null : email,
        password: pwd1
      });
      // Signup success
      window.location.hash = '/dashboard';
    } catch(err) {
      errObj.textContent = "Erreur pendant l'inscription. L'identifiant existe-t-il déjà ?";
      errObj.style.display = 'block';
    } finally {
      btn.innerHTML = "S'inscrire <i data-lucide='user-plus'></i>";
      btn.disabled = false;
      if (window.lucide) window.lucide.createIcons();
    }
  });
}

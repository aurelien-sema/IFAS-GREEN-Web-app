import { renderLayout } from '../components/layout.js';

export function renderParcelles(container) {
  const content = `
    <div style="max-width: 1200px; margin: 0 auto; width: 100%;">
      <!-- Header -->
      <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <h2 style="margin-bottom: 8px;">Mes Parcelles</h2>
          <p style="color: var(--color-neutral-500);">Gestion de vos terrains agricoles</p>
        </div>
        <button class="btn btn-primary">
          <i data-lucide="plus"></i> Ajouter une parcelle
        </button>
      </div>

      <!-- Parcelles Grid -->
      <div class="grid grid-cols-2 gap-lg">
        <!-- Parcelle Nord -->
        <div class="card card-interactive" style="display: flex; flex-direction: column;">
          <div style="height: 150px; background: url('https://images.unsplash.com/photo-1592982537447-6f299f01c801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover; border-radius: 8px; margin-bottom: 16px; position: relative;">
            <div class="badge badge-success" style="position: absolute; top: 12px; right: 12px;">Sain à 85%</div>
          </div>
          
          <h3 style="font-size: 18px; margin-bottom: 8px; display: flex; justify-content: space-between;">
            Parcelle Nord
            <button style="background: none; border: none; cursor: pointer; color: var(--color-neutral-400);"><i data-lucide="more-vertical"></i></button>
          </h3>
          
          <div style="display: flex; gap: 16px; color: var(--color-neutral-500); font-size: 14px; margin-bottom: 16px;">
            <span style="display: flex; align-items: center; gap: 4px;"><i data-lucide="crop" style="width: 16px;"></i> Maïs</span>
            <span style="display: flex; align-items: center; gap: 4px;"><i data-lucide="maximize" style="width: 16px;"></i> 4.5 Ha</span>
          </div>

          <div style="background: var(--color-neutral-50); padding: 12px; border-radius: 8px; margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 4px;">
              <span style="color: var(--color-neutral-500);">Dernier scan</span>
              <span style="font-weight: 500;">Hier à 14:30</span>
            </div>
          </div>

          <div style="display: flex; gap: 12px; margin-top: auto;">
            <a href="#/map" class="btn btn-primary" style="flex: 1; padding: 8px;"><i data-lucide="map" style="width: 16px;"></i> Voir Carte</a>
            <a href="#/live-feed" class="btn btn-secondary" style="flex: 1; padding: 8px;"><i data-lucide="video" style="width: 16px;"></i> Scan Drone</a>
          </div>
        </div>

        <!-- Parcelle Sud -->
        <div class="card card-interactive" style="display: flex; flex-direction: column;">
          <div style="height: 150px; background: url('https://images.unsplash.com/photo-1598516035824-37f2e1cfeb5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover; border-radius: 8px; margin-bottom: 16px; position: relative;">
            <div class="badge badge-warning" style="position: absolute; top: 12px; right: 12px;">Attention requise</div>
          </div>
          
          <h3 style="font-size: 18px; margin-bottom: 8px; display: flex; justify-content: space-between;">
            Parcelle Sud
            <button style="background: none; border: none; cursor: pointer; color: var(--color-neutral-400);"><i data-lucide="more-vertical"></i></button>
          </h3>
          
          <div style="display: flex; gap: 16px; color: var(--color-neutral-500); font-size: 14px; margin-bottom: 16px;">
            <span style="display: flex; align-items: center; gap: 4px;"><i data-lucide="crop" style="width: 16px;"></i> Tomate</span>
            <span style="display: flex; align-items: center; gap: 4px;"><i data-lucide="maximize" style="width: 16px;"></i> 2.1 Ha</span>
          </div>

          <div style="background: var(--color-neutral-50); padding: 12px; border-radius: 8px; margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 4px;">
              <span style="color: var(--color-neutral-500);">Dernier scan</span>
              <span style="font-weight: 500;">Il y a 3 jours</span>
            </div>
            <div style="color: var(--color-danger); font-size: 12px; display: flex; align-items: center; gap: 4px; margin-top: 4px;">
              <i data-lucide="alert-circle" style="width: 12px;"></i> Risque de Mildiou détecté
            </div>
          </div>

          <div style="display: flex; gap: 12px; margin-top: auto;">
            <a href="#/map" class="btn btn-primary" style="flex: 1; padding: 8px;"><i data-lucide="map" style="width: 16px;"></i> Voir Carte</a>
            <a href="#/live-feed" class="btn btn-secondary" style="flex: 1; padding: 8px;"><i data-lucide="video" style="width: 16px;"></i> Scan Drone</a>
          </div>
        </div>

      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/parcelles');
}

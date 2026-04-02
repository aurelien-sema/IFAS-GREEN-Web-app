import { renderLayout } from '../components/layout.js';

export function renderHistory(container) {
  const content = `
    <div style="max-width: 1000px; margin: 0 auto; width: 100%;">
      <!-- Header -->
      <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <h2 style="margin-bottom: 8px;">Historique des Analyses</h2>
          <p style="color: var(--color-neutral-500);">Retrouvez tous vos rapports de scan</p>
        </div>
        <div style="display: flex; gap: 12px;">
          <div style="position: relative;">
            <i data-lucide="search" style="position: absolute; left: 12px; top: 10px; color: var(--color-neutral-400); width: 16px;"></i>
            <input type="text" class="form-input" placeholder="Rechercher..." style="padding-left: 36px; height: 36px; width: 200px;">
          </div>
          <button class="btn btn-secondary" style="padding: 8px 16px;"><i data-lucide="filter" style="width: 16px;"></i> Filtrer</button>
        </div>
      </div>

      <!-- History List -->
      <div class="card" style="padding: 0; overflow: hidden;">
        <!-- Table Header -->
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; padding: 16px 24px; background: var(--color-neutral-50); border-bottom: 1px solid var(--color-neutral-200); font-weight: 600; font-size: 14px; color: var(--color-neutral-500);">
          <div>Rapport</div>
          <div>Parcelle</div>
          <div>Date</div>
          <div>Statut</div>
          <div style="width: 40px;"></div>
        </div>

        <!-- Table Rows -->
        <div style="display: flex; flex-direction: column;">
          
          <!-- Row 1 -->
          <div style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; padding: 16px 24px; border-bottom: 1px solid var(--color-neutral-100); align-items: center; transition: background 0.2s;" onmouseover="this.style.background='var(--color-neutral-50)'" onmouseout="this.style.background='white'">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--color-success); color: white; display: flex; align-items: center; justify-content: center; opacity: 0.9;">
                <i data-lucide="file-check"></i>
              </div>
              <div>
                <div style="font-weight: 500; color: var(--color-neutral-900);">Scan Complet Routine</div>
                <div style="font-size: 12px; color: var(--color-neutral-500);">124 images analysées</div>
              </div>
            </div>
            <div style="color: var(--color-neutral-700);">Parcelle Nord</div>
            <div style="color: var(--color-neutral-700);">Hier, 14:30</div>
            <div><span class="badge badge-success">Sain</span></div>
            <div><button style="background: none; border: none; cursor: pointer; color: var(--color-primary);"><i data-lucide="download"></i></button></div>
          </div>

          <!-- Row 2 -->
          <div style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; padding: 16px 24px; border-bottom: 1px solid var(--color-neutral-100); align-items: center; transition: background 0.2s;" onmouseover="this.style.background='var(--color-neutral-50)'" onmouseout="this.style.background='white'">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--color-warning); color: white; display: flex; align-items: center; justify-content: center; opacity: 0.9;">
                <i data-lucide="alert-circle"></i>
              </div>
              <div>
                <div style="font-weight: 500; color: var(--color-neutral-900);">Inspection Ciblée</div>
                <div style="font-size: 12px; color: var(--color-neutral-500);">45 images analysées</div>
              </div>
            </div>
            <div style="color: var(--color-neutral-700);">Parcelle Sud</div>
            <div style="color: var(--color-neutral-700);">30 Jan 2026</div>
            <div><span class="badge badge-warning">Attention requise</span></div>
            <div><button style="background: none; border: none; cursor: pointer; color: var(--color-primary);"><i data-lucide="download"></i></button></div>
          </div>

          <!-- Row 3 -->
          <div style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; padding: 16px 24px; align-items: center; transition: background 0.2s;" onmouseover="this.style.background='var(--color-neutral-50)'" onmouseout="this.style.background='white'">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--color-deficiency); color: white; display: flex; align-items: center; justify-content: center; opacity: 0.9;">
                <i data-lucide="alert-triangle"></i>
              </div>
              <div>
                <div style="font-weight: 500; color: var(--color-neutral-900);">Alerte Couleur Foliaire</div>
                <div style="font-size: 12px; color: var(--color-neutral-500);">80 images analysées</div>
              </div>
            </div>
            <div style="color: var(--color-neutral-700);">Parcelle Est</div>
            <div style="color: var(--color-neutral-700);">15 Jan 2026</div>
            <div><span class="badge badge-deficiency">Carence Nutritive</span></div>
            <div><button style="background: none; border: none; cursor: pointer; color: var(--color-primary);"><i data-lucide="download"></i></button></div>
          </div>

        </div>
      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/history');
}

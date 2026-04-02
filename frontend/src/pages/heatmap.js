import { renderLayout } from '../components/layout.js';

export function renderHeatmap(container) {
  const content = `
    <div style="max-width: 1200px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; height: calc(100vh - 60px);">
      <!-- Header -->
      <div style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="margin-bottom: 8px;">Carte Interactive</h2>
          <p style="color: var(--color-neutral-500);">Vue aérienne Leaflet avec analyse IA superposée</p>
        </div>
        <div style="display: flex; gap: 12px;">
          <select class="form-input" style="width: auto; height: 40px;">
            <option>Parcelle Nord (Maïs)</option>
            <option>Parcelle Sud (Tomate)</option>
          </select>
          <button class="btn btn-primary">
             Générer Rapport PDF
          </button>
        </div>
      </div>

      <div style="display: flex; gap: 24px; flex: 1; min-height: 500px;">
        <!-- Container Leaflet -->
        <div class="card" style="flex: 2; padding: 0; overflow: hidden; position: relative;">
          <!-- On utilise un div qui sera cible de Leaflet -->
          <div id="map-container" style="width: 100%; height: 100%; background: #eaeaea; z-index: 1;"></div>
          
          <!-- Légende superposée -->
          <div class="card" style="position: absolute; bottom: 16px; right: 16px; z-index: 1000; padding: 12px; box-shadow: var(--shadow-lg);">
            <h4 style="font-size: 14px; margin-bottom: 8px;">Légende</h4>
            <div style="display: flex; flex-direction: column; gap: 6px; font-size: 12px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: 16px; height: 16px; background: rgba(34, 197, 94, 0.5); border: 1px solid var(--color-success);"></div> Zone Saine
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: 16px; height: 16px; background: rgba(245, 158, 11, 0.5); border: 1px solid var(--color-warning);"></div> À Surveiller
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: 16px; height: 16px; background: rgba(239, 68, 68, 0.5); border: 1px solid var(--color-danger);"></div> Maladie (Ex: Mildiou)
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: 16px; height: 16px; background: rgba(59, 130, 246, 0.5); border: 1px solid var(--color-deficiency);"></div> Carence Nutritive
              </div>
            </div>
          </div>
        </div>

        <!-- Panneau latéral de détails -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 24px;">
          <!-- Résumé du scan -->
          <div class="card">
             <h3 style="font-size: 16px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
               <i data-lucide="bar-chart" style="color: var(--color-primary);"></i> Analyse Globale
             </h3>
             <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="display: flex; justify-content: space-between;">
                  <span style="color: var(--color-neutral-700);">Sain</span>
                  <span style="font-weight: 600; color: var(--color-success);">85%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--color-neutral-200); border-radius: 4px;">
                  <div style="width: 85%; height: 100%; background: var(--color-success); border-radius: 4px;"></div>
                </div>

                <div style="display: flex; justify-content: space-between; margin-top: 8px;">
                  <span style="color: var(--color-neutral-700);">Carence Nutritive</span>
                  <span style="font-weight: 600; color: var(--color-deficiency);">10%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--color-neutral-200); border-radius: 4px;">
                  <div style="width: 10%; height: 100%; background: var(--color-deficiency); border-radius: 4px;"></div>
                </div>

                <div style="display: flex; justify-content: space-between; margin-top: 8px;">
                  <span style="color: var(--color-neutral-700);">Maladie</span>
                  <span style="font-weight: 600; color: var(--color-danger);">5%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--color-neutral-200); border-radius: 4px;">
                  <div style="width: 5%; height: 100%; background: var(--color-danger); border-radius: 4px;"></div>
                </div>
             </div>
             
             <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--color-neutral-200);">
                <p style="font-size: 14px; color: var(--color-neutral-500);"><i data-lucide="calendar" style="width: 14px; height: 14px; display: inline;"></i> Dernier scan: hier, 14:30</p>
             </div>
          </div>

          <!-- Actions -->
          <div class="card" style="flex: 1;">
             <h3 style="font-size: 16px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
               <i data-lucide="leaf" style="color: var(--color-primary);"></i> Recommandations Bio
             </h3>
             <ul style="padding-left: 20px; font-size: 14px; color: var(--color-neutral-700); line-height: 1.6; display: flex; flex-direction: column; gap: 8px;">
                <li>Appliquer un compost naturel sur la zone Nord-Est (Carence).</li>
                <li>Préparer une décoction de prêle pour la zone Sud affectée par un début de moisissure foliaire.</li>
             </ul>
             <button class="btn btn-secondary w-full" style="margin-top: 24px;">
               <i data-lucide="message-square"></i> Demander à Green Bot
             </button>
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/map');
  
  // Utilisation de variables globales (Leaflet via CDN est chargé dans index.html)
  // On doit s'assurer que Leaflet est prêt
  setTimeout(() => initLeafletMap(), 100);
}

function initLeafletMap() {
  if (!window.L) {
    console.error("Leaflet.js n'est pas chargé. Assurez-vous d'avoir internet ou une version locale.");
    document.getElementById('map-container').innerHTML = '<div style="padding: 24px; text-align: center;">Erreur chargement carte. Vérifiez la connexion Internet.</div>';
    return;
  }

  // Coordonnées ENSPD Douala (Simulation)
  const LAT = 4.0511; 
  const LNG = 9.7085;

  const map = L.map('map-container').setView([LAT, LNG], 17);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
  }).addTo(map);

  // Overlay Heatmap/Grid (Simulation par un GeoJSON ou des rectangles coloriés)
  // Pour la simulation, on utilise des rectangles Leaflet avec différentes couleurs

  const bounds_sain = [[LAT - 0.001, LNG - 0.001], [LAT + 0.001, LNG + 0.0005]];
  L.rectangle(bounds_sain, {color: "var(--color-success)", weight: 1, fillColor: "var(--color-success)", fillOpacity: 0.3}).addTo(map)
   .bindPopup("Zone Saine (85%)");

  const bounds_carence = [[LAT + 0.0005, LNG - 0.001], [LAT + 0.0015, LNG]];
  L.rectangle(bounds_carence, {color: "var(--color-deficiency)", weight: 1, fillColor: "var(--color-deficiency)", fillOpacity: 0.5}).addTo(map)
   .bindPopup("Carence Nutritive Détectée. Traitement bio recommandé : Compost.");

  const bounds_maladie = [[LAT - 0.001, LNG + 0.0005], [LAT - 0.0002, LNG + 0.001]];
  L.rectangle(bounds_maladie, {color: "var(--color-danger)", weight: 1, fillColor: "var(--color-danger)", fillOpacity: 0.5}).addTo(map)
   .bindPopup("Maladie Détectée (Mildiou suspecté). Traitement bio recommandé : Bouillie bordelaise.");

  // Ajouter un marqueur représentant le Drone
  const droneIcon = L.divIcon({
    html: '<div style="font-size: 24px;">🚁</div>',
    className: '',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
  L.marker([LAT, LNG], {icon: droneIcon}).addTo(map).bindPopup("Position actuelle du drone");
}

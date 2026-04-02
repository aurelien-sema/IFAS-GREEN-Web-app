import { renderLayout } from '../components/layout.js';
import { api } from '../utils/api.js';

export function renderWeather(container) {
  const content = `
    <div style="max-width: 1000px; margin: 0 auto; width: 100%;">
      <!-- Header -->
      <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <h2 style="margin-bottom: 8px;">Météo Agricole</h2>
          <p style="color: var(--color-neutral-500);">Conditions climatiques et prévisions pour vos parcelles</p>
        </div>
        <button id="btn-geolocate" class="btn btn-secondary">
          <i data-lucide="map-pin"></i> Utiliser ma position
        </button>
      </div>

      <!-- Main Weather Card -->
      <div class="card" style="margin-bottom: 32px; background: var(--grad-primary); color: white;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 18px; opacity: 0.9; margin-bottom: 8px;" id="weather-location">Chargement ville...</div>
            <div style="font-size: 64px; font-weight: bold; line-height: 1;" id="weather-temp">--°C</div>
            <div style="font-size: 20px; opacity: 0.9; margin-top: 8px; text-transform: capitalize;" id="weather-desc">En attente des données...</div>
          </div>
          <div>
            <i data-lucide="sun" id="weather-icon-main" style="width: 120px; height: 120px; opacity: 0.9;"></i>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.2);">
          <div style="text-align: center;">
            <i data-lucide="droplets" style="margin-bottom: 8px;"></i>
            <div style="font-size: 14px; opacity: 0.8;">Humidité</div>
            <div style="font-size: 20px; font-weight: 500;" id="weather-humidity">--%</div>
          </div>
          <div style="text-align: center;">
            <i data-lucide="wind" style="margin-bottom: 8px;"></i>
            <div style="font-size: 14px; opacity: 0.8;">Vent</div>
            <div style="font-size: 20px; font-weight: 500;" id="weather-wind">-- km/h</div>
          </div>
          <div style="text-align: center;">
            <i data-lucide="cloud-rain" style="margin-bottom: 8px;"></i>
            <div style="font-size: 14px; opacity: 0.8;">Précipitations</div>
            <div style="font-size: 20px; font-weight: 500;">0 mm</div>
          </div>
        </div>
      </div>

      <!-- Forecast (Simulé / Demain / Après-Demain) -->
      <h3 style="margin-bottom: 16px; font-size: 18px;">Prévisions à 3 jours</h3>
      <div class="grid grid-cols-3 gap-md" id="weather-forecast">
        <!-- Rempli par le JS -->
      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/weather');
  initWeatherLogic();
}

async function initWeatherLogic() {
  const loadWeatherData = async (lat = null, lon = null) => {
    try {
      const data = await api.getWeather(lat, lon);
      
      document.getElementById('weather-location').textContent = data.place;
      document.getElementById('weather-temp').textContent = Math.round(data.temperature) + '°C';
      document.getElementById('weather-desc').textContent = data.condition;
      document.getElementById('weather-humidity').textContent = data.humidity + '%';
      document.getElementById('weather-wind').textContent = data.wind_speed + ' km/h';

      // Icône selon condition
      const iconEl = document.getElementById('weather-icon-main');
      const condition = data.condition.toLowerCase();
      if (condition.includes('pluie')) iconEl.setAttribute('data-lucide', 'cloud-rain');
      else if (condition.includes('nuage')) iconEl.setAttribute('data-lucide', 'cloud');
      else iconEl.setAttribute('data-lucide', 'sun');

      // Prévisions
      const forecastContainer = document.getElementById('weather-forecast');
      if (data.forecast) {
        forecastContainer.innerHTML = data.forecast.map(f => `
          <div class="card" style="text-align: center;">
            <div style="color: var(--color-neutral-500); margin-bottom: 8px;">${f.day}</div>
            <i data-lucide="sun" style="color: var(--color-warning); margin: 12px 0;"></i>
            <div style="font-size: 24px; font-weight: 500;">${f.temp}°C</div>
          </div>
        `).join('');
      }

      if (window.lucide) window.lucide.createIcons();

    } catch (e) {
      console.error(e);
      document.getElementById('weather-location').textContent = 'Erreur réseau';
    }
  };

  // Chargement par défaut (Douala)
  await loadWeatherData();

  // Bouton Géoloc
  document.getElementById('btn-geolocate').addEventListener('click', () => {
    if (navigator.geolocation) {
      document.getElementById('weather-location').textContent = 'Recherche...';
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadWeatherData(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          alert("Erreur de géolocalisation: " + error.message);
          loadWeatherData(); // Fallback
        }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  });
}

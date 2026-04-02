import { renderLayout } from '../components/layout.js';
import { droneApi } from '../utils/drone.js';

export function renderLiveFeed(container) {
  const content = `
    <div style="max-width: 1200px; margin: 0 auto; width: 100%; height: 100%; display: flex; flex-direction: column;">
      <!-- Main Video Container -->
      <div style="position: relative; width: 100%; aspect-ratio: 16/9; background: #000; border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-lg); margin-bottom: 24px;">
        
        <!-- Video Stream Placeholder - En mode dev, on utilise une div stylisée -->
        <div id="video-stream" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; position: relative;">
          <!-- Uncomment in production when drone is connected -->
          <!-- <img src="${droneApi.getStreamUrl()}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'" /> -->
          
          <div style="color: rgba(255,255,255,0.7); display: flex; flex-direction: column; align-items: center;">
            <i data-lucide="video-off" style="width: 48px; height: 48px; margin-bottom: 16px;"></i>
            <p>Flux vidéo du drone hors ligne</p>
            <p style="font-size: 12px; margin-top: 8px;">(Mode simulation actif)</p>
          </div>
        </div>

        <!-- Overlays OSD (On-Screen Display) -->
        <div style="position: absolute; top: 16px; left: 16px; display: flex; flex-direction: column; gap: 8px;">
          <div class="badge" id="flight-status" style="background: rgba(0,0,0,0.6); color: white; border: 1px solid rgba(255,255,255,0.2);">
            🔴 Au sol
          </div>
          <div style="color: white; font-size: 14px; text-shadow: 1px 1px 2px black;">
            <i data-lucide="arrow-up" style="width: 14px; height: 14px; display: inline;"></i> 
            Alt: <span id="telemtry-alt">0.0</span>m
          </div>
          <div style="color: white; font-size: 14px; text-shadow: 1px 1px 2px black;">
            <i data-lucide="wind" style="width: 14px; height: 14px; display: inline;"></i> 
            Vit: <span id="telemtry-speed">0.0</span>km/h
          </div>
        </div>

        <div style="position: absolute; top: 16px; right: 16px; display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
          <div style="color: white; font-size: 14px; text-shadow: 1px 1px 2px black; font-family: monospace;" id="sys-time">
            00:00:00
          </div>
          <div style="color: rgba(255,255,255,0.8); font-size: 12px; text-shadow: 1px 1px 2px black;" id="gps-coords">
            4.0511°N, 9.7085°E
          </div>
        </div>

        <!-- Alerte de détection IA -->
        <div id="ai-alert" style="display: none; position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); padding: 12px 24px; border-radius: 8px; border: 1px solid var(--color-danger); color: white; text-align: center; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);">
          <div style="font-weight: bold; color: #FCA5A5; margin-bottom: 4px;">DÉTECTION IA</div>
          <div style="font-size: 14px;">Mildiou (87%)</div>
        </div>
      </div>

      <!-- Barre d'état des capteurs -->
      <div class="card" style="display: flex; justify-content: space-between; margin-bottom: 24px; padding: 16px 24px;">
        <div style="display: flex; gap: 32px;">
          <div style="display: flex; align-items: center; gap: 8px;" title="Sélectionner la parcelle">
            <i data-lucide="map-pin" style="color: var(--color-primary);"></i>
            <select style="border: none; background: transparent; font-weight: 500; font-size: 16px; outline: none; cursor: pointer;">
              <option>Parcelle Nord (Maïs)</option>
              <option>Parcelle Sud (Tomate)</option>
            </select>
          </div>
        </div>
        
        <div style="display: flex; gap: 24px; color: var(--color-neutral-700);">
          <div style="display: flex; align-items: center; gap: 8px;" title="Batterie">
            <i data-lucide="battery" style="color: var(--color-success);"></i> <span id="status-battery">87%</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;" title="GPS">
            <i data-lucide="navigation"></i> <span id="status-gps">12 Sat</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;" title="Connexion">
            <i data-lucide="wifi" style="color: var(--color-primary);"></i> <span id="status-signal">Excellent</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;" title="Température">
            <i data-lucide="thermometer"></i> <span id="status-temp">28°C</span>
          </div>
        </div>
      </div>

      <!-- Contrôles Principaux -->
      <div class="grid grid-cols-3 gap-lg">
        
        <!-- Actions de vol -->
        <div class="card" style="display: flex; flex-direction: column; gap: 16px; justify-content: center;">
          <button id="btn-takeoff" class="btn btn-primary" style="width: 100%; height: 48px;">
            <i data-lucide="plane-takeoff"></i> Décollage
          </button>
          <button id="btn-land" class="btn btn-secondary" style="width: 100%; height: 48px;">
            <i data-lucide="plane-landing"></i> Atterrissage
          </button>
          <button id="btn-rth" class="btn btn-danger" style="width: 100%; height: 48px;">
            <i data-lucide="home"></i> Return To Home
          </button>
        </div>

        <!-- Joysticks (Simulation) -->
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 24px;">
          <div style="text-align: center; color: var(--color-neutral-400);">
            <div style="display: flex; gap: 48px;">
              <!-- Left Joystick (Alt/Yaw) -->
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="width: 120px; height: 120px; border-radius: 50%; border: 2px dashed var(--color-neutral-200); position: relative; background: var(--color-neutral-50);">
                  <div id="joy-left" style="width: 40px; height: 40px; background: var(--color-primary-light); border-radius: 50%; position: absolute; top: 40px; left: 40px; box-shadow: var(--shadow-sm); cursor: grab;"></div>
                </div>
                <span class="text-micro" style="margin-top: 8px;">Alt / Yaw</span>
              </div>
              
              <!-- Right Joystick (Pitch/Roll) -->
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="width: 120px; height: 120px; border-radius: 50%; border: 2px dashed var(--color-neutral-200); position: relative; background: var(--color-neutral-50);">
                  <div id="joy-right" style="width: 40px; height: 40px; background: var(--color-primary-light); border-radius: 50%; position: absolute; top: 40px; left: 40px; box-shadow: var(--shadow-sm); cursor: grab;"></div>
                </div>
                <span class="text-micro" style="margin-top: 8px;">Pitch / Roll</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Caméra / IA -->
        <div class="card" style="display: flex; flex-direction: column; gap: 16px; justify-content: center;">
          <button id="btn-photo" class="btn btn-primary" style="width: 100%; height: 56px; background: var(--color-neutral-900);">
            <i data-lucide="camera" style="width: 24px; height: 24px;"></i> Prendre Photo
          </button>
          <button id="btn-record" class="btn btn-secondary" style="width: 100%; height: 48px; color: var(--color-danger); border-color: var(--color-danger);">
            <i data-lucide="circle" style="fill: var(--color-danger);"></i> Enregistrer Vidéo
          </button>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px;">
            <span style="font-size: 14px; font-weight: 500;">IA temps réel</span>
            <label style="position: relative; display: inline-block; width: 44px; height: 24px;">
              <input type="checkbox" id="toggle-ia" style="opacity: 0; width: 0; height: 0;">
              <span style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: var(--color-neutral-200); transition: .4s; border-radius: 24px;"></span>
              <span id="toggle-ia-slider" style="position: absolute; content: ''; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%;"></span>
            </label>
          </div>
        </div>

      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/live-feed');
  initLiveFeedInteractions();
}

function initLiveFeedInteractions() {
  // Horloge
  setInterval(() => {
    const el = document.getElementById('sys-time');
    if (el) el.textContent = new Date().toLocaleTimeString('fr-FR');
  }, 1000);

  // Toggle IA
  const toggleIA = document.getElementById('toggle-ia');
  const slider = document.getElementById('toggle-ia-slider');
  const aiAlert = document.getElementById('ai-alert');
  
  if (toggleIA) {
    toggleIA.addEventListener('change', (e) => {
      if (e.target.checked) {
        slider.style.transform = 'translateX(20px)';
        slider.parentElement.style.backgroundColor = 'var(--color-primary)';
        // Simulation IA qui détecte aléatoirement qqch
        setTimeout(() => {
          if (toggleIA.checked && aiAlert) aiAlert.style.display = 'block';
        }, 3000);
      } else {
        slider.style.transform = 'translateX(0)';
        slider.parentElement.style.backgroundColor = 'var(--color-neutral-200)';
        if (aiAlert) aiAlert.style.display = 'none';
      }
    });
  }

  // Buttons drone simulés
  const btnTakeoff = document.getElementById('btn-takeoff');
  const flightStatus = document.getElementById('flight-status');
  const telemtryAlt = document.getElementById('telemtry-alt');
  const telemtrySpeed = document.getElementById('telemtry-speed');
  
  let isFlying = false;

  if (btnTakeoff) {
    btnTakeoff.onclick = () => {
      droneApi.takeoff().catch(e => console.log('Simulation décollage.'));
      isFlying = true;
      if (flightStatus) {
        flightStatus.innerHTML = '🟢 En vol';
        flightStatus.style.background = 'rgba(34, 197, 94, 0.2)';
        flightStatus.style.borderColor = 'var(--color-success)';
      }
      if (telemtryAlt) telemtryAlt.textContent = '2.5';
    };
  }

  document.getElementById('btn-land')?.addEventListener('click', () => {
    droneApi.land().catch(e => console.log('Simulation atterrissage.'));
    isFlying = false;
    if (flightStatus) {
      flightStatus.innerHTML = '🔴 Au sol';
      flightStatus.style.background = 'rgba(0,0,0,0.6)';
      flightStatus.style.borderColor = 'rgba(255,255,255,0.2)';
    }
    if (telemtryAlt) telemtryAlt.textContent = '0.0';
    if (telemtrySpeed) telemtrySpeed.textContent = '0.0';
  });

  document.getElementById('btn-rth')?.addEventListener('click', () => {
    alert('Return To Home activé. Le drone revient au point de départ.');
    droneApi.rth().catch(e => console.log('Simulation RTH.'));
  });

  document.getElementById('btn-photo')?.addEventListener('click', () => {
    // Flash effect
    const videoStream = document.getElementById('video-stream');
    const flash = document.createElement('div');
    flash.style.cssText = 'position: absolute; top:0; left:0; right:0; bottom:0; background: white; z-index: 100; opacity: 1; transition: opacity 0.5s;';
    videoStream.appendChild(flash);
    setTimeout(() => flash.style.opacity = '0', 50);
    setTimeout(() => flash.remove(), 550);
    
    droneApi.takePhoto().catch(e => console.log('Simulation photo.'));
  });
  
  let isRecording = false;
  const btnRecord = document.getElementById('btn-record');
  if (btnRecord) {
    btnRecord.addEventListener('click', () => {
      isRecording = !isRecording;
      if (isRecording) {
        btnRecord.innerHTML = '<i data-lucide="square" style="fill: var(--color-danger);"></i> Stop Vidéo';
        // Pulse animation
        btnRecord.style.animation = 'pulse 2s infinite';
      } else {
        btnRecord.innerHTML = '<i data-lucide="circle" style="fill: var(--color-danger);"></i> Enregistrer Vidéo';
        btnRecord.style.animation = 'none';
      }
      if (window.lucide) window.lucide.createIcons();
      droneApi.toggleRecording(isRecording).catch(e => console.log('Simulation record.'));
    });
  }
}

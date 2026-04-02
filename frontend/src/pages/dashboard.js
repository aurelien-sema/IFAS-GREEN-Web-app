import { renderLayout } from '../components/layout.js';
import { api } from '../utils/api.js';

export function renderDashboard(container) {
  // get user
  const userStr = localStorage.getItem('green_user');
  const user = userStr ? JSON.parse(userStr) : { prenom: 'Utilisateur' };
  
  const content = `
    <div style="max-width: 1200px; margin: 0 auto; width: 100%;">
      <!-- Header -->
      <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="margin-bottom: 8px;" id="user-greeting">Bonjour, ${user.prenom}! 👋</h2>
          <p style="color: var(--color-neutral-500); cursor:pointer;" onclick="location.hash='/weather'">
            Dernière activité: Aujourd'hui | <span id="dash-weather">☀️ Chargement météo...</span>
          </p>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-4 gap-md" style="margin-bottom: 32px;">
        ${createKpiCard('12', 'Scans', 'scan', '2', 'positive')}
        ${createKpiCard('45', 'Rapports', 'file-text', '3', 'positive')}
        ${createKpiCard('5', 'Alertes', 'alert-triangle', '1', 'negative')}
        ${createKpiCard('892', 'Hectares', 'maximize', '', 'neutral')}
      </div>

      <div class="grid grid-cols-2 gap-md" style="margin-bottom: 32px;">
        <!-- Chart placeholder 1 -->
        <div class="card" style="height: 300px; display: flex; flex-direction: column;">
          <h3 style="margin-bottom: 16px; font-size: 16px;">📈 ÉVOLUTION</h3>
          <div style="flex: 1; background: var(--color-neutral-100); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--color-neutral-400);">
            <i data-lucide="bar-chart-2" style="width: 48px; height: 48px;"></i>
          </div>
        </div>

        <!-- Chart placeholder 2 -->
        <div class="card" style="height: 300px; display: flex; flex-direction: column;">
          <h3 style="margin-bottom: 16px; font-size: 16px;">🥧 RÉPARTITION</h3>
          <div style="flex: 1; background: var(--color-neutral-100); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--color-neutral-400);">
            <div style="width: 150px; height: 150px; border-radius: 50%; border: 20px solid var(--color-primary); border-top-color: var(--color-danger); border-right-color: var(--color-warning);"></div>
          </div>
        </div>
      </div>

      <!-- Alertes Récentes -->
      <div class="card" style="margin-bottom: 32px;">
        <h3 style="margin-bottom: 16px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
          <i data-lucide="alert-triangle" style="color: var(--color-warning);"></i> ALERTES RÉCENTES
        </h3>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${createAlertRow('Maladie détectée - Parcelle Nord', 'Il y a 2 heures', 'danger')}
          ${createAlertRow('Batterie drone faible - 15%', 'Il y a 3 heures', 'warning')}
          ${createAlertRow('Rapport prêt - Parcelle Sud', 'Hier', 'success')}
        </div>
      </div>
    </div>
  `;

  container.innerHTML = renderLayout(content, '/dashboard');
  
  // Appeler l'API pour remplacer le placeholder météo
  api.getWeather().then(d => {
    let emoji = '☀️';
    if(d.condition.toLowerCase().includes('pluie')) emoji = '🌧️';
    else if(d.condition.toLowerCase().includes('nuage')) emoji = '☁️';
    document.getElementById('dash-weather').innerHTML = `${emoji} ${Math.round(d.temperature)}°C à ${d.place}`;
  }).catch(() => {
    document.getElementById('dash-weather').innerHTML = `Météo indisponible`;
  });
}

function createKpiCard(value, label, icon, change, changeType) {
  let changeHtml = '';
  if (change) {
    const isPositive = changeType === 'positive';
    const isNegative = changeType === 'negative';
    const color = isPositive ? 'var(--color-success)' : (isNegative ? 'var(--color-danger)' : 'var(--color-neutral-500)');
    const arrow = isPositive ? '↗' : (isNegative ? '↘' : '→');
    changeHtml = `<div class="badge" style="background: ${isPositive ? '#DCFCE7' : '#FEE2E2'}; color: ${color}; margin-top: 8px;">${arrow} ${change}</div>`;
  }

  return `
    <div class="card card-interactive">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
          <div style="font-size: 32px; font-weight: bold; color: var(--color-primary-dark);">${value}</div>
          <div style="color: var(--color-neutral-500); font-size: 14px;">${label}</div>
          ${changeHtml}
        </div>
        <div style="width: 40px; height: 40px; border-radius: 10px; background: var(--color-primary-light); display: flex; align-items: center; justify-content: center;">
          <i data-lucide="${icon}" style="color: var(--color-primary-dark);"></i>
        </div>
      </div>
    </div>
  `;
}

function createAlertRow(msg, time, type) {
  let iconColor = 'var(--color-neutral-400)';
  let icon = 'info';
  
  if (type === 'danger') { iconColor = 'var(--color-danger)'; icon = 'x-circle'; }
  if (type === 'warning') { iconColor = 'var(--color-warning)'; icon = 'alert-triangle'; }
  if (type === 'success') { iconColor = 'var(--color-success)'; icon = 'check-circle'; }

  return `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid var(--color-neutral-200); border-radius: 8px; transition: background 0.2s; cursor: pointer;" onmouseover="this.style.background='var(--color-neutral-50)'" onmouseout="this.style.background='white'">
      <div style="display: flex; align-items: center; gap: 12px;">
        <i data-lucide="${icon}" style="color: ${iconColor};"></i>
        <span style="font-weight: 500;">${msg}</span>
      </div>
      <div style="color: var(--color-neutral-400); font-size: 12px;">${time}</div>
    </div>
  `;
}

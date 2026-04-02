export function renderLayout(contentHTML, activePath = '/') {
  const isMobile = window.innerWidth <= 768;
  
  return `
    <!-- Top Header pour Mobile -->
    <header class="mobile-header" style="display: ${isMobile ? 'flex' : 'none'}; padding: 16px; background: white; box-shadow: var(--shadow-sm); justify-content: space-between; align-items: center; width: 100%;">
      <div style="font-family: var(--font-heading); font-weight: bold; color: var(--color-primary-dark); font-size: 20px;">
        <i data-lucide="leaf" style="color: var(--color-primary);"></i> GREEN
      </div>
      <i data-lucide="menu" id="mobile-menu-btn"></i>
    </header>

    <!-- Sidebar Desktop -->
    <aside class="sidebar" style="display: ${isMobile ? 'none' : 'flex'}; width: 260px; background: white; height: 100vh; flex-direction: column; box-shadow: var(--shadow-sm); position: sticky; top: 0;">
      <div class="sidebar-header" style="padding: 24px;">
        <h1 style="font-size: 24px; color: var(--color-primary-dark); display: flex; align-items: center; gap: 8px;">
          <i data-lucide="leaf" style="color: var(--color-primary);"></i> GREEN
        </h1>
      </div>
      
      <nav class="sidebar-nav" style="flex: 1; padding: 0 16px;">
        ${createNavLink('#/dashboard', 'layout-dashboard', 'Tableau de bord', activePath)}
        ${createNavLink('#/weather', 'cloud-sun', 'Météo', activePath)}
        ${createNavLink('#/map', 'map', 'Carte du Champ', activePath)}
        ${createNavLink('#/live-feed', 'video', 'Flux Drone', activePath)}
        ${createNavLink('#/chat', 'message-square', 'Green Bot', activePath)}
        ${createNavLink('#/parcelles', 'map-pin', 'Mes Parcelles', activePath)}
        ${createNavLink('#/history', 'history', 'Historique', activePath)}
      </nav>

      <div class="sidebar-footer" style="padding: 16px;">
        ${createNavLink('#/profile', 'user', 'Mon Profil', activePath)}
        ${createNavLink('#/settings', 'settings', 'Paramètres', activePath)}
        ${createNavLink('#/login', 'log-out', 'Déconnexion', activePath, true)}
      </div>
    </aside>

    <!-- Main Content -->
    <main style="flex: 1; background: var(--color-neutral-50); height: 100vh; overflow-y: auto;">
      ${contentHTML}
    </main>
    
    <!-- Bottom Nav Mobile -->
    <nav class="bottom-nav" style="display: ${isMobile ? 'flex' : 'none'}; position: fixed; bottom: 0; width: 100%; height: 64px; background: white; box-shadow: 0 -2px 10px rgba(0,0,0,0.05); justify-content: space-around; align-items: center; z-index: 1000;">
      ${createMobileNavLink('#/dashboard', 'layout-dashboard', activePath)}
      ${createMobileNavLink('#/live-feed', 'video', activePath)}
      ${createMobileNavLink('#/chat', 'message-circle', activePath)}
      ${createMobileNavLink('#/map', 'map', activePath)}
      ${createMobileNavLink('#/settings', 'user', activePath)}
    </nav>
  `;
}

function createNavLink(href, icon, text, activePath, isDanger = false) {
  const isActive = href === `#${activePath}`;
  const color = isDanger ? 'var(--color-danger)' : (isActive ? 'var(--color-primary-dark)' : 'var(--color-neutral-700)');
  const bg = isActive ? 'var(--color-primary-light)' : 'transparent';
  const border = isActive ? '3px solid var(--color-primary)' : '3px solid transparent';
  
  return `
    <a href="${href}" style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; text-decoration: none; border-left: ${border}; background: ${bg}; color: ${color}; border-radius: 0 8px 8px 0; margin-bottom: 4px; font-weight: 500;">
      <i data-lucide="${icon}" style="width: 20px; height: 20px;"></i>
      ${text}
    </a>
  `;
}

function createMobileNavLink(href, icon, activePath) {
  const isActive = href === `#${activePath}`;
  const color = isActive ? 'var(--color-primary)' : 'var(--color-neutral-500)';
  
  return `
    <a href="${href}" style="text-decoration: none; color: ${color}; padding: 8px;">
      <i data-lucide="${icon}" style="width: 24px; height: 24px;"></i>
    </a>
  `;
}

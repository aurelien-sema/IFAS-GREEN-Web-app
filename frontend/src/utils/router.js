/**
 * Simple Hash Router for Vanilla JS SPA
 */

// Import all pages
import { renderLogin } from '../pages/login.js';
import { renderRegister } from '../pages/register.js';
import { renderDashboard } from '../pages/dashboard.js';
import { renderLiveFeed } from '../pages/live-feed.js';
import { renderHeatmap } from '../pages/heatmap.js';
import { renderHistory } from '../pages/history.js';
import { renderChatbot } from '../pages/chatbot.js';
import { renderSettings } from '../pages/settings.js';
import { renderParcelles } from '../pages/parcelles.js';

import { renderProfile } from '../pages/profile.js';
import { renderWeather } from '../pages/weather.js';

// import { renderReport } from '../pages/report.js';
// import { renderMarketplace } from '../pages/marketplace.js';
// import { renderProductDetail } from '../pages/product-detail.js';
// import { renderRecommendations } from '../pages/recommendations.js';

const routes = {
  '/': renderDashboard,
  '/login': renderLogin,
  '/register': renderRegister,
  '/dashboard': renderDashboard,
  '/live-feed': renderLiveFeed,
  '/map': renderHeatmap,
  '/history': renderHistory,
  '/chat': renderChatbot,
  '/settings': renderSettings,
  '/parcelles': renderParcelles,
  '/profile': renderProfile,
  '/weather': renderWeather,
  // '/report': renderReport,
  // '/marketplace': renderMarketplace,
  // '/product': renderProductDetail,
  // '/recommendations': renderRecommendations,
};

export function initRouter() {
  const container = document.getElementById('app');

  const router = () => {
    // Current hash (remove #)
    let hash = window.location.hash.slice(1) || '/';
    
    // Check if route exists
    const routeHandler = routes[hash];
    
    if (routeHandler) {
      // Afficher le loader
      const loader = document.createElement('div');
      loader.className = 'page-loader';
      loader.innerHTML = `
        <i data-lucide="leaf" class="loader-leaf"></i>
        <h3 style="margin-top: 16px; font-family: var(--font-heading); color: var(--color-primary-dark);">Chargement...</h3>
      `;
      document.body.appendChild(loader);
      if (window.lucide) window.lucide.createIcons();

      // Rendu de la nouvelle vue après un court délai pour voir l'animation
      setTimeout(() => {
        container.innerHTML = ''; // Clear current view
        routeHandler(container); // Render new view
        
        // Re-initialize icons for newly added elements
        if (window.lucide) {
          window.lucide.createIcons();
        }

        // Cacher puis retirer le loader
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
      }, 400); // 400ms d'animation
    } else {
      // 404
      container.innerHTML = `
        <div class="flex-col items-center justify-center h-full w-full">
          <h2>Page non trouvée</h2>
          <p>La page ${hash} n'existe pas.</p>
          <a href="#/" class="btn btn-primary mt-4">Retour à l'accueil</a>
        </div>
      `;
    }
  };

  // Listen to hash changes
  window.addEventListener('hashchange', router);

  // Initial load
  router();
}

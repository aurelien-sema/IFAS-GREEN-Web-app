import './styles/index.css';
import './styles/dark.css';
import { createIcons, icons } from 'lucide';
import { initRouter } from './utils/router.js';

// Application main entry point
document.addEventListener('DOMContentLoaded', () => {
  // Initialize icons
  createIcons({ icons });

  // Protect routes
  const token = localStorage.getItem('green_jwt');
  const hash = window.location.hash;
  if (!token && !hash.includes('/login') && !hash.includes('/register')) {
    window.location.hash = '/login';
    return;
  }

  // Initialize router
  initRouter();
  
  console.log('GREEN App initialized');
});

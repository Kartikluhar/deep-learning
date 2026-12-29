/**
 * MLForge Main Application Bootstrapper
 * Coordinates initialization across storage, UI, search, calculators, and routing.
 */

window.MLForge = window.MLForge || {};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize UI (theme, toasts, bookmarks badge)
  if (MLForge.ui) {
    MLForge.ui.init();
  }

  // 2. Initialize Omnisearch index and modal
  if (MLForge.search) {
    MLForge.search.init();
  }

  // 3. Initialize Hash Router & Page Renderer
  if (MLForge.router) {
    MLForge.router.init();
  }

  // 3b. Initialize DSA Module
  if (MLForge.dsa) {
    if (MLForge.dsa.router) MLForge.dsa.router.init();
    if (MLForge.dsa.app) MLForge.dsa.app.init();
  }

  // 3c. Initialize Git & GitHub Module
  if (MLForge.git) {
    if (MLForge.git.router) MLForge.git.router.init();
    if (MLForge.git.app) MLForge.git.app.init();
  }

  // 3d. Initialize System Design Module
  if (MLForge.sysdesign) {
    if (MLForge.sysdesign.router) MLForge.sysdesign.router.init();
    if (MLForge.sysdesign.app) MLForge.sysdesign.app.init();
  }

  // 3e. Initialize SQL Module
  if (MLForge.sql) {
    if (MLForge.sql.router) MLForge.sql.router.init();
    if (MLForge.sql.app) MLForge.sql.app.init();
  }

  // 3f. Initialize Cloud & DevOps Module
  if (MLForge.devops) {
    if (MLForge.devops.router) MLForge.devops.router.init();
    if (MLForge.devops.app) MLForge.devops.app.init();
  }

  // 3g. Initialize Data Science & Data Engineering Module
  if (MLForge.dsde) {
    if (MLForge.dsde.router) MLForge.dsde.router.init();
    if (MLForge.dsde.app) MLForge.dsde.app.init();
  }

  // 3h. Initialize FastAPI Backend Engineering Module
  if (MLForge.fastapi) {
    if (MLForge.fastapi.router) MLForge.fastapi.router.init();
    if (MLForge.fastapi.app) MLForge.fastapi.app.init();
  }

  // 3i. Initialize Machine Learning & Deep Learning Module
  if (MLForge.ml) {
    if (MLForge.ml.router) MLForge.ml.router.init();
    if (MLForge.ml.app) MLForge.ml.app.init();
  }

  // 3i-b. Initialize AI & Generative AI Module
  if (MLForge.genai) {
    if (MLForge.genai.router) MLForge.genai.router.init();
    if (MLForge.genai.app) MLForge.genai.app.init();
  }

  // 3j. Initialize Aptitude Learning Platform Module
  if (MLForge.aptitude) {
    if (MLForge.aptitude.router) MLForge.aptitude.router.init();
    if (MLForge.aptitude.app) MLForge.aptitude.app.init();
  }

  // 4. Bind Global Top-Bar & Sidebar Event Listeners
  const sidebarCollapseBtn = document.getElementById('sidebar-collapse-btn');
  if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener('click', () => {
      MLForge.ui.toggleSidebar();
    });
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      MLForge.ui.toggleMobileMenu();
    });
  }

  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', () => {
      MLForge.ui.closeMobileMenu();
    });
  }

  const mobileBottomSearchBtn = document.getElementById('mobile-bottom-search-btn');
  if (mobileBottomSearchBtn) {
    mobileBottomSearchBtn.addEventListener('click', () => {
      if (MLForge.search) MLForge.search.open();
    });
  }

  // Close mobile sidebar whenever any navigation item is tapped
  document.querySelectorAll('.sidebar .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      MLForge.ui.closeMobileMenu();
    });
  });

  const sidebarOverlay = document.getElementById('sidebar-overlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
      MLForge.ui.closeMobileMenu();
    });
  }

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      MLForge.ui.toggleTheme();
    });
  }

  const bookmarkNavBtn = document.getElementById('bookmark-nav-btn');
  if (bookmarkNavBtn) {
    bookmarkNavBtn.addEventListener('click', () => {
      window.location.hash = '#bookmarks';
    });
  }

  // Quick keyboard shortcuts (e.g. G D -> dashboard, G A -> DSA dashboard)
  let lastKey = '';
  let lastKeyTime = 0;
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const now = Date.now();
    const key = e.key.toLowerCase();

    if (lastKey === 'g' && (now - lastKeyTime < 800)) {
      if (key === 'd') {
        window.location.hash = '#dashboard';
      } else if (key === 'm') {
        window.location.hash = '#ml/dashboard';
      } else if (key === 'i') {
        window.location.hash = '#genai/dashboard';
      } else if (key === 'a') {
        window.location.hash = '#dsa/dashboard';
      } else if (key === 'b') {
        window.location.hash = '#dsa/problem-bank';
      } else if (key === 'g') {
        window.location.hash = '#git/dashboard';
      } else if (key === 'k') {
        window.location.hash = '#git/commands';
      } else if (key === 'q') {
        window.location.hash = '#aptitude/dashboard';
      }
      lastKey = '';
    } else {
      lastKey = key;
      lastKeyTime = now;
    }
  });

  console.log("⚡ MLForge initialized successfully.");
});

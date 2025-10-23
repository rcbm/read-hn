// Theme Manager - Handles dark mode with user preferences
(function() {
  'use strict';
  
  // Theme configuration
  const THEME_KEY = 'theme-preference';
  const DARK_MODE_CLASS = 'dark-mode';
  const DEFAULT_THEME = 'dark'; // Set dark as default
  
  // Get stored theme or use default
  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
    } catch (e) {
      console.warn('localStorage not available, using default theme');
      return DEFAULT_THEME;
    }
  }
  
  // Store theme preference
  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      console.warn('Could not store theme preference');
    }
  }
  
  // Apply theme to document
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add(DARK_MODE_CLASS);
    } else {
      document.body.classList.remove(DARK_MODE_CLASS);
    }
    updateToggleButton(theme);
  }
  
  // Update toggle button text/icon
  function updateToggleButton(theme) {
    const button = document.getElementById('theme-toggle');
    if (button) {
      if (theme === 'dark') {
        button.innerHTML = '<span class="theme-toggle-icon">☀️</span>Light Mode';
        button.setAttribute('aria-label', 'Switch to light mode');
      } else {
        button.innerHTML = '<span class="theme-toggle-icon">🌙</span>Dark Mode';
        button.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
  }
  
  // Toggle between themes
  function toggleTheme() {
    const currentTheme = getStoredTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    storeTheme(newTheme);
    applyTheme(newTheme);
  }
  
  // Initialize theme on page load (before DOM ready for no flash)
  function initTheme() {
    const theme = getStoredTheme();
    applyTheme(theme);
  }
  
  // Initialize immediately to prevent flash
  initTheme();
  
  // Setup toggle button when DOM is ready
  function setupToggleButton() {
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.addEventListener('click', toggleTheme);
      const currentTheme = getStoredTheme();
      updateToggleButton(currentTheme);
    }
  }
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupToggleButton);
  } else {
    setupToggleButton();
  }
  
  // Expose API for external use if needed
  window.ThemeManager = {
    toggle: toggleTheme,
    get: getStoredTheme,
    set: function(theme) {
      storeTheme(theme);
      applyTheme(theme);
    }
  };
})();


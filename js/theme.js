const THEME_KEY = 'sitta-theme';

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  const html = document.documentElement;
  
  if (theme === 'dark') {
    html.classList.add('dark');
    localStorage.setItem(THEME_KEY, 'dark');
  } else {
    html.classList.remove('dark');
    localStorage.setItem(THEME_KEY, 'light');
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.contains('dark');
  
  applyTheme(isDark ? 'light' : 'dark');
  updateThemeButton();
}

function updateThemeButton() {
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const isDark = document.documentElement.classList.contains('dark');
    themeBtn.innerHTML = isDark 
      ? '☀️' 
      : '🌙';
  }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);

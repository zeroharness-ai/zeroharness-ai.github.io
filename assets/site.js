(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('zh_theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }
  const themeBtn = document.getElementById('themeToggle');
  const syncLabel = () => {
    if (!themeBtn) return;
    const cur = root.getAttribute('data-theme') || 'dark';
    themeBtn.textContent = 'Theme: ' + (cur === 'dark' ? 'Dark' : 'Light');
  };
  syncLabel();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('zh_theme', next);
      syncLabel();
    });
  }
})();

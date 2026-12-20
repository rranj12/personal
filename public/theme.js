(() => {
  const root = document.documentElement;
  try {
    if (sessionStorage.getItem('theme') === 'dark') root.dataset.theme = 'dark';
  } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    function updateLabel() {
      const label = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    updateLabel();
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      updateLabel();
      try { sessionStorage.setItem('theme', next); } catch {}
    });
  });
})();

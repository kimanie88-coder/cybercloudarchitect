// Light/Dark toggle with localStorage
(function(){
  const KEY = 'pref-theme';
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const apply = (mode) => {
    root.dataset.theme = mode;
    localStorage.setItem(KEY, mode);
    if(mode === 'light'){
      root.style.setProperty('--bg', '#f7f9fc');
      root.style.setProperty('--surface', '#ffffff');
      root.style.setProperty('--text', '#1c2333');
    } else {
      root.style.setProperty('--bg', '#0f1221');
      root.style.setProperty('--surface', '#151933');
      root.style.setProperty('--text', '#e6e9ef');
    }
  };

  const saved = localStorage.getItem(KEY);
  if(saved) apply(saved);

  btn?.addEventListener('click', () => {
    const next = (localStorage.getItem(KEY) === 'light') ? 'dark' : 'light';
    apply(next);
  });

  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
})();
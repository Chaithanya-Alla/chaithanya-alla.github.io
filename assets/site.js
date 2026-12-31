{
  const root = document.documentElement;
  const button = document.querySelector('.theme');
  button?.addEventListener('click', () => {
    const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = now === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });
  // Subtabs. Without JavaScript every panel is simply shown.
  for (const list of document.querySelectorAll('[role=tablist]')) {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const show = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      }
      if (focus) tab.focus();
    };
    const fromHash = () => tabs.find((t) => '#' + t.dataset.id === location.hash);
    for (const [i, t] of tabs.entries()) {
      t.addEventListener('click', () => { show(t); if (!window.PREVIEW) history.replaceState(null, '', '#' + t.dataset.id); });
      t.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); show(tabs[(i + step + tabs.length) % tabs.length], true); }
      });
    }
    list.hidden = false;
    show(fromHash() || tabs[0]);
    addEventListener('hashchange', () => { const t = fromHash(); if (t) show(t); });
  }
}

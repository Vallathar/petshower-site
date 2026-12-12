const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const opened = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!opened));
    menuButton.setAttribute('aria-label', opened ? 'Abrir menu' : 'Fechar menu');
    nav.classList.toggle('is-open', !opened);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      nav.classList.remove('is-open');
    }
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const themeButtons = document.querySelectorAll('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButtons.forEach(button => {
    const label = dark ? 'Modo claro' : 'Modo escuro';
    button.setAttribute('aria-label', `Ativar ${label.toLowerCase()}`);
    button.setAttribute('title', `Ativar ${label.toLowerCase()}`);
    const visibleLabel = button.querySelector('.theme-toggle-label');
    if (visibleLabel) visibleLabel.textContent = label;
  });
  if (themeColor) themeColor.setAttribute('content', dark ? '#10221f' : '#f4f0e8');
  if (persist) {
    try { localStorage.setItem('petshower-theme', theme); } catch { /* armazenamento indisponível */ }
  }
}

applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });
});

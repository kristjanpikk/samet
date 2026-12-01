const menu = document.querySelector('#site-nav');
const menuButton = document.querySelector('#menu-button');
const languageSwitcher = document.querySelector('#language-switcher');
const languageButton = languageSwitcher.querySelector('summary');
const desktop = window.matchMedia('(min-width: 64rem)');

function setMenuOpen(open) {
  menu.toggleAttribute('data-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenuOpen(!menu.hasAttribute('data-open'));
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

languageSwitcher.addEventListener('toggle', () => {
  if (languageSwitcher.open) setMenuOpen(false);
});

document.addEventListener('click', (event) => {
  if (!languageSwitcher.contains(event.target)) languageSwitcher.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  if (languageSwitcher.open) {
    languageSwitcher.open = false;
    languageButton.focus();
  } else if (menu.hasAttribute('data-open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

desktop.addEventListener('change', () => setMenuOpen(false));

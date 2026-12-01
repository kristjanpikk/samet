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

const constructionVideo = document.querySelector('#ehitus-video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateConstructionPlayback() {
  if (reducedMotion.matches) {
    constructionVideo.pause();
    return;
  }

  // The poster stays visible if the browser blocks autoplay.
  constructionVideo.play().catch(() => {});
}

reducedMotion.addEventListener('change', updateConstructionPlayback);
updateConstructionPlayback();

const newsTrack = document.querySelector('#news-track');
const newsControls = document.querySelector('#news-controls');
const newsStatus = document.querySelector('#news-status');
const newsCards = [...newsTrack.querySelectorAll('.news-card')];
const newsSelectors = newsCards.map((card) => card.querySelector('button'));
const [previousNews, nextNews] = newsControls.querySelectorAll('button');
let activeNews = 0;

function selectNews(index, { scroll = true } = {}) {
  if (index < 0 || index >= newsCards.length) return;

  newsCards[activeNews].removeAttribute('data-featured');
  newsSelectors[activeNews].setAttribute('aria-pressed', 'false');
  activeNews = index;
  const card = newsCards[activeNews];
  card.setAttribute('data-featured', '');
  newsSelectors[activeNews].setAttribute('aria-pressed', 'true');
  previousNews.setAttribute('aria-disabled', String(activeNews === 0));
  nextNews.setAttribute('aria-disabled', String(activeNews === newsCards.length - 1));
  if (!scroll) return;

  newsStatus.textContent = card.querySelector('h3').textContent.trim();

  // Every card before the selection settles at the compact width.
  const compactWidth = parseFloat(getComputedStyle(card).minWidth);
  const gap = parseFloat(getComputedStyle(newsTrack).columnGap);
  const previousCardPeek = Math.min(newsTrack.clientWidth * 0.07, 96);
  newsTrack.scrollTo({
    left: Math.max(0, index * (compactWidth + gap) - previousCardPeek),
    behavior: reducedMotion.matches ? 'instant' : 'smooth',
  });
}

newsSelectors.forEach((button, index) => {
  button.hidden = false;
  button.addEventListener('click', () => selectNews(index));
});

// React to pointer movement so resizing cards cannot change the selection by itself.
newsTrack.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;

  const index = newsCards.indexOf(event.target.closest('.news-card'));
  if (index !== activeNews) selectNews(index, { scroll: false });
});

previousNews.addEventListener('click', () => selectNews(activeNews - 1));
nextNews.addEventListener('click', () => selectNews(activeNews + 1));
newsTrack.setAttribute('data-ready', '');
newsControls.hidden = false;

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

const paletteButtons = document.querySelectorAll('[data-palette-choice]');
let savedPalette = 'cherry';
try {
  savedPalette = localStorage.getItem('lavanya-portfolio-palette') || 'cherry';
} catch {}
const initialPalette = savedPalette === 'moonlit' ? 'moonlit' : 'cherry';
document.body.dataset.palette = initialPalette;

function setPalette(palette) {
  const selectedPalette = palette === 'moonlit' ? 'moonlit' : 'cherry';
  document.body.dataset.palette = selectedPalette;
  try {
    localStorage.setItem('lavanya-portfolio-palette', selectedPalette);
  } catch {}
  paletteButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.paletteChoice === selectedPalette));
  });
}

paletteButtons.forEach((button) => {
  button.addEventListener('click', () => setPalette(button.dataset.paletteChoice));
});
setPalette(initialPalette);

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      menuToggle.focus();
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const heroArt = document.querySelector('.hero-art');
if (heroArt && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  heroArt.addEventListener('pointermove', (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty('--pointer-x', `${(x * 8).toFixed(2)}px`);
    heroArt.style.setProperty('--pointer-y', `${(y * 8).toFixed(2)}px`);
    heroArt.style.setProperty('--scene-x', `${(-x * 15).toFixed(2)}px`);
    heroArt.style.setProperty('--scene-y', `${(-y * 11).toFixed(2)}px`);
  });
}

const progressBar = document.querySelector('.scroll-progress span');
const hero = document.querySelector('.hero');
let scrollFrame = 0;
let scrollRange = 1;
let heroFadeRange = 1;

function measureScrollMotion() {
  scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  heroFadeRange = hero ? Math.max(hero.offsetHeight * 0.72, 1) : 1;
  updateScrollMotion();
}

function updateScrollMotion() {
  const pageProgress = Math.min(window.scrollY / scrollRange, 1);
  if (progressBar) progressBar.style.transform = `scaleX(${pageProgress})`;

  if (hero && !reducedMotion) {
    const heroProgress = Math.min(window.scrollY / heroFadeRange, 1);
    hero.style.setProperty('--hero-shift-copy', `${-heroProgress * 16}px`);
    hero.style.setProperty('--hero-shift-art', `${-heroProgress * 24}px`);
    hero.style.setProperty('--hero-copy-opacity', `${1 - heroProgress * 0.18}`);
    hero.style.setProperty('--hero-art-opacity', `${1 - heroProgress * 0.32}`);
  }
  scrollFrame = 0;
}

window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
}, { passive: true });
window.addEventListener('resize', measureScrollMotion, { passive: true });
window.addEventListener('load', measureScrollMotion, { once: true });
document.fonts?.ready.then(measureScrollMotion);
measureScrollMotion();

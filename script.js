const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

try {
  localStorage.removeItem('lavanya-portfolio-palette');
} catch {}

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

/* Promote each project into its own page in the horizontal comic deck. */
const projectWorkPanel = document.querySelector('.work-section');
const projectGridSource = projectWorkPanel?.querySelector('.project-grid');
const projectTrack = document.querySelector('main#top');
const aboutPanel = document.querySelector('.about-section');
if (projectWorkPanel && projectGridSource && projectTrack && aboutPanel) {
  const projectArticles = [...projectGridSource.querySelectorAll('.project-card')];
  const getProjectSlug = (article) => [...article.classList].find((name) => /^project-(stock|stego|chess|habit|budget|music)$/.test(name))?.replace('project-', '') || 'work';
  const projectPages = projectArticles.map((article, index) => {
    const number = String(index + 1).padStart(2, '0');
    const slug = getProjectSlug(article);
    const page = document.createElement('section');
    page.className = 'project-page section-wrap';
    page.id = `project-${slug}`;
    page.setAttribute('aria-labelledby', `project-title-${slug}`);

    const kicker = document.createElement('p');
    kicker.className = 'eyebrow section-kicker project-page-kicker';
    kicker.innerHTML = `<span>${number}</span> Selected work / Project ${number}`;
    const heading = article.querySelector('h3');
    if (heading) heading.id = `project-title-${slug}`;

    const pageNavigation = document.createElement('nav');
    pageNavigation.className = 'project-page-nav';
    pageNavigation.setAttribute('aria-label', `Project ${number} navigation`);
    const previous = document.createElement('a');
    previous.href = index === 0 ? '#work' : `#project-${getProjectSlug(projectArticles[index - 1])}`;
    previous.textContent = '← Previous';
    const count = document.createElement('span');
    count.className = 'project-page-count';
    count.textContent = `${number} / ${String(projectArticles.length).padStart(2, '0')}`;
    const next = document.createElement('a');
    const nextArticle = projectArticles[index + 1];
    next.href = nextArticle ? `#project-${getProjectSlug(nextArticle)}` : '#about';
    next.textContent = index === projectArticles.length - 1 ? 'About →' : 'Next →';

    pageNavigation.append(previous, count, next);
    page.append(kicker, article, pageNavigation);
    return page;
  });

  const projectIndex = document.createElement('nav');
  projectIndex.className = 'project-index-list';
  projectIndex.setAttribute('aria-label', 'Jump to a project');
  projectPages.forEach((page, index) => {
    const link = document.createElement('a');
    link.href = `#${page.id}`;
    const number = document.createElement('span');
    number.className = 'project-index-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('strong');
    title.textContent = projectArticles[index].querySelector('h3')?.textContent || `Project ${index + 1}`;
    const arrow = document.createElement('i');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    link.append(number, title, arrow);
    projectIndex.append(link);
  });
  projectWorkPanel.append(projectIndex);
  projectGridSource.remove();
  projectPages.forEach((page) => projectTrack.insertBefore(page, aboutPanel));
  projectTrack.insertBefore(aboutPanel, projectWorkPanel);
}

/* Keep a clear return-to-opening link at the foot of every comic slide. */
document.querySelectorAll('main#top > section').forEach((slide) => {
  const existingFooterLink = slide.querySelector('.site-footer .back-top');
  if (existingFooterLink) {
    existingFooterLink.textContent = 'Back to start ↑';
    existingFooterLink.classList.add('slide-back-start');
    return;
  }
  const backToStart = document.createElement('a');
  backToStart.className = 'slide-back-start';
  backToStart.href = '#top';
  backToStart.innerHTML = 'Back to start <span aria-hidden="true">↑</span>';
  backToStart.setAttribute('aria-label', 'Back to start');
  slide.append(backToStart);
});

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

projectTrack?.addEventListener('click', (event) => {
  const backLink = event.target.closest('.slide-back-start');
  if (!backLink) return;
  event.preventDefault();
  [...projectTrack.children].forEach((slide) => { slide.scrollTop = 0; });
  projectTrack.scrollTo({ left: 0, top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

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

const chapterSections = document.querySelectorAll('.work-section, .project-page, .about-section, .resume-section, .contact-section');
if ('IntersectionObserver' in window && !reducedMotion) {
  const chapterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('chapter-arrived');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  chapterSections.forEach((section) => chapterObserver.observe(section));
} else {
  chapterSections.forEach((section) => section.classList.add('chapter-arrived'));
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

const projectCards = document.querySelectorAll('.project-card');
if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  projectCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--pointer-tilt-x', `${(x * 1.2).toFixed(2)}deg`);
      card.style.setProperty('--pointer-tilt-y', `${(y * -1.2).toFixed(2)}deg`);
      card.style.setProperty('--preview-x', `${(x * 3).toFixed(2)}px`);
      card.style.setProperty('--preview-y', `${(y * 3).toFixed(2)}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--pointer-tilt-x', '0deg');
      card.style.setProperty('--pointer-tilt-y', '0deg');
      card.style.setProperty('--preview-x', '0px');
      card.style.setProperty('--preview-y', '0px');
    });
  });
}

const pageTrack = document.querySelector('main#top');
let lastPageWheel = 0;

function panelCanScrollVertically(panel, delta) {
  if (!panel || panel.scrollHeight <= panel.clientHeight + 1) return false;
  const scrollThreshold = Math.min(112, Math.round(panel.clientHeight * 0.14));
  return delta > 0
    ? panel.scrollTop + panel.clientHeight < panel.scrollHeight - scrollThreshold
    : panel.scrollTop > scrollThreshold;
}

pageTrack?.addEventListener('wheel', (event) => {
  if (event.ctrlKey) return;
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (Math.abs(delta) < 2) return;

  const panel = event.target.closest('main#top > section');
  if (panelCanScrollVertically(panel, event.deltaY) && Math.abs(event.deltaY) >= Math.abs(event.deltaX)) return;

  event.preventDefault();
  const now = performance.now();
  if (now - lastPageWheel < 560) return;
  const activePage = Math.round(pageTrack.scrollLeft / Math.max(pageTrack.clientWidth, 1));
  const nextPage = Math.max(0, Math.min(activePage + Math.sign(delta), pageTrack.children.length - 1));
  if (nextPage === activePage) return;
  lastPageWheel = now;
  pageTrack.scrollTo({ left: nextPage * pageTrack.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });
}, { passive: false });

pageTrack?.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const activePage = Math.round(pageTrack.scrollLeft / Math.max(pageTrack.clientWidth, 1));
  const nextPage = Math.max(0, Math.min(activePage + (event.key === 'ArrowRight' ? 1 : -1), pageTrack.children.length - 1));
  if (nextPage === activePage) return;
  event.preventDefault();
  pageTrack.scrollTo({ left: nextPage * pageTrack.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });
});

const progressBar = document.querySelector('.scroll-progress span');
const hero = document.querySelector('.hero');
let scrollFrame = 0;
let scrollRange = 1;
let heroFadeRange = 1;

function measureScrollMotion() {
  scrollRange = pageTrack
    ? Math.max(pageTrack.scrollWidth - pageTrack.clientWidth, 1)
    : Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  heroFadeRange = hero ? Math.max((pageTrack ? pageTrack.clientWidth : hero.offsetHeight) * 0.72, 1) : 1;
  updateScrollMotion();
}

function updateScrollMotion() {
  const currentScroll = pageTrack ? pageTrack.scrollLeft : window.scrollY;
  const pageProgress = Math.min(currentScroll / scrollRange, 1);
  if (progressBar) progressBar.style.transform = `scaleX(${pageProgress})`;

  if (hero && !reducedMotion) {
    const heroProgress = Math.min(currentScroll / heroFadeRange, 1);
    hero.style.setProperty('--hero-shift-copy', `${-heroProgress * 16}px`);
    hero.style.setProperty('--hero-shift-art', `${-heroProgress * 24}px`);
    hero.style.setProperty('--hero-copy-opacity', `${1 - heroProgress * 0.18}`);
    hero.style.setProperty('--hero-art-opacity', `${1 - heroProgress * 0.32}`);
  }
  scrollFrame = 0;
}

function scheduleScrollMotion() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
}

window.addEventListener('scroll', scheduleScrollMotion, { passive: true });
pageTrack?.addEventListener('scroll', scheduleScrollMotion, { passive: true });
const sectionNavLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
let navUpdateFrame = 0;

function updateSectionNavigation() {
  if (!pageTrack || !sectionNavLinks.length) return;
  const pageCenter = window.innerWidth / 2;
  const activePage = [...pageTrack.children].reduce((closest, page) => {
    const bounds = page.getBoundingClientRect();
    const closestBounds = closest.getBoundingClientRect();
    return Math.abs(bounds.left + bounds.width / 2 - pageCenter) < Math.abs(closestBounds.left + closestBounds.width / 2 - pageCenter) ? page : closest;
  }, pageTrack.children[0]);
  const activeId = activePage?.classList.contains('project-page') ? 'work' : activePage?.id;
  sectionNavLinks.forEach((link) => {
    if (link.hash.slice(1) === activeId) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

pageTrack?.addEventListener('scroll', () => {
  if (!navUpdateFrame) navUpdateFrame = window.requestAnimationFrame(() => {
    updateSectionNavigation();
    navUpdateFrame = 0;
  });
}, { passive: true });
updateSectionNavigation();
window.addEventListener('resize', measureScrollMotion, { passive: true });
window.addEventListener('load', measureScrollMotion, { once: true });
document.fonts?.ready.then(measureScrollMotion);
measureScrollMotion();

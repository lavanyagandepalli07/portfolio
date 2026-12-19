const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

try {
  localStorage.removeItem('lavanya-portfolio-palette');
} catch {}

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) closeMenu();
  });
}

/* Promote each project into its own section for clearer navigation (keeps vertical scroll). */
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
    page.dataset.index = number;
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

/* A soft ink spotlight follows the pointer on fine-pointer devices. */
if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('pointermove', (event) => {
    document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
  }, { passive: true });
}

/* Progress bar for normal vertical scrolling. */
const progressBar = document.querySelector('.scroll-progress span');
let scrollFrame = 0;

const heroWatermark = document.querySelector('.hero-watermark');

function updateScrollMotion() {
  const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const pageProgress = Math.min(window.scrollY / scrollRange, 1);
  if (progressBar) progressBar.style.transform = `scaleX(${pageProgress})`;
  if (heroWatermark && !reducedMotion) {
    heroWatermark.style.setProperty('--parallax', `${Math.min(window.scrollY * 0.11, 90).toFixed(1)}px`);
  }
  scrollFrame = 0;
}

function scheduleScrollMotion() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
}

window.addEventListener('scroll', scheduleScrollMotion, { passive: true });
window.addEventListener('resize', scheduleScrollMotion, { passive: true });
window.addEventListener('load', updateScrollMotion, { once: true });
updateScrollMotion();

/* Active nav state based on visible section. */
const sectionNavLinks = [...document.querySelectorAll('.site-nav a[href^="#"], .chapter-rail a[href^="#"]')];
const observedSections = [...document.querySelectorAll('#about, #work, #resume, #contact, .project-page')];
if ('IntersectionObserver' in window && sectionNavLinks.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.classList.contains('project-page') ? 'work' : entry.target.id;
      sectionNavLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${activeId}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
  observedSections.forEach((section) => navObserver.observe(section));
}

// Back-to-top links behave naturally in vertical mode.
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.classList.contains('wordmark')) return; // keep default for wordmark
    // allow default anchor behavior; smoothness handled by CSS
  });
});

/* Playful interaction pass: scramble labels, magnetic links, cursor chip, card shine, staggered reveals. */
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (!reducedMotion) {
  const scrambleGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@*?!';
  const scrambleTargets = document.querySelectorAll('.site-nav a, .chapter-rail b, .hero-actions .button, .hero-actions .text-link, .project-link, .contact-email, .back-top');

  scrambleTargets.forEach((target) => {
    const textNode = [...target.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (!textNode) return;

    const label = document.createElement('span');
    label.className = 'scramble-label';
    target.insertBefore(label, textNode);
    label.appendChild(textNode);

    const raw = label.textContent;
    const prefix = raw.match(/^\s+/)?.[0] || '';
    const original = raw.trim();
    if (!original) return;
    label.textContent = prefix + original;
    label.style.minWidth = `${label.getBoundingClientRect().width}px`;

    let scrambleFrame = 0;
    const stop = () => {
      window.cancelAnimationFrame(scrambleFrame);
      label.textContent = prefix + original;
      label.classList.remove('is-scrambling');
    };
    const play = () => {
      window.cancelAnimationFrame(scrambleFrame);
      const startedAt = performance.now();
      label.classList.add('is-scrambling');
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / 380, 1);
        const settled = Math.floor(progress * original.length);
        const scrambled = [...original].map((character, index) => {
          if (character === ' ') return ' ';
          if (index < settled) return character;
          return scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
        }).join('');
        label.textContent = prefix + scrambled;
        if (progress < 1) scrambleFrame = window.requestAnimationFrame(tick);
        else stop();
      };
      scrambleFrame = window.requestAnimationFrame(tick);
    };

    target.addEventListener('mouseenter', play);
    target.addEventListener('focus', play);
    target.addEventListener('mouseleave', stop);
    target.addEventListener('blur', stop);
  });
}

if (!reducedMotion && finePointer) {
  document.querySelectorAll('.button, .nav-contact, .project-index-list a, .back-top').forEach((element) => {
    element.classList.add('magnetic');
    element.addEventListener('pointermove', (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.classList.add('is-magnetized');
      element.style.setProperty('--magnet-x', `${(x * 12).toFixed(1)}px`);
      element.style.setProperty('--magnet-y', `${(y * 8).toFixed(1)}px`);
    });
    element.addEventListener('pointerleave', () => {
      element.classList.remove('is-magnetized');
      element.style.setProperty('--magnet-x', '0px');
      element.style.setProperty('--magnet-y', '0px');
    });
  });

}

document.querySelectorAll('.project-card').forEach((card) => {
  const shine = document.createElement('span');
  shine.className = 'card-shine';
  shine.setAttribute('aria-hidden', 'true');
  card.appendChild(shine);
});

const staggerGroups = document.querySelectorAll('.skills-cloud, .project-index-list, .contact-socials, .about-proof');
staggerGroups.forEach((group) => {
  group.classList.add('stagger-group');
  [...group.children].forEach((child, index) => child.style.setProperty('--i', index));
});
if ('IntersectionObserver' in window && !reducedMotion) {
  const staggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  staggerGroups.forEach((group) => staggerObserver.observe(group));
} else {
  staggerGroups.forEach((group) => group.classList.add('is-visible'));
}

document.querySelectorAll('.button').forEach((button) => {
  button.addEventListener('pointerdown', (event) => {
    const bounds = button.getBoundingClientRect();
    button.style.setProperty('--ripple-x', `${event.clientX - bounds.left}px`);
    button.style.setProperty('--ripple-y', `${event.clientY - bounds.top}px`);
    button.classList.remove('is-pressed');
    void button.offsetWidth;
    button.classList.add('is-pressed');
  });
  button.addEventListener('animationend', () => button.classList.remove('is-pressed'));
});

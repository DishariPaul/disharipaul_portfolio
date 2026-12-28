/* ==========================================================================
   THE DISHARI POST — index.js
   Data arrays, ticker, carousel, reveals, easter egg, cartoon interactions
   ========================================================================== */

'use strict';

// ==========================================================================
// DATA: BREAKING NEWS TICKER
// ==========================================================================
const BREAKING_NEWS = [
  "Currently building full-stack applications with Node.js and React",
  "Exploring agentic AI and LLM integrations",
  "Preparing for software engineering placements — 5th semester",
  "Penny finance tracker now live on Render",
  "NoxBuddy is now live",
  "9MVisD Clinic EMR in beta on a clinic LAN",
  "New project in progress — stay tuned for updates",
];

// ==========================================================================
// DATA: FEATURED PROJECTS
// ==========================================================================
const PROJECTS = [
  {
    number: '01',
    category: 'HEALTHCARE · INTERNSHIP PROJECT',
    name: '9MVisD Clinic EMR',
    tagline: 'Clinic management and Electronic Medical Records system',
    description: 'Built during my Software Development internship at 9M. A clinic management and EMR system with patient authentication, doctor management, medical record storage, and patient-specific prescription management. Currently in beta, running on a clinic LAN.',
    tech: ['TypeScript', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'JWT', 'bcrypt'],
    status: 'dev',
    statusLabel: 'Beta · LAN deployment',
    liveUrl: null,
    githubUrl: null,
    image: null,
    caption: 'FIG. 01 — 9MVisD Clinic EMR',
  },
  {
    number: '02',
    category: 'FULL-STACK APPLICATION',
    name: 'Penny',
    tagline: 'Personal finance tracker with analytics and reporting',
    description: 'A full-stack personal finance application with secure authentication, interactive dashboard analytics, expense tracking with category budgets, and PDF report generation. Built with MVC architecture and session-based auth.',
    tech: ['Node.js', 'Express.js', 'SQLite', 'bcrypt', 'Chart.js', 'jsPDF'],
    status: 'live',
    statusLabel: 'Deployed',
    liveUrl: 'https://penny-finance-tracker.onrender.com/',
    githubUrl: null, // 'https://github.com/DishariPaul/penny-finance-tracker'
    image: 'assets/projects/penny.png',
    caption: 'FIG. 02 — Penny dashboard interface',
  },
  {
    number: '03',
    category: 'AI / ML TOOL',
    name: 'Labelo',
    tagline: 'Browser-based image annotation tool for ML datasets',
    description: 'A lightweight image annotation tool supporting file upload and live webcam capture. Draw bounding boxes on Canvas, manage labels interactively, and export structured JSON annotations for computer vision datasets.',
    tech: ['JavaScript', 'Canvas API', 'HTML5', 'CSS3', 'LocalStorage'],
    status: 'live',
    statusLabel: 'Deployed',
    liveUrl: 'https://disharipaul.github.io/labelo-image-annotation-tool/',
    githubUrl: null,
    image: 'assets/projects/labelo.png',
    caption: 'FIG. 03 — Labelo annotation workspace',
  },
  {
    number: '04',
    category: 'PRODUCTIVITY PLATFORM',
    name: 'NoxBuddy',
    tagline: 'Multi-module study companion with AI chatbot and gamified focus timer',
    description: 'A multi-module productivity app combining task management, Pomodoro-based focus tracking, mood journaling, virtual pet interactions, and a Gemini-powered AI chatbot for study assistance.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase Auth', 'Gemini API', 'LocalStorage'],
    status: 'live',
    statusLabel: 'Deployed',
    liveUrl: 'https://noxbuddy.vercel.app/',
    githubUrl: null,
    image: 'assets/projects/noxbuddy.png',
    caption: 'FIG. 04 — NoxBuddy home screen',
  },
  {
    number: '05',
    category: 'HEALTHCARE + AI',
    name: 'PharmaEase',
    tagline: 'AI-powered medicine encyclopedia and prescription tracker',
    description: 'A healthcare web app providing instant, layman-friendly medicine explanations powered by Google Gemini AI, combined with a cloud-based prescription tracker using Firebase. Built with React, TypeScript, and Tailwind CSS.',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase', 'Tailwind CSS', 'Gemini API'],
    status: 'dev',
    statusLabel: 'In Development',
    liveUrl: null,
    githubUrl: null,
    image: null,
    caption: 'FIG. 05 — PharmaEase search interface',
  },
];

// ==========================================================================
// DATA: OTHER EXPERIMENTS (Classifieds-style links)
// ==========================================================================
const EXPERIMENTS = [
  { name: 'VisualDSA', desc: 'Interactive data structures visualizer', url: 'https://disharipaul.github.io/visualDSA/' },
  { name: 'Calque', desc: 'Multi-mode scientific calculator', url: 'https://disharipaul.github.io/calque-calculator/' },
  { name: 'TimerX', desc: 'Stopwatch with lap tracking', url: 'https://disharipaul.github.io/timerX-stopwatch/' },
  { name: 'Planr', desc: 'Notebook-style to-do app', url: 'https://disharipaul.github.io/planr-todo-web/' },
  { name: 'The Grid Game', desc: 'Tic-Tac-Toe with AI opponent', url: 'https://disharipaul.github.io/the-grid-game/' },
];

// ==========================================================================
// DATA: CERTIFICATIONS
// ==========================================================================
const CERTIFICATIONS = [
  // image: put a JPG/PNG preview in assets/certs/ and write its path here (null = placeholder box)
  { issuer: 'NPTEL · IIT Kharagpur', title: 'Introduction to Machine Learning (Elite)', year: '2026', image: 'assets/certs/nptel-ml.png', credentialUrl: 'assets/certs/nptel-ml.pdf' },
  { issuer: 'Udemy', title: 'The Complete Full-Stack Web Development Bootcamp', year: '2026', image: 'assets/certs/udemy-fullstack.png', credentialUrl: 'https://ude.my/UC-517d141d-9a07-49f7-a216-538d43cac437' },
  { issuer: 'IBM · Coursera', title: 'Databases and SQL for Data Science with Python', year: '2026', image: 'assets/certs/ibm-sql.png', credentialUrl: 'https://coursera.org/verify/8QW1L5XF65Z0' },
  { issuer: 'University of Michigan · Coursera', title: 'Python Data Structures', year: '2026', image: 'assets/certs/umich-python.png', credentialUrl: 'https://coursera.org/verify/P2O3MMGPPYQH' },
];


// ==========================================================================
// MASTHEAD DATE
// ==========================================================================
function renderDate() {
  const el = document.getElementById('masthead-date');
  if (!el) return;
  const d = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = d.toLocaleDateString('en-US', opts);
}


// ==========================================================================
// BREAKING NEWS TICKER
// ==========================================================================
function initTicker() {
  const container = document.getElementById('ticker-content');
  if (!container || BREAKING_NEWS.length === 0) return;

  // Build ticker HTML — duplicate items for seamless loop
  const items = BREAKING_NEWS.map(text => `<span class="ticker-item">${text}</span>`).join('<span class="ticker-sep">·</span>');
  container.innerHTML = `<div class="ticker-scroll">${items}<span class="ticker-sep">·</span>${items}</div>`;
}


// ==========================================================================
// RENDER PROJECTS
// ==========================================================================
function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECTS.map((p, i) => {
    const isReverse = i % 2 !== 0;
    const techHtml = p.tech.length
      ? `<div class="article-tech">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>`
      : '';

    const actions = [];
    if (p.liveUrl) {
      actions.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener" class="article-action">LIVE DEMO ↗</a>`);
    }
    if (p.githubUrl) {
      actions.push(`<a href="${p.githubUrl}" target="_blank" rel="noopener" class="article-action">VIEW CODE ↗</a>`);
    }

    const statusDot = p.status === 'live' ? 'live' : 'dev';
    const statusHtml = `<span class="article-status"><span class="status-dot ${statusDot}"></span>${p.statusLabel}</span>`;

    const previewHtml = p.image
      ? `<div class="article-preview"><img src="${p.image}" alt="${p.name} screenshot" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'preview-placeholder',innerHTML:'<span>SCREENSHOT</span><span>COMING SOON</span>'}))"><p class="article-caption">${p.caption}</p></div>`
      : `<div class="article-preview"><div class="preview-placeholder"><span>SCREENSHOT</span><span>COMING SOON</span></div><p class="article-caption">${p.caption}</p></div>`;

    return `
      <article class="story ${isReverse ? 'story-reverse' : ''} reveal">
        <div class="rule"></div>
        <div class="story-grid">
          <div class="story-info">
            <span class="story-number">${p.number}</span>
            <span class="story-category">${p.category}</span>
            <h3 class="story-headline">${p.name}</h3>
            <p class="story-tagline">${p.tagline}</p>
            <p class="story-description">${p.description}</p>
            ${techHtml}
            <div class="story-actions">
              ${actions.join('')}
              ${statusHtml}
            </div>
          </div>
          ${previewHtml}
        </div>
      </article>
    `;
  }).join('');
}


// ==========================================================================
// RENDER EXPERIMENTS
// ==========================================================================
function renderExperiments() {
  const container = document.getElementById('experiments-list');
  if (!container) return;

  container.innerHTML = EXPERIMENTS.map(e => `
    <a href="${e.url}" target="_blank" rel="noopener" class="experiment-link">
      <span class="experiment-name">${e.name}</span>
      <span class="experiment-desc">— ${e.desc}</span>
      <span class="experiment-arrow">↗</span>
    </a>
  `).join('');
}


// ==========================================================================
// RENDER CERTIFICATIONS
// ==========================================================================
function renderCertifications() {
  const track = document.getElementById('cert-track');
  if (!track) return;

  track.innerHTML = CERTIFICATIONS.map(cert => {
    const img = cert.image
      ? `<div class="cert-image"><img src="${cert.image}" alt="${cert.title}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'cert-placeholder',textContent:'Preview coming soon'}))"></div>`
      : `<div class="cert-image"><span class="cert-placeholder">Certificate image<br>placeholder</span></div>`;

    const link = cert.credentialUrl && cert.credentialUrl !== '#'
      ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener" class="cert-link">VIEW CREDENTIAL ↗</a>`
      : `<span class="cert-link cert-link-pending">Credential pending</span>`;

    return `
      <div class="cert-card">
        ${img}
        <div class="cert-issuer">${cert.issuer}</div>
        <div class="cert-title">${cert.title}</div>
        <div class="cert-year">${cert.year}</div>
        ${link}
      </div>
    `;
  }).join('');
}


// ==========================================================================
// CAROUSEL
// ==========================================================================
function initCarousel() {
  const track = document.getElementById('cert-track');
  const prevBtn = document.getElementById('cert-prev');
  const nextBtn = document.getElementById('cert-next');
  const dotsEl = document.getElementById('cert-dots');
  const carousel = document.getElementById('cert-carousel');
  if (!track || !prevBtn || !nextBtn || !dotsEl || !carousel) return;

  let idx = 0;
  const getPerView = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
  let perView = getPerView();
  const totalPages = () => Math.max(1, CERTIFICATIONS.length - perView + 1);

  function update() {
    const cards = track.querySelectorAll('.cert-card');
    if (!cards.length) return;
    const cardW = cards[0].offsetWidth + parseInt(getComputedStyle(cards[0]).marginRight || 0);
    track.style.transform = `translateX(-${idx * cardW}px)`;
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx >= totalPages() - 1;
    dotsEl.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  }

  function makeDots() {
    dotsEl.innerHTML = '';
    for (let i = 0; i < totalPages(); i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => { idx = i; update(); });
      dotsEl.appendChild(dot);
    }
  }

  prevBtn.addEventListener('click', () => { if (idx > 0) { idx--; update(); } });
  nextBtn.addEventListener('click', () => { if (idx < totalPages() - 1) { idx++; update(); } });

  // Keyboard
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); idx--; update(); }
    if (e.key === 'ArrowRight' && idx < totalPages() - 1) { e.preventDefault(); idx++; update(); }
  });

  // Touch/swipe
  let startX = 0;
  carousel.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && idx < totalPages() - 1) idx++;
      else if (diff < 0 && idx > 0) idx--;
      update();
    }
  }, { passive: true });

  // Resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      perView = getPerView();
      idx = Math.min(idx, totalPages() - 1);
      makeDots();
      update();
    }, 200);
  });

  makeDots();
  update();
}


// ==========================================================================
// NAVBAR
// ==========================================================================
function initNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}


// ==========================================================================
// SCROLL REVEAL
// ==========================================================================
function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}


// ==========================================================================
// SMOOTH SCROLL
// ==========================================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}


// ==========================================================================
// EASTER EGG — Click masthead title 5 times
// ==========================================================================
function initEasterEgg() {
  const title = document.getElementById('masthead-title');
  const popup = document.getElementById('easter-egg');
  const closeBtn = document.getElementById('easter-egg-close');
  if (!title || !popup || !closeBtn) return;

  let clicks = 0;
  let timer;

  title.style.cursor = 'default';

  title.addEventListener('click', () => {
    clicks++;
    clearTimeout(timer);
    timer = setTimeout(() => { clicks = 0; }, 2000); // reset after 2s idle

    if (clicks >= 5) {
      popup.classList.add('show');
      popup.setAttribute('aria-hidden', 'false');
      clicks = 0;
    }
  });

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('show');
    popup.setAttribute('aria-hidden', 'true');
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('show')) {
      popup.classList.remove('show');
      popup.setAttribute('aria-hidden', 'true');
    }
  });
}


// ==========================================================================
// CARTOON: Bug hides on hover
// ==========================================================================
function initBugAnimation() {
  const bug = document.querySelector('.cartoon-bug');
  if (!bug) return;

  bug.addEventListener('mouseenter', () => {
    bug.classList.add('hiding');
    setTimeout(() => bug.classList.remove('hiding'), 1500);
  });
}


// ==========================================================================
// INIT
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderDate();
  initTicker();
  renderProjects();
  renderExperiments();
  renderCertifications();
  initCarousel();
  initNav();
  initReveal();
  initSmoothScroll();
  initEasterEgg();
  initBugAnimation();
});

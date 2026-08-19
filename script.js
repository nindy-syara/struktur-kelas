// =========================================================
// NAVBAR: sticky background + mobile toggle + active link
// =========================================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  toggleBackToTop();
}, { passive: true });

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Highlight active nav link based on section in view
const sections = document.querySelectorAll('main .section, .hero');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in-view'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================================
// HERO PARTICLES
// =========================================================
const particleContainer = document.getElementById('particles');
const PARTICLE_COUNT = 34;

function createParticles() {
  if (!particleContainer) return;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
    p.style.animationDuration = `${Math.random() * 10 + 9}s`;
    p.style.animationDelay = `${Math.random() * 12}s`;
    p.style.opacity = Math.random() * 0.5 + 0.3;
    particleContainer.appendChild(p);
  }
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  createParticles();
}

// =========================================================
// FOTO KELAS SLIDESHOW
// =========================================================
const track = document.getElementById('slideTrack');
const slides = track ? Array.from(track.children) : [];
const dotsWrap = document.getElementById('slideDots');
const prevBtn = document.getElementById('slidePrev');
const nextBtn = document.getElementById('slideNext');
let current = 0;
let autoTimer;

function buildDots() {
  if (!dotsWrap) return;
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Foto ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
}

function goToSlide(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll('.slide-dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}

function startAuto() {
  stopAuto();
  autoTimer = setInterval(() => goToSlide(current + 1), 4500);
}
function stopAuto() {
  if (autoTimer) clearInterval(autoTimer);
}

if (track && slides.length) {
  buildDots();
  prevBtn.addEventListener('click', () => { goToSlide(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { goToSlide(current + 1); startAuto(); });
  document.getElementById('slideshow').addEventListener('mouseenter', stopAuto);
  document.getElementById('slideshow').addEventListener('mouseleave', startAuto);
  startAuto();
}

// =========================================================
// BACK TO TOP
// =========================================================
const toTopBtn = document.getElementById('toTop');
function toggleBackToTop() {
  toTopBtn.classList.toggle('show', window.scrollY > 500);
}
toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
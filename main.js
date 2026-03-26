/* ============================================================
   Deco by Ntlanhla — Main JavaScript
   AYEYE Creative Agency
   ============================================================ */

/* ─── GOOGLE ANALYTICS HELPER ─── */
function trackCTA(label) {
  if (typeof gtag === 'function') {
    gtag('event', 'cta_click', { event_label: label });
  }
}

/* ─── NAV — SCROLL STATE ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── MOBILE NAV ─── */
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('navOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('navOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMobileNav();
    }
  });
});

/* ─── SCROLL-TRIGGERED FADE-UP ANIMATIONS ─── */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

/* ─── HERO VIDEO SLIDESHOW ─── */
const slideData = [
  { id: 'slide-0', vidId: 'vid-0', label: '✦ Weddings'       },
  { id: 'slide-1', vidId: 'vid-1', label: '✦ Celebrations'   },
  { id: 'slide-2', vidId: 'vid-2', label: '✦ Corporate'      },
];

let currentSlide = 0;
let slideTimer   = null;
const SLIDE_DURATION = 6000; // ms

const slideTag = document.getElementById('heroSlideTag');
const dots     = document.querySelectorAll('.hero-dot');

function activateSlide(index) {
  /* Hide old slide */
  const prevSlide = document.getElementById(slideData[currentSlide].id);
  if (prevSlide) prevSlide.classList.remove('active');

  /* Deactivate old dot */
  dots[currentSlide].classList.remove('active');

  /* Advance index */
  currentSlide = index;

  /* Show new slide */
  const newSlide = document.getElementById(slideData[currentSlide].id);
  if (newSlide) {
    newSlide.classList.add('active');
    /* Play video lazily */
    const vid = document.getElementById(slideData[currentSlide].vidId);
    if (vid && vid.paused) vid.play().catch(() => {});
  }

  /* Activate new dot (triggers CSS progress bar) */
  dots[currentSlide].classList.add('active');

  /* Update slide tag */
  if (slideTag) {
    slideTag.classList.remove('visible');
    setTimeout(() => {
      slideTag.textContent = slideData[currentSlide].label;
      slideTag.classList.add('visible');
    }, 300);
  }
}

function nextSlide() {
  const next = (currentSlide + 1) % slideData.length;
  activateSlide(next);
}

function goToSlide(index) {
  clearInterval(slideTimer);
  activateSlide(index);
  slideTimer = setInterval(nextSlide, SLIDE_DURATION);
}

/* Boot: play first video, then auto-advance */
(function initSlideshow() {
  const firstVid = document.getElementById(slideData[0].vidId);
  if (firstVid) firstVid.play().catch(() => {});

  /* Activate first dot fill animation */
  if (dots[0]) dots[0].classList.add('active');

  slideTimer = setInterval(nextSlide, SLIDE_DURATION);
})();

/* ─── CONTACT FORM SUBMIT ─── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = "Thank you! We'll be in touch within 24 hours ✓";
  btn.style.background = '#4a7c59';
  btn.disabled = true;

  if (typeof gtag === 'function') {
    gtag('event', 'form_submission', {
      event_category: 'Contact',
      event_label: 'Quote Request'
    });
  }
}

/* =========================================================
   TECHNOVA — Global Script (script.js)
   All pages include this file.
   ========================================================= */

/* ── Loader ─────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
});

/* ── Navbar Scroll Glass ────────────────────────────────── */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ── Mobile Menu ────────────────────────────────────────── */
const menuToggle  = document.querySelector('.menu-toggle');
const navLinks    = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-xmark');
    }
  });
  // close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ── Active Nav Link (by filename) ─────────────────────── */
(() => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── Dark / Light Toggle ────────────────────────────────── */
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  const saved = localStorage.getItem('tn-theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    themeBtn.querySelector('i').classList.replace('fa-moon','fa-sun');
  }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    const icon    = themeBtn.querySelector('i');
    icon.classList.toggle('fa-moon', !isLight);
    icon.classList.toggle('fa-sun', isLight);
    localStorage.setItem('tn-theme', isLight ? 'light' : 'dark');
  });
}

/* ── Back to Top ────────────────────────────────────────── */
const topBtn = document.getElementById('topBtn');
if (topBtn) {
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Intersection Observer — Scroll Reveal ──────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .stagger').forEach(el => revealObserver.observe(el));

/* ── Animated Counters ──────────────────────────────────── */
function animateCounter(el) {
  const target   = +el.getAttribute('data-target');
  const duration = 1800;
  const start    = performance.now();
  const step = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.ceil(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => {
  el.textContent = '0';
  counterObserver.observe(el);
});

/* ── Testimonial Slider ─────────────────────────────────── */
const testimonials = document.querySelectorAll('.testimonial');
const dots         = document.querySelectorAll('.t-dot');
let   tCurrent     = 0;
let   tInterval;

function showTestimonial(index) {
  testimonials.forEach((t, i) => t.classList.toggle('active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
  tCurrent = index;
}

if (testimonials.length) {
  tInterval = setInterval(() => {
    showTestimonial((tCurrent + 1) % testimonials.length);
  }, 4000);
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(tInterval);
      showTestimonial(i);
      tInterval = setInterval(() => {
        showTestimonial((tCurrent + 1) % testimonials.length);
      }, 4000);
    });
  });
}

/* ── Typing Effect (hero only) ──────────────────────────── */
const typingEl = document.querySelector('.typing');
if (typingEl) {
  const words    = ['Artificial Intelligence', 'Robotics', 'Quantum Tech', 'Innovation'];
  let   wIdx     = 0;
  let   cIdx     = 0;
  let   deleting = false;

  function tick() {
    const word = words[wIdx];
    if (!deleting) {
      typingEl.textContent = word.slice(0, ++cIdx);
      if (cIdx === word.length) { deleting = true; return setTimeout(tick, 1600); }
    } else {
      typingEl.textContent = word.slice(0, --cIdx);
      if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
    }
    setTimeout(tick, deleting ? 45 : 95);
  }
  setTimeout(tick, 600);
}

/* ── Contact Form ───────────────────────────────────────── */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields  = [...form.querySelectorAll('input, textarea')];
    const isEmpty = fields.some(f => !f.value.trim());
    if (isEmpty) {
      showFormMsg('Please fill in all fields.', false);
    } else {
      showFormMsg('Message sent! We\'ll be in touch soon.', true);
      form.reset();
    }
  });

  function showFormMsg(text, success) {
    let msg = form.querySelector('.form-msg');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-msg';
      msg.style.cssText = `
        margin-top:8px; font-size:.88rem; font-weight:500;
        padding:10px 16px; border-radius:8px;
      `;
      form.appendChild(msg);
    }
    msg.textContent = text;
    msg.style.background = success ? 'rgba(10,255,157,.12)' : 'rgba(255,77,109,.12)';
    msg.style.color = success ? '#0aff9d' : '#ff4d6d';
    setTimeout(() => msg.remove(), 4000);
  }
}

/* ── Newsletter form ────────────────────────────────────── */
const nwForms = document.querySelectorAll('.newsletter-form');
nwForms.forEach(nwf => {
  nwf.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = nwf.querySelector('button');
    btn.textContent = '✓ Subscribed';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = '→'; btn.disabled = false; nwf.reset(); }, 3000);
  });
});

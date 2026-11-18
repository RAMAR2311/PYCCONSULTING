import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/effects.css';

// ============================================
// TYPEWRITER
// ============================================
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = [
    'asesoría contable',
    'asesoría tributaria e impuestos',
    'creación de empresas',
    'revisoría fiscal',
    'elaboración de presupuestos',
    'nómina electrónica'
  ];
  const speed = 70;
  const deleteSpeed = 38;
  const waitTime = 1700;
  const initialDelay = 600;
  let wi = 0;
  let ci = 0;
  let deleting = false;

  function tick() {
    const current = words[wi];
    if (!deleting) {
      if (ci < current.length) {
        el.textContent = current.slice(0, ci + 1);
        ci++;
        setTimeout(tick, speed);
      } else {
        setTimeout(() => {
          deleting = true;
          tick();
        }, waitTime);
      }
    } else if (ci > 0) {
      el.textContent = current.slice(0, ci - 1);
      ci--;
      setTimeout(tick, deleteSpeed);
    } else {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(tick, 280);
    }
  }

  setTimeout(tick, initialDelay);
})();

// ============================================
// PARTÍCULAS DORADAS 3D EN EL HERO
// ============================================
(function initGoldParticles() {
  const box = document.getElementById('goldParticles');
  if (!box) return;
  const count = 26;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    const size = 3 + Math.random() * 6;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${60 + Math.random() * 50}%`;
    const dur = 9 + Math.random() * 10;
    p.style.animation = `floatPart ${dur}s linear ${Math.random() * dur}s infinite`;
    box.appendChild(p);
  }
})();

// ============================================
// TILT 3D DEL STAGE DEL LOGO (HERO)
// ============================================
(function initStageTilt() {
  const visual = document.querySelector('.hero-visual');
  const stage = document.querySelector('.hero-stage');
  if (!visual || !stage) return;
  let raf = null;

  visual.addEventListener('mousemove', (e) => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(20px)`;
    });
  });

  visual.addEventListener('mouseleave', () => {
    if (raf) cancelAnimationFrame(raf);
    stage.style.transform = 'rotateY(0) rotateX(0) translateZ(0)';
  });
})();

// ============================================
// TILT 3D DE LA PIEZA "POR QUÉ"
// ============================================
(function initPorqueTilt() {
  const wrap = document.querySelector('.porque-image');
  const content = document.querySelector('.porque-image-content');
  if (!wrap || !content) return;
  let raf = null;

  wrap.addEventListener('mousemove', (e) => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      content.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(30px)`;
    });
  });

  wrap.addEventListener('mouseleave', () => {
    if (raf) cancelAnimationFrame(raf);
    content.style.transform = 'rotateY(0) rotateX(0) translateZ(0)';
  });
})();

// ============================================
// 3D TILT EFFECT ON CARDS
// ============================================
(function initTilt() {
  const cards = document.querySelectorAll('.svc-card, .sol-card, .caso-card');
  cards.forEach((card) => {
    card.classList.add('tilt-3d');
    let rafId = null;

    card.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (y - 0.5) * -7;
        const rotateY = (x - 0.5) * 7;
        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      });
    });

    card.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = '';
    });
  });
})();

// ============================================
// PARALLAX ON SCROLL FOR HERO BADGE
// ============================================
(function initParallax() {
  const badge = document.querySelector('.hero-badge');
  const visual = document.querySelector('.hero-visual');
  if (!badge || !visual) return;

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.pageYOffset;
      if (scrollY < window.innerHeight) {
        badge.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    },
    { passive: true }
  );
})();

// ============================================
// ENTRADA 3D + CONTADOR ANIMADO DE ESTADÍSTICAS
// ============================================
(function initStats3D() {
  const stats = document.querySelectorAll('.stat-box');
  if (!stats.length) return;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function countUp(elNum) {
    const target = parseInt(elNum.getAttribute('data-target'), 10);
    const duration = 1800;
    const start = performance.now();

    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const val = Math.round(easeOutCubic(p) * target);
      elNum.textContent = val.toLocaleString('es-CO');
      if (p < 1) requestAnimationFrame(frame);
      else elNum.textContent = target.toLocaleString('es-CO');
    }

    requestAnimationFrame(frame);
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          const c = e.target.querySelector('.count');
          if (c && !c.dataset.done) {
            c.dataset.done = '1';
            countUp(c);
          }
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  stats.forEach((s) => obs.observe(s));

  stats.forEach((s) => {
    s.addEventListener('mouseenter', () => {
      const c = s.querySelector('.count');
      if (c) countUp(c);
    });
  });
})();

// ============================================
// REVEAL ON SCROLL
// ============================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ============================================
// MOBILE MENU
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// ============================================
// FAQ ACCORDION
// ============================================
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach((i) => {
      i.classList.remove('open');
      const q = i.querySelector('.faq-q');
      if (q) q.setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ============================================
// ACTIVE NAV ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener(
  'scroll',
  () => {
    const scrollY = window.pageYOffset;
    sections.forEach((s) => {
      const top = s.offsetTop - 120;
      const height = s.offsetHeight;
      const id = s.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinkEls.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { passive: true }
);

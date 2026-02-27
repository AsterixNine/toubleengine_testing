// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1600);
});

// ===== HERO PARTICLES (Canvas) =====
(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles, mouse;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  mouse = { x: w / 2, y: h / 2 };

  window.addEventListener('resize', resize);
  resize();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.02 + 0.005;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += this.pulseSpeed;

      // Reação sutil ao mouse
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.3;
        this.x -= (dx / dist) * force;
        this.y -= (dy / dist) * force;
      }

      if (this.x < -10 || this.x > w + 10 || this.y < -10 || this.y > h + 10) {
        this.reset();
      }
    }
    draw() {
      const glow = Math.sin(this.pulse) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(78, 98, 80, ' + (this.opacity * glow) + ')';
      ctx.fill();

      // Glow effect
      if (this.size > 1.2) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(78, 98, 80, ' + (this.opacity * glow * 0.15) + ')';
        ctx.fill();
      }
    }
  }

  // Quantidade de partículas baseada no tamanho da tela
  const count = Math.min(Math.floor((w * h) / 8000), 120);
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(78, 98, 80, ' + alpha + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  animate();
})();

// ===== HERO TYPEWRITER =====
(function () {
  const el = document.getElementById('heroSubtitle');
  if (!el) return;
  const text = 'Transformamos ideias em soluções digitais de alto impacto.';
  let i = 0;

  // Cursor
  const cursor = document.createElement('span');
  cursor.classList.add('cursor');
  el.appendChild(cursor);

  function type() {
    if (i < text.length) {
      el.insertBefore(document.createTextNode(text.charAt(i)), cursor);
      i++;
      setTimeout(type, 35 + Math.random() * 25);
    }
  }

  // Inicia depois das letras do título terminarem
  setTimeout(type, 1800);
})();

// ===== MENU MOBILE =====
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay');

function toggleMenu() {
  nav.classList.toggle('active');
  toggle.classList.toggle('active');
  overlay.classList.toggle('active');
}

function closeMenu() {
  nav.classList.remove('active');
  toggle.classList.remove('active');
  overlay.classList.remove('active');
}

toggle.addEventListener('click', toggleMenu);
overlay.addEventListener('click', closeMenu);
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', closeMenu)
);

// ===== HEADER SHADOW ON SCROLL =====
const header = document.getElementById('header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', onScroll);

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = nav.querySelectorAll('a:not(.header__cta)');

function highlightNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION (Stats) =====
function animateCounters() {
  document.querySelectorAll('.stat__number').forEach(el => {
    if (el.dataset.animated) return;
    const text = el.textContent.trim();
    const match = text.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const duration = 1500;
    const start = performance.now();
    el.dataset.animated = 'true';

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.about__stats');
if (statsSection) statsObserver.observe(statsSection);

// ===== CARROSSEL DE DEPOIMENTOS =====
const track = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');

if (track) {
  const slides = track.querySelectorAll('.testimonial');
  let current = 0;
  let autoplayTimer;

  // Criar dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel__dot');
    dot.setAttribute('aria-label', 'Depoimento ' + (i + 1));
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.carousel__dot');

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    resetAutoplay();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Autoplay
  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goTo(current + 1), 5000);
  }

  resetAutoplay();

  // Swipe touch
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
    }
  });
}

// ===== FORMULÁRIO DE CONTATO (Formspree) =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form__btn');
    const originalText = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        btn.textContent = '✓ Enviado com sucesso!';
        btn.classList.add('form__btn--success');
        form.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('form__btn--success');
          btn.disabled = false;
        }, 3000);
      } else {
        throw new Error();
      }
    } catch {
      btn.textContent = '✕ Erro ao enviar';
      btn.classList.add('form__btn--error');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('form__btn--error');
        btn.disabled = false;
      }, 3000);
    }
  });
}

// ===== THEME SWITCHER =====
const themeSwitcher = document.querySelector('.theme-switcher');
const themePanel = document.querySelector('.theme-panel');

if (themeSwitcher && themePanel) {
  themeSwitcher.addEventListener('click', () => {
    themePanel.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (!themeSwitcher.contains(e.target) && !themePanel.contains(e.target)) {
      themePanel.classList.remove('active');
    }
  });

  themePanel.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const tema = btn.dataset.theme;
      if (window.trocarTema) window.trocarTema(tema);
      themePanel.querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      themePanel.classList.remove('active');
    });
  });

  // Destacar tema salvo
  const temaSalvo = localStorage.getItem('touble_tema');
  if (temaSalvo) {
    themePanel.querySelectorAll('.theme-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === temaSalvo);
    });
  }
}

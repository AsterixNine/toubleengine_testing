// ===== MENU MOBILE (páginas internas) =====
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay');

if (toggle) {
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
  if (overlay) overlay.addEventListener('click', closeMenu);
  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', closeMenu)
  );
}

// ===== HEADER SHADOW ON SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 50);
});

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

// ===== VITRINE FILTER =====
const filterBtns = document.querySelectorAll('.vitrine-filter');
const vitrineCards = document.querySelectorAll('.vitrine-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    vitrineCards.forEach(card => {
      if (filter === 'Todos' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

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

  // Marcar tema ativo
  themePanel.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const tema = btn.dataset.theme;
      if (window.trocarTema) window.trocarTema(tema);
      themePanel.querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      themePanel.classList.remove('active');
    });
  });
}

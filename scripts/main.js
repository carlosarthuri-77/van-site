// =========================================
// HEADER SCROLL
// =========================================
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// =========================================
// HAMBURGER MENU
// =========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// =========================================
// SCROLL VIDEO — STICKY SECTION DRIVEN
// =========================================
const scrollVideo = document.getElementById('scrollVideo');
const scrollVideoSection = document.getElementById('scrollVideoSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.querySelector('.scroll-progress-text');

const progressLabels = [
  'Preparando sua mudança...',
  'Embalando com cuidado...',
  'A caminho do destino...',
  'Entregue com segurança! 🎉'
];

if (scrollVideo && scrollVideoSection) {
  let targetProgress = 0;
  let lerpProgress = 0;

  // Reads scroll position → returns 0–0.99 (cap evita busca no frame final)
  function getTargetProgress() {
    const sectionTop = scrollVideoSection.offsetTop;
    const sectionHeight = scrollVideoSection.offsetHeight;
    const raw = (window.scrollY - sectionTop) / (sectionHeight - window.innerHeight);
    return Math.max(0, Math.min(0.99, raw));
  }

  // Seek helper: usa fastSeek quando disponível (busca keyframe mais próximo = mais rápido)
  function seekTo(time) {
    if (typeof scrollVideo.fastSeek === 'function') {
      scrollVideo.fastSeek(time);
    } else {
      scrollVideo.currentTime = time;
    }
  }

  // RAF loop contínuo — interpola suavemente lerpProgress → targetProgress
  function tick() {
    // Lerp: fator 0.12 = ~130ms de suavização a 60fps, imperceptível mas elimina jitter
    lerpProgress += (targetProgress - lerpProgress) * 0.12;

    if (scrollVideo.readyState >= 2 && isFinite(scrollVideo.duration)) {
      const newTime = lerpProgress * scrollVideo.duration;
      // Só busca se a diferença for maior que 1 frame (≈16ms a 60fps)
      if (Math.abs(scrollVideo.currentTime - newTime) > 0.016) {
        seekTo(newTime);
      }
    }

    if (progressFill) {
      progressFill.style.width = (lerpProgress * 100).toFixed(2) + '%';
    }

    if (progressText) {
      const idx = Math.min(
        progressLabels.length - 1,
        Math.floor(lerpProgress * progressLabels.length)
      );
      progressText.textContent = progressLabels[idx];
    }

    requestAnimationFrame(tick);
  }

  // Atualiza target no scroll (leve, só lê posição)
  window.addEventListener('scroll', () => {
    targetProgress = getTargetProgress();
  }, { passive: true });

  scrollVideo.addEventListener('loadedmetadata', () => {
    scrollVideo.currentTime = 0;
  });

  // Inicia loop e lê posição inicial
  targetProgress = getTargetProgress();
  tick();
}

// =========================================
// ANIMATE ON SCROLL
// =========================================
const animateOnScroll = () => {
  const elements = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
};

animateOnScroll();

// =========================================
// COUNTER ANIMATION
// =========================================
const animateCounters = () => {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
          step++;
          current = Math.min(target, Math.round(increment * step));
          el.textContent = current.toLocaleString('pt-BR') + suffix;
          if (step >= steps) clearInterval(timer);
        }, duration / steps);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
};

animateCounters();

// ===== READING PROGRESS BAR =====
const progressBar = document.getElementById('progress-bar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ===== TIC / TAC / TEP TABS =====
const timelineItems = document.querySelectorAll('.timeline-item');
const tabPanels = document.querySelectorAll('.tab-panel');

function activateTab(tab) {
  timelineItems.forEach(i => i.classList.remove('active'));
  tabPanels.forEach(p => p.classList.remove('active'));
  const item = document.querySelector(`.timeline-item[data-tab="${tab}"]`);
  const panel = document.getElementById(`panel-${tab}`);
  if (item) item.classList.add('active');
  if (panel) panel.classList.add('active');
}
activateTab('tic');
timelineItems.forEach(item => {
  item.addEventListener('click', () => activateTab(item.dataset.tab));
});

// ===== ACCORDION STEPS =====
document.querySelectorAll('.step').forEach(step => {
  step.addEventListener('click', () => {
    const isOpen = step.classList.contains('open');
    // close all
    document.querySelectorAll('.step').forEach(s => s.classList.remove('open'));
    // open clicked if it wasn't open
    if (!isOpen) step.classList.add('open');
  });
});

// ===== IMAGE LIGHTBOX (desactivado — solo hover con caption) =====

// ===== SCROLL REVEAL =====
const revealTargets = document.querySelectorAll(
  '.card, .case-wrapper, .ambient-card, .step, .def-quote, .conclusion, .compare-table-wrap, .gallery-item, .stat-item, .video-wrapper, .case-result'
);
revealTargets.forEach(el => {
  if (!el.classList.contains('reveal')) el.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

revealTargets.forEach(el => observer.observe(el));

// ===== STATS COUNTER =====
const statNums = document.querySelectorAll('.stat-num[data-target]');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || (target <= 10 ? '' : '%');
      let start = 0;
      const duration = 1400;
      const step = 16;
      const increment = target / (duration / step);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(start) + suffix;
        }
      }, step);
      el.parentElement.classList.add('visible');
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });
statNums.forEach(el => statsObserver.observe(el));

// ===== NAV ACTIVE STATE =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav(id) {
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
  });
}

const navObserver = new IntersectionObserver((entries) => {
  // Find the entry most visible on screen
  let best = null;
  let bestRatio = 0;
  entries.forEach(entry => {
    if (entry.intersectionRatio > bestRatio) {
      bestRatio = entry.intersectionRatio;
      best = entry;
    }
  });
  if (best && best.isIntersecting) setActiveNav(best.target.id);
}, { threshold: [0, 0.1, 0.2, 0.3, 0.5], rootMargin: '-10% 0px -60% 0px' });

sections.forEach(s => navObserver.observe(s));

// ===== STAGGERED CARD ANIMATION =====
document.querySelectorAll('.cards-grid').forEach(grid => {
  const cards = grid.querySelectorAll('.card');
  const gridObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 120);
        });
        gridObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  gridObserver.observe(grid);
});

document.querySelectorAll('.ambient-grid').forEach(grid => {
  const cards = grid.querySelectorAll('.ambient-card');
  const gridObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 100);
        });
        gridObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  gridObserver.observe(grid);
});

// ===== CASE STUDY TABS (Aplicación práctica) =====
const caseTabs = document.querySelectorAll('.case-tab');
const casePanels = document.querySelectorAll('.case-panel');

function activateCase(num) {
  caseTabs.forEach(t => t.classList.toggle('active', t.dataset.case === num));
  casePanels.forEach(p => {
    const isTarget = p.dataset.casePanel === num;
    p.classList.toggle('active', isTarget);
    if (isTarget) {
      // make sure reveal-on-scroll elements inside this panel are visible
      p.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      p.classList.add('visible');
    }
  });
}

caseTabs.forEach(tab => {
  tab.addEventListener('click', () => activateCase(tab.dataset.case));
});

if (casePanels.length) activateCase('1');
// =============================================
//  AlbionDie – Minecraft Server Website
//  script.js
// =============================================

// ---- IP Copy ----
function copyIP() {
  const ip = document.getElementById('serverIP').textContent;
  const btn = document.getElementById('copyBtn');
  const copyText = document.getElementById('copyText');
  const copyIcon = document.getElementById('copyIcon');

  navigator.clipboard.writeText(ip).then(() => {
    // Button feedback
    btn.classList.add('copied');
    copyIcon.textContent = '✅';
    copyText.textContent = '¡Copiado!';

    // Show toast
    showToast('¡IP copiada al portapapeles!');

    // Reset after 2.5s
    setTimeout(() => {
      btn.classList.remove('copied');
      copyIcon.textContent = '📋';
      copyText.textContent = 'Copiar IP';
    }, 2500);
  }).catch(() => {
    // Fallback for older browsers
    const el = document.createElement('textarea');
    el.value = ip;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    btn.classList.add('copied');
    copyIcon.textContent = '✅';
    copyText.textContent = '¡Copiado!';
    showToast('¡IP copiada al portapapeles!');

    setTimeout(() => {
      btn.classList.remove('copied');
      copyIcon.textContent = '📋';
      copyText.textContent = 'Copiar IP';
    }, 2500);
  });
}

// ---- Toast Notification ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Navbar Toggle (mobile) ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Navbar scroll effect ----
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5, 5, 15, 0.98)';
  } else {
    navbar.style.background = 'rgba(10, 10, 20, 0.92)';
  }
});

// ---- Mod Filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const modCards = document.querySelectorAll('.mod-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    modCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.3s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- Scroll Reveal Animation ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe mod cards and other elements
document.querySelectorAll('.mod-card, .step, .install-step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ---- Particle System (Minecraft-style floating pixels) ----
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = 40;

// Minecraft-themed colors
const particleColors = [
  '#5de8e8', // diamond
  '#5d9e3f', // green
  '#f5c542', // gold
  '#17dd62', // emerald
  '#e03030', // redstone
  '#9b59b6', // purple
  '#ffffff',  // white
];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height + canvas.height;
    this.size = Math.floor(Math.random() * 4 + 2) * 2; // pixel sizes: 4, 6, 8, 10
    this.speedY = -(Math.random() * 0.5 + 0.2);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.color = particleColors[Math.floor(Math.random() * particleColors.length)];
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life = 1;
    this.decay = Math.random() * 0.002 + 0.001;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
    this.opacity = this.life * 0.5;

    if (this.life <= 0 || this.y < -20) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    // Pixel-art square particles
    ctx.fillRect(
      Math.floor(this.x / 2) * 2,
      Math.floor(this.y / 2) * 2,
      this.size,
      this.size
    );
    ctx.restore();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height; // spread initial positions
    particles.push(p);
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

// Init
resizeCanvas();
initParticles();
animateParticles();

window.addEventListener('resize', () => {
  resizeCanvas();
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 64; // navbar height
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Download button click effect ----
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    showToast('¡Descarga iniciada! Revisa tu carpeta de descargas.');
  });
}

// ---- Mod card hover sound effect (visual pulse) ----
modCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const header = card.querySelector('.mod-card-header');
    if (header) {
      header.style.transition = 'all 0.3s ease';
    }
  });
});

// ---- Stagger mod card animations on load ----
window.addEventListener('load', () => {
  const visibleCards = document.querySelectorAll('.mod-card:not(.hidden)');
  visibleCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.05}s`;
  });
});

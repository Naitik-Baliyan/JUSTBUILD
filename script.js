// Debug Logging
console.log('JUSTBUILD: script.js loaded');

// Navbar scroll logic
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
    console.log('Navbar initialized');
  }
}

// Scroll reveal logic with Fail-Safe
function initReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  console.log(`Reveal: found ${revealElements.length} elements`);
  
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));

  // Fail-safe: Reveal everything after 1 second anyway to prevent blank page
  setTimeout(() => {
    revealElements.forEach(el => el.classList.add('visible'));
  }, 1000);
}

// Service tabs
function switchService(i) {
  document.querySelectorAll('.service-tab').forEach((t, idx) => t.classList.toggle('active', idx === i));
  document.querySelectorAll('.service-detail').forEach((d, idx) => d.classList.toggle('active', idx === i));
}

// FAQ
function toggleFAQ(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Form submit
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form && success) {
    form.style.display = 'none';
    success.style.display = 'block';
  }
}

// Mobile menu
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const cta = document.querySelector('.nav-cta');
  if (!links || !cta) return;
  const show = (links.style.display !== 'flex');
  if (show) {
    links.style.cssText = 'display:flex;flex-direction:column;position:absolute;top:68px;left:0;right:0;background:white;padding:20px 5%;box-shadow:0 8px 24px rgba(0,0,0,0.1);z-index:99';
    cta.style.cssText = 'display:block;position:absolute;top:68px;left:0;right:0;margin:0 5% 20px;text-align:center;background:var(--blue);color:white;padding:12px;border-radius:8px;text-decoration:none;z-index:99';
  } else {
    links.style.cssText = '';
    cta.style.cssText = '';
  }
}

// Global exposure
window.switchService = switchService;
window.toggleFAQ = toggleFAQ;
window.submitForm = submitForm;
window.toggleMenu = toggleMenu;

// 3D Tilt Engine
function initTilt() {
  const elements = document.querySelectorAll('[data-tilt]');
  
  elements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
      const rotateY = ((x - centerX) / centerX) * 10;
      
      el.style.setProperty('--rx', `${rotateX}deg`);
      el.style.setProperty('--ry', `${rotateY}deg`);
      el.style.setProperty('--ty', `-5px`); // Lift up slightly
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--ty', '0px');
    });
  });
}

// Custom Cursor Engine
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor || window.innerWidth <= 1024) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth follow (Lerp)
  function animate() {
    let dx = mouseX - cursorX;
    let dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animate);
  }
  animate();

  // Interaction scaling
  const targets = 'a, button, [data-tilt], input, textarea, .faq-q';
  document.querySelectorAll(targets).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

// Scroll Progress Bar
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    bar.style.width = scrolled + "%";
  });
}

// Hero Parallax (Refined for smoothness)
function initHeroParallax() {
  const hero = document.getElementById('hero');
  const cards = document.querySelectorAll('.hero-card');
  if (!hero || window.innerWidth <= 1024) return;

  hero.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 45;
    const y = (window.innerHeight / 2 - e.pageY) / 45;

    cards.forEach((card, i) => {
      const depth = (i + 1) * 15;
      card.style.setProperty('--rx', `${y}deg`);
      card.style.setProperty('--ry', `${-x}deg`);
      card.style.setProperty('--tz', `${depth}px`);
    });
  });
}

// Mobile Orientation Tilt (Simplified)
function initMobileTilt() {
  if (window.innerWidth > 1024) return;
  window.addEventListener('deviceorientation', (e) => {
    const tiltX = Math.round(e.beta) / 4;
    const tiltY = Math.round(e.gamma) / 4;
    document.documentElement.style.setProperty('--rx', `${tiltX}deg`);
    document.documentElement.style.setProperty('--ry', `${tiltY}deg`);
  });
}

// 3D Tagline Engine
function init3DText() {
  const tagline = document.getElementById('tagline-3d');
  if (!tagline) return;

  const text = tagline.dataset.text || tagline.innerText;
  const words = text.split(' ');
  tagline.innerHTML = ''; // Clear original

  words.forEach((word, wordIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.style.whiteSpace = 'nowrap';
    wordSpan.style.display = 'inline-block';
    
    [...word].forEach((char, charIdx) => {
      const charSpan = document.createElement('span');
      charSpan.innerText = char;
      charSpan.classList.add('char-3d');
      // Sequential delay calculation
      const delay = (wordIdx * 0.1) + (charIdx * 0.03);
      charSpan.style.transitionDelay = `${delay}s`;
      wordSpan.appendChild(charSpan);
    });

    tagline.appendChild(wordSpan);
    // Add space between words
    if (wordIdx < words.length - 1) {
      const space = document.createTextNode(' ');
      tagline.appendChild(space);
    }
  });

  // Trigger animation after splitting
  setTimeout(() => {
    tagline.classList.add('visible');
    tagline.querySelectorAll('.char-3d').forEach(el => el.classList.add('animate'));
  }, 300);
}

// Inbound Booting
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReveal();
  initTilt();
  initHeroParallax();
  initCustomCursor();
  initProgressBar();
  initCounters();
  initMobileTilt();
  init3DText();
});

// Backup Boot
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initNavbar();
  initReveal();
  initTilt();
  initHeroParallax();
  initCustomCursor();
  initProgressBar();
  initCounters();
  initMobileTilt();
}

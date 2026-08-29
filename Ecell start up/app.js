/* ==========================================================================
   E-CELL PLATFORM - MASTER JAVASCRIPT
   Interactivity, Animations, Theme Switcher, Live Ticket & Startup Directory
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollReveal();
  initStatCounters();
  init3DTilt();
  initContactForm();
  initTicketGenerator();
  initStartupShowcase();
});

/* --- 1. THEME SWITCHER --- */
function initThemeToggle() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('ecell_theme') || 'dark';

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      localStorage.setItem('ecell_theme', isLight ? 'light' : 'dark');
      showToast(isLight ? 'Switched to Light Mode' : 'Switched to Dark Luxury Mode');
    });
  });
}

/* --- 2. MOBILE NAVIGATION DRAWER --- */
function initMobileNav() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
}

/* --- 3. SCROLL REVEAL ANIMATIONS --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

/* --- 4. ANIMATED STAT COUNTERS --- */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        const targetVal = parseInt(entry.target.getAttribute('data-target'), 10);
        const suffix = entry.target.getAttribute('data-suffix') || '';
        let current = 0;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / targetVal));

        const timer = setInterval(() => {
          current += Math.ceil(targetVal / 50);
          if (current >= targetVal) {
            current = targetVal;
            clearInterval(timer);
          }
          entry.target.textContent = current.toLocaleString() + suffix;
        }, stepTime);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => observer.observe(num));
}

/* --- 5. 3D TILT EFFECT FOR CARDS --- */
function init3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* --- 6. CONTACT FORM VALIDATION & TOAST --- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    cname: { el: document.getElementById('cname'), min: 2, msg: 'Name must be at least 2 characters.' },
    cemail: { el: document.getElementById('cemail'), pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'Please enter a valid email address.' },
    cmessage: { el: document.getElementById('cmessage'), min: 10, msg: 'Message must be at least 10 characters.' }
  };

  const charCounter = document.getElementById('charCounter');
  if (fields.cmessage.el && charCounter) {
    fields.cmessage.el.addEventListener('input', (e) => {
      const len = e.target.value.length;
      charCounter.textContent = `${len} / 500 characters`;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.keys(fields).forEach(key => {
      const field = fields[key];
      const val = field.el ? field.el.value.trim() : '';
      let fieldValid = true;

      if (field.min && val.length < field.min) fieldValid = false;
      if (field.pattern && !field.pattern.test(val)) fieldValid = false;

      const wrapper = field.el ? field.el.closest('.field') : null;
      if (wrapper) {
        if (!fieldValid) {
          wrapper.classList.add('error');
          isValid = false;
        } else {
          wrapper.classList.remove('error');
        }
      }
    });

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(() => {
        showToast('Message sent! Our team will contact you shortly.');
        form.reset();
        if (charCounter) charCounter.textContent = '0 / 500 characters';
        if (submitBtn) submitBtn.disabled = false;
      }, 600);
    }
  });
}

/* --- 7. REAL-TIME TICKET GENERATOR (register.html) --- */
function initTicketGenerator() {
  const regForm = document.getElementById('registerForm');
  const ticketCard = document.getElementById('ticketCard');
  if (!regForm || !ticketCard) return;

  // Live Fields
  const nameInput = document.getElementById('fullName');
  const startupInput = document.getElementById('startupName');
  const trackSelect = document.getElementById('trackSelect');
  const roleSelect = document.getElementById('roleSelect');

  // Stub Preview Elements
  const stubName = document.getElementById('stubName');
  const stubStartup = document.getElementById('stubStartup');
  const stubTrack = document.getElementById('stubTrack');
  const stubCode = document.getElementById('stubCode');

  // Auto Generate Unique Code
  const randomRef = 'EC26-' + Math.floor(1000 + Math.random() * 9000) + '-X';
  if (stubCode) stubCode.textContent = randomRef;

  function updateStub() {
    if (stubName && nameInput) stubName.textContent = nameInput.value.trim() || 'Alex Mercer';
    if (stubStartup && startupInput) stubStartup.textContent = startupInput.value.trim() || 'NovaTech AI';
    if (stubTrack && trackSelect) stubTrack.textContent = trackSelect.options[trackSelect.selectedIndex].text;
  }

  if (nameInput) nameInput.addEventListener('input', updateStub);
  if (startupInput) startupInput.addEventListener('input', updateStub);
  if (trackSelect) trackSelect.addEventListener('change', updateStub);

  regForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullNameVal = nameInput ? nameInput.value.trim() : '';
    const emailInput = document.getElementById('emailAddress');
    const emailVal = emailInput ? emailInput.value.trim() : '';

    if (fullNameVal.length < 2) {
      showToast('Please enter your full name', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    // Trigger Confetti
    triggerConfetti();

    // Fill Receipt Summary
    document.getElementById('rcptName').textContent = fullNameVal;
    document.getElementById('rcptEmail').textContent = emailVal;
    document.getElementById('rcptTrack').textContent = trackSelect ? trackSelect.value : 'Pitch Competition';
    document.getElementById('rcptCode').textContent = randomRef;

    ticketCard.classList.add('is-success');
    showToast('Registration Confirmed! Ticket Generated.');
  });
}

/* --- 8. STARTUP SHOWCASE DIRECTORY (startups.html) --- */
const initialStartups = [
  {
    id: 1,
    name: 'NeuralPulse',
    tagline: 'AI Medical Diagnostics',
    category: 'AI/Tech',
    desc: 'Real-time AI diagnostic assistance for rural healthcare clinics across South Asia.',
    upvotes: 142,
    website: 'https://neuralpulse.ai'
  },
  {
    id: 2,
    name: 'PayFlow',
    tagline: 'Micropayments for Creators',
    category: 'FinTech',
    desc: 'Zero-fee UPI micro-transactions engine built for digital creators and independent devs.',
    upvotes: 98,
    website: 'https://payflow.io'
  },
  {
    id: 3,
    name: 'Kinetics Climate',
    tagline: 'Carbon Accounting SaaS',
    category: 'Climate',
    desc: 'Automated Scope 1-3 carbon tracking for mid-market manufacturing companies.',
    upvotes: 210,
    website: 'https://kineticsclimate.com'
  },
  {
    id: 4,
    name: 'EduVibe',
    tagline: 'Interactive AR Chemistry Labs',
    category: 'EdTech',
    desc: 'Immersive augmented reality simulations replacing physical chemistry lab kits in schools.',
    upvotes: 85,
    website: 'https://eduvibe.app'
  },
  {
    id: 5,
    name: 'Aura Consumer',
    tagline: 'Plant-Based Electrolytes',
    category: 'D2C',
    desc: 'Clean organic hydration sticks formulated with coconut water and Himalayan minerals.',
    upvotes: 167,
    website: 'https://aurahydration.co'
  },
  {
    id: 6,
    name: 'RoboSwift',
    tagline: 'Warehouse Autonomous Bots',
    category: 'Hardware',
    desc: 'Affordable cobots designed specifically for small e-commerce fulfillment centers.',
    upvotes: 124,
    website: 'https://roboswift.tech'
  }
];

function initStartupShowcase() {
  const startupGrid = document.getElementById('startupGrid');
  if (!startupGrid) return;

  // Retrieve stored startups or initialize
  let startups = JSON.parse(localStorage.getItem('ecell_startups')) || initialStartups;
  let activeCategory = 'All';
  let searchQuery = '';

  function renderGrid() {
    startupGrid.innerHTML = '';

    const filtered = startups.filter(item => {
      const matchesCat = activeCategory === 'All' || item.category.toLowerCase() === activeCategory.toLowerCase();
      const matchesSearch = item.name.toLowerCase().includes(searchQuery) ||
                            item.tagline.toLowerCase().includes(searchQuery) ||
                            item.desc.toLowerCase().includes(searchQuery);
      return matchesCat && matchesSearch;
    });

    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) resultsCount.textContent = `Showing ${filtered.length} startups`;

    if (filtered.length === 0) {
      startupGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">🚀</div>
          <h3 style="font-family: var(--font-heading); color: var(--text-main); font-size: 1.3rem;">No startups found</h3>
          <p style="font-size: 0.9rem;">Try adjusting your search query or filter chips.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'startup-card tilt-card reveal active';
      
      const logoLetter = item.name.charAt(0).toUpperCase();

      card.innerHTML = `
        <span class="card-category-badge">${item.category}</span>
        <div>
          <div class="startup-logo">${logoLetter}</div>
          <h3>${escapeHtml(item.name)}</h3>
          <div class="startup-tagline">${escapeHtml(item.tagline)}</div>
          <p class="startup-desc">${escapeHtml(item.desc)}</p>
        </div>
        <div class="startup-card-footer">
          <button class="upvote-btn ${item.userLiked ? 'liked' : ''}" data-id="${item.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${item.userLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <span>${item.upvotes}</span>
          </button>
          <a href="${item.website}" target="_blank" rel="noopener" class="event-link" style="font-size: 0.82rem;">
            Visit Website &rarr;
          </a>
        </div>
      `;

      startupGrid.appendChild(card);
    });

    // Re-bind upvote listeners
    document.querySelectorAll('.upvote-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        const target = startups.find(s => s.id === id);
        if (target) {
          if (!target.userLiked) {
            target.upvotes += 1;
            target.userLiked = true;
          } else {
            target.upvotes -= 1;
            target.userLiked = false;
          }
          localStorage.setItem('ecell_startups', JSON.stringify(startups));
          renderGrid();
        }
      });
    });

    init3DTilt();
  }

  // Filter Chips Listener
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.getAttribute('data-category');
      renderGrid();
    });
  });

  // Search Input Listener
  const searchInput = document.getElementById('startupSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderGrid();
    });
  }

  // Modal Functionality for Add Startup
  const addModal = document.getElementById('addStartupModal');
  const openBtn = document.getElementById('openAddModalBtn');
  const closeBtn = document.getElementById('closeAddModalBtn');
  const addForm = document.getElementById('addStartupForm');

  if (openBtn && addModal) {
    openBtn.addEventListener('click', () => addModal.classList.add('open'));
  }
  if (closeBtn && addModal) {
    closeBtn.addEventListener('click', () => addModal.classList.remove('open'));
  }
  if (addModal) {
    addModal.addEventListener('click', (e) => {
      if (e.target === addModal) addModal.classList.remove('open');
    });
  }

  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('sName').value.trim();
      const tagline = document.getElementById('sTagline').value.trim();
      const category = document.getElementById('sCategory').value;
      const desc = document.getElementById('sDesc').value.trim();
      const website = document.getElementById('sWebsite').value.trim() || '#';

      if (name.length < 2 || desc.length < 10) {
        showToast('Please fill out all required fields correctly', 'error');
        return;
      }

      const newStartup = {
        id: Date.now(),
        name,
        tagline,
        category,
        desc,
        upvotes: 1,
        userLiked: true,
        website
      };

      startups.unshift(newStartup);
      localStorage.setItem('ecell_startups', JSON.stringify(startups));

      renderGrid();
      addForm.reset();
      if (addModal) addModal.classList.remove('open');
      showToast('🚀 Your startup has been listed on E-Cell!');
    });
  }

  renderGrid();
}

/* --- UTILITY: TOAST DISPATCHER --- */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-coral);">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* --- UTILITY: CELEBRATORY CONFETTI --- */
function triggerConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#ff4e33', '#f59e0b', '#10b981', '#6366f1', '#ffffff'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }

  let animationFrame;
  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.4; // gravity
      p.rotation += p.vRot;

      if (p.y < canvas.height) alive = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });

    if (alive) {
      animationFrame = requestAnimationFrame(update);
    } else {
      cancelAnimationFrame(animationFrame);
      canvas.remove();
    }
  }

  update();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[m]);
}

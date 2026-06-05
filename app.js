document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initThemeToggle();
  initProgramsTabs();
  initStatsCounter();
  initEmpowermentBoard();
  initTestimonialsSlider();
  initVolunteerForm();
  initConfettiCanvas();
});

function initMobileMenu() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta-mobile');

  if (!mobileToggle || !navMenu) return;

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('open')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  });
}

function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
  } else {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  });
}

function initProgramsTabs() {
  const tabButtons = document.querySelectorAll('#program-tabs .tab-btn');
  const tabPanes = document.querySelectorAll('.tab-content-container .tab-pane');

  if (tabButtons.length === 0 || tabPanes.length === 0) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));
      btn.classList.add('active');
      const targetId = `tab-${btn.dataset.tab}`;
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

function initStatsCounter() {
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');

  if (!statsSection || statNumbers.length === 0) return;

  let hasRun = false;

  const startCounters = () => {
    statNumbers.forEach(num => {
      const target = parseInt(num.dataset.target, 10);
      const duration = 1800;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);

        if (target === 100) {
          num.textContent = `${currentValue}%`;
        } else {
          num.textContent = `${currentValue}+`;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          num.textContent = target === 100 ? '100%' : `${target}+`;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasRun) {
        startCounters();
        hasRun = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(statsSection);
}

function initEmpowermentBoard() {
  const noteForm = document.getElementById('note-form');
  const noteAuthorInput = document.getElementById('note-author');
  const noteTextInput = document.getElementById('note-text');
  const boardCanvas = document.getElementById('board-canvas');
  const boardEmptyState = document.getElementById('board-empty-state');
  const colorDots = document.querySelectorAll('.color-dot');

  if (!noteForm || !boardCanvas) return;

  let selectedColor = 'pink';

  const defaultNotes = [
    {
      id: 1,
      author: 'Priya Sharma (Mentor)',
      text: "You are capable of doing amazing things! Don't let the fear of not knowing hold you back from starting. 💜",
      color: 'purple',
      rotation: -2,
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 2,
      author: 'Anjali (Student)',
      text: 'Joining She Can was the best decision! I made my first portfolio site today and no one laughed at my questions. 🌱',
      color: 'pink',
      rotation: 3,
      createdAt: Date.now() - 86400000
    },
    {
      id: 3,
      author: 'Riya K.',
      text: 'Every expert was once a beginner who refused to give up. Keep coding, sisters! ✨',
      color: 'yellow',
      rotation: -1,
      createdAt: Date.now() - 3600000 * 4
    },
    {
      id: 4,
      author: 'Sofia R.',
      text: 'We rise by lifting others. Happy learning to everyone joining the new tech bootcamps! 👩🏽‍💻',
      color: 'blue',
      rotation: 2,
      createdAt: Date.now() - 1800000
    }
  ];

  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      selectedColor = dot.dataset.color;
    });
  });

  const getNotes = () => {
    const raw = localStorage.getItem('empowerment_notes');
    if (!raw) {
      localStorage.setItem('empowerment_notes', JSON.stringify(defaultNotes));
      return defaultNotes;
    }
    return JSON.parse(raw);
  };

  const saveNotes = (notes) => {
    localStorage.setItem('empowerment_notes', JSON.stringify(notes));
  };

  const formatDate = (timestamp) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const renderNote = (note) => {
    const noteEl = document.createElement('div');
    noteEl.className = `sticky-note color-${note.color}`;
    noteEl.dataset.id = note.id;
    noteEl.style.transform = `rotate(${note.rotation || 0}deg)`;

    noteEl.innerHTML = `
      <button class="delete-note-btn" aria-label="Delete note"><i class="fa-solid fa-xmark"></i></button>
      <p>${escapeHTML(note.text)}</p>
      <div class="sticky-note-footer">
        <span class="note-author">${escapeHTML(note.author || 'Anonymous')}</span>
        <span class="note-date">${formatDate(note.createdAt)}</span>
      </div>
    `;

    noteEl.querySelector('.delete-note-btn').addEventListener('click', () => {
      let notes = getNotes();
      notes = notes.filter(n => n.id !== note.id);
      saveNotes(notes);
      noteEl.style.opacity = '0';
      noteEl.style.transform = 'scale(0.8)';
      noteEl.style.transition = 'all 0.2s ease';
      setTimeout(() => {
        noteEl.remove();
        if (boardCanvas.querySelectorAll('.sticky-note').length === 0) {
          boardEmptyState.style.display = 'flex';
        }
      }, 200);
    });

    return noteEl;
  };

  const renderAllNotes = () => {
    const notes = getNotes();
    boardCanvas.querySelectorAll('.sticky-note').forEach(n => n.remove());

    if (notes.length === 0) {
      boardEmptyState.style.display = 'flex';
    } else {
      boardEmptyState.style.display = 'none';
      notes.forEach(note => {
        boardCanvas.appendChild(renderNote(note));
      });
    }
  };

  noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = noteTextInput.value.trim();
    if (!text) return;

    const newNote = {
      id: Date.now(),
      author: noteAuthorInput.value.trim() || 'Anonymous',
      text: text.slice(0, 140),
      color: selectedColor,
      rotation: Math.floor(Math.random() * 7) - 3,
      createdAt: Date.now()
    };

    const notes = getNotes();
    notes.unshift(newNote);
    saveNotes(notes);

    boardEmptyState.style.display = 'none';
    boardCanvas.insertBefore(renderNote(newNote), boardCanvas.firstChild);

    noteForm.reset();
    noteAuthorInput.value = '';
    noteTextInput.value = '';
  });

  renderAllNotes();
}

function initTestimonialsSlider() {
  const slider = document.getElementById('testimonials-slider');
  const slides = slider ? slider.querySelectorAll('.testimonial-slide') : [];
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (!slider || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  dotsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = `dot ${idx === 0 ? 'active' : ''}`;
    dot.dataset.index = idx;
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.dot');

  const goToSlide = (index) => {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
  };

  const nextSlide = () => goToSlide(currentIndex + 1);
  const prevSlide = () => goToSlide(currentIndex - 1);

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
    nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
  }

  const startAutoplay = () => {
    autoplayTimer = setInterval(nextSlide, 6000);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    startAutoplay();
  };

  slider.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  slider.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

function initVolunteerForm() {
  const form = document.getElementById('volunteer-form');
  const formSuccess = document.getElementById('form-success-state');
  const formCard = document.getElementById('form-card');
  const resetBtn = document.getElementById('reset-form-btn');
  const submittedNameSpan = document.getElementById('submitted-name');

  if (!form || !formSuccess) return;

  const fields = [
    { id: 'v-name', errorId: 'name-error', check: val => val.trim().length > 0 },
    { id: 'v-email', errorId: 'email-error', check: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) },
    { id: 'v-interest', errorId: 'interest-error', check: val => val !== '' },
    { id: 'v-message', errorId: 'message-error', check: val => val.trim().length > 5 }
  ];

  fields.forEach(field => {
    const el = document.getElementById(field.id);
    if (!el) return;
    const group = el.closest('.form-group');
    const validate = () => {
      if (field.check(el.value)) group.classList.remove('invalid');
    };
    el.addEventListener('input', validate);
    if (el.tagName === 'SELECT') el.addEventListener('change', validate);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isAllValid = true;

    fields.forEach(field => {
      const el = document.getElementById(field.id);
      const group = el.closest('.form-group');
      if (!field.check(el.value)) {
        group.classList.add('invalid');
        isAllValid = false;
      } else {
        group.classList.remove('invalid');
      }
    });

    if (isAllValid) {
      const nameVal = document.getElementById('v-name').value;
      submittedNameSpan.textContent = escapeHTML(nameVal);

      form.style.opacity = '0';
      form.style.transition = 'opacity 0.25s ease';

      setTimeout(() => {
        form.style.display = 'none';
        formSuccess.style.display = 'flex';
        formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        triggerConfettiBurst();
      }, 250);
    }
  });

  resetBtn.addEventListener('click', () => {
    formSuccess.style.display = 'none';
    form.reset();
    form.style.display = 'block';
    form.style.opacity = '1';
  });
}

let confettiParticles = [];
let confettiCtx = null;
let confettiCanvas = null;
let animationId = null;

function initConfettiCanvas() {
  confettiCanvas = document.getElementById('confetti-canvas');
  if (!confettiCanvas) return;
  confettiCtx = confettiCanvas.getContext('2d');
  const resizeCanvas = () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
}

class ConfettiParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 7 + 5;
    this.speedX = Math.random() * 10 - 5;
    this.speedY = Math.random() * -10 - 5;
    this.gravity = 0.28;
    this.friction = 0.98;
    this.opacity = 1;
    this.fade = Math.random() * 0.012 + 0.007;
    const colors = ['#8b5cf6', '#ec4899', '#3b82f6', '#f59e0b', '#10b981', '#f472b6'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 8 - 4;
  }

  update() {
    this.speedX *= this.friction;
    this.speedY += this.gravity;
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    this.opacity -= this.fade;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
    ctx.restore();
  }
}

function triggerConfettiBurst() {
  if (!confettiCanvas || !confettiCtx) return;
  if (animationId) {
    cancelAnimationFrame(animationId);
    confettiParticles = [];
  }
  const rect = document.getElementById('form-card').getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 3;
  for (let i = 0; i < 120; i++) {
    confettiParticles.push(new ConfettiParticle(startX, startY + window.scrollY));
  }
  runConfettiLoop();
}

function runConfettiLoop() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles = confettiParticles.filter(p => p.opacity > 0);
  confettiParticles.forEach(p => { p.update(); p.draw(confettiCtx); });
  if (confettiParticles.length > 0) {
    animationId = requestAnimationFrame(runConfettiLoop);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    animationId = null;
  }
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}
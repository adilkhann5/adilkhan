/* ==============================
   Theme & Pro Design Options
   ============================== */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const optionsToggle = document.getElementById('optionsToggle');
const optionsPanel = document.getElementById('optionsPanel');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('ak-theme', theme);
}

function applyAccent(accent) {
  html.setAttribute('data-accent', accent);
  localStorage.setItem('ak-accent', accent);
  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.accent === accent);
  });
}

// Load saved preferences
const savedTheme = localStorage.getItem('ak-theme');
const savedAccent = localStorage.getItem('ak-accent');
if (savedTheme) applyTheme(savedTheme);
if (savedAccent) applyAccent(savedAccent);

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

optionsToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  optionsPanel.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!optionsPanel.contains(e.target) && e.target !== optionsToggle) {
    optionsPanel.classList.remove('open');
  }
});

document.querySelectorAll('.swatch').forEach((btn) => {
  btn.addEventListener('click', () => applyAccent(btn.dataset.accent));
});

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
});

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ==============================
   FSc Stream Subject Switcher
   ============================== */
const streams = {
  'pre-eng': [
    { name: 'Mathematics', pct: 90, desc: 'Calculus, algebra, trigonometry, and analytical geometry.' },
    { name: 'Physics', pct: 86, desc: 'Mechanics, waves, electricity, magnetism, and modern physics.' },
    { name: 'Chemistry', pct: 84, desc: 'Physical, inorganic, and organic chemistry fundamentals.' },
    { name: 'English', pct: 88, desc: 'Comprehension, grammar, essays, and clear written expression.' },
    { name: 'Urdu', pct: 82, desc: 'Literature, prose, poetry analysis, and structured writing.' },
    { name: 'Islamiyat / Pak Studies', pct: 92, desc: 'Core ethics, history, and civic foundations.' },
  ],
  'pre-med': [
    { name: 'Biology', pct: 91, desc: 'Cell biology, genetics, human physiology, and ecology.' },
    { name: 'Physics', pct: 84, desc: 'Forces, optics, thermodynamics, and applied physics.' },
    { name: 'Chemistry', pct: 87, desc: 'Biochemistry foundations, organic reactions, and equilibrium.' },
    { name: 'English', pct: 88, desc: 'Comprehension, grammar, essays, and scientific writing.' },
    { name: 'Urdu', pct: 82, desc: 'Literature, prose, poetry analysis, and structured writing.' },
    { name: 'Islamiyat / Pak Studies', pct: 92, desc: 'Core ethics, history, and civic foundations.' },
  ],
  'ics': [
    { name: 'Computer Science', pct: 94, desc: 'Programming fundamentals, logic, databases, and networks.' },
    { name: 'Mathematics', pct: 89, desc: 'Algebra, calculus, vectors, and discrete problem solving.' },
    { name: 'Physics', pct: 85, desc: 'Electricity, electronics, waves, and foundational mechanics.' },
    { name: 'English', pct: 88, desc: 'Technical communication, comprehension, and essays.' },
    { name: 'Urdu', pct: 82, desc: 'Literature, prose, poetry analysis, and structured writing.' },
    { name: 'Islamiyat / Pak Studies', pct: 92, desc: 'Core ethics, history, and civic foundations.' },
  ],
};

const subjectsGrid = document.getElementById('subjectsGrid');

function renderStream(key) {
  subjectsGrid.innerHTML = streams[key]
    .map(
      (s) => `
      <div class="subject-card">
        <div class="subject-top">
          <span class="subject-name">${s.name}</span>
          <span class="subject-pct">${s.pct}%</span>
        </div>
        <p class="subject-desc">${s.desc}</p>
        <div class="progress-track">
          <div class="progress-fill" style="width:${s.pct}%"></div>
        </div>
      </div>`
    )
    .join('');
}

renderStream('pre-eng');

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderStream(btn.dataset.stream);
  });
});

/* ==============================
   Milestones Filter
   ============================== */
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

/* ==============================
   Built-in Pomodoro Study Timer
   ============================== */
let durationSeconds = 25 * 60;
let remainingSeconds = durationSeconds;
let timerId = null;

const timerDisplay = document.getElementById('timerDisplay');
const timerStart = document.getElementById('timerStart');
const timerReset = document.getElementById('timerReset');
const timerStatus = document.getElementById('timerStatus');

function updateClock() {
  const m = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const s = String(remainingSeconds % 60).padStart(2, '0');
  timerDisplay.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  timerStart.textContent = 'Start';
}

timerStart.addEventListener('click', () => {
  if (timerId) {
    stopTimer();
    timerStatus.textContent = 'Paused';
    return;
  }
  timerStart.textContent = 'Pause';
  timerStatus.textContent = 'Focus session in progress...';
  timerId = setInterval(() => {
    if (remainingSeconds <= 0) {
      stopTimer();
      timerStatus.textContent = 'Session complete. Great work!';
      return;
    }
    remainingSeconds--;
    updateClock();
  }, 1000);
});

timerReset.addEventListener('click', () => {
  stopTimer();
  remainingSeconds = durationSeconds;
  updateClock();
  timerStatus.textContent = 'Ready to focus';
});

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    stopTimer();
    durationSeconds = Number(btn.dataset.minutes) * 60;
    remainingSeconds = durationSeconds;
    updateClock();
    timerStatus.textContent = 'Ready to focus';
  });
});

/* ==============================
   Contact Form (Web3Forms)
   ============================== */
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please fill in all fields before sending.';
    formFeedback.className = 'form-feedback err';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    formFeedback.className = 'form-feedback err';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  formFeedback.textContent = '';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: '5a896b52-5fdd-4e20-a469-7ffe80cf6303',
        subject: `New message from ${name} — Adil Khan Portfolio`,
        name,
        email,
        message,
        botcheck: contactForm.botcheck?.checked || false,
      }),
    });
    const result = await response.json();

    if (response.ok && result.success) {
      formFeedback.textContent = `Thanks, ${name}! Your message has been sent successfully.`;
      formFeedback.className = 'form-feedback ok';
      contactForm.reset();
    } else {
      formFeedback.textContent = result.message || 'Could not send message. Please try again.';
      formFeedback.className = 'form-feedback err';
    }
  } catch (err) {
    formFeedback.textContent = 'Network error. Please check your connection and try again.';
    formFeedback.className = 'form-feedback err';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});

/* ==============================
   Scroll Reveal & Footer Year
   ============================== */
document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

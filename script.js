/* ==========================================================
   Antonio Rios-Tous Portfolio — script.js
   Features: accessible mobile menu, dark/light theme toggle,
   JavaScript-generated project gallery (array of objects + loop),
   JSON.stringify / JSON.parse, and contact form validation.
   ========================================================== */

'use strict';

/* ---------- Data: projects stored in an array of objects ---------- */
const projects = [
  {
    id: 1,
    title: 'Community-Centered Digital Strategy Guide',
    category: 'writing',
    categoryLabel: 'Writing',
    status: 'Completed',
    description: 'A proposal for a local Davie, Florida grove that builds on its existing website, online shop, and social media. Written with a constructive, growth-focused tone and respect for "Old Florida" history.',
    tech: ['Technical writing', 'Digital strategy', 'Audience research'],
    image: 'images/project1.jpg',
    alt: 'Cover graphic for the digital strategy guide showing a website, a shopping cart, and a social media icon connected to a central storefront.',
    sample: false
  },
  {
    id: 2,
    title: 'Home Media Preservation Workflow',
    category: 'it',
    categoryLabel: 'IT systems',
    status: 'In progress',
    description: 'A personal system for keeping digital media safe long-term: network storage, disc backups, and checksums to confirm files have not been corrupted.',
    tech: ['NAS storage', 'Checksums', 'Backup planning', 'Windows'],
    image: 'images/project2.jpg',
    alt: 'Diagram of a computer copying files to a network storage drive and an optical disc, with a checkmark for file verification.',
    sample: false
  },
  {
    id: 3,
    title: 'Responsive Portfolio Website',
    category: 'web',
    categoryLabel: 'Web',
    status: 'Completed',
    description: 'This site. Built mobile-first with semantic HTML, Flexbox, CSS Grid, a keyboard-friendly dropdown menu, a theme toggle, and a validated contact form, then deployed on GitHub Pages.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    image: 'images/project3.jpg',
    alt: 'Mockups of this portfolio displayed side by side on a phone, a tablet, and a desktop screen.',
    sample: false
  },
  {
    id: 4,
    title: 'Bilingual Stone-Care Product Guide',
    category: 'web',
    categoryLabel: 'Web',
    status: 'Sample concept',
    description: 'A concept for a simple English/Spanish web page that helps retail customers pick the right cleaner, sealer, or polish for marble, granite, and tile floors.',
    tech: ['HTML5', 'CSS Grid', 'Bilingual content'],
    image: 'images/project4.jpg',
    alt: 'Concept page layout with English and Spanish columns and product cards for floors, countertops, and stairs.',
    sample: true
  }
];

/* ---------- Element references ---------- */
const root = document.documentElement;
const menuButton = document.getElementById('menu-toggle');
const navList = document.getElementById('primary-nav');
const themeButton = document.getElementById('theme-toggle');
const gallery = document.getElementById('project-gallery');
const projectCount = document.getElementById('project-count');
const jsonOutput = document.getElementById('project-json');
const filterButtons = document.querySelectorAll('.filter-btn');
const form = document.getElementById('contact-form');

const STORAGE_KEYS = { theme: 'portfolio-theme', prefs: 'portfolio-prefs' };
const desktopQuery = window.matchMedia('(min-width: 768px)');

/* ---------- Safe localStorage helpers (storage can be blocked) ---------- */
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* Storage unavailable (private mode, etc.). The site still works. */
  }
}

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (err) {
    return fallback;
  }
}

/* ==========================================================
   1. Mobile dropdown navigation
   ========================================================== */
function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  navList.classList.toggle('is-open', isOpen);
  menuButton.querySelector('.menu-label').textContent = isOpen ? 'Close' : 'Menu';
}

function isMenuOpen() {
  return menuButton.getAttribute('aria-expanded') === 'true';
}

menuButton.addEventListener('click', () => {
  setMenuOpen(!isMenuOpen());
});

/* Close after choosing a link (mobile) */
navList.addEventListener('click', (event) => {
  if (event.target.closest('a') && !desktopQuery.matches) {
    setMenuOpen(false);
  }
});

/* Escape closes the menu and returns focus to the button */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen()) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

/* Click or tap outside the header closes the menu */
document.addEventListener('click', (event) => {
  if (isMenuOpen() && !event.target.closest('.site-header')) {
    setMenuOpen(false);
  }
});

/* Reset menu state when resizing to tablet/desktop */
desktopQuery.addEventListener('change', (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});

/* ==========================================================
   2. Dark / light theme toggle
   ========================================================== */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  root.setAttribute('data-theme', theme);
  /* Name stays "Dark theme"; aria-pressed tells screen readers if it is on */
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.querySelector('.theme-icon').innerHTML = isDark ? '&#9728;' : '&#9790;';
}

function getInitialTheme() {
  const saved = loadFromStorage(STORAGE_KEYS.theme, null);
  if (saved === 'dark' || saved === 'light') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

themeButton.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  saveToStorage(STORAGE_KEYS.theme, next);
});

/* ==========================================================
   3. Project gallery: built from the array with a loop
   ========================================================== */
function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'card project-card';
  card.setAttribute('aria-labelledby', `project-${project.id}-title`);

  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.alt;
  img.width = 640;
  img.height = 400;
  img.loading = 'lazy';
  img.decoding = 'async';

  const body = document.createElement('div');
  body.className = 'project-body';

  const heading = document.createElement('h3');
  heading.id = `project-${project.id}-title`;
  heading.textContent = project.title;

  const meta = document.createElement('ul');
  meta.className = 'project-meta';
  meta.setAttribute('aria-label', 'Project details');
  const badges = [project.categoryLabel, project.status];
  for (const text of badges) {
    const li = document.createElement('li');
    li.className = project.sample && text === project.status ? 'badge badge-sample' : 'badge';
    li.textContent = text;
    meta.appendChild(li);
  }

  const description = document.createElement('p');
  description.textContent = project.description;

  const tech = document.createElement('p');
  tech.className = 'project-tech';
  tech.innerHTML = '<strong>Tools:</strong> ';
  tech.append(project.tech.join(', '));

  body.append(heading, meta, description, tech);
  card.append(img, body);
  return card;
}

function renderProjects(filter) {
  const visible = filter === 'all'
    ? projects
    : projects.filter((project) => project.category === filter);

  gallery.innerHTML = '';
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < visible.length; i++) {
    fragment.appendChild(createProjectCard(visible[i]));
  }
  gallery.appendChild(fragment);

  const label = visible.length === 1 ? 'project' : 'projects';
  projectCount.textContent = `Showing ${visible.length} of ${projects.length} ${label}.`;
}

function setActiveFilter(filter) {
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
  renderProjects(filter);
  saveToStorage(STORAGE_KEYS.prefs, { filter: filter, savedAt: new Date().toISOString() });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
});

/* JSON.stringify: show the project data as readable JSON */
function showProjectJson() {
  const summary = projects.map(({ title, category, status, tech }) => ({ title, category, status, tech }));
  jsonOutput.textContent = JSON.stringify(summary, null, 2);
}

/* ==========================================================
   4. Contact form validation
   ========================================================== */
const fieldMessages = {
  name: {
    valueMissing: 'Please enter your name.',
    tooShort: 'Your name must be at least 2 characters.',
    patternMismatch: 'Use letters, spaces, apostrophes, periods, or hyphens only.'
  },
  email: {
    valueMissing: 'Please enter your email address.',
    typeMismatch: 'Enter a valid email address, like name@example.com.'
  },
  topic: { valueMissing: 'Please choose a topic.' },
  language: { valueMissing: 'Please choose English or Spanish.' },
  message: {
    valueMissing: 'Please write a message.',
    tooShort: 'Your message must be at least 20 characters.'
  },
  consent: { valueMissing: 'Please check this box to confirm you understand.' }
};

const labelsForSummary = {
  name: 'Full name',
  email: 'Email address',
  topic: 'Topic',
  language: 'Preferred language',
  message: 'Message',
  consent: 'Demo form confirmation'
};

function getErrorMessage(field) {
  const messages = fieldMessages[field.name] || {};
  const v = field.validity;
  /* minlength isn't checked by the browser for unedited values, so check it here too */
  if (!v.valueMissing && field.minLength > 0 && field.value.trim().length < field.minLength) {
    return messages.tooShort || 'This entry is too short.';
  }
  if (v.valid) return '';
  if (v.valueMissing) return messages.valueMissing || 'This field is required.';
  if (v.typeMismatch) return messages.typeMismatch || 'Please check the format.';
  if (v.tooShort) return messages.tooShort || 'This entry is too short.';
  if (v.tooLong) return 'This entry is too long.';
  if (v.patternMismatch) return messages.patternMismatch || 'Please check the format.';
  return 'Please check this field.';
}

function showFieldError(fieldName, message) {
  const fields = form.querySelectorAll(`[name="${fieldName}"]`);
  const errorEl = document.getElementById(`${fieldName}-error`);
  fields.forEach((field) => field.setAttribute('aria-invalid', message ? 'true' : 'false'));
  errorEl.textContent = message;
}

function validateField(fieldName) {
  const field = form.elements[fieldName];
  /* Radio groups come back as a RadioNodeList; validate the first radio */
  const target = field instanceof RadioNodeList ? field[0] : field;
  const message = getErrorMessage(target);
  showFieldError(fieldName, message);
  return message;
}

function validateForm() {
  const errors = [];
  for (const name of Object.keys(fieldMessages)) {
    const message = validateField(name);
    if (message) errors.push({ name, message });
  }
  return errors;
}

function showErrorSummary(errors) {
  const summary = document.getElementById('form-errors');
  if (errors.length === 0) {
    summary.hidden = true;
    summary.innerHTML = '';
    return;
  }
  const plural = errors.length === 1 ? 'problem' : 'problems';
  summary.innerHTML = `<strong>Please fix ${errors.length} ${plural} before sending:</strong>`;
  const list = document.createElement('ul');
  errors.forEach(({ name, message }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const target = form.elements[name] instanceof RadioNodeList ? form.elements[name][0] : form.elements[name];
    link.href = `#${target.id || name}`;
    link.textContent = `${labelsForSummary[name]}: ${message}`;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      target.focus();
    });
    item.appendChild(link);
    list.appendChild(item);
  });
  summary.appendChild(list);
  summary.hidden = false;
  summary.focus();
}

function updateCharCount() {
  const message = form.elements.message;
  const counter = document.getElementById('message-count');
  const length = message.value.length;
  counter.textContent = `${length} of ${message.maxLength} characters (minimum ${message.minLength})`;
}

let submitAttempted = false;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  submitAttempted = true;
  const status = document.getElementById('form-status');
  status.textContent = '';
  status.classList.remove('is-success');

  const errors = validateForm();
  showErrorSummary(errors);
  if (errors.length > 0) return;

  const firstName = form.elements.name.value.trim().split(' ')[0];
  const language = form.elements.language.value === 'spanish' ? 'Spanish' : 'English';
  status.textContent = `Thanks, ${firstName}! Your message passed validation. I'd reply in ${language}. (Demo only: nothing was sent.)`;
  status.classList.add('is-success');
  form.reset();
  submitAttempted = false;
  updateCharCount();
  Object.keys(fieldMessages).forEach((name) => showFieldError(name, ''));
});

/* Re-check a field as the user fixes it, but only after a submit attempt */
form.addEventListener('input', (event) => {
  if (event.target.name === 'message') updateCharCount();
  if (submitAttempted && event.target.name) validateField(event.target.name);
});
form.addEventListener('change', (event) => {
  if (submitAttempted && event.target.name) validateField(event.target.name);
});

/* ==========================================================
   5. Start up
   ========================================================== */
function init() {
  applyTheme(getInitialTheme());

  /* JSON.parse (inside loadFromStorage) restores the last chosen filter */
  const prefs = loadFromStorage(STORAGE_KEYS.prefs, { filter: 'all' });
  const validFilters = ['all', 'web', 'it', 'writing'];
  const startFilter = prefs && validFilters.includes(prefs.filter) ? prefs.filter : 'all';
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === startFilter));
  });
  renderProjects(startFilter);
  showProjectJson();
  updateCharCount();

  document.getElementById('year').textContent = new Date().getFullYear();
}

init();

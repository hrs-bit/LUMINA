const iconColors = ['c1', 'c2', 'c3', 'c4'];

const categories = [
  { name: 'Social Welfare & Empowerment', icon: '🤝', count: 180 },
  { name: 'Agriculture & Rural', icon: '🌾', count: 145 },
  { name: 'Education & Learning', icon: '📚', count: 120 },
  { name: 'Health & Wellness', icon: '💚', count: 95 },
  { name: 'Business & Entrepreneurship', icon: '💼', count: 88 },
  { name: 'Housing & Shelter', icon: '🏠', count: 72 },
  { name: 'Banking & Finance', icon: '🏦', count: 65 },
  { name: 'Skills & Employment', icon: '⚡', count: 58 },
  { name: 'Women & Child', icon: '🌸', count: 52 },
  { name: 'Transport & Infrastructure', icon: '🚆', count: 45 },
  { name: 'Sports & Culture', icon: '🎭', count: 38 },
  { name: 'Science & IT', icon: '🔬', count: 35 },
  { name: 'Law & Justice', icon: '⚖️', count: 30 },
  { name: 'Travel & Tourism', icon: '✈️', count: 25 },
  { name: 'Tax & Revenue', icon: '📊', count: 20 },
  { name: 'Utility & Sanitation', icon: '💧', count: 18 },
];

const states = [
  { name: 'Andhra Pradesh', icon: '🌴', count: 85 },
  { name: 'Assam', icon: '🌿', count: 68 },
  { name: 'Bihar', icon: '🕌', count: 95 },
  { name: 'Gujarat', icon: '🦁', count: 102 },
  { name: 'Karnataka', icon: '🐘', count: 98 },
  { name: 'Kerala', icon: '🌊', count: 88 },
  { name: 'Maharashtra', icon: '🌆', count: 115 },
  { name: 'Punjab', icon: '🌾', count: 70 },
  { name: 'Rajasthan', icon: '🏜️', count: 82 },
  { name: 'Tamil Nadu', icon: '🛕', count: 108 },
  { name: 'Telangana', icon: '🏛️', count: 75 },
  { name: 'Uttar Pradesh', icon: '🕌', count: 130 },
  { name: 'West Bengal', icon: '🎨', count: 92 },
  { name: 'Delhi', icon: '🏙️', count: 55 },
  { name: 'Jammu & Kashmir', icon: '🏔️', count: 48 },
  { name: 'Goa', icon: '🏖️', count: 38 },
];

const ministries = [
  { name: 'Agriculture & Farmers Welfare', icon: '🌾', count: 85 },
  { name: 'Education', icon: '📚', count: 72 },
  { name: 'Health & Family Welfare', icon: '💚', count: 68 },
  { name: 'Rural Development', icon: '🏘️', count: 58 },
  { name: 'Women & Child Development', icon: '🌸', count: 52 },
  { name: 'Social Justice & Empowerment', icon: '🤝', count: 48 },
  { name: 'Labour & Employment', icon: '⚡', count: 42 },
  { name: 'Housing & Urban Affairs', icon: '🏠', count: 38 },
  { name: 'MSME', icon: '🏭', count: 35 },
  { name: 'Finance', icon: '💰', count: 32 },
  { name: 'Science & Technology', icon: '🔬', count: 28 },
  { name: 'Electronics & IT', icon: '💻', count: 25 },
];

const faqs = [
  {
    q: 'What is Lumina?',
    a: 'Lumina is a modern platform that helps you discover government schemes, check your eligibility, and find clear guides to apply — all in one beautiful experience.',
  },
  {
    q: 'How does eligibility matching work?',
    a: 'Enter a few details about yourself — age, income, occupation, location — and Lumina scans 1,000+ schemes to surface the ones you qualify for, ranked by relevance.',
  },
  {
    q: 'Can I apply directly through Lumina?',
    a: 'Lumina guides you to the official application portal for each scheme. Direct in-app applications are coming in a future update.',
  },
  {
    q: 'Does Lumina cover state schemes too?',
    a: 'Yes. Lumina includes both Central Government and State/UT schemes across all 36 states and union territories.',
  },
  {
    q: 'Is Lumina free to use?',
    a: 'Completely free. Lumina exists to make public benefits accessible to everyone, without paywalls or hidden fees.',
  },
];

function renderGrid(items, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  el.innerHTML = items
    .map(
      (item, i) => `
    <article class="grid-card" tabindex="0">
      <div class="grid-card-icon ${iconColors[i % 4]}">${item.icon}</div>
      <h4>${item.name}</h4>
      <span>${item.count} schemes</span>
    </article>
  `
    )
    .join('');
}

function renderFAQs() {
  const el = document.getElementById('faqList');
  if (!el) return;

  el.innerHTML = faqs
    .map(
      (faq) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false">
        <span>${faq.q}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      <div class="faq-a">
        <div class="faq-a-inner">${faq.a}</div>
      </div>
    </div>
  `
    )
    .join('');

  el.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('open');

      el.querySelectorAll('.faq-item').forEach((f) => {
        f.classList.remove('open');
        f.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });

      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initTabs() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;

      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(`tab-${id}`)?.classList.add('active');
    });
  });
}

function initSelectableCards() {
  document.querySelectorAll('.grid').forEach((grid) => {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.grid-card');
      if (!card) return;

      grid.querySelectorAll('.grid-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });

    grid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.grid-card');
      if (!card) return;
      e.preventDefault();
      grid.querySelectorAll('.grid-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}

function initSearch() {
  const input = document.querySelector('.search-box input');
  const tags = document.querySelectorAll('.hero-tags span');

  tags.forEach((tag) => {
    tag.addEventListener('click', () => {
      tags.forEach((t) => t.classList.remove('active'));
      tag.classList.add('active');

      if (input) {
        input.value = tag.textContent;
        input.focus();
      }
    });
  });
}

function initNavActive() {
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

function initTheme() {
  const btn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('lumina-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  btn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('lumina-theme', next);
  });
}

function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 20);
  });

  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuBtn?.addEventListener('click', () => nav?.classList.toggle('open'));

  nav?.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderGrid(categories, 'categoriesGrid');
  renderGrid(states, 'statesGrid');
  renderGrid(ministries, 'ministriesGrid');
  renderFAQs();
  initTabs();
  initSelectableCards();
  initSearch();
  initNavActive();
  initTheme();
  initHeader();
});

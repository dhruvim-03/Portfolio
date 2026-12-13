// TODO: Replace the placeholder with your Formspree endpoint, for example
// https://formspree.io/f/your-form-id. No message is sent while this is a placeholder.
const FORM_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_FORM_ID';

/* ============================================================
   APP.JS — Main portfolio application logic
   Handles: navigation, scroll, theme, section rendering,
            project routing, intersection observers, toast
   ============================================================ */

// ── Theme ────────────────────────────────────────────────────
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('theme') || 'dark';

function applyTheme(t) {
  root.setAttribute('data-theme', t);
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.innerHTML = t === 'dark' ? icons.sun : icons.moon;
  }
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', currentTheme);
  applyTheme(currentTheme);
}

// ── Icons (inline SVG, 16×16) ─────────────────────────────────
const icons = {
  sun: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  github: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  linkedin: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  mail: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  external: `<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  arrow_right: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrow_left: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  calendar: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  code2: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  layers: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  zap: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  folder: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  star: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  award: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  trophy: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`,
  map_pin: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  copy: `<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  up_arrow: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`,
  info: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  alert: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
};

// ── Navbar ────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Back to top
  const btt = document.getElementById('back-to-top');
  if (btt) {
    if (window.scrollY > 400) btt.classList.add('visible');
    else btt.classList.remove('visible');
  }

  updateActiveNav();
}, { passive: true });

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  const isOpen = mobileMenu.classList.contains('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close mobile menu on nav link click
document.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation');
  });
});

// Active nav on scroll
function updateActiveNav() {
  if (document.getElementById('project-page')?.classList.contains('active')) return;

  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 100) current = sec.id;
  });

  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(a => {
    const active = a.getAttribute('href') === `#${current}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

// ── Back to Top ───────────────────────────────────────────────
document.getElementById('back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg, duration = 2500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ── Copy Email ────────────────────────────────────────────────
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const email = btn.dataset.copy;
    navigator.clipboard.writeText(email).then(() => {
      btn.innerHTML = icons.check + ' Copied!';
      showToast('Email copied to clipboard');
      setTimeout(() => btn.innerHTML = icons.copy + ' Copy', 2000);
    });
  });
});

// ── Scroll Reveal ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Certificate Modal ─────────────────────────────────────────
const certModal = document.getElementById('cert-modal-overlay');
let previousCertTrigger = null;
document.querySelectorAll('[data-img]').forEach(btn => {
  btn.addEventListener('click', () => {
    const img = btn.dataset.img;
    const name = btn.dataset.name;
    previousCertTrigger = btn;
    document.getElementById('cert-modal-img').src = img;
    document.getElementById('cert-modal-img').alt = name;
    document.getElementById('cert-modal-title').textContent = name;
    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('cert-modal-close').focus();
  });
});

document.getElementById('cert-modal-close')?.addEventListener('click', closeCertModal);
certModal?.addEventListener('click', e => { if (e.target === certModal) closeCertModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCertModal(); });

function closeCertModal() {
  certModal?.classList.remove('open');
  document.body.style.overflow = '';
  previousCertTrigger?.focus();
}

// ── Project Routing ───────────────────────────────────────────
const projectPage = document.getElementById('project-page');
const mainContent = document.getElementById('main-content');

function showProject(id) {
  const project = PROJECTS[id];
  if (!project) return;

  document.getElementById('project-page-content').innerHTML = renderProjectDetail(project);
  projectPage.classList.add('active');
  mainContent.classList.add('hidden');
  window.scrollTo(0, 0);

  // Update URL hash
  history.pushState({ project: id }, '', `#project/${id}`);

  // Render Mermaid diagrams after DOM update
  setTimeout(() => {
    renderAllMermaid();
    document.querySelectorAll('.diagram-expand').forEach(button => {
      button.addEventListener('click', () => {
        const wrapper = button.closest('.mermaid-wrapper');
        wrapper?.classList.toggle('diagram-expanded');
        const expanded = wrapper?.classList.contains('diagram-expanded');
        button.textContent = expanded ? 'Close' : 'Expand';
        button.setAttribute('aria-label', `${expanded ? 'Close' : 'Expand'} ${wrapper?.querySelector('.mermaid-title')?.textContent || 'diagram'}`);
      });
    });
    // Re-attach scroll reveal
    document.querySelectorAll('#project-page .reveal').forEach(el => revealObserver.observe(el));
  }, 100);
}

function hideProject() {
  projectPage.classList.remove('active');
  mainContent.classList.remove('hidden');
  history.pushState({}, '', window.location.pathname);
  window.scrollTo(0, 0);
}

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
  if (e.state?.project) {
    showProject(e.state.project);
  } else {
    hideProject();
  }
});

// Handle initial hash
function handleInitialHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const id = hash.replace('#project/', '');
    if (PROJECTS[id]) showProject(id);
  }
}

// ── Project Card Click ────────────────────────────────────────
document.querySelectorAll('[data-project]').forEach(card => {
  card.addEventListener('click', (e) => {
    // Don't trigger if clicking on a link inside the card
    if (e.target.closest('a[href]') && !e.target.closest('[data-project]')) return;
    const id = card.dataset.project;
    if (id) showProject(id);
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showProject(card.dataset.project);
    }
  });
});

// ── Render Project Detail ─────────────────────────────────────
function renderProjectDetail(p) {
  const idx = FEATURED_ORDER.indexOf(p.id);
  const prevId = FEATURED_ORDER[idx - 1];
  const nextId = FEATURED_ORDER[idx + 1];
  const prev = prevId ? PROJECTS[prevId] : null;
  const next = nextId ? PROJECTS[nextId] : null;

  const statusHTML = p.status === 'completed'
    ? `<span class="status-badge status-completed"><span class="dot"></span>Completed</span>`
    : `<span class="status-badge status-progress"><span class="dot"></span>In progress</span>`;
  const headerActionsHTML = `${p.id !== 'routex' && p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-secondary">${icons.github} GitHub repository</a>` : ''}${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary">${icons.external} Live demo</a>` : ''}`;

  const diagramsHTML = (p.diagrams || []).map((d, i) => `
    <div class="mermaid-wrapper reveal">
      <div class="mermaid-heading"><div class="mermaid-title">${d.title}</div><button class="diagram-expand" type="button" aria-label="Expand ${escapeHtml(d.title)} diagram">Expand</button></div>
      <div class="mermaid">${escapeHtml(d.code)}</div>
    </div>
  `).join('');

  const featuresHTML = (p.features || []).map(f => `<div class="feature-item">${f}</div>`).join('');

  const stackHTML = Object.entries(p.stackCategories || {}).map(([cat, items]) => `
    <div>
      <div class="sidebar-card-title" style="margin-bottom:8px">${cat}</div>
      <div class="tag-list">
        ${items.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('<div class="divider"></div>');

  const highlightsHTML = (p.highlights || []).map(h => `
    <div class="timeline-bullet">${h}</div>
  `).join('');

  const folderHTML = p.folderStructure
    ? `<pre class="folder-tree">${escapeHtml(p.folderStructure)}</pre>`
    : '';

  const deployNoteHTML = p.deploymentNote
    ? `<div class="about-quote" style="border-color:#fbbf24;background:rgba(251,191,36,0.08);">
        <p style="font-style:normal;font-size:0.875rem;color:var(--text-muted);">${icons.alert} ${p.deploymentNote}</p>
       </div>`
    : '';

  return `
    <div class="project-detail-hero">
      <div class="container">
        <div class="project-detail-breadcrumb">
          <button onclick="hideProject()" style="background:none;border:none;cursor:pointer;color:var(--accent);font-family:var(--font-mono);font-size:0.75rem;display:flex;align-items:center;gap:6px;">
            ${icons.arrow_left} Back to projects
          </button>
          <span>/</span>
          <span>${p.title}</span>
        </div>

        <span class="project-detail-category">${p.category}</span>

        <h1 class="project-detail-title">${p.emoji} ${p.title}</h1>
        <p class="project-detail-subtitle">${p.overview}</p>
        ${p.role ? `<p class="project-role"><strong>My role:</strong> ${p.role}</p>` : ''}

        <div class="project-detail-meta">
          ${statusHTML}
          ${p.timeline ? `<div class="project-meta-item">${icons.calendar} <span>${p.timeline}</span></div>` : ''}
        </div>

        <div class="project-detail-actions">${headerActionsHTML}</div>
      </div>
    </div>

    <div class="project-detail-content">
      <div class="container">
        <div class="project-detail-layout">
          <div class="project-detail-main">

            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.info} Problem Statement</h2>
              <div class="detail-text">${markdownToHtml(p.problem)}</div>
            </div>

            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.zap} Proposed Solution</h2>
              <div class="detail-text">${markdownToHtml(p.solution)}</div>
              ${deployNoteHTML}
            </div>

            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.star} Features</h2>
              <div class="feature-list">${featuresHTML}</div>
            </div>

            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.layers} Architecture & Implementation</h2>
              <div class="detail-text">${markdownToHtml(p.architecture)}</div>
            </div>

            ${diagramsHTML ? `
            <div class="detail-section">
              <h2 class="detail-section-title reveal">${icons.code2} Technical Documentation & Diagrams</h2>
              ${diagramsHTML}
            </div>` : ''}

            ${folderHTML ? `
            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.folder} Project Structure</h2>
              ${folderHTML}
            </div>` : ''}

            ${p.highlights ? `
            <div class="detail-section reveal">
              <h2 class="detail-section-title">${icons.star} Technical Highlights</h2>
              <div class="timeline-body">
                <div class="timeline-bullets">${highlightsHTML}</div>
              </div>
            </div>` : ''}

            <div class="project-nav">
              ${prev ? `
                <button class="project-nav-btn" onclick="showProject('${prev.id}')" aria-label="Previous project: ${prev.title}">
                  ${icons.arrow_left}
                  <div>
                    <div class="project-nav-label">Previous</div>
                    <div class="project-nav-title">${prev.emoji} ${prev.title}</div>
                  </div>
                </button>` : '<div></div>'}

              ${next ? `
                <button class="project-nav-btn next" onclick="showProject('${next.id}')" aria-label="Next project: ${next.title}">
                  ${icons.arrow_right}
                  <div>
                    <div class="project-nav-label">Next</div>
                    <div class="project-nav-title">${next.emoji} ${next.title}</div>
                  </div>
                </button>` : ''}
            </div>
          </div>

          <aside class="project-detail-sidebar">
            <div class="sidebar-card">
              <div class="sidebar-card-title">Links</div>
              <div class="sidebar-links">
                <a href="${p.github}" target="_blank" rel="noopener" class="sidebar-link">
                ${icons.github} GitHub repository
                </a>
                ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="sidebar-link">
                  ${icons.external} Live demo
                </a>` : ''}
              </div>
            </div>

            <div class="sidebar-card">
              <div class="sidebar-card-title">Technology Stack</div>
              ${stackHTML}
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}

// ── Mermaid Rendering ─────────────────────────────────────────
function renderAllMermaid() {
  if (typeof mermaid === 'undefined') return;
  mermaid.initialize({
    startOnLoad: false,
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'default' : 'dark',
    themeVariables: {
      darkMode: currentTheme === 'dark',
      background: '#1a1b2e',
      primaryColor: '#21223a',
      primaryTextColor: '#f0e8e2',
      primaryBorderColor: '#4a4e69',
      lineColor: '#9a8c98',
      secondaryColor: '#4a4e69',
      tertiaryColor: '#12131f',
      edgeLabelBackground: '#21223a',
      nodeTextColor: '#f0e8e2',
      clusterBkg: '#1e1f35',
      titleColor: '#c9b1a7',
    },
    flowchart: { htmlLabels: true, curve: 'basis' },
    sequence: { actorMargin: 50 },
    securityLevel: 'loose',
  });

  document.querySelectorAll('.mermaid').forEach(async (el, i) => {
    if (el.dataset.rendered) return;
    el.dataset.rendered = 'true';
    try {
      const code = el.textContent.trim();
      const id = `mermaid-diagram-${Date.now()}-${i}`;
      const { svg } = await mermaid.render(id, code);
      el.innerHTML = svg;
    } catch (err) {
      el.innerHTML = `<pre style="font-size:0.75rem;color:var(--text-faint);overflow:auto;">${escapeHtml(el.textContent)}</pre>`;
    }
  });
}

// ── Utilities ─────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function markdownToHtml(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^#{1,3} (.+)$/gm, '<h4 style="color:var(--text);margin:1rem 0 0.5rem;font-size:1rem;">$1</h4>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ordered-list-item">$1</li>')
    .replace(/(<li class="ordered-list-item">.*?<\/li>\s*)+/gs, m => `<ol class="detail-ordered-list">${m}</ol>`)
    .replace(/^- (.+)$/gm, '<li style="margin:4px 0;color:var(--text-muted);">$1</li>')
    .replace(/(<li[^>]*>.*<\/li>\s*)+/gs, m => `<ul style="margin:0.5rem 0;padding-left:1.25rem;">${m}</ul>`)
    .replace(/^> (.+)$/gm, '<blockquote style="border-left:3px solid var(--accent);padding:0.5rem 1rem;margin:0.75rem 0;background:var(--accent-soft);border-radius:0 6px 6px 0;color:var(--text-muted);">$1</blockquote>')
    .replace(/\n\n/g, '</p><p style="color:var(--text-muted);line-height:1.75;margin-bottom:1rem;">')
    .replace(/^/, '<p style="color:var(--text-muted);line-height:1.75;margin-bottom:1rem;">')
    .replace(/$/, '</p>');
}

// ── Contact Form ──────────────────────────────────────────────
document.getElementById('contact-form')?.addEventListener('submit', async function(event) {
  event.preventDefault();
  const form = this;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('contact-status');
  const fallback = document.getElementById('mail-fallback');
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  status.hidden = true;
  fallback.hidden = true;
  fallback.removeAttribute('href');
  button.disabled = true;
  button.textContent = 'Sending…';

  try {
    if (!name || !email || !message) throw new Error('Please complete all fields.');
    if (FORM_ENDPOINT.includes('REPLACE_WITH_FORM_ID')) {
      throw new Error('The contact form is not connected yet.');
    }

    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, _replyto: email, message }),
    });
    if (!response.ok) throw new Error('The message could not be sent.');

    status.textContent = 'Thanks — your message was sent successfully.';
    status.className = 'form-status success';
    status.hidden = false;
    form.reset();
  } catch (error) {
    const subject = encodeURIComponent(`Portfolio contact: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    fallback.href = `mailto:dhruvimishra23@gmail.com?subject=${subject}&body=${body}`;
    fallback.hidden = false;
    status.textContent = `${error.message || 'The message could not be sent.'} You can use the email option below.`;
    status.className = 'form-status error';
    status.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = 'Send message';
  }
});

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  handleInitialHash();
  updateActiveNav();

  // Init mermaid when it loads (it's loaded via CDN defer)
  if (typeof mermaid !== 'undefined') renderAllMermaid();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (mobileMenu?.classList.contains('open')) {
      mobileMenu.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      hamburger?.setAttribute('aria-label', 'Open navigation');
    }
    document.querySelectorAll('.diagram-expanded').forEach(wrapper => {
      wrapper.classList.remove('diagram-expanded');
      const button = wrapper.querySelector('.diagram-expand');
      if (button) button.textContent = 'Expand';
    });
  }
});

// Also run when mermaid loads asynchronously
window.addEventListener('load', () => {
  if (typeof mermaid !== 'undefined') renderAllMermaid();
});

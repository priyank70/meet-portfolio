/**
 * Case Study Modal — Meet Maraviya Portfolio
 * Right-side drawer on desktop, bottom sheet on mobile.
 */
window.modal = (() => {

  let overlay, panel, body;
  let currentId = null;

  function init() {
    overlay = document.getElementById('modal-overlay');
    panel   = document.getElementById('modal-panel');
    body    = document.getElementById('modal-body');

    if (!overlay) return;

    // Close on backdrop click
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.classList.contains('modal-backdrop')) {
        close();
      }
    });

    // Close on ESC
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && currentId) close();
    });
  }

  function open(projectId) {
    const project = portfolioData.projects.find(p => p.id === projectId);
    if (!project) return;

    currentId = projectId;

    // Render content
    const headerTitle = document.getElementById('modal-header-title');
    const headerDot   = document.getElementById('modal-category-dot');
    const catColor    = window.utils.getCategoryColor(project.category);

    if (headerTitle) headerTitle.textContent = project.title;
    if (headerDot)   headerDot.style.background = catColor;

    if (body) {
      body.innerHTML = window.components.renderModalContent(project);
      body.scrollTop = 0;
    }

    // Show overlay
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Init comparison slider after render
    window.comparison.reinit();

    // Focus trap
    requestAnimationFrame(() => {
      const closeBtn = panel?.querySelector('.modal-close');
      closeBtn?.focus();
    });
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    currentId = null;

    // Clear after animation
    setTimeout(() => {
      if (body) body.innerHTML = '';
    }, 400);
  }

  return { init, open, close };

})();

/**
 * Full Page Image Lightbox
 */
window.lightbox = (() => {
  let beforeSrc = '';
  let afterSrc = '';
  let currentMode = 'before';

  function open(before, after) {
    beforeSrc = before;
    afterSrc = after;
    setMode('before');
    const overlay = document.getElementById('lightbox-overlay');
    if (overlay) overlay.classList.add('is-open');
  }

  function close() {
    const overlay = document.getElementById('lightbox-overlay');
    if (overlay) overlay.classList.remove('is-open');
  }

  function setMode(mode) {
    currentMode = mode;
    const img = document.getElementById('lightbox-image');
    if (img) img.src = mode === 'before' ? beforeSrc : afterSrc;
    
    document.querySelectorAll('.lightbox-tab').forEach(t => t.classList.remove('active'));
    const activeTab = document.querySelector(`.lightbox-tab[data-mode="${mode}"]`);
    if (activeTab) activeTab.classList.add('active');
  }

  return { open, close, setMode };
})();

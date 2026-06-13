/**
 * Filters & Search — Meet Maraviya Portfolio
 * Manages filter state and renders filtered project grid.
 */
window.filters = (() => {

  // ─── State ────────────────────────────────────────────
  let state = {
    query:    '',
    category: 'all',
    sort:     'newest'
  };

  const { projectSearchString } = window.utils;
  const { renderProjectCard, renderEmptyState } = window.components;

  // ─── Filter & sort projects ────────────────────────────
  function getFilteredProjects() {
    let projects = [...portfolioData.projects];

    // Category filter
    if (state.category !== 'all') {
      projects = projects.filter(p => p.category === state.category);
    }

    // Search filter
    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      projects = projects.filter(p => projectSearchString(p).includes(q));
    }

    // Sort
    switch (state.sort) {
      case 'newest':
        projects.sort((a, b) => {
          const dateA = new Date(a.date.split(' ').reverse().join(' '));
          const dateB = new Date(b.date.split(' ').reverse().join(' '));
          return dateB - dateA;
        });
        break;
      case 'oldest':
        projects.sort((a, b) => {
          const dateA = new Date(a.date.split(' ').reverse().join(' '));
          const dateB = new Date(b.date.split(' ').reverse().join(' '));
          return dateA - dateB;
        });
        break;
      case 'category':
        projects.sort((a, b) => a.category.localeCompare(b.category));
        break;
      case 'featured':
        projects.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return projects;
  }

  // ─── Render grid ──────────────────────────────────────
  function renderGrid() {
    const grid = document.getElementById('project-grid');
    const countEl = document.getElementById('results-count');
    if (!grid) return;

    const projects = getFilteredProjects();

    // Update count
    if (countEl) {
      countEl.innerHTML = `<span>${projects.length}</span> project${projects.length !== 1 ? 's' : ''}`;
    }

    if (projects.length === 0) {
      grid.innerHTML = renderEmptyState(state.query, state.category);
      return;
    }

    // Animate out → swap → animate in
    grid.style.opacity = '0.4';
    grid.style.transform = 'translateY(8px)';
    grid.style.transition = 'opacity 0.15s ease, transform 0.15s ease';

    setTimeout(() => {
      grid.innerHTML = projects.map((p, i) => renderProjectCard(p, i)).join('');

      // Re-observe new cards for scroll animation
      if (window.scrollAnimations) {
        window.scrollAnimations.observeAll();
      }

      // Wire card click events
      grid.querySelectorAll('.project-card').forEach(card => {
        const openCard = () => {
          const id = card.dataset.id;
          if (id && window.modal) window.modal.open(id);
        };
        card.addEventListener('click', openCard);
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openCard();
          }
        });
      });

      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 150);
  }

  // ─── State setters ────────────────────────────────────
  function setCategory(id) {
    state.category = id;

    // Update active pill
    document.querySelectorAll('.filter-pill').forEach(btn => {
      const isActive = btn.dataset.filter === id;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });

    renderGrid();
  }

  function setQuery(q) {
    state.query = q;
    renderGrid();
  }

  function setSort(s) {
    state.sort = s;
    renderGrid();
  }

  // ─── Init ─────────────────────────────────────────────
  function init() {
    const searchInput = document.getElementById('search-input');
    const sortSelect  = document.getElementById('sort-select');
    const filterBar   = document.querySelector('.category-filters');

    // Search (debounced)
    if (searchInput) {
      const debouncedSearch = window.utils.debounce(e => setQuery(e.target.value), 220);
      searchInput.addEventListener('input', debouncedSearch);

      // Clear on ESC
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          searchInput.value = '';
          setQuery('');
        }
      });
    }

    // Sort
    if (sortSelect) {
      sortSelect.addEventListener('change', e => setSort(e.target.value));
    }

    // Category filter pills
    if (filterBar) {
      filterBar.addEventListener('click', e => {
        const pill = e.target.closest('.filter-pill');
        if (pill) setCategory(pill.dataset.filter);
      });
    }

    // Initial render
    renderGrid();
  }

  return { init, setCategory, setQuery, setSort, renderGrid, getFilteredProjects };

})();

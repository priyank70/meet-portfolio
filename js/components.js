/**
 * Component Renderers — Meet Maraviya Portfolio
 * Pure functions: data in → HTML string out.
 * No DOM side-effects. Insertion handled by app.js.
 */
window.components = (() => {

  const { getCategoryColor, getCategoryLabel, getCategoryIcon, escapeHTML } = window.utils;

  /* ─── Project Card ─────────────────────────────────────── */
  function renderProjectCard(project, index) {
    const catColor = getCategoryColor(project.category);
    const catLabel = getCategoryLabel(project.category);
    const catIcon = getCategoryIcon(project.category);
    const gradient = project.thumbnail?.gradient || '135deg, #6366f1, #8b5cf6';

    // Highlight metric
    const highlight = project.metrics?.find(m => m.highlight) || project.metrics?.[0] || {};

    // Tech tags (show first 3 + overflow)
    const techs = project.technologies || [];
    const visibleTechs = techs.slice(0, 3);
    const extraTechs = techs.length - 3;

    const staggerClass = `stagger-${(index % 6) + 1}`;

    return /* html */`
      <article
        class="project-card anim-fadeup ${staggerClass}"
        data-id="${escapeHTML(project.id)}"
        data-category="${escapeHTML(project.category)}"
        role="button"
        tabindex="0"
        aria-label="View case study: ${escapeHTML(project.title)}"
      >
        <!-- Thumbnail -->
        <div class="card-thumb">
          <div class="card-thumb-gradient" style="background: url('${project.afterImage}') center top / cover no-repeat;">
            <div class="card-thumb-overlay"></div>
            <div class="card-thumb-content">
              <div class="card-thumb-icon">${catIcon}</div>
            </div>
          </div>
          <div class="card-badges">
            ${project.isLive ? `<span class="card-badge card-badge--live"><span class="live-dot"></span> Live</span>` : ''}
            ${project.featured ? `<span class="card-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="margin-right:4px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> Featured</span>` : ''}
          </div>
        </div>

        <!-- Body -->
        <div class="card-body">
          <div class="card-meta">
            <span class="card-category" style="background:${catColor}18; color:${catColor}; border: 1px solid ${catColor}30;">
              ${escapeHTML(catLabel)}
            </span>
            <span class="card-date">${escapeHTML(project.date)}</span>
          </div>

          <h3 class="card-title">${escapeHTML(project.title)}</h3>

          <p class="card-desc">${escapeHTML(project.shortDescription)}</p>

          <div class="card-tech">
            ${visibleTechs.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
            ${extraTechs > 0 ? `<span class="tag tag--more">+${extraTechs}</span>` : ''}
          </div>
        </div>

        <!-- Footer -->
        <div class="card-footer">
          <div class="card-cta">
            <span>View Case Study</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
          <div style="display:flex;gap:var(--space-1);">
            ${(project.tags || []).slice(0, 2).map(t =>
      `<span style="font-size:10px;color:var(--color-text-muted);font-family:var(--font-mono);">#${escapeHTML(t.toLowerCase().replace(/\s/g, ''))}</span>`
    ).join('')}
          </div>
        </div>
      </article>
    `;
  }

  /* ─── Category Filter Pills ────────────────────────────── */
  function renderCategoryFilters(categories, activeId = 'all') {
    return categories.map(cat => /* html */`
      <button
        class="filter-pill ${cat.id === activeId ? 'active' : ''}"
        data-filter="${escapeHTML(cat.id)}"
        style="--pill-color: ${cat.color};"
        aria-pressed="${cat.id === activeId}"
      >
        ${escapeHTML(cat.label)}
      </button>
    `).join('');
  }

  /* ─── Skills Group ─────────────────────────────────────── */
  function renderSkillGroup({ icon, title, color, skills, bg }) {
    return /* html */`
      <div class="skill-group anim-fadeup">
        <div class="skill-group-header">
          <div class="skill-group-icon" style="background:${bg || 'var(--color-surface-raised)'};">
            ${icon}
          </div>
          <span class="skill-group-title">${escapeHTML(title)}</span>
          <span class="skill-group-count">${skills.length} skills</span>
        </div>
        <div class="skill-tags">
          ${skills.map(s => `<span class="skill-pill">${escapeHTML(s)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  /* ─── About Cards ──────────────────────────────────────── */
  function renderAboutCards() {
    const cards = [
      {
        title: '8+ Years of Experience',
        desc: 'Over 8 years designing and developing high-converting web experiences across WordPress, Shopify, Webflow, and custom builds.'
      },
      {
        title: '120+ A/B Tests Executed',
        desc: 'From hypothesis to analysis — full ownership of the testing lifecycle using Google Optimize, Adobe Target, Optimizely, AB Tasty, and more.'
      },
      {
        title: 'CRO + Frontend in One',
        desc: 'Rare combination: design thinking, frontend engineering, and data-driven experimentation in a single specialist who ships results.'
      },
      {
        title: 'Ecommerce Expert',
        desc: 'Deep expertise in Shopify and Shopify Plus — from custom theme development to checkout customization and AJAX cart implementations.'
      }
    ];

    return cards.map(c => /* html */`
      <div class="about-card">
        <div class="about-card-title">${escapeHTML(c.title)}</div>
        <div class="about-card-desc">${escapeHTML(c.desc)}</div>
      </div>
    `).join('');
  }

  /* ─── Contact Links ────────────────────────────────────── */
  function renderContactLinks(personal) {
    const links = [
      {
        href: `mailto:${personal.email}`,
        icon: svgEmail(),
        label: personal.email
      },
      {
        href: personal.linkedin,
        icon: svgLinkedin(),
        label: 'LinkedIn',
        external: true
      },
      {
        href: personal.github,
        icon: svgGithub(),
        label: 'GitHub',
        external: true
      }
    ];

    return links.map(l => /* html */`
      <a
        href="${escapeHTML(l.href)}"
        class="contact-link"
        ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
        aria-label="${escapeHTML(l.label)}"
      >
        ${l.icon}
        <span>${escapeHTML(l.label)}</span>
      </a>
    `).join('');
  }

  /* ─── Modal Content ────────────────────────────────────── */
  function renderModalContent(project) {
    const catColor = getCategoryColor(project.category);
    const catLabel = getCategoryLabel(project.category);
    const gradient = project.thumbnail?.gradient || '135deg, #6366f1, #8b5cf6';

    return /* html */`
      <!-- Modal Hero Banner -->
      <div class="modal-hero" style="background: url('${project.afterImage}') center top / cover no-repeat;">
        <div class="modal-hero-overlay"></div>
        <div class="modal-hero-content">
          <h2 class="modal-hero-title">${escapeHTML(project.title)}</h2>
          <div class="modal-hero-meta">
            <span class="modal-meta-chip">
              ${getCategoryIcon(project.category)} ${escapeHTML(catLabel)}
            </span>
            <span class="modal-meta-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:2px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> ${escapeHTML(project.date)}
            </span>
            ${project.isLive ? `
              <span class="modal-meta-chip" style="background:rgba(16,185,129,0.2);border-color:rgba(16,185,129,0.4);">
                <span class="live-dot"></span> Live Test
              </span>
            ` : ''}
          </div>
          ${project.liveUrl ? `
            <div class="modal-hero-actions">
              <a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="modal-visit-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                <span>Visit Live Project</span>
              </a>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Overview -->
      ${renderBlock('Overview', project.overview)}

      <!-- What Changed -->
      ${project.whatChanged?.length ? renderListBlock('What Changed', project.whatChanged) : ''}

      <!-- Before / After Comparison -->
      <div class="modal-block">
        <div class="modal-block-label">Before / After Comparison</div>
        ${renderComparison(project)}
      </div>

      <!-- Frontend Work Completed -->
      ${project.frontendWork?.length ? renderListBlock('Frontend Work Completed', project.frontendWork) : ''}

      <!-- Technical Challenges -->
      ${project.technicalChallenges?.length ? renderListBlock('Technical Challenges', project.technicalChallenges) : ''}

      <!-- Technologies -->
      ${renderTechGrid(project.technologies)}
    `;
  }

  function renderBlock(label, content) {
    if (!content) return '';
    return /* html */`
      <div class="modal-block">
        <div class="modal-block-label">${escapeHTML(label)}</div>
        <p class="modal-block-content">${escapeHTML(content)}</p>
      </div>
    `;
  }

  function renderListBlock(label, items) {
    if (!items?.length) return '';
    return /* html */`
      <div class="modal-block">
        <div class="modal-block-label">${escapeHTML(label)}</div>
        <div class="modal-list">
          ${items.map(item => /* html */`
            <div class="modal-list-item">${escapeHTML(item)}</div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderComparison(project) {
    const beforeText = project.beforeDescription || 'Control version — original design.';
    const afterText = project.afterDescription || 'Variant — redesigned experience.';

    return /* html */`
      <div class="comparison-wrap">
        <div class="comparison-header">
          <span class="comparison-tab active" data-mode="slider">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; margin-bottom:-2px;"><line x1="4" y1="12" x2="20" y2="12"></line><polyline points="8 8 4 12 8 16"></polyline><polyline points="16 8 20 12 16 16"></polyline></svg> Slider
          </span>
          <span class="comparison-tab" data-mode="sidebyside">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; margin-bottom:-2px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="3" x2="12" y2="21"></line></svg> Side by Side
          </span>
          ${project.beforeImage && project.afterImage ? `
            <button class="btn btn--sm btn--secondary" style="margin-left:auto; height:28px;" onclick="window.lightbox.open('${escapeHTML(project.beforeImage)}', '${escapeHTML(project.afterImage)}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg> View Full Page
            </button>
          ` : ''}
        </div>

        <!-- Slider mode -->
        <div class="comparison-slider-container" id="comparison-slider" aria-label="Before/After comparison slider">
          <!-- Before panel -->
          <div class="comparison-panel comparison-panel--before">
            <div class="comparison-visual comparison-visual--before">
              ${renderMockupAfter(project)}
            </div>
            <span class="comparison-label comparison-label--before">BEFORE</span>
            </div>
            
            <!-- After panel -->
            <div class="comparison-panel comparison-panel--after" id="comparison-after-panel">
            <div class="comparison-visual comparison-visual--after">
              ${renderMockupBefore(project)}
            </div>
            <span class="comparison-label comparison-label--after">AFTER</span>
          </div>

          <!-- Slider handle -->
          <div class="comparison-handle" id="comparison-handle">
            <div class="comparison-handle-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </div>
        </div>

        <!-- Side by side mode -->
        <div class="comparison-sidebyside" id="comparison-sidebyside">
          <div style="border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--color-border);">
            <div style="padding:var(--space-2) var(--space-3);background:var(--color-surface-raised);font-size:var(--text-xs);font-weight:700;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.08em;">BEFORE</div>
            <div class="comparison-visual comparison-visual--before" style="aspect-ratio:4/3;">
              ${renderMockupBefore(project)}
            </div>
          </div>
          <div style="border-radius:var(--radius-lg);overflow:hidden;border:1px solid rgba(99,102,241,0.3);">
            <div style="padding:var(--space-2) var(--space-3);background:var(--color-accent-dim);font-size:var(--text-xs);font-weight:700;color:var(--color-accent-light);text-transform:uppercase;letter-spacing:0.08em;">AFTER</div>
            <div class="comparison-visual comparison-visual--after" style="aspect-ratio:4/3;">
              ${renderMockupAfter(project)}
            </div>
          </div>
        </div>

        <!-- Descriptions -->
        <div class="comparison-desc-grid">
          <div class="comparison-desc-item">
            <div class="comparison-desc-label comparison-desc-label--before">Before</div>
            <p class="comparison-desc-text">${escapeHTML(beforeText)}</p>
          </div>
          <div class="comparison-desc-item">
            <div class="comparison-desc-label comparison-desc-label--after">After</div>
            <p class="comparison-desc-text">${escapeHTML(afterText)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderMockupBefore(project) {
    if (project.beforeImage) {
      return `<img src="${escapeHTML(project.beforeImage)}" alt="Before design" style="width:100%; height:100%; object-fit:cover; object-position:top;" />`;
    }
    // Abstract wireframe-style before mockup
    return /* html */`
      <svg width="100%" height="100%" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style="max-height:200px;">
        <rect width="400" height="240" fill="none"/>
        <!-- Header bar -->
        <rect x="0" y="0" width="400" height="40" fill="rgba(255,255,255,0.04)" rx="0"/>
        <rect x="16" y="14" width="60" height="12" fill="rgba(255,255,255,0.12)" rx="3"/>
        <rect x="290" y="12" width="50" height="16" fill="rgba(255,255,255,0.06)" rx="8"/>
        <rect x="350" y="12" width="36" height="16" fill="rgba(255,255,255,0.04)" rx="8"/>
        <!-- Hero image area -->
        <rect x="16" y="56" width="240" height="140" fill="rgba(255,255,255,0.06)" rx="6"/>
        <text x="136" y="130" font-size="10" fill="rgba(255,255,255,0.2)" text-anchor="middle" font-family="monospace">[ IMAGE ]</text>
        <!-- Content block right -->
        <rect x="272" y="56" width="112" height="10" fill="rgba(255,255,255,0.08)" rx="3"/>
        <rect x="272" y="74" width="90" height="8" fill="rgba(255,255,255,0.05)" rx="3"/>
        <rect x="272" y="88" width="100" height="8" fill="rgba(255,255,255,0.05)" rx="3"/>
        <rect x="272" y="102" width="70" height="8" fill="rgba(255,255,255,0.05)" rx="3"/>
        <!-- CTA button (small, low) -->
        <rect x="272" y="170" width="112" height="26" fill="rgba(255,255,255,0.08)" rx="13"/>
        <text x="328" y="188" font-size="8" fill="rgba(255,255,255,0.3)" text-anchor="middle" font-family="monospace">ADD TO CART</text>
        <!-- Bottom content -->
        <rect x="16" y="210" width="368" height="6" fill="rgba(255,255,255,0.03)" rx="3"/>
        <rect x="16" y="224" width="280" height="6" fill="rgba(255,255,255,0.02)" rx="3"/>
      </svg>
    `;
  }

  function renderMockupAfter(project) {
    if (project.afterImage) {
      return `<img src="${escapeHTML(project.afterImage)}" alt="After design" style="width:100%; height:100%; object-fit:cover; object-position:top;" />`;
    }
    const catColor = getCategoryColor(project.category);
    // Enhanced "after" mockup with color accent
    return /* html */`
      <svg width="100%" height="100%" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style="max-height:200px;">
        <rect width="400" height="240" fill="none"/>
        <!-- Header bar (cleaner) -->
        <rect x="0" y="0" width="400" height="40" fill="rgba(255,255,255,0.06)" rx="0"/>
        <rect x="16" y="14" width="60" height="12" fill="rgba(255,255,255,0.15)" rx="3"/>
        <rect x="280" y="11" width="60" height="18" fill="${catColor}40" rx="9"/>
        <rect x="350" y="11" width="36" height="18" fill="${catColor}60" rx="9"/>
        <!-- Larger hero image -->
        <rect x="16" y="56" width="220" height="150" fill="rgba(255,255,255,0.08)" rx="8"/>
        <rect x="20" y="60" width="212" height="142" fill="rgba(255,255,255,0.04)" rx="6"/>
        <text x="126" y="135" font-size="10" fill="rgba(255,255,255,0.3)" text-anchor="middle" font-family="monospace">[ IMAGE ]</text>
        <!-- Enhanced right content -->
        <rect x="252" y="56" width="132" height="12" fill="rgba(255,255,255,0.15)" rx="3"/>
        <!-- Star rating -->
        <g fill="${catColor}" transform="translate(252, 75) scale(0.6)">
          <path d="M6 9.64L2.27 12l1.05-4.51L0 4.36l4.63-.39L6 0l1.37 3.97 4.63.39-3.32 3.13L9.73 12z"/>
          <path d="M6 9.64L2.27 12l1.05-4.51L0 4.36l4.63-.39L6 0l1.37 3.97 4.63.39-3.32 3.13L9.73 12z" transform="translate(14, 0)"/>
          <path d="M6 9.64L2.27 12l1.05-4.51L0 4.36l4.63-.39L6 0l1.37 3.97 4.63.39-3.32 3.13L9.73 12z" transform="translate(28, 0)"/>
          <path d="M6 9.64L2.27 12l1.05-4.51L0 4.36l4.63-.39L6 0l1.37 3.97 4.63.39-3.32 3.13L9.73 12z" transform="translate(42, 0)"/>
          <path d="M6 9.64L2.27 12l1.05-4.51L0 4.36l4.63-.39L6 0l1.37 3.97 4.63.39-3.32 3.13L9.73 12z" transform="translate(56, 0)"/>
        </g>
        <rect x="312" y="75" width="60" height="8" fill="rgba(255,255,255,0.06)" rx="3"/>
        <!-- Description lines -->
        <rect x="252" y="94" width="110" height="6" fill="rgba(255,255,255,0.06)" rx="3"/>
        <rect x="252" y="106" width="125" height="6" fill="rgba(255,255,255,0.06)" rx="3"/>
        <rect x="252" y="118" width="90" height="6" fill="rgba(255,255,255,0.06)" rx="3"/>
        <!-- CTA Button (prominent, colored) -->
        <rect x="252" y="134" width="132" height="30" fill="${catColor}" rx="15"/>
        <text x="318" y="154" font-size="9" fill="white" text-anchor="middle" font-family="monospace" font-weight="bold">VIEW CASE STUDY</text>
        <!-- Trust badges -->
        <rect x="252" y="174" width="40" height="18" fill="rgba(255,255,255,0.06)" rx="4"/>
        <rect x="298" y="174" width="40" height="18" fill="rgba(255,255,255,0.06)" rx="4"/>
        <rect x="344" y="174" width="40" height="18" fill="rgba(255,255,255,0.06)" rx="4"/>
        <!-- Bottom improved footer -->
        <rect x="16" y="216" width="368" height="8" fill="rgba(255,255,255,0.06)" rx="4"/>
        <rect x="16" y="228" width="200" height="6" fill="rgba(255,255,255,0.04)" rx="3"/>
        <!-- "NEW" indicator -->
        <rect x="340" y="228" width="44" height="6" fill="${catColor}30" rx="3"/>
      </svg>
    `;
  }

  function renderTechGrid(technologies) {
    if (!technologies?.length) return '';
    return /* html */`
      <div class="modal-block">
        <div class="modal-block-label">Technologies Used</div>
        <div class="tech-grid">
          ${technologies.map(t => `<span class="tech-badge">${escapeHTML(t)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  /* ─── Empty state ──────────────────────────────────────── */
  function renderEmptyState(query, category) {
    return /* html */`
      <div class="grid-empty">
        <div class="grid-empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </div>
        <h3>No projects found</h3>
        <p style="font-size:var(--text-sm);color:var(--color-text-muted);">
          Try adjusting your search${query ? ` for "<strong>${escapeHTML(query)}</strong>"` : ''} or filter settings.
        </p>
      </div>
    `;
  }

  /* ─── SVG Icons ────────────────────────────────────────── */
  function svgEmail() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
  }

  function svgLinkedin() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;
  }

  function svgGithub() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
  }

  /* ─── Public API ───────────────────────────────────────── */
  return {
    renderProjectCard,
    renderCategoryFilters,
    renderSkillGroup,
    renderAboutCards,
    renderContactLinks,
    renderModalContent,
    renderEmptyState
  };

})();

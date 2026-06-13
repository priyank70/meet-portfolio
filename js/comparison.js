/**
 * Before/After Comparison Slider
 * Pointer-events based (works on mouse + touch)
 */
window.comparison = (() => {

  let isDragging = false;
  let container  = null;
  let afterPanel = null;
  let handle     = null;

  function init() {
    container  = document.getElementById('comparison-slider');
    afterPanel = document.getElementById('comparison-after-panel');
    handle     = document.getElementById('comparison-handle');

    if (!container || !afterPanel || !handle) return;

    // Set initial position to 50%
    setPosition(0.5);

    // Pointer events (works for mouse + touch + pen)
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove',    onPointerMove, { passive: true });
    window.addEventListener('pointerup',      onPointerUp);

    // Tab / comparison mode toggles
    initModeTabs();
  }

  function setPosition(ratio) {
    if (!afterPanel || !handle) return;
    const pct = `${(1 - ratio) * 100}%`;
    afterPanel.style.clipPath = `inset(0 ${pct} 0 0)`;
    handle.style.left         = `${ratio * 100}%`;
  }

  function getPositionFromEvent(e) {
    if (!container) return 0.5;
    const rect = container.getBoundingClientRect();
    const x    = e.clientX ?? (e.touches?.[0]?.clientX) ?? rect.left + rect.width / 2;
    return window.utils.clamp((x - rect.left) / rect.width, 0.05, 0.95);
  }

  function onPointerDown(e) {
    isDragging = true;
    container.setPointerCapture?.(e.pointerId);
    setPosition(getPositionFromEvent(e));
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    setPosition(getPositionFromEvent(e));
  }

  function onPointerUp() {
    isDragging = false;
  }

  function initModeTabs() {
    const tabs       = document.querySelectorAll('.comparison-tab');
    const sliderWrap = document.getElementById('comparison-slider');
    const sideWrap   = document.getElementById('comparison-sidebyside');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const mode = tab.dataset.mode;
        if (mode === 'slider') {
          sliderWrap?.classList.remove('hidden');
          sideWrap?.classList.remove('active');
        } else {
          sliderWrap?.classList.add('hidden');
          sideWrap?.classList.add('active');
        }
      });
    });
  }

  // Re-init when modal opens (DOM is replaced)
  function reinit() {
    isDragging = false;
    // Small delay so DOM has rendered
    setTimeout(init, 50);
  }

  return { init, reinit };

})();

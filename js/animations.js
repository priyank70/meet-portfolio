/**
 * Scroll Animations — Meet Maraviya Portfolio
 * - Intersection Observer for fade/scale reveals
 * - Count-up statistics animation
 * - Scroll progress indicator
 * - Nav scroll state
 */
window.scrollAnimations = (() => {

  const { animateCountUp, throttle } = window.utils;

  let observer;
  let statsObserver;
  let statsDone = false;

  // ─── Intersection Observer for element reveals ─────────
  function init() {
    // Scroll progress bar
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      window.addEventListener('scroll', throttle(() => {
        const scrollY  = window.scrollY;
        const docH     = document.documentElement.scrollHeight - window.innerHeight;
        const pct      = docH > 0 ? (scrollY / docH) * 100 : 0;
        progressBar.style.width = pct + '%';
      }, 16), { passive: true });
    }

    // Nav scroll state
    const navbar = document.getElementById('navbar');
    if (navbar) {
      window.addEventListener('scroll', throttle(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
      }, 50), { passive: true });
    }

    // Fade/scale reveal observer
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    // Stats count-up observer
    const statsSection = document.getElementById('stats');
    if (statsSection) {
      statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !statsDone) {
            statsDone = true;
            runCountUps();
            statsObserver.disconnect();
          }
        });
      }, { threshold: 0.3 });

      statsObserver.observe(statsSection);
    }

    observeAll();
  }

  /** Observe all animate-able elements */
  function observeAll() {
    if (!observer) return;
    const selector = '.anim-fadeup, .anim-scalein, .anim-fadein';
    document.querySelectorAll(selector).forEach(el => {
      // Don't re-observe already visible elements
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  /** Run count-up animations on stat numbers */
  function runCountUps() {
    const items = document.querySelectorAll('.stat-item[data-count]');
    items.forEach((item, i) => {
      const target = parseFloat(item.dataset.count);
      const suffix = item.dataset.suffix || '';
      const numEl  = item.querySelector('.stat-number');
      if (!numEl) return;

      // Stagger each stat
      setTimeout(() => {
        animateCountUp(numEl, target, suffix, 1800);
        item.classList.add('anim-counted');
      }, i * 150);
    });
  }

  return { init, observeAll };

})();

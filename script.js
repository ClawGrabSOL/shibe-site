// SHIBE — tiny script: smooth scroll + parallax stars + idle bark in console
(function () {
  // ASCII bark in console for the lore-keepers
  try {
    const bark = `
      ▄█▀█▄
     █  ▄  █     SHIBE — the first AI Doge
     █ ▀▀▀ █     wow. such ai. very online.
      ▀▄█▄▀      https://x.com/shibexyz
    `;
    console.log('%c' + bark, 'color: #f4b400; font-family: monospace;');
  } catch (_) {}

  // Smooth scroll for in-page links (override only if browser doesn't honor css scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id && id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Subtle parallax on the star layer
  const stars = document.querySelector('.bg-stars');
  if (stars) {
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        stars.style.transform = 'translateY(' + (y * -0.08).toFixed(1) + 'px)';
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();

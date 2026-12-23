(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var css = document.createElement('style');
  css.textContent =
    '.dm-rv{opacity:0;transform:translateY(46px);transition:opacity .8s ease,transform .9s cubic-bezier(.2,.7,.2,1)}' +
    '.dm-rv.dm-in{opacity:1;transform:none}';
  document.head.appendChild(css);

  var SELECTORS = [
    '.phones h2', '.phones .lead', '.phones #chips', '.phones #grid',
    '.film-text',
    '.why h2', '.why-grid > div',
    '.dm-zoom-wrap'
  ];

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('dm-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  function arm() {
    var list = document.querySelectorAll(SELECTORS.join(','));
    var delayIndex = 0;
    list.forEach(function (el) {
      if (el.closest('#stage') || el.closest('header') || el.dataset.dmRv) return;
      el.dataset.dmRv = '1';
      if (el.parentElement && el.parentElement.classList.contains('why-grid')) {
        el.style.transitionDelay = (delayIndex++ * 0.12) + 's';
      }
      el.classList.add('dm-rv');
      io.observe(el);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm);
  else arm();
  setTimeout(arm, 800);
  setTimeout(arm, 2000);
})();
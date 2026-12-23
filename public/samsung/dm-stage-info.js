(function () {
  var stage = document.getElementById('stage');
  var pin = stage && stage.querySelector('.stage-pin');
  if (!stage || !pin) return;

  var items = [
    ['DELIVERY ALL AROUND ZIMBABWE', 'We deliver to you, wherever you are.', 'Order from any town or city. Send us your location and the phone you want.'],
    ['BUY ON CREDIT', 'Spread the cost of your phone.', 'Pay in full or buy on credit. Ask us how it works before you decide.'],
    ['RELIABLE AND TRUSTED', 'Clear prices. Honest advice.', 'See exactly what you are buying, with help after the sale.'],
    ['ORDER ON WHATSAPP', '0789 790 785', 'Message us any time and we will reply with availability and colours.']
  ];

  var css = document.createElement('style');
  css.textContent =
    '.dm-strip{position:absolute;left:0;right:0;bottom:clamp(64px,11vh,120px);z-index:6;display:flex;justify-content:center;pointer-events:none;padding:0 6%}' +
    '.dm-strip-item{position:absolute;bottom:0;max-width:560px;text-align:center;color:#fff;opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease;text-shadow:0 2px 18px rgba(0,0,0,.75)}' +
    '.dm-strip-item.on{opacity:1;transform:none}' +
    '.dm-strip-item small{display:block;font-size:10px;letter-spacing:3px;font-weight:700;color:#9fb4ff;margin-bottom:8px}' +
    '.dm-strip-item h3{font-size:clamp(20px,2.6vw,32px);font-weight:700;letter-spacing:-.5px;line-height:1.15;margin:0 0 6px}' +
    '.dm-strip-item p{font-size:clamp(12px,1.1vw,15px);color:#d5dae1;line-height:1.5;margin:0}' +
    '.dm-strip{min-height:120px}' +
    '@media (max-width:700px){.dm-strip{bottom:76px}.dm-strip-item{max-width:88vw}}' +
    '@media (prefers-reduced-motion:reduce){.dm-strip-item{transition:none}}';
  document.head.appendChild(css);

  var strip = document.createElement('div');
  strip.className = 'dm-strip';
  strip.setAttribute('aria-live', 'polite');
  items.forEach(function (it) {
    var d = document.createElement('div');
    d.className = 'dm-strip-item';
    d.innerHTML = '<small>' + it[0] + '</small><h3>' + it[1] + '</h3><p>' + it[2] + '</p>';
    strip.appendChild(d);
  });
  pin.appendChild(strip);
  var els = strip.children, current = -1, ticking = false;

  function update() {
    ticking = false;
    var r = stage.getBoundingClientRect();
    var total = stage.offsetHeight - window.innerHeight;
    if (total <= 0) total = stage.offsetHeight;
    var p = Math.min(Math.max(-r.top / total, 0), 0.999);
    var n = Math.floor(p * items.length);
    if (n === current) return;
    current = n;
    for (var i = 0; i < els.length; i++) els[i].classList.toggle('on', i === n);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
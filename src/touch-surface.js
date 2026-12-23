(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var hl = document.getElementById('highlights');
  var cv = document.createElement('canvas');
  cv.id = 'dm-touch';
  cv.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:9;pointer-events:none;mix-blend-mode:screen';
  document.body.appendChild(cv);

  var hint = document.createElement('div');
  hint.textContent = 'TOUCH THE SCREEN';
  hint.style.cssText = 'position:fixed;left:50%;bottom:7vh;transform:translateX(-50%);z-index:9;pointer-events:none;padding:9px 18px;border:1px solid rgba(255,121,0,.55);border-radius:30px;color:#ffb066;font:600 10px/1 system-ui,Arial,sans-serif;letter-spacing:3px;background:rgba(0,0,0,.35);transition:opacity .6s ease;animation:dmTouchPulse 2.4s ease-in-out infinite';
  var st = document.createElement('style');
  st.textContent = '@keyframes dmTouchPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,121,0,.35)}50%{box-shadow:0 0 0 10px rgba(255,121,0,0)}}';
  document.head.appendChild(st);
  document.body.appendChild(hint);

  var ctx = cv.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    cv.width = innerWidth * dpr;
    cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size);

  var dots = [], rings = [], running = false, last = null, hintGone = false;

  function active() { return !hl || hl.getBoundingClientRect().top > 0; }
  function dismiss() { if (!hintGone) { hintGone = true; hint.style.opacity = '0'; } }
  function syncHint() { if (!hintGone) hint.style.opacity = active() ? '1' : '0'; }

  function addDot(x, y) {
    dots.push({ x: x, y: y, r: 14 + Math.random() * 16, life: 0, max: 38 + Math.random() * 22,
      vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6 - 0.15 });
  }

  function move(x, y) {
    if (!active()) { last = null; return; }
    if (last) {
      var dx = x - last.x, dy = y - last.y, d = Math.sqrt(dx * dx + dy * dy), n = Math.floor(d / 9);
      for (var i = 1; i <= n; i++) addDot(last.x + dx * i / n, last.y + dy * i / n);
      if (n === 0 && d > 2) addDot(x, y);
    } else addDot(x, y);
    last = { x: x, y: y };
    if (dots.length > 260) dots.splice(0, dots.length - 260);
    start(); dismiss();
  }

  function tap(x, y) {
    if (!active()) return;
    rings.push({ x: x, y: y, life: 0, max: 50 });
    rings.push({ x: x, y: y, life: -8, max: 50 });
    for (var i = 0; i < 10; i++) addDot(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 30);
    start(); dismiss();
  }

  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    var i, p, t, a, r, g;
    for (i = dots.length - 1; i >= 0; i--) {
      p = dots[i]; p.life++;
      if (p.life >= p.max) { dots.splice(i, 1); continue; }
      p.x += p.vx; p.y += p.vy;
      t = p.life / p.max; a = 1 - t; r = p.r * (1 - 0.5 * t);
      g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, 'rgba(255,190,110,' + (0.75 * a) + ')');
      g.addColorStop(0.45, 'rgba(255,121,0,' + (0.4 * a) + ')');
      g.addColorStop(1, 'rgba(255,121,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
    }
    for (i = rings.length - 1; i >= 0; i--) {
      p = rings[i]; p.life++;
      if (p.life >= p.max) { rings.splice(i, 1); continue; }
      if (p.life < 0) continue;
      t = p.life / p.max;
      ctx.strokeStyle = 'rgba(255,160,60,' + (0.7 * (1 - t)) + ')';
      ctx.lineWidth = 2 + 2 * (1 - t);
      ctx.beginPath(); ctx.arc(p.x, p.y, 10 + t * 110, 0, 6.2832); ctx.stroke();
    }
    if (dots.length || rings.length) requestAnimationFrame(draw);
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function start() { if (!running) { running = true; requestAnimationFrame(draw); } }

  addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', function (e) { if (e.pointerType !== 'touch') tap(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchstart', function (e) { var t = e.touches[0]; if (!t) return; last = null; tap(t.clientX, t.clientY); }, { passive: true });
  addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
  addEventListener('touchend', function () { last = null; }, { passive: true });
  addEventListener('scroll', syncHint, { passive: true });
  syncHint();
})();
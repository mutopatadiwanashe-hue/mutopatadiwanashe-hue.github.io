(function () {
  var sec = document.getElementById("silver-section");
  if (!sec) return;
  var info = sec.querySelector(".silver-info");
  var feats = sec.querySelectorAll(".silver-feature");
  if (!info || !feats.length) return;
  var eb = info.querySelector(".silver-eyebrow"), h3 = info.querySelector("h3"), ip = info.querySelector("p:not(.silver-eyebrow)");
  function read() { var o = { eb: eb ? eb.textContent : "", h: h3 ? h3.textContent : "", p: ip ? ip.textContent : "", f: [] }; feats.forEach(function (f) { var s = f.querySelector("strong"), p = f.querySelector("p"); o.f.push([s ? s.textContent : "", p ? p.textContent : ""]); }); return o; }
  var stages = [
    read(),
    { eb: "PRO CAMERA", h: "Every detail, captured.", p: "Advanced lenses and smart photography bring sharp, true-to-life images in any light.", f: [["ADVANCED LENSES", "Sharp detail from wide scenes to close-ups."], ["PRO VIDEO", "Smooth, cinematic recording that feels steady."], ["SMART PHOTOS", "Colour and light balanced for you automatically."]] },
    { eb: "PERFORMANCE", h: "Power that keeps up.", p: "Fast, efficient performance for demanding apps, games and everyday multitasking.", f: [["FAST CHIP", "Quick response when you need it most."], ["ALL-DAY BATTERY", "Stay going from morning to night."], ["SMART COOLING", "Stays comfortable during heavy use."]] }
  ];
  var current = 0, timers = [];
  function type(el, text) { if (!el) return; el.textContent = ""; var i = 0; var t = setInterval(function () { i++; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(t); }, 18); timers.push(t); }
  function show(n) {
    timers.forEach(clearInterval); timers = [];
    var s = stages[n]; var els = [eb, h3, ip];
    sec.querySelectorAll(".silver-info, .silver-features").forEach(function (e) { e.style.transition = "opacity .25s"; e.style.opacity = "0"; });
    setTimeout(function () {
      type(eb, s.eb); type(h3, s.h); type(ip, s.p);
      feats.forEach(function (f, i) { var st = f.querySelector("strong"), p = f.querySelector("p"); if (s.f[i]) { type(st, s.f[i][0]); type(p, s.f[i][1]); } });
      sec.querySelectorAll(".silver-info, .silver-features").forEach(function (e) { e.style.opacity = "1"; });
    }, 260);
  }
  var ticking = false;
  function onScroll() { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; var r = sec.getBoundingClientRect(); var total = sec.offsetHeight - window.innerHeight; if (total <= 0) total = sec.offsetHeight; var p = Math.min(Math.max(-r.top / total, 0), 0.999); var n = Math.floor(p * stages.length); if (n !== current) { current = n; show(n); } }); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

(function () {
  function start() {
    document.querySelectorAll("#highlights video").forEach(function (v) {
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", "");
      var t = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      t();
      v.addEventListener("loadeddata", t);
      document.addEventListener("touchstart", t, { once: true });
      document.addEventListener("click", t, { once: true });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
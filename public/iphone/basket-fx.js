(function () {
  "use strict";
  function pop(link) {
    var r = link.getBoundingClientRect();
    var el = document.createElement("div");
    el.className = "dm-plus";
    el.textContent = "+1";
    el.style.left = (r.left + r.width / 2) + "px";
    el.style.top = (r.bottom + 6) + "px";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1100);
  }
  function watch(link) {
    new MutationObserver(function () {
      if (link.classList.contains("dm-bump")) pop(link);
    }).observe(link, { attributes: true, attributeFilter: ["class"] });
  }
  function init() { document.querySelectorAll(".basket-link").forEach(watch); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
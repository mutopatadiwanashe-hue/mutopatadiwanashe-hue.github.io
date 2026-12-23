(function () {
  "use strict";
  var CSS = [
    "html body a.basket-link, html body a.basket-link:link, html body a.basket-link:visited, html body a.basket-link:hover, html body a.basket-link:active, html body a.basket-link:focus {",
    "  position: relative !important; display: inline-flex !important; align-items: center !important; justify-content: center !important;",
    "  width: 40px !important; height: 40px !important; min-width: 40px !important; padding: 0 !important; gap: 0 !important;",
    "  border-radius: 50% !important; border: 0 !important; outline: none !important;",
    "  background: linear-gradient(145deg, #ffa13a 0%, #ff7900 55%, #e56600 100%) !important;",
    "  color: #ffffff !important; text-decoration: none !important;",
    "  box-shadow: 0 6px 18px rgba(255,121,0,.55) !important;",
    "  -webkit-tap-highlight-color: transparent !important;",
    "  cursor: pointer !important; opacity: 1 !important; filter: none !important;",
    "}",
    "html body a.basket-link:focus-visible { box-shadow: 0 0 0 3px rgba(255,255,255,.9), 0 0 0 6px #ff7900 !important; }",
    "html body a.basket-link:hover { transform: scale(1.08); }",
    "html body a.basket-link svg { width: 18px !important; height: 18px !important; fill: none !important; stroke: #ffffff !important; stroke-width: 1.8 !important; }",
    "html body a.basket-link svg path { fill: none !important; stroke: #ffffff !important; }",
    "html body a.basket-link > span:not(.basket-count) { display: none !important; }",
    "html body a.basket-link .basket-count {",
    "  position: absolute !important; top: -7px !important; right: -7px !important; min-width: 20px !important; height: 20px !important; padding: 0 5px !important;",
    "  display: grid !important; place-items: center !important; border-radius: 50px !important;",
    "  background: #ffffff !important; color: #ff7900 !important; border: 2px solid #ff7900 !important;",
    "  font-size: 10px !important; font-weight: 700 !important; letter-spacing: 0 !important; line-height: 1 !important; box-shadow: none !important;",
    "}"
  ].join("\n");
  function inject() {
    var old = document.getElementById("dm-basket-theme");
    if (old) old.remove();
    var s = document.createElement("style");
    s.id = "dm-basket-theme";
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject); else inject();
  window.addEventListener("load", inject);
})();
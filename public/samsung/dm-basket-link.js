/* DM-SHARED-BASKET */
(function () {
  if (window.__dmSamsungBasket) return;
  window.__dmSamsungBasket = 1;

  if (!document.querySelector('link[href*="basket.css"]')) {
    var l = document.createElement("link");
    l.rel = "stylesheet"; l.href = "/basket.css";
    document.head.appendChild(l);
  }
  if (!document.querySelector('script[src*="/basket.js"]')) {
    var s = document.createElement("script");
    s.src = "/basket.js";
    document.body.appendChild(s);
  }

  var st = document.createElement("style");
  st.textContent = ".drawer,.overlay{display:none!important}";
  document.head.appendChild(st);

  function pretty(slug) {
    return String(slug).replace(/[-_]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    var slug = b.getAttribute("data-add");
    var name = "", image = "", el = b.parentElement, i = 0;
    while (el && i < 7 && !(name && image)) {
      var h = el.querySelector("h1,h2,h3,h4");
      var im = el.querySelector("img");
      if (h && !name) name = h.textContent.trim();
      if (im && !image) image = im.currentSrc || im.src || "";
      el = el.parentElement; i++;
    }
    if (!name) name = pretty(slug);

    window.dispatchEvent(new CustomEvent("dm:basket:add", {
      detail: { id: "samsung-" + slug, name: name, image: image }
    }));

    var old = b.textContent;
    b.textContent = "Added!";
    setTimeout(function () { b.textContent = old === "Added!" ? "Add to basket" : old; }, 900);
  }, true);

  function refresh() { window.dispatchEvent(new Event("storage")); }
  window.addEventListener("load", function () {
    refresh(); setTimeout(refresh, 300); setTimeout(refresh, 1200);
  });
})();

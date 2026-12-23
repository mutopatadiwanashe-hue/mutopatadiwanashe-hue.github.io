
/* =========================================================
   DADZA MAFONI — SAMSUNG PAGE EXPERIENCE
   ORIGINAL 3D STAGE FIRST — DO NOT MOVE IT
   SEARCH + PHONE NAMES
   HORIZONTAL CATALOGUE
   THREE FEATURED FLIPPING PAGES
   ========================================================= */


/* DM-TILT */
(function () {
  if (window.__dmTilt) return;
  window.__dmTilt = 1;

  if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;

  var cur = null;
  var amt = {
    "dm-featcard": [4, 5, ""],
    "dm-tile": [8, 10, " translateY(-8px)"]
  };

  document.addEventListener("pointermove", function (e) {
    var t = e.target.closest
      ? e.target.closest(".dm-featcard,.dm-tile")
      : null;

    if (cur && cur !== t) cur.style.transform = "";

    if (!t) {
      cur = null;
      return;
    }

    cur = t;

    var k = t.classList.contains("dm-tile")
      ? "dm-tile"
      : "dm-featcard";

    var a = amt[k];
    var r = t.getBoundingClientRect();

    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;

    t.style.transform =
      "perspective(1000px) rotateX(" +
      (-y * a[0]).toFixed(2) +
      "deg) rotateY(" +
      (x * a[1]).toFixed(2) +
      "deg)" + a[2];
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    if (cur) {
      cur.style.transform = "";
      cur = null;
    }
  });
})();


/* DM-SEARCH */
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var grid = document.getElementById("grid");
    var chips = document.getElementById("chips");

    if (!grid || !chips || document.querySelector(".dm-search")) return;

    var box = document.createElement("input");
    box.type = "search";
    box.className = "dm-search";
    box.placeholder = "Search Samsung phones...";
    box.setAttribute("aria-label", "Search phones");

    chips.parentNode.insertBefore(box, chips);

    function apply() {
      var q = box.value.trim().toLowerCase();

      grid.querySelectorAll(".card").forEach(function (c) {
        c.style.display =
          (!q || c.textContent.toLowerCase().indexOf(q) > -1)
            ? ""
            : "none";
      });
    }

    window.__dmApplyFilter = apply;
    box.addEventListener("input", apply);
  });
})();


/* DM-FILM-BUTTONS */
(function () {
  function go() {
    var t = document.querySelector(".film-text");
    if (!t || t.querySelector(".dm-cta")) return;

    var d = document.createElement("div");
    d.className = "dm-cta";

    var shop = document.createElement("a");
    shop.className = "dm-primary";
    shop.href = "#phones";
    shop.textContent = "Shop phones";

    var order = document.createElement("a");
    order.className = "dm-ghost";
    order.target = "_blank";
    order.rel = "noopener";
    order.href =
      "https://wa.me/263789790785?text=Hello%20DADZA%20MAFONI%2C%20I%20would%20like%20to%20order%20a%20Samsung%20phone.";
    order.textContent = "Order on WhatsApp";

    d.appendChild(shop);
    d.appendChild(order);
    t.appendChild(d);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", go);
  } else {
    go();
  }
})();


/* =========================================================
   DM-SHOWCASE
   ========================================================= */

(function () {
  var NUMBER = "263789790785";

  var KNOWN = [
    {
      m: "s24 ultra",
      b: "Flagship Ultra with a titanium frame, a 200MP main camera and a built-in S Pen.",
      s: {
        "Display": "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz",
        "Main camera": "200MP",
        "Battery": "5,000mAh",
        "S Pen": "Built in"
      }
    },
    {
      m: "s23 ultra",
      b: "Flagship Ultra with a 200MP main camera, a big 6.8-inch screen and a built-in S Pen.",
      s: {
        "Display": "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz",
        "Main camera": "200MP",
        "Battery": "5,000mAh",
        "S Pen": "Built in"
      }
    },
    {
      m: "s22 ultra",
      b: "The first S series phone with a built-in S Pen, a 6.8-inch screen and a 108MP main camera.",
      s: {
        "Display": "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz",
        "Main camera": "108MP",
        "Battery": "5,000mAh",
        "S Pen": "Built in"
      }
    }
  ];

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function num(t) {
    var m = String(t || "")
      .replace(/,/g, "")
      .match(/\$(\d+(\.\d+)?)/);

    return m ? parseFloat(m[1]) : null;
  }

  function gb(s) {
    var re = /(\d+(?:\.\d+)?)\s*(TB|GB)/gi;
    var m;
    var best = null;

    while ((m = re.exec(String(s || "")))) {
      var v = parseFloat(m[1]) *
        (m[2].toUpperCase() === "TB" ? 1024 : 1);

      if (best === null || v > best) best = v;
    }

    return best;
  }

  function money(n) {
    return "$" + (Math.round(n * 100) / 100).toLocaleString();
  }

  function read(c) {
    var h = c.querySelector("h3");
    var p = c.querySelector(".meta p");
    var pr = c.querySelector(".price");
    var b = c.querySelector("[data-add]");
    var slug = b ? b.getAttribute("data-add") : "";

    return {
      name: h ? h.textContent.trim() : "",
      sub: p ? p.textContent.trim() : "",
      price: pr ? pr.textContent.trim() : "",
      slug: slug,
      image: slug
        ? "/samsung/assets/phones/" + slug + ".png"
        : "",
      c1: c.style.getPropertyValue("--c1") || ""
    };
  }

  function placeholder(p) {
    var d = el("div", "dm-ph");
    d.appendChild(el("i"));
    d.appendChild(el("span", "", p.name || "Samsung"));
    return d;
  }

  function pic(p, wrap) {
    if (p.c1) wrap.style.setProperty("--c1", p.c1);

    if (!p.image) {
      wrap.appendChild(placeholder(p));
      return;
    }

    var im = document.createElement("img");
    im.alt = p.name;
    im.loading = "lazy";
    im.src = p.image;

    im.onerror = function () {
      if (im.parentNode) {
        im.parentNode.replaceChild(placeholder(p), im);
      }
    };

    wrap.appendChild(im);
  }

  function addToBasket(list, btn, label) {
    list.forEach(function (p) {
      if (!p.slug) return;

      window.dispatchEvent(new CustomEvent("dm:basket:add", {
        detail: {
          id: "samsung-" + p.slug,
          name: p.name,
          image: p.image
        }
      }));
    });

    btn.textContent = "Added!";

    setTimeout(function () {
      btn.textContent = label;
    }, 1100);
  }

  function waLink(p) {
    var t =
      "Hello DADZA MAFONI, I would like to enquire about:\n\n1. " +
      p.name +
      (p.price ? " (" + p.price + ")" : "") +
      "\n\nPlease confirm availability, price and delivery. Thank you.";

    return "https://wa.me/" + NUMBER +
      "?text=" + encodeURIComponent(t);
  }


  /* SELECT THREE FEATURED PHONES */
  function pickBest(items) {
    var want = Array.isArray(window.DM_BEST)
      ? window.DM_BEST
      : [];

    var out = [];

    want.forEach(function (s) {
      var found = items.find(function (p) {
        return p.slug === s || p.name === s;
      });

      if (found && out.indexOf(found) < 0) {
        out.push(found);
      }
    });

    var ranked = items.slice().sort(function (a, b) {
      return (num(b.price) || 0) - (num(a.price) || 0);
    });

    ranked.forEach(function (p) {
      if (out.length < 3 && out.indexOf(p) < 0) {
        out.push(p);
      }
    });

    return out.slice(0, 3);
  }


  /* PHONE SPECIFICATIONS */
  function specsFor(p) {
    var rows = [];
    var blurb = "";
    var key = p.name.toLowerCase();

    function put(k, v) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][0] === k) {
          rows[i][1] = v;
          return;
        }
      }

      rows.push([k, v]);
    }

    KNOWN.forEach(function (k) {
      if (key.indexOf(k.m) > -1) {
        blurb = k.b;

        Object.keys(k.s).forEach(function (x) {
          put(x, k.s[x]);
        });
      }
    });

    var o = (window.DM_SPECS || {})[p.slug];

    if (o) {
      Object.keys(o).forEach(function (x) {
        if (x === "blurb") {
          blurb = o[x];
        } else {
          put(x, o[x]);
        }
      });
    }

    if (p.sub) put("Storage", p.sub);

    var n = num(p.price);
    var g = gb(p.sub);

    if (n && g) put("Price per GB", money(n / g));

    put("Availability", "Confirm on WhatsApp");

    return {
      rows: rows.slice(0, 6),
      blurb: blurb ||
        "A top pick from our range. Message our team for colours, condition and delivery."
    };
  }


  /* FLIPPING PAGE WRAPPER */
  function makeSlot(content, extraClass) {
    var slot = el("div", "dm-slot");

    var page = el(
      "section",
      "dm-page" + (extraClass ? " " + extraClass : "")
    );

    page.appendChild(content);
    slot.appendChild(page);

    return slot;
  }


  /* HORIZONTAL CATALOGUE — NEVER FLIPS */
  function makeRange(items) {
    if (!items.length) return null;

    var sec = el("section", "dm-range dm-range-section");
    sec.id = "dmRange";

    var head = el("div", "dm-range-head");
    var left = el("div");

    left.appendChild(el("h3", "", "Explore the Samsung range"));

    left.appendChild(el(
      "p",
      "",
      items.length +
      (items.length === 1 ? " phone" : " phones") +
      " · swipe or use the arrows"
    ));

    head.appendChild(left);

    var ar = el("div", "dm-arrows");
    var bl = el("button", "", "←");
    var br = el("button", "", "→");

    bl.type = "button";
    br.type = "button";

    bl.setAttribute("aria-label", "Scroll left");
    br.setAttribute("aria-label", "Scroll right");

    ar.appendChild(bl);
    ar.appendChild(br);
    head.appendChild(ar);

    sec.appendChild(head);

    var rail = el("div", "dm-rail");

    items.forEach(function (p) {
      var t = el("article", "dm-tile");

      var w = el("div", "dm-pic");
      pic(p, w);
      t.appendChild(w);

      t.appendChild(el("h4", "", p.name));

      if (p.sub) {
        t.appendChild(el("div", "dm-sub", p.sub));
      }

      t.appendChild(el(
        "div",
        "dm-pr",
        p.price || "Message for price"
      ));

      var b = el("button", "", "Add to basket");
      b.type = "button";

      b.addEventListener("click", function () {
        addToBasket([p], b, "Add to basket");
      });

      t.appendChild(b);
      rail.appendChild(t);
    });

    bl.addEventListener("click", function () {
      rail.scrollBy({
        left: -rail.clientWidth * 0.8,
        behavior: "smooth"
      });
    });

    br.addEventListener("click", function () {
      rail.scrollBy({
        left: rail.clientWidth * 0.8,
        behavior: "smooth"
      });
    });

    sec.appendChild(rail);

    return sec;
  }


  /* FEATURED PHONE PAGE */
  function makeFeature(p, i, n) {
    var card = el("div", "dm-featcard");

    var stage = el("div", "dm-stage");
    pic(p, stage);
    card.appendChild(stage);

    var body = el("div", "dm-fbody");
    var sp = specsFor(p);

    body.appendChild(el(
      "p",
      "dm-eyebrow",
      "Featured phone " + (i + 1) + " of " + n
    ));

    body.appendChild(el("h3", "", p.name));

    if (p.sub) {
      body.appendChild(el("p", "dm-fsub", p.sub));
    }

    body.appendChild(el(
      "p",
      "dm-fprice",
      p.price || "Message for price"
    ));

    body.appendChild(el("p", "dm-blurb", sp.blurb));

    var grid = el("div", "dm-specs");

    sp.rows.forEach(function (r) {
      var c = el("div", "dm-spec");

      c.appendChild(el("b", "", r[0]));
      c.appendChild(el("span", "", r[1]));

      grid.appendChild(c);
    });

    body.appendChild(grid);

    var cta = el("div", "dm-fcta");

    var add = el("button", "dm-go", "Add to basket");
    add.type = "button";

    add.addEventListener("click", function () {
      addToBasket([p], add, "Add to basket");
    });

    var wa = el("a", "dm-wa", "Ask on WhatsApp");
    wa.href = waLink(p);
    wa.target = "_blank";
    wa.rel = "noopener";

    cta.appendChild(add);
    cta.appendChild(wa);

    body.appendChild(cta);
    card.appendChild(body);

    return card;
  }


  /* LOWER WEBSITE SECTIONS */
  var lowerSections = null;

  function getLowerSections() {
    if (lowerSections) return lowerSections;

    lowerSections = [
      document.querySelector(".film"),
      document.querySelector(".why"),
      document.querySelector(".contact"),
      document.querySelector(".foot")
    ].filter(Boolean);

    return lowerSections;
  }

  function appendLowerPages(host) {
    getLowerSections().forEach(function (section) {
      section.style.position = "relative";
      section.style.top = "auto";
      section.style.bottom = "auto";
      section.style.zIndex = "auto";

      host.appendChild(makeSlot(section, "dm-lower-slot"));
    });
  }


  /* =========================================================
     BUILD SHOWCASE AFTER SEARCH AND PHONE-NAME CHIPS.
     THE ORIGINAL 3D STAGE IS OUTSIDE THIS CONTAINER.
     ========================================================= */

  ready(function () {
    var grid = document.getElementById("grid");
    var phones = document.querySelector(".phones");
    var chips = document.getElementById("chips");

    if (!grid || !phones || document.getElementById("dmPages")) return;

    var host = el("div", "dm-pages");
    host.id = "dmPages";

    /*
      Insert after the phone-name chips.
      Search bar and chips stay above this section.
      The original 3D stage is not selected or moved.
    */
    if (chips && chips.parentNode) {
      chips.parentNode.insertBefore(host, chips.nextSibling);
    } else {
      phones.insertBefore(host, grid);
    }

    document.body.classList.add("dm-paged");

    var timer = null;
    var ticking = false;

    function build() {
      if (window.__dmApplyFilter) {
        window.__dmApplyFilter();
      }

      var cards = [].filter.call(
        grid.querySelectorAll(".card"),
        function (c) {
          return c.style.display !== "none";
        }
      );

      host.innerHTML = "";

      if (!cards.length) {
        host.appendChild(el(
          "div",
          "dm-empty-msg",
          "No phones match your search."
        ));

        appendLowerPages(host);
        requestUpdate();
        return;
      }

      var items = cards.map(read);
      var featured = pickBest(items);

      var remaining = items.filter(function (p) {
        return featured.indexOf(p) === -1;
      });

      var headlines = [
        "BEYOND THE LIMITS.",
        "A NEW DIMENSION OF POSSIBLE.",
        "MADE TO MOVE YOU."
      ];

      /*
        FIRST: HORIZONTAL CATALOGUE.
        Direct child of dmPages.
        NOT wrapped in dm-slot.
        NOT included in page flipping.
      */
      var range = makeRange(remaining);

      if (range) {
        host.appendChild(range);
      }

      /*
        SECOND: THREE FEATURED FLIPPING PAGES.
      */
      featured.forEach(function (p, i) {
        var content = el("section", "dm-page-content");

        content.setAttribute(
          "data-gap-headline",
          headlines[i] || "DISCOVER THE DIFFERENCE."
        );

        content.appendChild(
          makeFeature(p, i, featured.length)
        );

        host.appendChild(
          makeSlot(content, "dm-phone-slot")
        );
      });

      /*
        THIRD: CINEMATIC VIDEO, BENEFITS,
        CONTACT AND FOOTER.
      */
      appendLowerPages(host);

      requestUpdate();
    }

    function later() {
      clearTimeout(timer);
      timer = setTimeout(build, 100);
    }

    /*
      FLIP CONTROLLER:
      Only direct .dm-slot children are animated.
      The horizontal catalogue is excluded.
    */
    function updatePages() {
      ticking = false;

      var slots = host.querySelectorAll(":scope > .dm-slot");
      var vh = window.innerHeight || 800;

      slots.forEach(function (slot, i) {
        var page = slot.querySelector(":scope > .dm-page");
        if (!page) return;

        var rect = slot.getBoundingClientRect();

        var progress = Math.max(
          0,
          Math.min(1, (vh * 0.08 - rect.top) / vh)
        );

        page.style.zIndex = String(slots.length - i + 20);

        if (i === slots.length - 1) {
          page.style.transform = "none";
          page.style.opacity = "1";
        } else {
          page.style.transform =
            "perspective(1600px) rotateX(" +
            (-180 * progress).toFixed(2) +
            "deg)";

          page.style.opacity = "1";
        }
      });
    }

    function requestUpdate() {
      if (ticking) return;

      ticking = true;
      requestAnimationFrame(updatePages);
    }

    /* WATCH ORIGINAL PHONE CARDS */
    new MutationObserver(later).observe(grid, {
      childList: true,
      subtree: true
    });

    var sb = document.querySelector(".dm-search");

    if (sb) {
      sb.addEventListener("input", later);
    }

    window.addEventListener("scroll", requestUpdate, {
      passive: true
    });

    window.addEventListener("resize", requestUpdate);

    window.addEventListener("load", function () {
      later();
      requestUpdate();
    });

    build();
  });
})();

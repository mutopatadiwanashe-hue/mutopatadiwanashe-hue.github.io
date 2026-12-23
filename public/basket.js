(function () {
  "use strict";
  var KEY = "dm_basket";
  // Put your WhatsApp number here with country code and no + or spaces, e.g. "263771234567"
  var WHATSAPP = "263789790785";
  var drawer, overlay, itemsEl, footEl, sumEl, toastEl, toastTimer;
  function load() {
    try { var d = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(d) ? d : []; }
    catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    render();
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function total(list) { return list.reduce(function (n, i) { return n + i.qty; }, 0); }
  function render() {
    var list = load(), n = total(list);
    document.querySelectorAll(".basket-count").forEach(function (el) { el.textContent = n; });
    if (!itemsEl) return;
    if (!list.length) {
      itemsEl.innerHTML = '<div class="dm-empty"><p>Your basket is empty</p><a href="/iphone/index.html#iphone">BROWSE IPHONES</a></div>';
      footEl.style.display = "none";
    } else {
      itemsEl.innerHTML = list.map(function (i) {
        return '<div class="dm-item" data-id="' + esc(i.id) + '">' +
          '<img src="' + esc(i.image) + '" alt="">' +
          '<div class="dm-info"><h4>' + esc(i.name) + '</h4>' +
          '<div class="dm-qty"><button type="button" data-act="dec" aria-label="Decrease">&minus;</button>' +
          '<span>' + i.qty + '</span>' +
          '<button type="button" data-act="inc" aria-label="Increase">+</button></div></div>' +
          '<button type="button" class="dm-remove" data-act="rm" aria-label="Remove">&times;</button></div>';
      }).join("");
      footEl.style.display = "";
      sumEl.textContent = n + (n === 1 ? " DEVICE" : " DEVICES");
    }
  }
  function add(item) {
    var list = load(), found = null;
    list.forEach(function (i) { if (i.id === item.id) found = i; });
    if (found) found.qty += 1; else list.push({ id: item.id, name: item.name, image: item.image, qty: 1 });
    save(list);
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("dm-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("dm-show"); }, 2600);
  }
  function bump() {
    document.querySelectorAll(".basket-link").forEach(function (el) {
      el.classList.remove("dm-bump"); void el.offsetWidth; el.classList.add("dm-bump");
    });
  }
  function fly(fromEl) {
    var target = document.querySelector(".basket-link");
    if (!fromEl || !target || !fromEl.animate) { bump(); return; }
    var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
    var c = fromEl.cloneNode(false);
    c.className = "dm-fly";
    c.style.left = a.left + "px"; c.style.top = a.top + "px";
    c.style.width = a.width + "px"; c.style.height = a.height + "px";
    document.body.appendChild(c);
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    var an = c.animate(
      [{ transform: "translate(0,0) scale(1)", opacity: 1 },
       { transform: "translate(" + dx + "px," + dy + "px) scale(.06)", opacity: .25 }],
      { duration: 750, easing: "cubic-bezier(.5,0,.75,.4)" });
    an.onfinish = function () { c.remove(); bump(); };
  }
  function openDrawer() { render(); drawer.classList.add("dm-open"); overlay.classList.add("dm-open"); drawer.setAttribute("aria-hidden", "false"); }
  function closeDrawer() { drawer.classList.remove("dm-open"); overlay.classList.remove("dm-open"); drawer.setAttribute("aria-hidden", "true"); }
  function sendEnquiry() {
    var list = load();
    if (!list.length) return;
    var lines = list.map(function (i, k) { return (k + 1) + ". " + i.name + " x" + i.qty; });
    var text = "Hello DADZA MAFONI, I would like to enquire about:\n\n" + lines.join("\n") +
      "\n\nPlease confirm availability, price and delivery. Thank you.";
    if (WHATSAPP) {
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank");
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { toast("Enquiry copied. Paste it into WhatsApp or email."); });
    } else { toast("Add your WhatsApp number in basket.js to send enquiries."); }
  }
  function build() {
    overlay = document.createElement("div"); overlay.className = "dm-overlay";
    drawer = document.createElement("aside"); drawer.className = "dm-drawer";
    drawer.setAttribute("aria-label", "Shopping basket"); drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="dm-head"><div><p>DADZA MAFONI</p><h3>Your basket</h3></div>' +
      '<button type="button" class="dm-close" aria-label="Close basket">&times;</button></div>' +
      '<div class="dm-items"></div>' +
      '<div class="dm-foot"><div class="dm-total"><span>SELECTED</span><strong class="dm-sum"></strong></div>' +
      '<p class="dm-note">Prices are confirmed by our team. Send your enquiry and we will reply with availability, pricing and delivery.</p>' +
      '<button type="button" class="dm-send">SEND ORDER ENQUIRY <span>&#8599;</span></button>' +
      '<button type="button" class="dm-clear">CLEAR BASKET</button></div>';
    toastEl = document.createElement("div"); toastEl.className = "dm-toast";
    document.body.appendChild(overlay); document.body.appendChild(drawer); document.body.appendChild(toastEl);
    itemsEl = drawer.querySelector(".dm-items"); footEl = drawer.querySelector(".dm-foot"); sumEl = drawer.querySelector(".dm-sum");
    overlay.addEventListener("click", closeDrawer);
    drawer.querySelector(".dm-close").addEventListener("click", closeDrawer);
    drawer.querySelector(".dm-send").addEventListener("click", sendEnquiry);
    drawer.querySelector(".dm-clear").addEventListener("click", function () { save([]); });
    drawer.addEventListener("wheel", function (e) { e.stopPropagation(); }, { passive: true });
    itemsEl.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]"); if (!b) return;
      var row = b.closest(".dm-item"), id = row.getAttribute("data-id"), list = load();
      list = list.map(function (i) {
        if (i.id !== id) return i;
        if (b.dataset.act === "inc") i.qty += 1;
        if (b.dataset.act === "dec") i.qty -= 1;
        if (b.dataset.act === "rm") i.qty = 0;
        return i;
      }).filter(function (i) { return i.qty > 0; });
      save(list);
    });
  }
  function init() {
    build(); render();
    window.addEventListener("dm:basket:add", function (e) {
      var item = e.detail;
      if (!item || !item.id || !item.name) return;
      add({
        id: String(item.id),
        name: String(item.name),
        image: String(item.image || "")
      });
      toast(item.name + " added to basket");
    });
    document.addEventListener("click", function (e) {
      var link = e.target.closest(".basket-link");
      if (link) { e.preventDefault(); openDrawer(); return; }
      var enq = e.target.closest(".view-label");
      if (enq) {
        var box = enq.closest(".lc-actions, .phone-info");
        var ab = box && box.querySelector(".add-basket");
        if (ab) {
          e.preventDefault();
          add({ id: ab.dataset.id, name: ab.dataset.name, image: ab.dataset.image });
          toast(ab.dataset.name + " added. Send your enquiry from the basket.");
          openDrawer();
          return;
        }
      }
      var btn = e.target.closest(".add-basket");
      if (btn) {
        var card = btn.closest(".phone-card, .lc, .choose-card");
        add({ id: btn.dataset.id, name: btn.dataset.name, image: btn.dataset.image });
        fly(card ? card.querySelector("img") : null);
        toast(btn.dataset.name + " added to basket");
      }
    });
    document.addEventListener("click", function (e) {
      var pre = e.target.closest(".masterpiece-button");
      if (!pre) return;
      e.preventDefault();
      e.stopPropagation();
      var img = document.querySelector(".masterpiece-phone");
      var src = img ? (img.getAttribute("src") || "") : "/assets/blue.png";
      add({ id: "iphone-17-pro-max", name: "iPhone 17 Pro Max", image: src });
      fly(img);
      toast("iPhone 17 Pro Max added to basket");
      setTimeout(openDrawer, 850);
    }, true);document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
    window.addEventListener("storage", render);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
(function(){var s=document.createElement('script');s.src='/basket-fx.js?v=3';document.head.appendChild(s);})();

(function(){var s=document.createElement('script');s.src='/basket-theme.js?v=3';document.head.appendChild(s);})();


import "./style.css";
import "./basket.css";
const BASE = import.meta.env.BASE_URL;
const FILM = BASE + "film.mp4";
const phones = [
  { name: "iPhone 12 Pro Max", image: "iphone%2012%20promax.png", number: "01", tag: "Pro power. Classic design." },
  { name: "iPhone 13", image: "iphone%2013.png", number: "02", tag: "Brilliant everyday performance." },
  { name: "iPhone 14", image: "iphone%2014.png", number: "03", tag: "Built for the way you live." },
  { name: "iPhone 15", image: "iphone%2015.png", number: "04", tag: "Smarter. Brighter. Bolder." },
  { name: "iPhone 16e", image: "iphone%2016%20e.png", number: "05", tag: "Everything you need, beautifully simple." },
  { name: "iPhone 16", image: "iphone%2016.png", number: "06", tag: "A leap in every detail." },
  { name: "iPhone 17 Air", image: "iphone%2017%20Air.png", number: "07", tag: "Impossibly slim. Effortlessly iPhone." }
];
const lineup = phones.slice().reverse();
const pick = n => phones.find(p => p.name === n);
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
function card(p, extra) {
  return `
    <article class="phone-card ${extra || ""}">
      <div class="phone-image">
        <img src="${BASE}iphones/${p.image}" alt="${p.name}" loading="lazy">
        <span class="phone-number">${p.number}</span>
      </div>
      <div class="phone-info">
        <h3>${p.name}</h3>
        <p class="phone-tag">${p.tag}</p>
        <p class="phone-price">Enquire for price</p>
        <button class="add-basket" type="button"
          data-id="iphone-${p.number}" data-name="${p.name}"
          data-image="${BASE}iphones/${p.image}">ADD TO BASKET <span>+</span></button>
        <a class="view-label" href="#contact" aria-label="Enquire about ${p.name}">ENQUIRE <span>&#8599;</span></a>
      </div>
    </article>`;
}

function lcard(p) {
  const isNew = p.name === "iPhone 17 Air";
  return `
    <article class="lc">
      <div class="lc-text">
        ${isNew ? '<p class="lc-new">New</p>' : ''}
        <h3>${p.name}</h3>
        <p class="lc-tag">${p.tag}</p>
        <p class="lc-price">Enquire for price</p>
      </div>
      <div class="lc-image">
        <img src="${BASE}iphones/${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="lc-actions">
        <button class="add-basket" type="button"
          data-id="iphone-${p.number}" data-name="${p.name}"
          data-image="${BASE}iphones/${p.image}">ADD TO BASKET <span>+</span></button>
        <a class="view-label" href="#contact" aria-label="Enquire about ${p.name}">ENQUIRE <span>&#8599;</span></a>
      </div>
    </article>`;
}

const choices = [
  { label: "FOR THE PROFESSIONAL", title: "Maximum power", phone: pick("iPhone 12 Pro Max"), text: "The biggest display and the strongest camera system in the collection." },
  { label: "FOR EVERY DAY", title: "The all-rounder", phone: pick("iPhone 16"), text: "Fast, bright and beautifully balanced for work, play and photography." },
  { label: "FOR THE SMART BUYER", title: "Simply brilliant", phone: pick("iPhone 16e"), text: "All the essentials of iPhone at a more accessible starting point." }
];
const app = document.querySelector("#app");
app.innerHTML = `
  <header class="header">
    <a class="header-title" href="#home">iPhone</a>
    <nav class="header-nav" aria-label="Page sections">
      <a href="#iphone">Lineup</a>
      <a href="#choose">Compare</a>
      <a href="#film">Film</a>
      <a href="#support">Support</a>
      <a href="#contact">Contact</a>
    </nav>
    <div class="header-right">
      <a class="studio-link home-link" href="/" title="Back to the home page">
        <svg class="home-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/></svg>
        <span class="studio-text">HOME</span>
      </a>
      <a class="basket-link" href="#basket" aria-label="Shopping basket" title="Basket" style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border-radius:50%;background:#ff7900;color:#fff;box-shadow:0 6px 18px rgba(255,121,0,.55);text-decoration:none;"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;"><path d="M3 9h18l-2 12H5L3 9Z"/><path d="m8 9 4-6 4 6M8 13v4M12 13v4M16 13v4"/></svg><span style="display:none">BASKET</span><span class="basket-count" style="position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;padding:0 5px;display:grid;place-items:center;border-radius:50px;background:#fff;color:#ff7900;border:2px solid #ff7900;font-size:10px;font-weight:700;line-height:1;">0</span></a>
    </div>
  </header>
  <main>
    <section class="hero" id="home">
      <p class="eyebrow">TECHNOLOGY. STYLE. INNOVATION.</p>
      <h1>iPhone<span>.</span></h1>
      <p class="hero-sub">Find your aura.</p>
      <div class="hero-actions">
        <button class="watch-film" type="button" data-film>
          <span class="play-circle">${playIcon}</span> WATCH THE FILM
        </button>
        <a href="#iphone" class="explore">SHOP THE COLLECTION <span>&#8599;</span></a>
      </div>
      <div class="pro-max-banner">
        <img src="${BASE}iphones/pro-max-collection.jpeg" alt="iPhone Pro Max collection" fetchpriority="high">
      </div>
      <p class="banner-caption">THE PRO MAX COLLECTION</p>
    </section>
    <section class="collection-section" id="iphone">
      <div class="section-heading">
        <p class="eyebrow">THE DADZA MAFONI COLLECTION</p>
        <h2>Meet the <span>lineup.</span></h2>
        <p>Swipe through every iPhone in the collection and add your favourites to the basket.</p>
      </div>
      <div class="lineup">
        <button class="lineup-arrow prev" type="button" aria-label="Previous">&#8249;</button>
        <div class="lineup-track" id="lineupTrack">
          ${lineup.map(lcard).join("")}
        </div>
        <button class="lineup-arrow next" type="button" aria-label="Next">&#8250;</button>
      </div>
      <div class="lineup-controls">
        <div class="lineup-dots" id="lineupDots"></div>
        <button class="lineup-toggle" id="lineupToggle" type="button" aria-label="Pause slideshow">
          <svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
          <svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>
        </button>
      </div>
    </section>
    <section class="choose-section" id="choose">
      <div class="section-heading">
        <p class="eyebrow">NOT SURE WHERE TO START?</p>
        <h2>Which iPhone is <span>right for you?</span></h2>
      </div>
      <div class="choose-grid">
        ${choices.map(c => `
          <article class="choose-card">
            <p class="eyebrow">${c.label}</p>
            <h3>${c.title}</h3>
            <div class="choose-image"><img src="${BASE}iphones/${c.phone.image}" alt="${c.phone.name}" loading="lazy"></div>
            <h4>${c.phone.name}</h4>
            <p>${c.text}</p>
            <button class="add-basket" type="button"
              data-id="iphone-${c.phone.number}" data-name="${c.phone.name}"
              data-image="${BASE}iphones/${c.phone.image}">ADD TO BASKET <span>+</span></button>
          </article>`).join("")}
      </div>
    </section>
    <section class="film-section" id="film">
      <div class="film-frame" data-film role="button" tabindex="0" aria-label="Play the film">
        <img src="${BASE}iphones/pro-max-collection.jpeg" alt="" loading="lazy">
        <span class="film-shade"></span>
        <span class="film-caption">
          <span class="eyebrow">THE FILM</span>
          <strong>Made to impress.</strong>
        </span>
        <span class="play-circle big">${playIcon}</span>
      </div>
    </section>
    <section class="content-section about-section" id="about">
      <p class="eyebrow">OUR BRAND</p>
      <h2>Technology.<br><span>Beautifully experienced.</span></h2>
      <p class="section-copy">
        DADZA MAFONI brings together smartphone technology, thoughtful
        product presentation and a customer-focused shopping experience.
        Discover our collection and speak with our team about your next device.
      </p>
    </section>
    <section class="content-section support-section" id="support">
      <p class="eyebrow">HERE WHEN YOU NEED US</p>
      <h2>Customer <span>Support.</span></h2>
      <p class="section-copy">
        Have a question before making your purchase? Our support team can
        help you enquire about product availability, delivery options,
        payment arrangements and applicable warranty terms.
      </p>
      <div class="support-grid">
        <article class="support-card"><span>01 / PRODUCTS</span><h3>Product enquiries</h3><p>Ask about available models, product condition and specifications.</p></article>
        <article class="support-card"><span>02 / DELIVERY</span><h3>Delivery information</h3><p>Confirm delivery locations, arrangements and applicable charges.</p></article>
        <article class="support-card"><span>03 / AFTER-SALES</span><h3>Purchase assistance</h3><p>Request clarification on payment, returns and warranty conditions.</p></article>
      </div>
    </section>
    <section class="content-section contact-section" id="contact">
      <p class="eyebrow">START A CONVERSATION</p>
      <h2>Let's talk <span>technology.</span></h2>
      <p class="section-copy">Interested in a particular iPhone? Contact our team to enquire about current availability and pricing.</p>
      <a href="#iphone" class="explore">EXPLORE OUR COLLECTION <span>&#8599;</span></a>
      <p class="contact-note">Official business contact details will be published here once confirmed.</p>
    </section>
  </main>
  <footer class="footer">
    <div><span class="footer-brand">DADZA MAFONI.</span><p>TECHNOLOGY. STYLE. INNOVATION.</p></div>
    <div class="footer-links"><a href="/">Home</a><a href="#about">About</a><a href="#support">Support</a><a href="#contact">Contact</a></div>
    <p class="copyright">&copy; ${new Date().getFullYear()} DADZA MAFONI. All rights reserved.</p>
  </footer>
  <div class="film-modal" id="filmModal" aria-hidden="true">
    <button class="film-close" type="button" aria-label="Close film">&times;</button>
    <video id="filmVideo" controls playsinline preload="none"></video>
  </div>
`;
/* ---------- Film modal ---------- */
const modal = document.querySelector("#filmModal");
const video = document.querySelector("#filmVideo");
function openFilm() {
  video.src = FILM;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  video.play().catch(() => {});
}
function closeFilm() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  video.pause();
  video.removeAttribute("src");
  video.load();
}
document.querySelectorAll("[data-film]").forEach(el => {
  el.addEventListener("click", openFilm);
  el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFilm(); } });
});
modal.querySelector(".film-close").addEventListener("click", closeFilm);
modal.addEventListener("click", e => { if (e.target === modal) closeFilm(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeFilm(); });
/* ---------- Lineup carousel ---------- */
const track = document.querySelector("#lineupTrack");
const cards = Array.from(track.children);
const dotsBox = document.querySelector("#lineupDots");
const toggle = document.querySelector("#lineupToggle");
let timer = null;
let playing = false;
cards.forEach((c, i) => {
  const d = document.createElement("button");
  d.type = "button";
  d.className = "dot";
  d.setAttribute("aria-label", "Go to phone " + (i + 1));
  d.addEventListener("click", () => go(i));
  dotsBox.appendChild(d);
});
const dots = Array.from(dotsBox.children);
function step() {
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return cards[0].offsetWidth + gap;
}
function current() { return Math.round(track.scrollLeft / step()); }
function go(i) {
  const n = (i + cards.length) % cards.length;
  track.scrollTo({ left: n * step(), behavior: "smooth" });
}
function updateDots() {
  const i = Math.min(current(), dots.length - 1);
  dots.forEach((d, k) => d.classList.toggle("active", k === i));
}
track.addEventListener("scroll", updateDots, { passive: true });
document.querySelector(".lineup-arrow.prev").addEventListener("click", () => go(current() - 1));
document.querySelector(".lineup-arrow.next").addEventListener("click", () => go(current() + 1));
function setPlaying(on) {
  playing = on;
  clearInterval(timer);
  if (on) timer = setInterval(() => go(current() + 1), 3500);
  toggle.classList.toggle("is-playing", on);
  toggle.setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
}
toggle.addEventListener("click", () => setPlaying(!playing));
track.addEventListener("mouseenter", () => { if (playing) clearInterval(timer); });
track.addEventListener("mouseleave", () => { if (playing) setPlaying(true); });
track.addEventListener("touchstart", () => { if (playing) setPlaying(false); }, { passive: true });
updateDots();
setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
/* ---------- Scroll reveal ---------- */
const revealItems = document.querySelectorAll(".section-heading, .pro-max-banner, .choose-card, .film-frame, .content-section");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => { item.classList.add("cinematic-reveal"); observer.observe(item); });
}
import("./basket.js");

/* GO_HOME: Home button always returns to the 3D home page */
(function () {
  function goHome(e) {
    var link = e.target.closest(".home-link, .footer-links a[href='/']");
    if (!link) return;
    e.preventDefault();
    e.stopPropagation();
    var onSubfolder = location.pathname.indexOf("/iphone") === 0;
    window.location.assign(onSubfolder ? "/" : "http://localhost:5173/");
  }
  document.addEventListener("click", goHome, true);
})();

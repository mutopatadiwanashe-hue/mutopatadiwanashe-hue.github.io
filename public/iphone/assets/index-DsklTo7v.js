(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`modulepreload`,t=function(e){return`/iphone/`+e},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(s.map(s=>{var l;s=t(s,c);let u=(l=s,import.meta.resolve?new URL(import.meta.resolve(l)):new URL(l,import.meta.url)),f=i(u);return a(n,u.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=f?o.styles:o.all,n=f?r[u.href]:void 0;if(!n&&t.has(u.href))return;let i=document.createElement(`link`);if(i.rel=f?`stylesheet`:e,f||(i.as=`script`),i.crossOrigin=``,i.href=u.href,d&&i.setAttribute(`nonce`,d),n&&delete r[u.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),f)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[u.href]=i,t(Error(`Unable to preload CSS for ${u}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})},s=`/iphone/`,c=s+`film.mp4`,l=[{name:`iPhone 12 Pro Max`,image:`iphone%2012%20promax.png`,number:`01`,tag:`Pro power. Classic design.`},{name:`iPhone 13`,image:`iphone%2013.png`,number:`02`,tag:`Brilliant everyday performance.`},{name:`iPhone 14`,image:`iphone%2014.png`,number:`03`,tag:`Built for the way you live.`},{name:`iPhone 15`,image:`iphone%2015.png`,number:`04`,tag:`Smarter. Brighter. Bolder.`},{name:`iPhone 16e`,image:`iphone%2016%20e.png`,number:`05`,tag:`Everything you need, beautifully simple.`},{name:`iPhone 16`,image:`iphone%2016.png`,number:`06`,tag:`A leap in every detail.`},{name:`iPhone 17 Air`,image:`iphone%2017%20Air.png`,number:`07`,tag:`Impossibly slim. Effortlessly iPhone.`}],u=l.slice().reverse(),d=e=>l.find(t=>t.name===e),f=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>`,p=[{label:`FOR THE PROFESSIONAL`,title:`Maximum power`,phone:d(`iPhone 12 Pro Max`),text:`The biggest display and the strongest camera system in the collection.`},{label:`FOR EVERY DAY`,title:`The all-rounder`,phone:d(`iPhone 16`),text:`Fast, bright and beautifully balanced for work, play and photography.`},{label:`FOR THE SMART BUYER`,title:`Simply brilliant`,phone:d(`iPhone 16e`),text:`All the essentials of iPhone at a more accessible starting point.`}],m=document.querySelector(`#app`);m.innerHTML=`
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
          <span class="play-circle">${f}</span> WATCH THE FILM
        </button>
        <a href="#iphone" class="explore">SHOP THE COLLECTION <span>&#8599;</span></a>
      </div>
      <div class="pro-max-banner">
        <img src="${s}iphones/pro-max-collection.jpeg" alt="iPhone Pro Max collection" fetchpriority="high">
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
          ${u.map(function(e){return`
    <article class="lc">
      <div class="lc-text">
        ${e.name===`iPhone 17 Air`?`<p class="lc-new">New</p>`:``}
        <h3>${e.name}</h3>
        <p class="lc-tag">${e.tag}</p>
        <p class="lc-price">Enquire for price</p>
      </div>
      <div class="lc-image">
        <img src="${s}iphones/${e.image}" alt="${e.name}" loading="lazy">
      </div>
      <div class="lc-actions">
        <button class="add-basket" type="button"
          data-id="iphone-${e.number}" data-name="${e.name}"
          data-image="${s}iphones/${e.image}">ADD TO BASKET <span>+</span></button>
        <a class="view-label" href="#contact" aria-label="Enquire about ${e.name}">ENQUIRE <span>&#8599;</span></a>
      </div>
    </article>`}).join(``)}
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
        ${p.map(e=>`
          <article class="choose-card">
            <p class="eyebrow">${e.label}</p>
            <h3>${e.title}</h3>
            <div class="choose-image"><img src="${s}iphones/${e.phone.image}" alt="${e.phone.name}" loading="lazy"></div>
            <h4>${e.phone.name}</h4>
            <p>${e.text}</p>
            <button class="add-basket" type="button"
              data-id="iphone-${e.phone.number}" data-name="${e.phone.name}"
              data-image="${s}iphones/${e.phone.image}">ADD TO BASKET <span>+</span></button>
          </article>`).join(``)}
      </div>
    </section>
    <section class="film-section" id="film">
      <div class="film-frame" data-film role="button" tabindex="0" aria-label="Play the film">
        <img src="${s}iphones/pro-max-collection.jpeg" alt="" loading="lazy">
        <span class="film-shade"></span>
        <span class="film-caption">
          <span class="eyebrow">THE FILM</span>
          <strong>Made to impress.</strong>
        </span>
        <span class="play-circle big">${f}</span>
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
`;var h=document.querySelector(`#filmModal`),g=document.querySelector(`#filmVideo`);function _(){g.src=c,h.classList.add(`open`),h.setAttribute(`aria-hidden`,`false`),g.play().catch(()=>{})}function v(){h.classList.remove(`open`),h.setAttribute(`aria-hidden`,`true`),g.pause(),g.removeAttribute(`src`),g.load()}document.querySelectorAll(`[data-film]`).forEach(e=>{e.addEventListener(`click`,_),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),_())})}),h.querySelector(`.film-close`).addEventListener(`click`,v),h.addEventListener(`click`,e=>{e.target===h&&v()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&v()});var y=document.querySelector(`#lineupTrack`),b=Array.from(y.children),x=document.querySelector(`#lineupDots`),S=document.querySelector(`#lineupToggle`),C=null,w=!1;b.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.className=`dot`,n.setAttribute(`aria-label`,`Go to phone `+(t+1)),n.addEventListener(`click`,()=>O(t)),x.appendChild(n)});var T=Array.from(x.children);function E(){let e=parseFloat(getComputedStyle(y).columnGap)||0;return b[0].offsetWidth+e}function D(){return Math.round(y.scrollLeft/E())}function O(e){let t=(e+b.length)%b.length;y.scrollTo({left:t*E(),behavior:`smooth`})}function k(){let e=Math.min(D(),T.length-1);T.forEach((t,n)=>t.classList.toggle(`active`,n===e))}y.addEventListener(`scroll`,k,{passive:!0}),document.querySelector(`.lineup-arrow.prev`).addEventListener(`click`,()=>O(D()-1)),document.querySelector(`.lineup-arrow.next`).addEventListener(`click`,()=>O(D()+1));function A(e){w=e,clearInterval(C),e&&(C=setInterval(()=>O(D()+1),3500)),S.classList.toggle(`is-playing`,e),S.setAttribute(`aria-label`,e?`Pause slideshow`:`Play slideshow`)}S.addEventListener(`click`,()=>A(!w)),y.addEventListener(`mouseenter`,()=>{w&&clearInterval(C)}),y.addEventListener(`mouseleave`,()=>{w&&A(!0)}),y.addEventListener(`touchstart`,()=>{w&&A(!1)},{passive:!0}),k(),A(!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);var j=document.querySelectorAll(`.section-heading, .pro-max-banner, .choose-card, .film-frame, .content-section`);if(`IntersectionObserver`in window){let e=new IntersectionObserver(t=>{t.forEach(t=>{t.isIntersecting&&(t.target.classList.add(`revealed`),e.unobserve(t.target))})},{threshold:.12});j.forEach(t=>{t.classList.add(`cinematic-reveal`),e.observe(t)})}o(()=>import(`./basket-D8xYUOrE.js`),[]),document.addEventListener(`click`,function(e){if(e.target.closest(`.home-link, .footer-links a[href='/']`)){e.preventDefault(),e.stopPropagation();var t=location.pathname.indexOf(`/iphone`)===0;window.location.assign(t?`/`:`http://localhost:5173/`)}},!0);
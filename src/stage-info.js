const WHITE = '#ffffff', SILVER = '#c0c5cc';
const parts = [
  [WHITE,  ['iPhone 17 Pro Max', 'Made to stand out', 'Scroll to discover']],
  [SILVER, ['A bigger view', '6.9 inches of brilliance', 'Smooth up to 120Hz']],
  [WHITE,  ['Power for your day', 'Driven by A19 Pro', 'Play, create, keep going']],
  [SILVER, ['Three 48MP cameras', 'Wide, ultra wide, telephoto', 'Every detail in focus']],
  [WHITE,  ['Built to go with you', 'Aluminium unibody', 'Ceramic Shield 2 front']]
];
const space = document.querySelector('#scroll-space');
const tint = document.createElement('div');
tint.style.cssText = 'position:absolute;inset:0;opacity:.75;transition:background-color .6s;pointer-events:none';
const shadow = document.createElement('div');
shadow.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(10,10,12,.95),rgba(10,10,12,.8) 15%,rgba(10,10,12,.3) 30%,transparent 45%)';
document.querySelector('#studio').after(tint, shadow);
const css = document.createElement('style');
css.textContent = `
#lyrics{position:absolute;z-index:3;left:4%;top:52%;width:min(340px,32vw);color:#000;font:500 clamp(16px,1.6vw,24px)/1.45 Arial,sans-serif;pointer-events:none}
#lyrics div:first-child{font-weight:700;font-size:1.3em}
#site-header,#site-header a:not(.basket-link){color:#fff !important}
@media (max-width:700px){#lyrics{top:auto;bottom:20px;width:90%}}`;
document.head.append(css);
const lyrics = document.createElement('div');
lyrics.id = 'lyrics';
document.querySelector('#stage').append(lyrics);
let current = -1;
function update() {
  const r = space.getBoundingClientRect();
  const p = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight)));
  const i = Math.floor(p * parts.length);
  const [bg, lines] = parts[i];
  if (i !== current) {
    current = i;
    tint.style.backgroundColor = bg;
    lyrics.replaceChildren(...lines.map(t => Object.assign(document.createElement('div'), { textContent: t })));
  }
  const line = Math.floor((p * parts.length - i) * lines.length);
  [...lyrics.children].forEach((el, n) => el.style.opacity = n === line ? 1 : n < line ? .6 : 0);
}
addEventListener('scroll', update, { passive: true });
update();

// Black and white font, taking turns
function swapFont() {
  const white = current % 2 === 1;
  lyrics.style.color = white ? '#fff' : '#000';
  lyrics.style.textShadow = white ? '0 2px 4px rgba(0,0,0,.9), 0 0 14px rgba(0,0,0,.7)' : 'none';
}
addEventListener('scroll', swapFont, { passive: true });
swapFont();

const section = document.querySelector('#highlights');
const track = section.querySelector('.highlights-track');
const count = track.querySelectorAll('.highlight-panel').length;

const css = document.createElement('style');
css.textContent = `
#hl-controls{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:50;display:flex;gap:12px}
#hl-play,#hl-dots{height:52px;border:0;background:rgba(66,66,70,.85);border-radius:40px}
#hl-play{width:52px;cursor:pointer;display:grid;place-items:center}
#hl-play svg{width:18px;height:18px;fill:#fff}
#hl-dots{display:flex;align-items:center;gap:14px;padding:0 22px}
#hl-dots button{width:9px;height:9px;padding:0;border:0;border-radius:9px;background:#fff;opacity:.55;cursor:pointer;transition:width .3s,opacity .3s}
#hl-dots button.on{width:42px;opacity:1}`;
document.head.append(css);

const PLAY = '<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>';
const PAUSE = '<svg viewBox="0 0 16 16"><path d="M3 1h3v14H3zM10 1h3v14h-3z"/></svg>';
const box = document.createElement('div');
box.id = 'hl-controls';
box.innerHTML = '<div id="hl-dots"></div><button id="hl-play" aria-label="Play">' + PLAY + '</button>';
section.append(box);
const play = box.querySelector('#hl-play');
let active = 0, timer = null;

function goTo(i) {
  const spacer = section.closest('.pin-spacer') || section.parentElement;
  const holder = spacer === document.body ? section : spacer;
  const start = holder.getBoundingClientRect().top + scrollY;
  const length = holder.offsetHeight - section.offsetHeight;
  scrollTo({ top: start + length * i / (count - 1), behavior: 'smooth' });
}
const dots = Array.from({ length: count }, (_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Presentation ' + (i + 1));
  d.onclick = () => { stop(); goTo(i); };
  box.querySelector('#hl-dots').append(d);
  return d;
});
function stop() { clearInterval(timer); timer = null; play.innerHTML = PLAY; }
play.onclick = () => {
  if (timer) return stop();
  play.innerHTML = PAUSE;
  goTo((active + 1) % count);
  timer = setInterval(() => goTo((active + 1) % count), 3500);
};
addEventListener('wheel', stop, { passive: true });
addEventListener('touchstart', e => { if (!box.contains(e.target)) stop(); }, { passive: true });

(function update() {
  const travel = track.scrollWidth - innerWidth;
  const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().left / travel));
  active = Math.round(p * (count - 1));
  dots.forEach((d, i) => d.classList.toggle('on', i === active));
  requestAnimationFrame(update);
})();

const titles = ['Designed to stand out', 'Closer than ever', 'Your moment, perfectly framed', 'Every scene, a story'];

const items = [...document.querySelectorAll('#highlights .highlight-panel')].map((panel, i) => {
  const tag = document.createElement('h3');
  tag.textContent = titles[i] || '';
  tag.style.cssText = 'position:absolute;z-index:6;margin:0;padding:0;text-shadow:0 1px 4px rgba(0,0,0,.8);color:#fff;font-size:clamp(10px,0.9vw,13px);pointer-events:none';
  panel.append(tag);
  return { panel, tag, media: panel.querySelector('.highlight-media img, .highlight-media video') };
});

(function place() {
  for (const { panel, tag, media } of items) {
    const p = panel.getBoundingClientRect(), m = media.getBoundingClientRect();
    const w = media.videoWidth || media.naturalWidth, h = media.videoHeight || media.naturalHeight;
    if (!w) continue;
    const shown = Math.min(m.height, m.width * h / w);
    tag.style.left = m.left - p.left + 14 + 'px';
    tag.style.top = m.top - p.top + (m.height - shown) / 2 + 14 + 'px';
  }
  requestAnimationFrame(place);
})();


const section = document.querySelector('#silver-section');
const videos = [...(section?.querySelectorAll('video') || [])];
const sweep = document.getElementById('silver-sweep');
const glints = section?.querySelectorAll('.silver-glint') || [];
let smooth = 0;
videos.forEach(video => {
  video.pause();
  video.muted = true;
  video.preload = 'auto';
  video.load();
});
function update() {
  if (!section) return;
  const max = section.offsetHeight - window.innerHeight;
  const target = max > 0
    ? Math.min(Math.max(-section.getBoundingClientRect().top / max, 0), 1)
    : 0;
  smooth += (target - smooth) * 0.12;
  videos.forEach(video => {
    if (
      video.readyState >= 2 &&
      Number.isFinite(video.duration) &&
      video.duration > 0 &&
      !video.seeking
    ) {
      const time = Math.min(smooth * video.duration, video.duration - 0.05);
      if (Math.abs(video.currentTime - time) > 0.08) {
        video.currentTime = time;
      }
    }
  });
  if (sweep) {
    sweep.setAttribute('x', String(-260 + smooth * 1508));
  }
  glints.forEach((glint, index) => {
    const position = 0.2 + index * 0.3;
    glint.style.opacity = String(
      Math.max(0, 1 - Math.abs(smooth - position) * 8)
    );
  });
  requestAnimationFrame(update);
}
requestAnimationFrame(update);

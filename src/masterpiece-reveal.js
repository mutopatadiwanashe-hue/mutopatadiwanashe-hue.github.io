const section = document.querySelector('#masterpiece-section');
const content = section?.querySelector('.masterpiece-content');
if (section && content) {
  content.style.opacity = '0';
  content.style.transform = 'translateY(35px)';
  content.style.transition = 'opacity 1s ease, transform 1s ease';
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      content.style.opacity = '1';
      content.style.transform = 'translateY(0)';
      observer.disconnect();
    }
  }, { threshold: 0.2 });
  observer.observe(section);
}

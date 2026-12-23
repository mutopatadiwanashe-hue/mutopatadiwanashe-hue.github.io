const img = document.getElementById("phone-image");
const dots = document.querySelectorAll(".swatch");
const label = document.getElementById("color-name");
dots.forEach((d) => d.addEventListener("click", () => {
  dots.forEach((x) => x.classList.remove("active"));
  d.classList.add("active");
  if (d.dataset.src) img.src = d.dataset.src;
  img.style.filter = d.dataset.filter || "none";
  label.textContent = d.dataset.name;
}));

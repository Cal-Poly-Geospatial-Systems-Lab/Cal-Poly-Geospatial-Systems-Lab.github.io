document.querySelectorAll("[data-image-comparison]").forEach((comparison) => {
  const images = comparison.querySelector(".imageComparison__images");
  const slider = comparison.querySelector(".imageComparison__slider");

  function updatePosition() {
    images.style.setProperty("--comparison-position", `${slider.value}%`);
  }

  slider.addEventListener("input", updatePosition);
  updatePosition();
  comparison.classList.add("is-ready");
});
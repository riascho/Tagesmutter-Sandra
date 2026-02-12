(() => {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");
  const dotsContainer = carousel.querySelector("[data-carousel-dots]");
  let current = 0;

  function setActive(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Bild ${i + 1} anzeigen`);
    dot.addEventListener("click", () => {
      current = i;
      setActive(current);
    });
    dotsContainer.appendChild(dot);
  });

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    setActive(current);
  });

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    setActive(current);
  });

  setActive(current);
})();

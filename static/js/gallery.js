document.querySelectorAll("[data-gallery]").forEach((root) => {
  const slides = Array.from(root.querySelectorAll(".media-gallery__slide"));
  if (!slides.length) return;

  let index = 0;
  const current = root.querySelector("[data-current]");

  function stop(slide) {
    slide.querySelectorAll("video").forEach((video) => video.pause());
    slide.querySelectorAll("iframe").forEach((frame) => frame.removeAttribute("src"));
  }

  function show(next) {
    slides.forEach((slide, i) => {
      const active = i === next;
      slide.classList.toggle("is-active", active);
      if (!active) {
        stop(slide);
        return;
      }
      slide.querySelectorAll("iframe").forEach((frame) => {
        if (!frame.getAttribute("src") && frame.dataset.src) frame.src = frame.dataset.src;
      });
    });
    index = next;
    if (current) current.textContent = String(next + 1);
  }

  function step(delta) {
    show((index + delta + slides.length) % slides.length);
  }

  root.querySelector("[data-prev]")?.addEventListener("click", () => step(-1));
  root.querySelector("[data-next]")?.addEventListener("click", () => step(1));
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });

  let startX = 0;
  root.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].clientX;
  }, { passive: true });
  root.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) < 40) return;
    step(delta < 0 ? 1 : -1);
  });

  show(0);
});

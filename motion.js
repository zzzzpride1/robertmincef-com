(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const connection = navigator.connection;
  let observer;
  const observed = document.querySelectorAll(".work-shelf .work-card, .case-chapter-lead > :is(.media-item,.media-figure), .case-chapter-evidence > :is(.media-item,.media-figure,.mermaid-figure), .case-comparison");
  function syncReveals() {
    observer?.disconnect();
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.motionSeen = "";
        entry.target.classList.add("motion-entered");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.16});
    for (const target of observed) {
      if (!("motionSeen" in target.dataset) && target.getBoundingClientRect().top > innerHeight) observer.observe(target);
    }
  }
  syncReveals();
  reduced.addEventListener("change", syncReveals);

  const link = document.querySelector(".featured-project");
  if (!link || !document.querySelector(".projects-home")) return;
  const frame = link.querySelector(".feature-image");
  let delay, cutoff, generation = 0, preview;
  function stop(immediate = false) {
    clearTimeout(delay);
    clearTimeout(cutoff);
    generation++;
    link.classList.remove("has-motion-preview");
    const stale = preview;
    preview = undefined;
    if (immediate) frame.querySelectorAll(".motion-preview").forEach(image => image.remove());
    else if (stale) setTimeout(() => stale.remove(), 315);
  }
  function allowed() {
    return fine.matches && !reduced.matches && !document.hidden &&
      !connection?.saveData && !["slow-2g","2g","3g"].includes(connection?.effectiveType);
  }
  link.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse" || !allowed()) return;
    stop(true);
    const attempt = generation;
    delay = setTimeout(async () => {
      if (attempt !== generation || !link.matches(":hover") || !allowed()) return;
      const image = new Image();
      image.className = "motion-preview";
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = "assets/alt-release/Pandoras_Box.avif";
      // Decode before showing it; Network latency must never blank the cover.
      try { await image.decode(); } catch { return; }
      if (attempt !== generation || !link.matches(":hover") || !allowed()) return;
      preview = image;
      frame.append(image);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (attempt !== generation) return;
        link.classList.add("has-motion-preview");
        cutoff = setTimeout(() => stop(), 4700);
      }));
    }, 650);
  });
  link.addEventListener("pointerleave", () => stop());
  link.addEventListener("pointercancel", () => stop(true));
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(true); });
  window.addEventListener("pagehide", () => stop(true));
  reduced.addEventListener("change", () => stop(true));
  fine.addEventListener("change", () => stop(true));
})();

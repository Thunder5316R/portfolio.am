/* ==========================================================
   case-study.html — reveals + the screen-recording video
   (nav, EN/BN and image placeholders are handled by chrome.js)
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) document.documentElement.classList.add("reduced-motion");

  /* ---------- Reveal on scroll ---------- */
  const items = $$(".cs-reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) items.forEach((el) => el.classList.add("in"));
  else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Screen recording ----------
     Loads only when it scrolls into view. Autoplays muted on loop when motion is allowed;
     with reduced motion it shows controls and waits for a tap. Missing file → wireframe stays. */
  const slot = $("#walkthrough");
  const video = slot && slot.querySelector("video");
  if (video) {
    const source = video.querySelector("source");
    const fail = () => { slot.classList.add("shot--empty"); video.remove(); };
    source.addEventListener("error", fail, { once: true });
    video.addEventListener("error", fail, { once: true });
    video.addEventListener("loadeddata", () => slot.classList.add("shot--loaded"), { once: true });
    if (reduceMotion) { video.controls = true; video.removeAttribute("loop"); }

    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!video.isConnected) { io.disconnect(); return; }
      if (e.isIntersecting) {
        if (!started) { started = true; video.preload = reduceMotion ? "metadata" : "auto"; video.load(); }
        if (!reduceMotion) { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
      } else if (!video.paused) video.pause();
    }, { threshold: 0.25 });
    io.observe(slot);
  }
})();

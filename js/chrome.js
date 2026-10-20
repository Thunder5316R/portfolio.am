/* ==========================================================
   Shared page chrome — used by index.html and case-study.html
   · EN / BN toggle (chrome labels only, remembered per visitor)
   · navbar "scrolled" state · mobile menu closes on link tap
   · footer year
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const I18N = {
    en: { about: "About", skills: "Skills", services: "Services", projects: "Projects", journey: "Journey", contact: "Contact", hire: "Hire me", work: "View my work", talk: "Let's talk", top: "Back to top", allprojects: "All projects" },
    bn: { about: "পরিচিতি", skills: "দক্ষতা", services: "সেবা", projects: "প্রজেক্ট", journey: "যাত্রা", contact: "যোগাযোগ", hire: "হায়ার করুন", work: "আমার কাজ দেখুন", talk: "কথা বলি", top: "উপরে যান", allprojects: "সব প্রজেক্ট" }
  };
  function setLang(lang) {
    const dict = I18N[lang] || I18N.en;
    $$("[data-i18n]").forEach((el) => { el.textContent = dict[el.dataset.i18n] ?? el.textContent; el.setAttribute("lang", lang); });
    $$(".lang-toggle button").forEach((b) => { const on = b.dataset.lang === lang; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
    document.documentElement.dataset.lang = lang;
    try { localStorage.setItem("chrome-lang", lang); } catch (e) { /* private mode */ }
  }
  $$(".lang-toggle button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  try { const saved = localStorage.getItem("chrome-lang"); if (saved && I18N[saved]) setLang(saved); } catch (e) { /* ignore */ }

  const nav = $("#mainNav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  $$("#navMenu a").forEach((a) => a.addEventListener("click", () => {
    const menu = $("#navMenu");
    if (menu && menu.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Media slots: an <img> sits on top of a drawn placeholder inside `.shot`.
     If the file isn't there yet, the img is removed and the placeholder stays. */
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname) || location.protocol === "file:";
  if (isLocal) document.documentElement.classList.add("is-local");   // shows file paths on placeholders while developing
  function guardImages(root = document) {
    $$(".shot img", root).forEach((img) => {
      const shot = img.closest(".shot");
      const fail = () => { shot && shot.classList.add("shot--empty"); img.remove(); };
      const ok = () => { shot && shot.classList.add("shot--loaded"); };
      if (img.complete && img.getAttribute("src")) { img.naturalWidth ? ok() : fail(); return; }
      img.addEventListener("error", fail, { once: true });
      img.addEventListener("load", ok, { once: true });
    });
  }
  /* Phone wireframes drawn in HTML/CSS — the placeholder behind each screenshot slot.
     kind: before | after | form | pay | screen | video                                  */
  function phoneSkeleton(kind) {
    const status = `<div class="ph-status"><b>9:41</b><span><i></i><i></i><i></i></span></div>`;
    const rows = (n, cls = "") => Array.from({ length: n }, (_, k) => `<div class="ph-row ${cls}"><i class="ph-av"></i><span><em class="w${[70, 55, 62, 48][k % 4]}"></em><em class="w${[40, 30, 36, 26][k % 4]} dim"></em></span><i class="ph-chev"></i></div>`).join("");
    const tabs = `<div class="ph-tabs"><i class="on"></i><i></i><i></i><i></i></div>`;
    if (kind === "before") return `${status}<div class="ph-bar"><i class="ph-logo"></i><em class="w40"></em><i class="ph-menu"></i></div><div class="ph-banner"></div><div class="ph-list ph-list--boxy">${rows(4)}</div><div class="ph-boxbtn"></div>`;
    if (kind === "form") return `${status}<div class="ph-title"><em class="w55"></em><em class="w35 dim"></em></div><div class="ph-form">${[60, 45, 70, 50].map((w) => `<label><em class="w${w} dim"></em></label><div class="ph-input"></div>`).join("")}<div class="ph-pill"></div></div>`;
    if (kind === "pay") return `${status}<div class="ph-title"><em class="w45"></em></div><div class="ph-total"><span><em class="w35 dim"></em><b></b></span></div><div class="ph-gw">${"<i></i>".repeat(4)}</div><div class="ph-pill"></div>`;
    if (kind === "video") return `${status}<div class="ph-title"><em class="w55"></em><em class="w35 dim"></em></div><div class="ph-card"></div><div class="ph-play"><i class="bi bi-play-fill"></i></div><div class="ph-list">${rows(2)}</div>${tabs}`;
    return `${status}<div class="ph-title"><em class="w60"></em><em class="w35 dim"></em></div><div class="ph-card"></div><div class="ph-chips"><i class="on"></i><i></i><i></i></div><div class="ph-list">${rows(3)}</div>${tabs}`;
  }
  // fill every empty <div class="ph" data-ph="kind"> on the page
  $$(".ph[data-ph]").forEach((el) => { if (!el.children.length) el.innerHTML = phoneSkeleton(el.dataset.ph); });

  window.AM = Object.assign(window.AM || {}, { guardImages, phoneSkeleton });
  guardImages();
})();

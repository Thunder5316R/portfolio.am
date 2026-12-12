/* ==========================================================
   Asiful Mowla — Portfolio · UI behaviour
   Sections: loader · i18n chrome · hero typing + route terminal ·
   stats · modules · projects + case-study stage · brief form ·
   overlap bar · tag sphere · robot moods · reveals
   ========================================================== */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isTouch = window.matchMedia("(hover: none)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const SITE = window.SITE || {};
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.body.classList.add("loading");
  if (reduceMotion) document.documentElement.classList.add("reduced-motion");

  /* ---------- Robot moods (scene.js listens) ----------
     "work"  = reading projects / stacking modules → focused
     "talk"  = contact area / form                 → happy, nodding
     "default" otherwise                                           */
  let moodTimer = 0, moodHeld = "default";
  const robot = (mood, hold = 0) => {
    clearTimeout(moodTimer);
    document.dispatchEvent(new CustomEvent("robot:mood", { detail: mood }));
    if (hold) moodTimer = setTimeout(() => document.dispatchEvent(new CustomEvent("robot:mood", { detail: moodHeld })), hold);
  };

  /* ---------- Loader ---------- */
  let pct = 0;
  const bar = $("#loaderBar"), pctEl = $("#loaderPct");
  const tick = setInterval(() => {
    pct = Math.min(pct + Math.random() * 12, 92);
    bar.style.width = pct + "%"; pctEl.textContent = Math.floor(pct) + "%";
  }, 120);
  let loaded = false;
  function finishLoading() {
    if (loaded) return; loaded = true;
    clearInterval(tick);
    bar.style.width = "100%"; pctEl.textContent = "100%";
    setTimeout(() => {
      $("#loader").classList.add("done");
      document.body.classList.remove("loading");
      introAnimation();
      startTyping();
    }, 350);
  }
  // Don't wait for the 3D library (window "load"): show the page as soon as the HTML and fonts are ready.
  // The 3D scene fades in by itself when it is ready.
  const ready = () => (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(finishLoading);
  if (document.readyState !== "loading") ready();
  else document.addEventListener("DOMContentLoaded", ready);
  setTimeout(finishLoading, 1800);

  /* ---------- Navbar section spy (EN/BN + scroll state live in chrome.js) ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Hero: typed line once → route terminal ---------- */
  const typed = $("#typed"), typedCaret = $("#typedCaret");
  const TYPED = "full stack web apps";
  const term = $("#routeTerm"), termRoute = $("#termRoute"), termNote = $("#termNote"), termProj = $("#termProj"), termFile = $("#termFile"), termCaret = $("#termCaret");
  const ROUTES = window.ROUTES || [];
  let termPaused = false, termStarted = false;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitWhilePaused = async () => { while (termPaused) await sleep(120); };

  function startTyping() {
    if (reduceMotion || !typed) { if (typed) typed.textContent = TYPED; if (typedCaret) typedCaret.style.display = "none"; showStaticRoute(); return; }
    typed.textContent = "";
    let i = 0;
    (function step() {
      typed.textContent = TYPED.slice(0, ++i);
      if (i < TYPED.length) setTimeout(step, 70);
      else { setTimeout(() => { typedCaret.classList.add("caret-done"); runTerminal(); }, 900); }
    })();
  }
  function showStaticRoute() {
    const r = ROUTES[0]; if (!r || !term) return;
    termRoute.textContent = r.code; termNote.textContent = r.note; termProj.textContent = r.project; termFile.textContent = r.file;
    term.classList.add("term-static");
  }
  async function typeInto(el, text, speed) {
    el.textContent = "";
    for (let i = 1; i <= text.length; i++) {
      await waitWhilePaused();
      el.textContent = text.slice(0, i);
      await sleep(speed + (text[i - 1] === " " ? 20 : 0));
    }
  }
  async function runTerminal() {
    if (termStarted || !term || !ROUTES.length) return; termStarted = true;
    term.classList.add("term-live");
    let i = 0;
    while (true) {
      const r = ROUTES[i % ROUTES.length];
      termProj.textContent = r.project; termFile.textContent = r.file;
      termNote.textContent = "";
      await typeInto(termRoute, r.code, 22);
      await sleep(350);
      await typeInto(termNote, r.note, 28);
      // hold, then clear (fast backspace feel)
      for (let w = 0; w < 36; w++) { await waitWhilePaused(); await sleep(100); }
      await waitWhilePaused();
      for (let n = termRoute.textContent.length; n >= 0; n -= 6) { termRoute.textContent = termRoute.textContent.slice(0, Math.max(n, 0)); await sleep(8); }
      termNote.textContent = "";
      i++;
    }
  }
  if (term) {
    ["mouseenter", "focus"].forEach((ev) => term.addEventListener(ev, () => { termPaused = true; term.classList.add("term-paused"); }));
    ["mouseleave", "blur"].forEach((ev) => term.addEventListener(ev, () => { termPaused = false; term.classList.remove("term-paused"); }));
  }

  /* ---------- Clocks ---------- */
  const timeEl = $("#localTime"), overlapNow = $("#overlapNow");
  const fmtDhaka = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timezone || "Asia/Dhaka" });
  const updateTime = () => { const t = fmtDhaka(); if (timeEl) timeEl.textContent = t; if (overlapNow) overlapNow.textContent = t; };
  updateTime(); setInterval(updateTime, 30000);

  /* ---------- Working-hour overlap bar ---------- */
  (function overlapBar() {
    const rows = $$(".overlap-row"); if (!rows.length) return;
    const [W0, W1] = SITE.workHours || [9, 18];
    const home = SITE.timezone || "Asia/Dhaka";
    const offsetMin = (tz, d = new Date()) => {
      const inTz = new Date(d.toLocaleString("en-US", { timeZone: tz })), utc = new Date(d.toLocaleString("en-US", { timeZone: "UTC" }));
      return Math.round((inTz - utc) / 60000);
    };
    const homeOff = offsetMin(home);
    const nowHome = (() => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: home })); return d.getHours() + d.getMinutes() / 60; })();
    rows.forEach((row) => {
      const off = offsetMin(row.dataset.tz);
      const shift = (homeOff - off) / 60;                 // their 9:00 is at (9 + shift) on my clock
      const a0 = W0 + shift, a1 = W1 + shift;             // their day on my 24h strip (may spill past midnight)
      const o0 = Math.max(W0, a0), o1 = Math.min(W1, a1);
      const hours = Math.max(0, o1 - o0);
      const pc = (h) => `${(((h % 24) + 24) % 24) / 24 * 100}%`;
      const band = (cls, s, e) => {
        // draw [s, e) on a 24h strip, splitting a band that crosses midnight
        const len = Math.max(0, Math.min(24, e - s));
        s = ((s % 24) + 24) % 24;
        if (s + len <= 24) return `<i class="${cls}" style="left:${pc(s)};width:${len / 24 * 100}%"></i>`;
        return `<i class="${cls}" style="left:${pc(s)};width:${(24 - s) / 24 * 100}%"></i><i class="${cls}" style="left:0;width:${(s + len - 24) / 24 * 100}%"></i>`;
      };
      const sign = (off - homeOff) / 60;
      const rel = sign === 0 ? "same time" : `${sign > 0 ? "+" : "−"}${Math.abs(sign)}h`;
      row.innerHTML = `
        <div class="overlap-city mono"><b>${esc(row.dataset.city)}</b><span>${rel}</span></div>
        <div class="overlap-track" aria-hidden="true">
          ${band("ob-me", W0, W1)}
          ${band("ob-them", a0, a1)}
          ${hours > 0 ? band("ob-both", o0, o1) : ""}
          <i class="ob-now" style="left:${pc(nowHome)}"></i>
        </div>
        <div class="overlap-hours mono">${hours > 0 ? `~${Math.round(hours)}h` : "none"}</div>`;
    });
  })();

  /* ---------- Tilt + magnetic (pointer only, motion allowed) ---------- */
  if (!isTouch && !reduceMotion) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".tilt");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateZ(0)`;
      card.style.setProperty("--mx", x * 100 + "%"); card.style.setProperty("--my", y * 100 + "%");
    });
    document.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".tilt");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  /* ---------- Intro + scroll reveals (skipped under reduced motion) ---------- */
  function introAnimation() {
    if (!hasGSAP || reduceMotion) return;
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".reveal-word", { yPercent: 110, duration: 1.2, stagger: 0.12 })
      .from(".reveal-hero", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, "-=0.9")
      .fromTo("#mainNav", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, clearProps: "transform,opacity" }, "-=0.8")
      .from(".hero-meta > *", { opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.5");
  }
  if (hasGSAP && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    $$(".reveal").forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
  }

  /* ---------- Stats: final values are in the HTML; count up only with motion ---------- */
  if (!reduceMotion) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target, target = +el.dataset.count, dec = +(el.dataset.decimals || 0), start = performance.now(), dur = 1400;
        (function step(now) {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec);
          if (p < 1) requestAnimationFrame(step); else el.textContent = target.toFixed(dec);
        })(start);
        counterObs.unobserve(el);
      });
    }, { threshold: 0.6 });
    $$(".stat-num b[data-count]").forEach((el) => counterObs.observe(el));
  }

  /* ---------- Services: snap-together modules ---------- */
  const SCOPES = {
    "": "select one or more modules",
    "fe": "Front-end only · responsive UI on your existing API",
    "be": "Back-end & APIs only · a Laravel API your front-end can call",
    "db": "Database only · schema design, migrations and clean queries",
    "fe+be": "Front-end + API · interface wired to real endpoints",
    "be+db": "API + Database · Laravel over a clean MySQL schema",
    "fe+db": "Interface + Database · UI straight over your data, API kept thin",
    "fe+be+db": "Full stack app · from database to pixel"
  };
  const ORDER = ["fe", "be", "db"];
  let scopeKey = "";
  (function modules() {
    const tiles = $$("#modules .module"); if (!tiles.length) return;
    const scopeText = $("#scopeText"), scopeUse = $("#scopeUse"), scopeLine = $("#scopeLine");
    const update = () => {
      const on = ORDER.filter((k) => tiles.find((t) => t.dataset.module === k).getAttribute("aria-pressed") === "true");
      scopeKey = on.join("+");
      scopeText.textContent = SCOPES[scopeKey];
      scopeLine.classList.toggle("has-scope", on.length > 0);
      scopeUse.hidden = on.length === 0;
      tiles.forEach((t) => (t.querySelector(".module-state").innerHTML = t.getAttribute("aria-pressed") === "true" ? '<i class="bi bi-check-lg"></i> added' : '<i class="bi bi-plus-lg"></i> add'));
      if (on.length) robot("work", 2500);
    };
    const toggle = (t) => { t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true"); update(); };
    tiles.forEach((t) => {
      t.addEventListener("click", () => toggle(t));
      t.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(t); } });
    });
    scopeUse.addEventListener("click", () => {
      // carry the scope into the brief
      const msg = $("#cMsg"); if (msg && !msg.value.trim()) msg.value = "Scope: " + SCOPES[scopeKey];
      updateBrief();
    });
    update();
  })();

  /* ---------- Projects: cards, ghost filters, case-study stage ---------- */
  const PROJECTS = window.PROJECTS || [];
  const grid = $("#projectGrid");
  const stateOf = (p) => (p.page ? { key: "case", label: "Case study" } : p.live ? { key: "live", label: "Live" } : p.github ? { key: "source", label: "Source" } : { key: "request", label: "Request demo" });
  // projects with their own page don't open in the stage
  const STAGEABLE = PROJECTS.map((p, i) => (p.page || p.kind === "fun" ? -1 : i)).filter((i) => i >= 0);
  const stageStep = (dir) => { const k = STAGEABLE.indexOf(stageIndex); renderStage(STAGEABLE[(k + dir + STAGEABLE.length) % STAGEABLE.length]); };
  const linkHtml = (p) => {
    const a = [];
    if (p.live) a.push(`<a href="${esc(p.live)}" target="_blank" rel="noopener" data-stop><i class="bi bi-box-arrow-up-right"></i> ${esc(p.liveLabel || "Live site")}</a>`);
    if (p.github) a.push(`<a href="${esc(p.github)}" target="_blank" rel="noopener" data-stop><i class="bi bi-github"></i> Source code</a>`);
    if (!a.length) a.push(`<button type="button" class="link-btn" data-request="${esc(p.slug)}" data-stop><i class="bi bi-chat-dots"></i> Request demo</button>`);
    return a.join("");
  };

  const funGrid = $("#funGrid");
  PROJECTS.forEach((p, i) => {
    if (p.kind === "fun") { renderFun(p); return; }
    const col = document.createElement("div");
    col.className = (p.featured ? "col-12 project-col--featured" : "col-md-6") + " project-col reveal";
    col.dataset.category = (p.category || []).join(" ");
    const st = stateOf(p);
    const thumb = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">` : `<div class="thumb-art thumb-art--${esc(p.still)}">${stillHtml(p, true)}</div>`;
    if (p.page) {
      // a real link to the case-study page
      col.innerHTML = `
      <a class="project-card project-card--page tilt" href="${esc(p.page)}" data-index="${i}" aria-label="${esc(p.title)} — read the case study">
        <div class="project-thumb">${thumb}<span class="project-badge mono">${esc(p.badge || "")}</span><span class="project-state mono state-${st.key}">${st.label}</span></div>
        <div class="project-body">
          <div class="tl-meta mono">Featured case study</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.short || p.desc)}</p>
          <div class="tag-row mono">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="project-links mono">${p.note ? `<span class="private"><i class="bi bi-shield-lock"></i> ${esc(p.note)}</span>` : ""}<span class="open-case ms-auto">Read case study <i class="bi bi-arrow-right"></i></span></div>
        </div>
      </a>`;
      grid.appendChild(col);
      if (window.AM) window.AM.guardImages(col);
      return;
    }
    col.innerHTML = `
      <article class="project-card tilt" role="button" tabindex="0" aria-haspopup="dialog" data-index="${i}" aria-label="${esc(p.title)} — open case study">
        <div class="project-thumb">${thumb}<span class="project-badge mono">${esc(p.badge || "")}</span><span class="project-state mono state-${st.key}">${st.label}</span></div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.short || p.desc)}</p>
          <div class="tag-row mono">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="project-links mono">${linkHtml(p)}<span class="open-case ms-auto">Case study <i class="bi bi-arrow-right"></i></span></div>
        </div>
      </article>`;
    grid.appendChild(col);
  });

  // Filters: non-matching cards stay as dim ghosts
  $$("#projectFilters button").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$("#projectFilters button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      $$(".project-col").forEach((col) => {
        const match = f === "all" || col.dataset.category.split(" ").includes(f);
        col.classList.toggle("ghost", !match);
        col.inert = !match;                                  // ghosts leave the tab order and can't be clicked
      });
      robot("work", 2000);
    })
  );

  // Open stage from a card (click / Enter / Space); links inside the card keep working
  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop]")) return;
    const card = e.target.closest(".project-card"); if (!card || card.closest(".ghost")) return;
    if (card.tagName === "A") return;                     // case-study page: let the link navigate
    openStage(+card.dataset.index, card);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".project-card"); if (!card || e.target !== card || card.tagName === "A") return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!card.closest(".ghost")) openStage(+card.dataset.index, card); }
  });
  grid.addEventListener("mouseover", (e) => { if (e.target.closest(".project-card")) robot("work"); });
  if (funGrid) funGrid.addEventListener("mouseover", (e) => { if (e.target.closest(".fun-card")) robot("work"); });
  grid.addEventListener("mouseleave", () => robot(moodHeld));
  grid.addEventListener("focusin", (e) => { if (e.target.closest(".project-card")) robot("work"); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-request]"); if (!b) return;
    requestDemo(b.dataset.request);
  });

  /* Small & fun projects: compact card, straight to the live app */
  function renderFun(p) {
    if (!funGrid) return;
    $("#funWrap").hidden = false;
    const col = document.createElement("div");
    col.className = "col-12 project-col fun-col";
    col.dataset.category = (p.category || []).join(" ");
    const play = p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener"><i class="bi bi-play-circle"></i> ${esc(p.liveLabel || "Live")}</a>` : "";
    const src = p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Source code</a>` : "";
    col.innerHTML = `
      <article class="fun-card">
        <a class="fun-thumb" href="${esc(p.live || p.github || "#")}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">
        </a>
        <div class="fun-body">
          <div class="tl-meta mono">${esc(p.badge || "")}${p.subtitle ? ` · <span class="text-muted-2">${esc(p.subtitle)}</span>` : ""}</div>
          <h3><a href="${esc(p.live || p.github || "#")}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
          <p>${esc(p.short || p.desc)}</p>
          <div class="tag-row mono">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="project-links mono">${play}${src}</div>
        </div>
      </article>`;
    funGrid.appendChild(col);
  }

  /* Composed UI stills — CSS-drawn, specific to each project (never a stock photo) */
  function stillHtml(p, mini) {
    const m = mini ? " mini" : "";
    if (p.still === "donor-search") return `
      <div class="ui ui-donor${m}" aria-hidden="true">
        <div class="ui-top"><span class="ui-logo">Blood Bank</span><span class="ui-nav"><i></i><i></i><i></i></span></div>
        <div class="ui-search"><span class="ui-field ui-field--sel">O+</span><span class="ui-field">Maijdee, Noakhali</span><span class="ui-field ui-field--sm">12 km</span><span class="ui-btn">Find donors</span></div>
        <div class="ui-tabs"><span class="on">AI search</span><span>Manual search</span><span class="ui-note">manual stays available if AI is down</span></div>
        <div class="ui-rows">
          <div class="ui-row"><b>RH</b><span class="ui-line w60"></span><em>O+</em><small>available</small></div>
          <div class="ui-row"><b>SA</b><span class="ui-line w45"></span><em>O+</em><small>available</small></div>
          <div class="ui-row"><b>MK</b><span class="ui-line w70"></span><em>O−</em><small>last donated</small></div>
        </div>
        <div class="ui-chat"><span>Chatbot</span><i></i></div>
      </div>`;
    if (p.still === "library") return `
      <div class="ui ui-lib${m}" aria-hidden="true">
        <div class="ui-side"><span class="ui-logo">LPI Library</span><i class="on">Books</i><i>Members</i><i>Fines</i><i>Announcements</i><i>Support</i></div>
        <div class="ui-main">
          <div class="ui-head"><span class="ui-line w40"></span><span class="ui-btn">+ Issue book</span></div>
          <div class="ui-table">
            <div class="ui-tr th"><span>Book</span><span>Student</span><span>Due</span><span>Status</span></div>
            <div class="ui-tr"><span class="ui-line w80"></span><span class="ui-line w50"></span><span class="ui-line w40"></span><em class="ok">Borrowed</em></div>
            <div class="ui-tr"><span class="ui-line w60"></span><span class="ui-line w55"></span><span class="ui-line w40"></span><em class="late">Overdue · fine</em></div>
            <div class="ui-tr"><span class="ui-line w70"></span><span class="ui-line w45"></span><span class="ui-line w40"></span><em>Returned</em></div>
          </div>
        </div>
      </div>`;
    if (p.still === "shop") return `
      <div class="ui ui-shop${m}" aria-hidden="true">
        <div class="ui-top"><span class="ui-logo">SHAN</span><span class="ui-nav"><i></i><i></i><i></i></span><span class="ui-cart"></span></div>
        <div class="ui-filters"><span class="on">All</span><span>Bags</span><span>Belts</span><span>Wallets</span><span>Footwear</span></div>
        <div class="ui-grid">${[1, 2, 3, 4, 5, 6].map((n) => `<div class="ui-prod p${n}"><i></i><span class="ui-line w70"></span><span class="ui-line w40"></span></div>`).join("")}</div>
      </div>`;
    if (p.still === "phones") return phonePair(p.phones || [], true);
    return `<div class="ui" aria-hidden="true"></div>`;
  }
  // before / after phones: real screenshots when present, wireframe placeholder otherwise
  function phonePair(src, mini) {
    const one = (path, kind, label) => `
      <figure class="ba-phone ba-phone--${kind}">
        <div class="iphone"><div class="iphone-screen shot">
          <div class="ph ph--${kind}" aria-hidden="true">${phoneSkeleton(kind)}</div>
          ${path ? `<img src="${esc(path)}" alt="${esc(label)} screenshot" loading="lazy" decoding="async">` : ""}
        </div></div>
        <figcaption class="mono">${esc(label)}</figcaption>
      </figure>`;
    return `<div class="ba${mini ? " ba--mini" : ""}">${one(src[0], "before", "Before")}${one(src[1], "after", "After")}</div>`;
  }
  function phoneSkeleton(kind) { return window.AM && window.AM.phoneSkeleton ? window.AM.phoneSkeleton(kind) : ""; }

  /* ---------- Case-study stage ---------- */
  const stage = $("#stage"), stageDevice = $("#stageDevice"), stageArch = $("#stageArch"), stagePcd = $("#stagePcd"), stageProof = $("#stageProof");
  let stageIndex = -1, stageOpener = null;
  function renderStage(i) {
    const p = PROJECTS[i]; if (!p) return;
    stageIndex = i;
    $("#stageMeta").textContent = `${p.role || ""}${p.role && p.year ? " · " : ""}${p.year || ""}${p.badge ? " · " + p.badge : ""}`;
    $("#stageTitle").textContent = p.title;
    $("#stageShort").textContent = p.short || "";
    $("#stageDesc").textContent = p.desc;
    $("#stageTags").innerHTML = p.tags.map((t) => `<span>${esc(t)}</span>`).join("");
    const st = stateOf(p);
    $("#stageActions").innerHTML = (st.key === "request" ? "" : `<span class="state-pill state-${st.key}"><i></i>${st.label}</span>`) + linkHtml(p).replace(/data-stop/g, "");
    $("#stageCount").textContent = `${STAGEABLE.indexOf(i) + 1} / ${STAGEABLE.length}`;
    // device frame
    const url = p.live ? p.live.replace(/^https?:\/\//, "") : (p.slug === "portfolio" ? "thunder5316r.github.io/portfolio.am" : "localhost:8000 · " + p.slug);
    stageDevice.innerHTML = `
      <div class="device-bar mono"><span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="device-url">${esc(url)}</span><span class="device-kind">${p.image ? "screenshot" : "composed UI still"}</span></div>
      <div class="device-screen">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot">` : stillHtml(p, false)}</div>`;
    // architecture strip
    const n = p.stack.length;
    stageArch.innerHTML = `
      <div class="arch-label mono">request path</div>
      <div class="arch-track" style="--n:${n}">
        ${p.stack.map((s, k) => `<span class="arch-node" style="--k:${k}">${esc(s)}</span>${k < n - 1 ? '<i class="arch-link" style="--k:' + k + '"></i>' : ""}`).join("")}
        <i class="arch-pulse" aria-hidden="true"></i>
      </div>
      <div class="arch-cap mono">${esc(p.flow || "")}</div>`;
    // problem / constraint / decision
    stagePcd.innerHTML = ["problem", "constraint", "decision"].map((k) => `<div class="pcd-col pcd-${k}"><div class="pcd-label mono">${k}</div><p>${esc(p[k] || "")}</p></div>`).join("");
    // proof — only measured numbers
    if (p.proof && p.proof.length) { stageProof.hidden = false; stageProof.innerHTML = p.proof.map((x) => `<span><b>${esc(x.value)}</b> ${esc(x.label)}</span>`).join(""); }
    else { stageProof.hidden = true; stageProof.innerHTML = ""; }
    stage.querySelector(".stage-inner").scrollTop = 0;
    history.replaceState(null, "", "#project-" + p.slug);
  }
  function openStage(i, opener) {
    stageOpener = opener || document.activeElement;
    renderStage(i);
    stage.hidden = false;
    requestAnimationFrame(() => stage.classList.add("open"));
    document.body.classList.add("stage-open");
    moodHeld = "work"; robot("work");
    $("#stageClose").focus();
  }
  function closeStage() {
    if (stage.hidden) return;
    stage.classList.remove("open");
    document.body.classList.remove("stage-open");
    const done = () => { stage.hidden = true; };
    reduceMotion ? done() : setTimeout(done, 260);
    moodHeld = "default"; robot("default");
    if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname + "#projects");
    if (stageOpener && stageOpener.focus) stageOpener.focus();
  }
  $("#stageClose").addEventListener("click", closeStage);
  stage.addEventListener("click", (e) => { if (e.target === stage) closeStage(); });
  $("#stagePrev").addEventListener("click", () => stageStep(-1));
  $("#stageNext").addEventListener("click", () => stageStep(1));
  document.addEventListener("keydown", (e) => {
    if (stage.hidden) return;
    if (e.key === "Escape") closeStage();
    else if (e.key === "ArrowRight") stageStep(1);
    else if (e.key === "ArrowLeft") stageStep(-1);
    else if (e.key === "Tab") { // keep focus inside the dialog
      const f = $$("a[href], button:not([disabled]), [tabindex='0']", stage).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // deep link: #project-<slug>
  const openFromHash = () => {
    const m = location.hash.match(/^#project-([\w-]+)$/); if (!m) return;
    const i = PROJECTS.findIndex((p) => p.slug === m[1]); if (i < 0) return;
    if (PROJECTS[i].page) { location.href = PROJECTS[i].page; return; }
    if (PROJECTS[i].kind === "fun") { $("#funWrap").scrollIntoView(); return; }
    $("#projects").scrollIntoView(); openStage(i, null);
  };
  window.addEventListener("hashchange", openFromHash);
  setTimeout(openFromHash, 600);

  function requestDemo(slug) {
    const p = PROJECTS.find((x) => x.slug === slug);
    closeStage();
    const chip = p && /blood/i.test(p.title) ? "Smart Match" : p && /library/i.test(p.title) ? "Admin panel" : null;
    if (chip) { const b = $(`#briefChips [data-chip="${chip}"]`); if (b) b.setAttribute("aria-pressed", "true"); }
    const msg = $("#cMsg"); if (msg) msg.value = `Demo request: ${p ? p.title : slug}` + (msg.value.trim() ? "\n" + msg.value : "");
    updateBrief();
    $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => $("#cName").focus({ preventScroll: true }), reduceMotion ? 0 : 700);
  }

  /* ---------- Contact: scoped brief ---------- */
  const form = $("#contactForm"), note = $("#formNote"), briefText = $("#briefText"), briefOut = $("#briefOut");
  const chips = $$("#briefChips .bchip"), times = $$("#briefTime .bchip");
  chips.forEach((b) => b.addEventListener("click", () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); updateBrief(); }));
  times.forEach((b) => b.addEventListener("click", () => { times.forEach((x) => x.setAttribute("aria-checked", x === b)); updateBrief(); }));
  // radiogroup arrow keys
  $("#briefTime").addEventListener("keydown", (e) => {
    const i = times.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); times[(i + 1) % times.length].focus(); times[(i + 1) % times.length].click(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); times[(i - 1 + times.length) % times.length].focus(); times[(i - 1 + times.length) % times.length].click(); }
  });
  ["cName", "cEmail", "cMsg"].forEach((id) => $("#" + id).addEventListener("input", updateBrief));
  function briefParts() {
    const need = chips.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.chip);
    const time = (times.find((b) => b.getAttribute("aria-checked") === "true") || {}).dataset?.time || "";
    return { need, time, name: $("#cName").value.trim(), email: $("#cEmail").value.trim(), msg: $("#cMsg").value.trim() };
  }
  function briefSentence(d) {
    const what = d.need.length ? d.need.join(" + ") : null;
    const parts = [];
    if (what) parts.push(what);
    if (d.time) parts.push(d.time);
    if (d.name) parts.push("for " + d.name);
    return parts.length ? parts.join(" · ") : "";
  }
  function updateBrief() {
    const d = briefParts(), line = briefSentence(d);
    briefText.textContent = line || "pick what you need and a timeline";
    briefOut.classList.toggle("has-scope", !!line);
    note.textContent = "";
  }
  function validate(d) {
    let ok = true;
    const bad = (el, cond) => { el.classList.toggle("is-invalid", cond); if (cond) ok = false; };
    bad($("#cName"), !d.name);
    bad($("#cEmail"), !/^\S+@\S+\.\S+$/.test(d.email));
    const noScope = !d.need.length && !d.msg;
    $("#briefChips").classList.toggle("is-invalid", noScope);
    if (noScope) ok = false;
    if (!ok) { note.style.color = "#ff5d73"; note.textContent = noScope ? "Pick at least one thing you need (or write it in Details), plus your name and a valid email." : "Please add your name and a valid email."; }
    else note.style.color = "";
    return ok;
  }
  const fullText = (d) => `Brief: ${briefSentence(d) || "—"}\n${d.msg ? "Details: " + d.msg + "\n" : ""}From: ${d.name} <${d.email}>`;
  $("#waSend").addEventListener("click", () => {
    const d = briefParts(); if (!validate(d)) return;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Asiful,\n" + fullText(d))}`, "_blank", "noopener");
    note.textContent = "Opening WhatsApp with your brief…";
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = briefParts(); if (!validate(d)) return;
    const btn = $("#briefSend");
    if (!SITE.formEndpoint) {
      // Be honest: nothing is sent from here until an endpoint exists.
      note.style.color = "";
      note.innerHTML = `Email sending isn't connected yet (no form endpoint configured) — opening your mail app with the brief instead. WhatsApp works right now.`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(briefSentence(d) || "Project brief")}&body=${encodeURIComponent(fullText(d))}`;
      return;
    }
    btn.disabled = true; note.style.color = ""; note.textContent = "Sending…";
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: d.name, email: d.email, brief: briefSentence(d), need: d.need.join(", "), timeline: d.time, message: d.msg, _subject: briefSentence(d) || "Project brief" })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      note.textContent = `Sent — I'll reply to ${d.email}.`;
      form.reset(); chips.forEach((b) => b.setAttribute("aria-pressed", "false")); times.forEach((b) => b.setAttribute("aria-checked", "false")); updateBrief();
      note.textContent = `Sent — I'll reply to ${d.email}.`;
    } catch (err) {
      note.style.color = "#ff5d73";
      note.textContent = `Couldn't send (${err.message}). Use WhatsApp or email me directly at ${SITE.email}.`;
    } finally { btn.disabled = false; }
  });
  updateBrief();

  // Talk mood: contact area in view, a field focused, or a contact link hovered
  const contactSec = $("#contact");
  new IntersectionObserver(([e]) => { moodHeld = e.isIntersecting && !document.body.classList.contains("stage-open") ? "talk" : "default"; robot(moodHeld); }, { threshold: 0.35 }).observe(contactSec);
  contactSec.addEventListener("focusin", () => robot("talk"));
  contactSec.addEventListener("mouseover", (e) => { if (e.target.closest(".contact-link, .bchip, .btn")) robot("talk"); });

  /* ---------- 3D tag sphere (skills) ---------- */
  (function tagSphere() {
    const el = $("#tagSphere");
    if (!el) return;
    const tags = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind", "PHP", "Laravel", "MySQL", "SQL", "Bootstrap", "jQuery", "REST API",
      "OpenAI API", "Claude API", "Pest", "Git", "GitHub", "Blade", "Eloquent", "JSON", "AJAX", "MVC", "XAMPP", "VS Code", "Composer", "MS Access", "Responsive", "OOP"];
    const highlight = ["Laravel", "PHP", "JavaScript", "MySQL", "React", "Tailwind"];
    const spans = tags.map((t) => { const s = document.createElement("span"); s.textContent = t; if (highlight.includes(t)) s.classList.add("hl"); el.appendChild(s); return s; });
    const n = tags.length;
    const pts = tags.map((_, i) => { const phi = Math.acos(-1 + (2 * i + 1) / n), theta = Math.sqrt(n * Math.PI) * phi; return { x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi) }; });
    let ax = 0.003, ay = 0.004, dragging = false, lx = 0, ly = 0;
    const rotate = (p, a, b) => {
      let y = p.y * Math.cos(a) - p.z * Math.sin(a), z = p.y * Math.sin(a) + p.z * Math.cos(a);
      let x = p.x * Math.cos(b) + z * Math.sin(b); z = -p.x * Math.sin(b) + z * Math.cos(b);
      p.x = x; p.y = y; p.z = z;
    };
    el.addEventListener("mousemove", (e) => {
      if (dragging || reduceMotion) return;
      const r = el.getBoundingClientRect();
      ay = ((e.clientX - r.left) / r.width - 0.5) * 0.03; ax = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
    });
    el.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", (e) => { if (!dragging) return; ay = (e.clientX - lx) * 0.004; ax = -(e.clientY - ly) * 0.004; lx = e.clientX; ly = e.clientY; });
    el.addEventListener("pointerup", () => (dragging = false));
    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(el);
    // reduced motion: lay the sphere out once at a readable angle; still draggable
    if (reduceMotion) { ax = 0; ay = 0; pts.forEach((p) => rotate(p, 0.35, 0.6)); }
    (function frame() {
      if (visible && (!reduceMotion || dragging || Math.abs(ax) + Math.abs(ay) > 0)) {
        const R = el.clientWidth / 2 - 40, fs = Math.max(12, el.clientWidth / 26);
        pts.forEach((p, i) => {
          rotate(p, ax, ay);
          const scale = (p.z + 2) / 3;
          spans[i].style.transform = `translate(-50%,-50%) translate3d(${p.x * R}px, ${p.y * R}px, 0) scale(${scale})`;
          spans[i].style.opacity = 0.25 + ((p.z + 1) / 2) * 0.75;
          spans[i].style.fontSize = fs + "px";
          spans[i].style.zIndex = Math.round((p.z + 1) * 100);
        });
        if (!dragging) {
          ax *= 0.98; ay *= 0.98;
          if (!reduceMotion && Math.abs(ax) + Math.abs(ay) < 0.004) { ax += 0.0006; ay += 0.0012; }
          if (reduceMotion && Math.abs(ax) + Math.abs(ay) < 0.0005) { ax = 0; ay = 0; }
        }
      }
      requestAnimationFrame(frame);
    })();
    // first paint under reduced motion
    if (reduceMotion) { ax = 0.00001; }
  })();
})();

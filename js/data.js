/* ==========================================================
   SITE DATA — edit this file, not main.js.
   ========================================================== */

/* ---------- Site config ---------- */
window.SITE = {
  whatsapp: "8801745513701",            // digits only, for wa.me
  whatsappDisplay: "+880 1745-513701",
  email: "asifulmowla231@gmail.com",
  // Form endpoint for the contact brief (e.g. "https://formspree.io/f/xxxxxxxx").
  // Leave "" until one exists — the form will say so instead of pretending it sent.
  formEndpoint: "",
  timezone: "Asia/Dhaka",
  workHours: [9, 18]                     // typical working hours, local
};

/* ---------- Hero terminal: routes from real projects ----------
   code = the route line, note = a one-line comment typed after it.
   Keep these real; no metrics that were never measured.           */
window.ROUTES = [
  { project: "blood-bank", file: "routes/web.php",
    code: "Route::post('/emergency/store', [EmergencyController::class, 'store']);",
    note: "// O+ needed in Lakshmipur → 5 eligible donors emailed" },
  { project: "lpi-library", file: "routes/web.php",
    code: "Route::post('/books/{book}/borrow', [BorrowController::class, 'store']);",
    note: "// issue → due date → fine accrues if returned late" },
  { project: "lpi-library", file: "routes/web.php",
    code: "Route::get('/fines', [FineController::class, 'index'])->middleware('auth');",
    note: "// a student sees their own fines · admin sees the ledger" },
  { project: "evriskon", file: "routes/web.php",
    code: "Route::post('audits', [AuditController::class, 'store'])->middleware('throttle:audits');",
    note: "// address checked → crawl queued → scored report" },
  { project: "shan", file: "routes/web.php",
    code: "Route::get('/products/{category}', [ProductController::class, 'browse']);",
    note: "// leather goods · filter by category · sort by newest" }
];

/* ---------- Projects ----------
   slug       : id used in the URL hash (#project-<slug>)
   category   : "laravel" | "professional" | "frontend"  (filter buttons)
   image      : real screenshot path, or "" to use the composed UI still named in `still`
   still      : "donor-search" | "library" | "shop"  (drawn in CSS, never a stock photo)
   stack      : the request path shown as the architecture strip
   flow       : one mono line under the strip
   problem / constraint / decision : the case-study row
   proof      : only measured numbers — leave [] if nothing was measured
   live / github : links ("" hides). With neither, the stage offers "Request demo".
   page       : a separate case-study page (e.g. "case-study.html") — the card links there
   featured   : true → full-width card at the top of the grid
   phones     : [before, after] screenshot paths for the "phones" still (skeleton shows until the files exist)
   kind       : "fun" → small card in the "Playground" row under the main grid (no stage; links straight to the live app)
   ========================================================== */
window.PROJECTS = [
  {
    // Full case study on its own page (case-study.html). Cards with `page` link there instead of opening the stage.
    slug: "client-portal-app",
    title: "Client Portal App Redesign",
    short: "Redesigned and rebuilt a company-formation agency's iPhone app in Flutter, modernising the look while keeping every function of the old app.",
    desc: "Redesigned and rebuilt a company-formation agency's iPhone app in Flutter, modernising the look while keeping every function of the old app.",
    tags: ["Flutter", "UI/UX", "Design System", "iOS"],
    category: ["professional"],
    badge: "Mobile · Client work",
    note: "Client work · live on Google Play",
    page: "case-study.html",
    featured: true,
    still: "phones",
    phones: ["assets/case-study/before.jpg", "assets/case-study/after.jpg"],
    image: "",
    live: "",
    github: ""
  },
  {
    slug: "blood-bank",
    title: "Save Life BD — Blood Donor Network",
    short: "Finds the right blood donor and alerts them before anyone has to scroll a list.",
    desc: "A blood donor network for Bangladesh. It started as a student PHP site; I rebuilt it in Laravel 12 and built its core features myself: Smart Match, which scores every compatible donor and explains why; emergency alerts that email the best eligible donors automatically; and a Bangla/English AI assistant powered by Claude that answers with real donors from the database.",
    tags: ["Laravel 12", "PHP 8.2", "MySQL", "Claude API", "Pest"],
    category: ["laravel"],
    badge: "Full Stack · AI",
    role: "Laravel rebuild · core features",
    year: "2025–26",
    image: "assets/projects/blood-bank.jpg",
    still: "donor-search",
    stack: ["Blade", "Laravel 12", "MySQL", "Claude API"],
    flow: "POST /emergency/store → BloodDonorMatchService → compatible + eligible donors (MySQL) → email alerts",
    problem: "When a patient needs blood, families scroll Facebook groups and call people blindly, not knowing who is compatible, nearby or eligible.",
    constraint: "Donors can give only once every 90 days, compatible doesn't just mean the same group, and an emergency can't wait for someone to read a list.",
    decision: "Write the rules once and reuse them: Smart Match ranks every compatible donor 0–100, an emergency emails the 5 best eligible donors nearby, and the AI only quotes real donors.",
    proof: [
      { value: "28", label: "automated tests passing" },
      { value: "64", label: "districts covered" }
    ],
    live: "",
    github: ""
  },
  {
    slug: "samyabadi",
    title: "Samyabadi — Bangla News Platform",
    short: "A newspaper site where AI drafts the story and an editor makes every publishing decision.",
    desc: "A complete Bangla news platform in Laravel 12: a fast public site, a newsroom with two-step login and Reporter → Editor → Admin publishing, and an AI research desk that reads several news sources, cross-checks the facts and files original drafts for an editor to approve. It also has scheduled publishing, revisions, e-paper, managed ad slots, auto photocards, a token API and signed webhooks.",
    tags: ["Laravel 12", "PHP 8.2", "MySQL", "Tailwind", "Claude API", "PHPUnit"],
    category: ["laravel"],
    badge: "Full Stack · AI",
    role: "Design · full-stack build",
    year: "2026",
    image: "assets/projects/samyabadi.jpg",
    still: "",
    stack: ["Blade + Tailwind", "Laravel 12", "MySQL", "Claude API"],
    flow: "feeds + sitemaps → same story in 2+ sources → AI report with evidence → draft → editor publishes",
    problem: "A small newsroom can't follow every outlet all day, and copying other sites' articles is neither original nor safe.",
    constraint: "Security came first, nothing may publish without a human, and the AI must not invent facts or reuse a source's wording.",
    decision: "Keep the AI on research: it lists key facts per source, conflicts and warnings, a word-level copy check flags reused phrasing, and the output is only ever a draft. The newsroom sits behind TOTP two-step login, role policies and an append-only security log.",
    proof: [
      { value: "89", label: "automated tests passing" },
      { value: "3", label: "newsroom roles" }
    ],
    live: "",
    github: ""
  },
  {
    slug: "evriskon",
    title: "Evriskon — Website Audit Platform",
    short: "Crawls a client's website and turns what is broken into a scored report an agency can send.",
    desc: "A website audit platform for agencies in Laravel 13. It crawls a site in background jobs, checks links, images, titles and descriptions, groups repeated problems into one issue with every affected page, and gives each finding a confidence level and its evidence. Agencies work in organizations with team roles, clients, restricted client logins and plan limits, and every completed audit has a PDF report.",
    tags: ["Laravel 13", "PHP 8.3", "MySQL", "Queues", "PHPUnit", "Playwright"],
    category: ["laravel"],
    badge: "Full Stack · SaaS",
    role: "Design · full-stack build",
    year: "2026",
    image: "assets/projects/evriskon.jpg",
    still: "",
    stack: ["Blade", "Laravel 13", "Queue workers", "MySQL"],
    flow: "POST /audits → URL safety check → queued crawl → six checks → grouped findings → health score + PDF",
    problem: "Agencies find out about broken links and missing page details when the client does, and most audit tools bury ten real problems under hundreds of repeats.",
    constraint: "A crawler fetches addresses that strangers type in, so it must never reach private networks; and one organization must never see another's audits.",
    decision: "Validate and pin every address before each request, count a repeated problem once with its affected pages, mark uncertain findings for review instead of guessing, and scope every query to the signed-in organization on the server.",
    proof: [
      { value: "275", label: "automated tests passing" },
      { value: "6", label: "audit checks per page" }
    ],
    live: "",
    github: ""
  },
  {
    slug: "shan",
    title: "Shan E-commerce",
    short: "Storefront for a Bangladeshi leather goods brand.",
    desc: "Worked on the e-commerce web application for SHAN (shan.com.bd), a leather goods and footwear brand — product browsing by category, customer interaction and a straightforward online purchase flow.",
    tags: ["E-commerce", "Web application", "Team project"],
    category: ["professional"],
    badge: "Professional",
    role: "Team member",
    year: "2025",
    image: "",
    still: "shop",
    stack: ["Storefront", "Catalogue", "Cart", "Checkout"],
    flow: "GET /products/{category} → filtered catalogue → cart → order",
    problem: "Customers mostly browse on phones and leave when finding a product takes more than a few taps.",
    constraint: "Shipped as part of a team on an existing platform — changes had to fit the current catalogue and order flow, not replace them.",
    decision: "Keep browsing simple and fast: category-first navigation and a short cart-to-checkout path, instead of adding features that slow the first visit.",
    proof: [],
    live: "https://shan.com.bd",
    liveLabel: "shan.com.bd",
    github: ""
  },
  {
    slug: "lpi-library",
    title: "LPI Library",
    short: "Library system where every table does a real job.",
    desc: "A library management system for students and teachers: a student portal plus an admin console for books, categories, borrowing and returns, fines, announcements, notifications and support chat.",
    tags: ["Laravel 12", "PHP 8.2", "MySQL", "Blade"],
    category: ["laravel"],
    badge: "Full Stack",
    role: "Solo build",
    year: "2026",
    image: "",
    still: "library",
    stack: ["Student portal", "Laravel", "MySQL", "Admin console"],
    flow: "POST /books/{book}/borrow → transactions → due date → fines if late → notification",
    problem: "Borrowing, returns and fines were tracked by hand, so overdue books and who owed what were always out of date.",
    constraint: "The database already existed, built by hand with legacy tables — the app had to use every table properly instead of ignoring half the schema.",
    decision: "One transaction model drives borrow → due → return → fine, with role-based screens on top: students see their own books and fines, admins see the ledger — and tables collapse to cards on phones.",
    proof: [],
    live: "",
    github: ""
  },
  {
    slug: "portfolio",
    title: "3D Developer Portfolio",
    short: "This site — the robot reacts to what you're doing.",
    desc: "This website: a chrome robot that watches the cursor and changes expression with what you're looking at, one 3D set piece per section that assembles on scroll, project case-study stages and a scoped contact brief. Static files on GitHub Pages, no build step.",
    tags: ["Three.js", "GSAP", "Bootstrap", "JavaScript"],
    category: ["frontend"],
    badge: "Front-end · 3D",
    role: "Solo build",
    year: "2026",
    image: "assets/projects/portfolio.jpg",
    still: "",
    stack: ["HTML + Bootstrap", "Three.js scene", "GitHub Pages"],
    flow: "index.html → js/scene.js (WebGL) · js/main.js (UI) · js/data.js (content) → static hosting",
    problem: "3D portfolios are usually decoration: a spinning object next to paragraphs.",
    constraint: "No build step, relative paths only (GitHub Pages), and it has to stay usable on a mid-range phone and with reduced motion.",
    decision: "Make the 3D react to intent — the robot focuses on work, relaxes on talk — anchor set pieces to sections in page space, and keep every animation frame-rate independent with a fixed still for reduced motion.",
    proof: [],
    live: "https://thunder5316r.github.io/portfolio.am/",
    liveLabel: "Live site",
    github: "https://github.com/Thunder5316R/portfolio.am"
  },
  {
    // Small fun project — shown in the "Playground" row, not in the main grid
    slug: "cuber",
    kind: "fun",
    title: "Rubik Ring Lab",
    subtitle: "Cuber",
    short: "A playable 3×3×3 Rubik's cube in the browser. Every layer is also drawn as a ring of beads you can drag, and the lab shows the order and cycle structure of whatever state you're in.",
    desc: "A playable 3×3×3 Rubik's cube in the browser. Every layer is also drawn as a ring of beads you can drag, and the lab shows the order and cycle structure of whatever state you're in.",
    tags: ["Three.js", "JavaScript", "3D", "Permutations"],
    category: ["frontend"],
    badge: "Fun · 3D",
    image: "assets/projects/cuber.jpg",
    live: "https://thunder5316r.github.io/Cuber/",
    liveLabel: "Play it",
    github: "https://github.com/Thunder5316R/Cuber"
  }
];

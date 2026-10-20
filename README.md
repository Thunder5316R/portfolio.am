# Asiful Mowla — 3D Portfolio

Personal portfolio built with **HTML, CSS (Bootstrap 5), JavaScript, Three.js and GSAP**. No build step — just static files, ready for GitHub Pages.

## Structure
```
index.html          → home page (all sections)
case-study.html     → full case study: Client Portal App Redesign (no 3D — loads light and fast)
css/style.css       → theme & styles shared by both pages (colors at the top in :root)
css/case-study.css  → styles only for case-study.html
js/data.js          → CONTENT: site config (WhatsApp, email, form endpoint), hero routes, project case studies
js/chrome.js        → shared nav: EN/BN labels, scroll state, mobile menu, image placeholders
js/case-study.js    → case-study page: scroll reveals + the screen-recording video
js/main.js          → UI: loader, EN/BN chrome, hero terminal, modules, project stages, brief form, overlap bar, skills sphere, robot moods
js/scene.js         → Three.js scene: cute chrome robot that follows the cursor + one 3D piece per section that animates in on scroll
assets/             → CV (Asiful-Mowla-CV.pdf), photo (profile.webp), link preview (og-image.jpg)
assets/projects/    → project screenshots
assets/case-study/  → case-study media (see the README in that folder for file names)
```

## Run locally
The 3D scene is an ES module, so it won't load if you double‑click `index.html` (browsers block modules on `file://`).
Use any local server instead:
- **VS Code** → install "Live Server" → right‑click `index.html` → *Open with Live Server*, or
- copy the folder into `xampp/htdocs/` and open `http://localhost/<folder-name>/`, or
- `python -m http.server` in this folder, then open `http://localhost:8000`

## Publish on GitHub Pages
1. Create a new repo on GitHub named **`Thunder5316R.github.io`** (gives you `https://thunder5316r.github.io`)
   — or any name, e.g. `portfolio` (gives you `https://thunder5316r.github.io/portfolio`).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Thunder5316R/Thunder5316R.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**. Live in ~1 minute.

## Common edits
- **Add / edit a project**: edit `js/data.js`. Each project has `stack` (the request-path strip), `problem` / `constraint` / `decision`, and `proof` (only measured numbers — leave `[]` otherwise). Put a screenshot (about 1280×800) in `assets/projects/` and set `image`; with no image the stage draws the composed UI still named in `still`.
- **Small fun projects**: add an entry with `kind: "fun"` in `js/data.js` — it shows in the "Playground" row under the main grid, with a thumbnail from `assets/projects/` and Play / Source links.
- **Link states**: `live` → "Live", `github` → "Source", neither → "Request demo" (which pre-fills the contact brief). Deep link: `#project-<slug>`.
- **Hero terminal routes**: `window.ROUTES` in `js/data.js` — keep them real.
- **Make the contact form send email**: create a free form at formspree.io, then set `formEndpoint` in `js/data.js` to `https://formspree.io/f/<your-id>`. Until then the form says email isn't connected and opens the mail app; WhatsApp always works.
- **Working-hour overlap**: `workHours` in `js/data.js` (default 9–18 Dhaka); cities are the `.overlap-row` elements in `index.html`.
- **EN / BN labels**: the `I18N` table at the top of `js/main.js` (chrome labels only; body copy stays English).
- **Update the CV**: replace `assets/Asiful-Mowla-CV.pdf` (keep the same name).
- **Change the photo**: replace `assets/profile.webp` (square; transparent or dark background works best).
- **Experience, education, certifications**: the *05 / Journey* section in `index.html`.
- **Stats**: the numbers live in the HTML (`.stat-num b` + `data-count`) so they never show 0; they count up only when motion is allowed.
- **3D pieces per section**: each `piece("section-id", { x, yPx, scale ... })` block in `js/scene.js`.
- **Change the accent color**: `--accent` / `--accent-rgb` in `css/style.css` and `ACCENT` in `js/scene.js`.

## Case-study page
- Media goes in `assets/case-study/` with the exact names listed in `assets/case-study/README.md` (before/after, walkthrough.mp4, design-system.png, screen-1…4). Until a file exists, a drawn wireframe shows in its place; on localhost it also shows the expected path.
- `before.png` / `after.png` also appear on the featured card on the home page.
- Text lives directly in `case-study.html`. The home-page card is the first entry in `js/data.js` (`page: "case-study.html"`, `featured: true`).

## Accessibility & motion
- Everything interactive works from the keyboard: modules (Space/Enter), project cards (Enter opens the stage; Esc closes, ←/→ switch), chips, the timeline radiogroup (arrow keys).
- With `prefers-reduced-motion`, the robot holds a three-quarter still, stats show final values at once, the terminal shows one static route, and scroll set pieces are static.

Live: https://thunder5316r.github.io/portfolio.am/

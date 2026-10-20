# Case-study media (case-study.html)

Drop files here with **exactly these names**. Until a file exists, the page shows a drawn
wireframe in its place (on localhost it also shows the expected path), so nothing looks broken.

| File | What | Notes |
|---|---|---|
| `before.png` | One screen of the **old** app | iPhone screenshot, portrait (e.g. 1179×2556) |
| `after.png` | The **same** screen in the redesign | Same screen as `before.png` so the pair compares cleanly |
| `walkthrough.mp4` | Short screen recording of the redesign | H.264 MP4, portrait, no sound needed, ~10–30 s, try to keep it under ~5 MB |
| `design-system.png` | Design-system overview (colours, type, Fibonacci spacing, components) | Any size; ~1600–2000 px wide works best. Shown at its own aspect ratio |
| `screen-1.png` | Embedded web form, restyled in the app | iPhone screenshot, portrait |
| `screen-2.png` | Payment page (total + gateway cards) | iPhone screenshot, portrait |
| `screen-3.png` | A screen that shows the spacing details | iPhone screenshot, portrait |
| `screen-4.png` | Any other screen from the redesign | iPhone screenshot, portrait |

`before.png` and `after.png` also appear on the project card on the home page.

**Keep the client anonymous:** crop out or blur the client's logo/name and any real customer
data in screenshots and the recording (use test data), and check your employer/client is OK
with the work being shown.

**Keep the page fast:** compress screenshots before adding them (e.g. squoosh.app → WebP/PNG,
1179 px wide is plenty). If you use `.jpg` or `.webp` instead of `.png`, update the matching
`src` in `case-study.html` (and `phones` in `js/data.js` for before/after).

Captions for the four screenshots are the `<figcaption>` lines in `case-study.html` — edit
them to match what each screenshot shows.

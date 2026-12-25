# Michelle Zheng — Engineering Portfolio

A static site with no build step, written in plain HTML, CSS and JS. It runs on GitHub Pages as-is.

```
index.html                  Homepage: hero, about, Selected Work, More Projects, contact
projects/
  nfac.html                 01  NFAC Fan Blade Test Fixture
  circumnavigate.html       02  Project Circumnavigate
  grass.html                03  GRASS balloon payload
  jetpack-labs.html         04  Jetpack Labs (AA 261)
  curling-robot.html        05  Autonomous Curling Robot (ME 210)
  structural-opt.html       06  Motor-Driven Impulse Machine (ME 104)
  leadership.html           --  Leadership: SSI co-presidency + Uruguay 2026 delegation

  thermal-modeling.html     --  Payload Thermal Modeling (ME 123), in More Projects
videos/                     Embedded MP4s
explorer/
  geo-target-explorer.html  Jetpack engineering explorer (self-contained)
  satellites-we-can-save.html  Jetpack pitch explorer (self-contained)
assets/css/style.css        All styles (design tokens at the top)
assets/js/main.js           Tabs, mobile nav, More Projects modal, copy-email
images/                     Photos and figures
.nojekyll                   Tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages (about 5 minutes)

1. Create a new **public** repository on GitHub. If you name it **`<your-username>.github.io`**, the site lives at `https://<your-username>.github.io`. Any other name, like `portfolio`, gives you `https://<your-username>.github.io/portfolio`.
2. Upload the *contents* of this folder (not the folder itself) to the repo root. Use **Add file → Upload files** and drag everything in, or from a terminal:
   ```bash
   cd portfolio
   git init && git add . && git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, then choose `main` and `/ (root)`. Save.
4. Wait about a minute, then open the URL GitHub shows.

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Before you share it: TODO checklist

- [x] **LinkedIn** link added
- [x] **Photos**: every project now has real images in `images/`. If one is ever missing, the page shows a line-art sketch in its place instead of a broken image.
- [ ] **Experience section** (internships) still to be added
- [ ] Read every page once for accuracy. Numbers come from your reports, but you know what you personally owned best.

## Editing

- **Change More Projects text:** edit the `SIDEQUESTS` object at the top of `assets/js/main.js`.
- **Add a project:** copy any file in `projects/`, update its content, add a card in `index.html` (copy an existing `<a class="gallery-card">`), and fix the prev/next links at the bottom of the neighbouring pages.
- **Change colors or fonts:** edit the tokens in `:root` at the top of `assets/css/style.css`.
- **Image framing:** add `fit-contain` (white background) or `fit-dark` (dark background) to a `photo-frame` or `figure-frame` to show the whole image instead of cropping it. Use it for CAD drawings and tall photos.

## Design layer

- `assets/css/ascent.css` + `assets/js/ascent.js`: homepage "Ascent" design (starfield, altimeter, animated type, star cursor).
- `assets/css/case-ascent.css` + `assets/js/case-ascent.js`: the same design on project pages (space hero, flight gauge, section numerals).
- Visitors with reduced motion turned on get a still version.

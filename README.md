# Hassan Yusoofzai — Portfolio

Premium one-page portfolio. Static HTML/CSS/JS — no build step.

## Run locally
Any static server works. Easiest:
```bash
npx serve site        # then open the printed URL
```
Or just open `site/index.html` in a browser (some features work best via a server).

## Deploy
Upload the whole `site/` folder to Netlify, Vercel, GitHub Pages, or any host.

## Update content (no code needed)
Everything editable lives in **`js/data.js`**:

- **Add a project** — drop the image in `assets/projects/`, then copy a project
  block and set `img` to the new file. `cat` must match a category id
  (`web`, `logo`, `thumbnail`, `post`, `book`, `apparel`).
- **Add/rename a tab** — edit `PROJECT_CATEGORIES`.
- **Skills** — edit the `SKILLS` groups (`level` is the bar %, 0–100).
- **Process** — edit `PROCESS` (one tailored flow per deliverable type).
- **Testimonials** — edit `TESTIMONIALS`.

Contact email, social links and SEO/meta text live in `index.html`.

## Tech
Locomotive Scroll (smooth scrolling) · GSAP + ScrollTrigger (animation) ·
Clash Display + Satoshi + Fraunces (type). All via CDN.

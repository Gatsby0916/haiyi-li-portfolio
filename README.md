# Haiyi Li — Academic Portfolio

Personal academic portfolio. Live at **<https://Gatsby0916.github.io/haiyi-li-portfolio/>**

![Homepage QR](public/images/homepage-qr.png)

---

## Quick Start

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # Production build → dist/
npm run deploy    # Build + publish to GitHub Pages
```

## Updating Content

**All CV content lives in `data.ts`** — edit only that file for:
- Personal info, about text, contact links
- Publications (title, authors, venue, status, DOI / arXiv links)
- Education, experience, awards
- Skills

Publications use an OpenAlex citation snapshot in `data.ts`. To refresh the order, update `citationCount` from the linked records and revise the snapshot date. Ties keep source order and unverified entries follow the ranked list. Counts are not shown on the page.

Chinese translations for structured data live in `educationZh`, `experienceZh`, `awardsZh` at the top of `App.tsx`. The `aboutTextZh` prose string is also in `App.tsx`.

## Stack

| Layer | Tech |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS (PostCSS) + custom CSS in `index.css` |
| Animations | Framer Motion |
| Fonts | Playfair Display · Inter · JetBrains Mono |
| Deployment | GitHub Pages (`gh-pages` branch) |

## Design

Dark academic layout with crimson accents and an interactive trefoil drawn on a canvas. Drag to rotate and click to pause. The animation respects reduced motion and stops offscreen.

Original design brief (June 2026): [`docs/superpowers/specs/2026-06-22-academic-portfolio-redesign.md`](docs/superpowers/specs/2026-06-22-academic-portfolio-redesign.md)

## Environment

Create `.env.local` (not committed):

```
VITE_PHONE_NUMBER=+xx-xxxx-xxxx
```

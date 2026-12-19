# Lavanya Gandepalli — Portfolio

A personal portfolio for internship applications, built with plain HTML, CSS, and JavaScript.

## What changed in this local preview

This version applies the suggested improvements:

- **Recruiter-friendly hero:** clear role/location line, résumé CTA, and LinkedIn link up front.
- **Vertical scrolling by default:** removed the scroll-hijacking slide-deck behavior for easier browsing (project sections are still broken out clearly).
- **Stronger project storytelling:** each project now includes problem / what I built / outcome (or status for WIP).
- **Layout/backdrop refinement:** restored spacious two-column layouts on large screens, comfortable single-column stacking on tablets, and a layered aurora/grid backdrop with soft color orbs.
- **Iconic identity pass:** hand-inked hero underline, outlined `IF?` watermark, larger desktop chapter rail, case-file project numbers, signature seal, and a pointer-following ink spotlight.
- **Playful interaction pass:** magnetic buttons/links, hover text-scramble, card shine sweeps, staggered group reveals, button ripples, and subtle scroll parallax on the outlined watermark.
- **Cool pass:** animated aurora orbs and drifting star specks, kinetic hero entrance, gradient-clipped headlines, glowing card/button accents, gradient email CTA, and a custom tri-color scrollbar.
- **Accessibility/readability:** skip link, visible focus styles, larger small text, better contrast, reduced-motion support.
- **SEO/sharing basics:** richer title + Open Graph/Twitter meta tags.
- **Performance/maintenance:** fonts loaded via `preconnect`/`link` (not CSS `@import`), README updated, and JS simplified for vertical navigation.

## Run locally

Because this is a static site, you can open `index.html` directly, or run a tiny local server:

```powershell
cd "C:\Users\lavan\OneDrive\Desktop\projects\portfolio"
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

- `index.html` — content and structure
- `styles.css` — visual design and responsive layout
- `script.js` — navigation, reveal motion, project section setup
- `assets/Lavanya-Gandepalli-Resume.pdf` — résumé
- `*.backup.*` and `preview-backups/` (`pre-iconic/`, `pre-effects/`, `pre-rail-tune/`, `pre-cool-pass/`) — backups of earlier versions (local preview safety)

## Deploy

Publish this folder as the site root (GitHub Pages, Netlify, or Vercel).

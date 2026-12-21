# Curtin Litigation website

**New here? Read [HANDOFF.md](HANDOFF.md)** for a plain-English guide: placeholders, approvals, advertising rules and how to publish.

A single-page static landing page for Curtin Litigation (commercial real estate litigation, Boston, MA): notable trials and lease matters, a short bio, and contact. Plain HTML and CSS, no build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Rebranding
All colors and fonts live as CSS variables at the top of `styles.css`. When the designer's brand is ready, change those tokens (and the Google Fonts link in `index.html`).

## Placeholders to replace
- Phone `(617) 555-0142`, email `jason@curtinlitigation.com`, and office address (in `index.html`, including the JSON-LD block)
- The "Courts" and education list in the About section (drafted from public info). The bio text is Jason's own.
- Matters come from Jason's case list, described without client names; confirm each line, the mention of his prior firm, and whether any ongoing matter should be named
- Headshot (the "JC" placeholder block)
- Contact form: replace `YOUR_FORM_ID` with a Formspree (or similar) form id

## Massachusetts advertising rules
Copy uses "focused on" rather than "specialist" (Mass. R. Prof. C. 7.2(c)), names the responsible attorney in the footer (7.2(d)), and avoids testimonials and unverifiable superlatives (7.1). Re-check any new copy against these.

## Hosting
Works on GitHub Pages, Netlify, or Cloudflare Pages as-is.

## Design direction (v3)
Mid-century modern Boston with Frank Lloyd Wright / Prairie-style touches: strong horizontal rules, art-glass bands, flat SVG skyline. Colors are Jason's pick from the color chooser: lavender white `#F6F4F8`, sage white `#E8EBE3`, plum black `#12061F`, dusty violet `#645676`, olive `#6C7C4D`, pale sage `#C5D0B2`. Jason is red-green color blind, so the site avoids red and brown, keeps text contrast high, and never relies on color alone. Olive text uses a darker `--olive-text` so it passes contrast. Animations use GSAP + ScrollTrigger in `main.js`, play once, and are skipped for visitors who prefer reduced motion.

# Curtin Litigation website

A single-page static site for Curtin Litigation (real estate dispute litigation, Boston, MA). Plain HTML and CSS, no build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Rebranding
All colors and fonts live as CSS variables at the top of `styles.css`. When the designer's brand is ready, change those tokens (and the Google Fonts link in `index.html`).

## Placeholders to replace
- Phone `(617) 555-0142`, email `jason@curtinlitigation.com`, and office address (in `index.html`, including the JSON-LD block)
- The bio and "Courts" list in the About section (drafted from public info, confirm with Jason)
- Headshot (the "JC" placeholder block)
- Contact form: replace `YOUR_FORM_ID` with a Formspree (or similar) form id

## Massachusetts advertising rules
Copy uses "focused on" rather than "specialist" (Mass. R. Prof. C. 7.2(c)), names the responsible attorney in the footer (7.2(d)), and avoids testimonials and unverifiable superlatives (7.1). Re-check any new copy against these.

## Hosting
Works on GitHub Pages, Netlify, or Cloudflare Pages as-is.

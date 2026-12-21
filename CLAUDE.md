# Instructions for Claude: Curtin Litigation website

You are helping **Jason B. Curtin**, a Boston litigation attorney (solo firm, commercial real estate disputes). He is not a developer. Explain things plainly, avoid jargon, and do the technical steps for him.

**Read `HANDOFF.md` first.** It has the file layout, palette, placeholders, approvals and publishing steps.

## The site
- Static one-page site: `index.html`, `styles.css`, `main.js`, `vendor/` (GSAP + ScrollTrigger, vendored), `favicon.svg`. No build step, no package manager.
- Preview: open `index.html`, or `python3 -m http.server` in this folder and visit http://localhost:8000.
- All colors and fonts are CSS variables in the `:root` block at the top of `styles.css`. Change themes there, not with hard-coded colors. Fonts: Fraunces (display) + Jost (body) from Google Fonts, linked in `index.html`.
- Palette: `#F6F4F8` bg, `#E8EBE3` surface, `#12061F` ink/dark, `#645676` accent (violet), `#6C7C4D` olive (use `#5C6A42` for olive text), `#C5D0B2` highlight on dark.
- Animations play once and must respect `prefers-reduced-motion`. Keep motion subtle.
- Contact info also lives in the JSON-LD block in `<head>`; keep it in sync with the visible text.
- `brand-kit/` (zip copy only) uses an older palette and is not yet re-colored. `art-options/` holds unchosen Beacon Hill hero art (A, B, C).

## Hard rules
1. **Massachusetts Rules of Professional Conduct 7.1 / 7.2** apply to every word. No "specialist", "specializing" or "expert" describing Jason; no testimonials, reviews, ratings or superlatives; nothing implying several attorneys (it is a solo firm; Julie McConville is a paralegal, labeled "not an attorney"); keep the outcomes disclaimer by the matters and the footer naming Jason as responsible attorney with "Attorney Advertising". No client names without consent. Flag anything doubtful to Jason rather than deciding for him.
2. **Jason is red-green color blind.** Keep text contrast at WCAG AA or better (aim far above 4.5:1), never use color as the only signal, and don't introduce red/green or brown/olive pairs that must be told apart. Report contrast ratios when you change colors.
3. **Don't invent facts.** Phone, email, address, credentials, courts, case results and Julie's details come only from Jason or Julie. Leave placeholders until they supply the real thing, and list what's still placeholder when you finish a change.
4. Personal or family details about Julie stay off the site unless she asks for them.

## When asked to publish
Default to Netlify Drop (Jason has no GitHub account): make sure the folder is ready, then walk him through HANDOFF.md section 9. Exclude `brand-kit/`, `art-options/`, `HANDOFF.md` and `CLAUDE.md` from what goes online if you prepare a clean copy for upload.

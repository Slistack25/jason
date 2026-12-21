# Curtin Litigation website: handoff notes

Written for Jason B. Curtin (December 2026). You don't need to be technical to use this. If you use Claude, open this folder with it and Claude will read these notes on its own (it reads `CLAUDE.md`, which points here).

---

## 1. What this is

A one-page website for Curtin Litigation: notable trials and commercial lease matters, your bio, Julie's profile, and a contact section. It is plain files (no software to install, no database, no monthly platform fee). You can open `index.html` in any web browser to see it.

## 2. What's in the folder

| File or folder | What it is |
| --- | --- |
| `index.html` | All of the words on the site, and its structure. Most edits happen here. |
| `styles.css` | Colors, fonts and layout. The colors are at the very top. |
| `main.js` | The gentle scroll animations (they play once, and are skipped for visitors who turn off motion on their device). |
| `vendor/` | The animation library (GSAP). Leave it alone. |
| `favicon.svg` | The small icon in the browser tab. |
| `README.md` | Short technical notes. |
| `HANDOFF.md` | This document. |
| `CLAUDE.md` | Instructions Claude reads automatically when it opens this folder. |
| `brand-kit/` | *Zip copy only.* Logos, icons and brand guidelines. **Note:** these still use an earlier color scheme (navy, cream, gold, red) and need re-coloring to match the site. |
| `art-options/` | *Zip copy only.* Three Beacon Hill illustrations (A, B, C) that could replace the skyline art at the top of the page. `options-preview.png` shows them side by side. |

## 3. How to look at it on your computer

1. Unzip the folder (if you got a zip).
2. Double-click `index.html`. It opens in your browser.

That's it. Fonts load from Google, so you need an internet connection for it to look exactly right. If a browser blocks something when opened this way, ask Claude to "start a local preview server", or run `python3 -m http.server` in the folder and visit `http://localhost:8000`.

## 4. Colors and fonts

You chose these colors with the color chooser:

| Color | HEX | Where it's used |
| --- | --- | --- |
| Lavender white | `#F6F4F8` | Page background |
| Sage white | `#E8EBE3` | Alternating section background |
| Plum black | `#12061F` | Text, dark bands, contact section |
| Dusty violet | `#645676` | Buttons, italic headline words, numbers |
| Olive | `#6C7C4D` | Signature touches and the statement band |
| Darker olive (text) | `#5C6A42` | Olive used for small text, so it stays readable |
| Pale sage | `#C5D0B2` | Highlights on dark backgrounds |

Fonts: **Fraunces** for headlines and **Jost** for body text. Both are free from Google Fonts.

**To change a color**, edit the variables at the top of `styles.css` (the block that starts with `:root {`). The main ones:

- `--bg` page background, `--surface` alternate background
- `--ink` and `--dark` text and dark sections
- `--accent` buttons and highlights (violet)
- `--olive` and `--olive-text` olive accents, and olive used as text
- `--gold` pale sage highlight on dark (the name is left over from an older palette)
- `--muted` secondary text

**To change fonts**, edit `--font-display` and `--font-body` in the same block, and the Google Fonts link near the top of `index.html`.

When designers deliver a final brand, these two places are all that usually need to change.

### Color blindness

You are red-green color blind, so the site was designed for that. Any change must:

- keep strong contrast (body text at least 4.5:1 against its background, ideally much more; it is 17.9:1 now),
- avoid pairing red with green, or brown with olive, as the only difference between two things,
- never rely on color alone. Links, buttons and labels also differ by underline, shape, weight or wording.

## 5. Massachusetts advertising rules (please keep these)

Lawyer websites are advertising under Mass. R. Prof. C. 7.1 and 7.2. The current wording was written to follow them. When you or Claude change any text:

- **Don't say "specialist", "specializing" or "expert".** The site says "focused on" instead (Rule 7.2(c)).
- **No testimonials, client quotes, ratings or superlatives** ("best", "top", "leading", "unmatched"). Nothing that can't be verified or that creates unjustified expectations (Rule 7.1).
- **Don't imply a larger firm.** It's a solo firm: avoid "our attorneys", "our lawyers", "partners" or "associates". Julie is listed clearly as a paralegal, "not an attorney".
- **Keep the outcomes disclaimer** near the matters ("prior results do not guarantee a similar outcome").
- **Keep the footer** naming you as the attorney responsible for the site's content, with the "Attorney Advertising" label (Rule 7.2(d)).
- **Client confidentiality:** matters are described without client names. Don't add names without the client's consent.

You are the final judge on compliance; these are reminders, not legal advice.

## 6. Still placeholder (must change before going live)

| Item | Where | Notes |
| --- | --- | --- |
| Phone `(617) 555-0142` | `index.html`: contact section, footer, and the data block near the top | Search for `555` (it also appears as `5550142` in the phone link). |
| Email `jason@curtinlitigation.com` | Contact section and data block | Assumes you own this domain. |
| Office address `100 Federal Street, Suite 000, Boston, MA 02110` | Footer and data block | Your office is in Beacon Hill, so this needs the real address. |
| Your headshot | About section ("PHOTO COMING SOON") | Ask Claude to swap in a photo file. |
| "Courts" and "Education" lines | About section | Drafted from public info. Check each one. |
| Contact form | `YOUR_FORM_ID` in `index.html` | See step 8 below. Until it's set, the form won't send. |
| Julie's photo | Paralegal section (shows "JM") | |
| Where Julie's paralegal certificate is from | Paralegal section | Currently just "Paralegal certificate". |
| Matter descriptions | Trials and Leases sections | Written from your case list without client names. Confirm each line, the mention of Krokidas & Bluestein, and that no ongoing matter is identifiable. |
| Top-of-page artwork | Hero | Currently a Boston skyline. Beacon Hill options A, B, C are in `art-options/`; none has been chosen yet. |
| Logo and brand kit | `brand-kit/` | Uses the earlier colors; needs re-coloring to the palette above. The site header currently uses a text wordmark. |

## 7. Approvals needed before publishing

- **Jason:** all wording, the matters list, the prior-firm mention, Courts/Education, contact details, the headshot, and the art choice.
- **Julie:** her bio wording, education, certificate source and photo. (Personal and family details were left off on purpose.)

## 8. Setting up the contact form (Formspree, free tier)

1. Go to formspree.io and sign up with the email where you want messages to arrive.
2. Create a new form. Formspree shows an address like `https://formspree.io/f/abcdwxyz`.
3. Copy the last part (`abcdwxyz`) and replace `YOUR_FORM_ID` in `index.html` with it.
4. After publishing, send yourself a test message and confirm it arrives.

## 9. Publishing the site

### Easiest: Netlify Drop (no GitHub needed)

1. Go to **app.netlify.com/drop**.
2. Drag the whole website folder (the one containing `index.html`) onto the page. Leave out `brand-kit/`, `art-options/`, `HANDOFF.md` and `CLAUDE.md` first (copy the folder and delete them from the copy); they are internal notes and don't belong online.
3. Netlify gives you a temporary web address in a few seconds. Create a free account when it asks, so the site isn't deleted.
4. **To use your own domain** (for example curtinlitigation.com): in Netlify open the site, then *Domain management*, then *Add a domain*, and follow the steps. Netlify will tell you which settings to enter at the company where you bought the domain (GoDaddy, Squarespace Domains, etc.). It turns on the secure padlock (HTTPS) for free.
5. **To update the site later**: in Netlify open the site, go to *Deploys*, and drag the updated folder onto the page.

### Alternative: GitHub Pages

Only if you later want a GitHub account (Aaron's copy lives at github.com/Slistack25/jason):

1. Create a free account at github.com.
2. Create a new repository, choose "uploading an existing file", and drag in the site files.
3. In the repository go to *Settings*, then *Pages*, set "Source" to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
4. The site appears at `yourname.github.io/reponame` within a few minutes. A custom domain can be added on the same Pages screen.

## 10. Asking Claude to make changes

Open this folder with Claude and ask in plain English, for example:

- "Replace the placeholder phone, email and address with: ..."
- "Put my headshot in (the file is headshot.jpg in this folder)."
- "Swap the top artwork for Beacon Hill option B."
- "Re-color the brand kit logos to match the site palette."
- "Check all the wording against the Massachusetts advertising rules."
- "Get the folder ready to drag onto Netlify Drop."

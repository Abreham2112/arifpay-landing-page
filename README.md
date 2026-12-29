# Arifget — Landing Page

A polished, responsive marketing site for **Arifget**, a freelancing platform where ambitious businesses and exceptional independent talent grow together.

Built with plain **HTML5, CSS3 and vanilla JavaScript** — no framework, no build step, no runtime dependencies. Fonts, images and icons are all self-hosted in `assets/`.

---

## Quick start (local preview)

Open a terminal in this folder:

```powershell
cd "C:\Projects\arifp\Arifpay landing page"
python -m http.server 4173 --bind 127.0.0.1
```

Then visit **http://127.0.0.1:4173/**.

> Use a local server rather than double-clicking `index.html`. Browsers block web fonts on `file://` URLs because of CORS, so the self-hosted typography needs `http://`.
>
> No Python? Any static server works, e.g. `npx serve .` or the VS Code "Live Server" extension.

---

## What's on the page

| Section | Highlights |
| --- | --- |
| **Header** | Sticky, frosted-glass header, active-section nav links, mobile hamburger menu (Escape / outside-click / link-click to close, focus management), "Get started" CTA. |
| **Hero** | Exact headline **"Find Work. Hire Talent. Grow Together."**, supporting description, **"Find Freelancers"** and **"Find Work"** buttons, rating proof, and a CSS-built product mockup with a talent card, payment notice and opportunity card. |
| **Trust strip** | Infinite, pause-on-hover marquee of team wordmarks (duplicated track is hidden from screen readers; static grid in no-JS and reduced-motion modes). |
| **Why Arifget** | Three benefit cards: **Find Skilled Freelancers**, **Discover New Opportunities**, and the wide navy **Simple & Professional** card, each with a small UI illustration built in HTML/CSS. |
| **How it works** | Accessible **I'm hiring / I'm freelancing** tabs with a 3-step process, full arrow / Home / End keyboard support and roving tabindex. |
| **Stories** | Dark social-proof band with four stats and a client testimonial. |
| **Early access** | Blue CTA card with a role selector (Hiring talent / Finding work) and an email form with inline validation, success state and reset flow. |
| **Footer** | Brand blurb, social icons, Explore / Get started / Say hello columns, dynamic copyright year. |

### Hero buttons

- **Find Freelancers** → scrolls to `#join` and preselects the "I'm hiring" role.
- **Find Work** → scrolls to `#join` and preselects the "I'm freelancing" role.

Both are wired through `data-role="client|talent"` on any link.

### Extras included

- Smooth scrolling with `scroll-padding-top` so anchors clear the sticky header.
- Subtle scroll-reveal entrance animations via `IntersectionObserver`, with a no-JS fallback.
- Hover micro-interactions and floating hero cards (disabled under `prefers-reduced-motion`).
- Skip-to-content link, visible focus rings, ARIA labels and live regions.
- Open Graph / Twitter meta tags and a generated 1200×630 social preview image (`assets/og-image.jpg`).
- Responsive from 320 px phones up to wide desktops, including a dedicated tablet layout.

---

## Project structure

```text
Arifpay landing page/
├── index.html                 # All page markup and content
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── logo-mark.svg
│   ├── og-image.jpg           # 1200×630 social share image
│   ├── fonts/                 # Self-hosted woff2 (Plus Jakarta Sans, Instrument Serif)
│   └── images/                # Local portraits (Maya Reyes + avatars)
├── css/
│   ├── styles.css             # Tokens, reset, fonts, buttons, header, hero, trust strip
│   ├── sections.css           # Benefits, cards, how-it-works
│   ├── closing.css            # Stories, early-access CTA/form, footer
│   └── responsive.css         # Reveal animations, responsive breakpoints, reduced motion
└── js/
    └── main.js                # All interactions
```

The four stylesheets are linked in order, so later files can override earlier rules. Media queries for the individual sections live in `css/responsive.css`.

---

## Customizing

### Brand colors & type

Design tokens are at the top of `css/styles.css` under `:root`:

- Blues: `--blue-50` … `--blue-700` (primary action color is `--blue-600: #2563eb`).
- Neutrals: `--ink`, `--navy`, `--slate-*`.
- Accents: `--mint-*`, `--amber-*`, `--peach-*` (change these to re-theme the page).
- Layout & motion: `--container: 1200px`, `--gutter`, `--ease`.

Fonts are declared with `@font-face` at the top of `css/styles.css`. Swap the files in `assets/fonts/` (or point the URLs at a font CDN) and update the two `<link rel="preload">` tags in `index.html`.

### Copy & images

Everything is plain HTML in `index.html`. Images use local files in `assets/images/` with explicit `width`/`height` attributes to prevent layout shift. If you replace portraits, keep roughly the same aspect ratio and update the `width`/`height` values.

### Making the email form real

> **Important:** the early-access form is a **front-end demo**. It validates the email, shows the success panel, and **does not send or store anything**. The stats, reviews and testimonial on the page are illustrative marketing content as well — replace them with verified figures before launch.

To connect a real provider, edit section 7 of `js/main.js` (search for `Early-access form`). After validation succeeds (just before `form.hidden = true`), send the email and role to your endpoint, for example:

```js
try {
  var response = await fetch("https://formspree.io/f/YOUR_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email: value, role: lastRole }),
  });
  if (!response.ok) throw new Error("Request failed");
} catch (error) {
  showEmailError("We couldn't save your spot just now. Please try again.");
  emailInput.focus();
  return;
}

// ...existing success-panel code...
```

Make the submit handler `async function (event) { ... }` when you add `await`. If you collect real emails, also add a privacy policy link and appropriate consent copy, and update the "No spam, ever" microcopy to match your actual practices.

---

## Going live

This project is a static site, so any static host works. Nothing needs to be built.

### Option 1 — Netlify Drop (fastest, no CLI)

1. Go to <https://app.netlify.com/drop>.
2. Drag this whole folder onto the page.
3. Netlify gives you a live `*.netlify.app` URL immediately; sign in if you want to keep it and add a custom domain.

### Option 2 — Vercel CLI

```powershell
cd "C:\Projects\arifp\Arifpay landing page"
npx vercel --prod
```

Log in when prompted and accept the detected defaults (no framework, no build command, output directory `.`).

### Option 3 — Netlify CLI

```powershell
cd "C:\Projects\arifp\Arifpay landing page"
npx netlify deploy --prod --dir .
```

### After deploying

- Add an absolute `og:url` and change `og:image` / `twitter:image` in `index.html` from `assets/og-image.jpg` to your full URL (most social scrapers ignore relative image URLs), e.g. `https://your-domain.com/assets/og-image.jpg`.
- Update the `hello@Arifget.com` footer address if needed.
- Verify the live page on a phone and re-test the form.
- Whenever you change the design, regenerate or replace `assets/og-image.jpg` (1200×630).

A lightweight `package.json` or CI setup can be added later if you want automated deploys; it is not required.

---

## Quality checks already performed

Tested in Chromium with Playwright across 10 viewport widths (**320, 360, 390, 480, 600, 768, 920, 1024, 1280 and 1440 px**):

- 37/37 automated checks passed: no horizontal page overflow, no clipped text, no broken images, fonts loaded, zero console/page errors.
- Required headline, hero description, hero buttons and benefit headings verified.
- Desktop interactions: header scroll state, role preselect from both hero buttons, email validation states, success + reset flow, tabs (click + keyboard), skip link.
- Mobile interactions: menu toggle ARIA state, open/close on link, outside click, Escape (returns focus to toggle), CTA jump to `#join`.
- `prefers-reduced-motion`: content visible, marquee and float animations disabled.
- JavaScript disabled: all content remains visible and readable.

---

## Notes

- No cookies, analytics, trackers or third-party requests are made by the page.
- Tested in Chrome/Edge. The CSS uses modern but well-supported features (`clamp()`, `:focus-visible`, `IntersectionObserver`, `aspect-ratio`); very old browsers will still show all content.
- If you see a "Skip to main content" bar mid-screenshot, that's an automation artifact from capturing while the page was scrolled — it only appears when focused via keyboard.

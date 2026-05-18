# Nexus — Master Project Knowledge Doc

Everything known about this project as of 2026-04-22.

---

## What This Is

Nexus is an AI automation agency. The website markets their services to PE firms and operators, books discovery calls via Calendly, and accepts client payments via Stripe.

---

## Live Site

| | |
|---|---|
| **Production URL** | https://ubiquitous-starburst-58ee31.netlify.app |
| **Host** | Netlify |
| **Netlify project** | `ubiquitous-starburst-58ee31` |
| **Build logs** | https://app.netlify.com/projects/ubiquitous-starburst-58ee31/deploys |
| **Function logs** | https://app.netlify.com/projects/ubiquitous-starburst-58ee31/logs/functions |

To redeploy after any change:
```
npx netlify-cli deploy --prod
```

---

## Local Dev Server

```
npx netlify-cli dev --port 8888
```

Runs at **http://localhost:8888** with Netlify functions loaded locally.

---

## Branding / Identity

| Variable | Value |
|---|---|
| Company name | Nexus |
| Logo letter | N |
| Tagline | AI Automation Systems |
| Phone | (310) 955-0456 |
| Email | hello@nexus.ai |
| Accent color | `#2B5EA7` (deep blue) |
| Target market | PE Firms & Operators |
| Hero headline | "We eliminate the work that shouldn't exist." |
| CTA text | "Pick a time" |
| Calendly link | https://calendly.com/automationyt834/30min |

---

## File Structure

```
Website Code/
├── index.html              # Main cinematic scroll page (space 3D scene, GSAP)
├── services.html           # Full services list (ocean 3D scene)
├── how-it-works.html       # Process steps + FAQ (ocean 3D scene)
├── contact.html            # Contact cards + Calendly link (ocean 3D scene)
├── pay.html                # Client invoice/payment page (Stripe checkout)
├── payment-success.html    # Post-payment confirmation
├── style.css               # (minimal — most styles are inline per page)
├── main.js                 # Three.js particle network (leftover from earlier version)
├── WEBSITE-PROMPT.md       # Full reusable build prompt for new clients
├── NEXUS-MASTER.md         # This file
├── package.json            # Root-level — has stripe as dependency (required for Netlify build)
├── netlify.toml            # Netlify config — routes /api/* to functions
└── netlify/
    └── functions/
        ├── package.json        # stripe dependency (also listed here but root is what Netlify uses)
        ├── create-checkout.js  # Stripe checkout session creator
        └── contact-form.js     # Contact form handler (logs to Netlify, redirects)
```

---

## Tech Stack

- **Vanilla HTML/CSS/JS only** — no frameworks, no build tools
- **Three.js r128** via CDN — 3D backgrounds
- **GSAP 3.12.4** via CDN — pinned scroll + chapter transitions (index.html only)
- **Google Fonts** — Syne (headings) + Inter (body)
- **Netlify** — hosting + serverless functions
- **Stripe** — payment processing via `create-checkout.js`
- **Calendly** — discovery call booking

---

## 3D Scenes

| Scene | Used on | Contents |
|---|---|---|
| SPACE | `index.html` | Falcon 9 rocket, star field, ringed gas giant, nebula clouds, 18 asteroids |
| OCEAN | all sub-pages | Animated ocean surface, moon with glow, star field, 8 floating holographic AI rings |

---

## Index Page — Scroll Structure

5 pinned chapters, GSAP ScrollTrigger pins `#journey` over 5200px of scroll. Camera flies through waypoints via CatmullRom curve.

| Chapter | ID | Content |
|---|---|---|
| 0 | `#ch-hero` | Headline, sub, CTA buttons, scroll hint |
| 1 | `#ch-stats` | 4 animated counters (hours saved, days to deploy, cost eliminated, retention) |
| 2 | `#ch-services` | 6 service cards in 3-column grid |
| 3 | `#ch-reviews` | 3 client review cards |
| 4 | `#ch-cta` | Final CTA + phone |

---

## Netlify Functions

### `create-checkout.js`
- **Route:** `POST /api/create-checkout`
- **Purpose:** Creates a Stripe checkout session for custom invoice amounts
- **Env vars needed:** `STRIPE_SECRET_KEY`, `URL`
- **Flow:** Receives `{ amount, description, email, name }` → creates Stripe session → returns `{ url }` → frontend redirects user to Stripe

### `contact-form.js`
- **Route:** `POST /api/contact-form`
- **Purpose:** Logs contact form submissions to Netlify function logs
- **Env vars needed:** `NOTIFICATION_EMAIL` (optional, for future email integration)
- **Flow:** Parses `name, email, company, message` → logs → redirects to `/contact-thanks.html`
- **Note:** Netlify Forms (via `data-netlify="true"`) handles the actual form capture. This function is a companion.

---

## Payment Page (`pay.html`)

Completely separate visual theme from the main site — dark cyan/violet/pink gradient palette. Allows clients to pay custom invoice amounts. Has preset amount buttons ($500, $1K, $2.5K, $5K, $10K, custom). Hits `/api/create-checkout` and redirects to Stripe hosted checkout.

---

## Environment Variables (set in Netlify dashboard)

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret key for checkout sessions |
| `URL` | Your site's base URL (Netlify sets this automatically) |
| `NOTIFICATION_EMAIL` | (Optional) Email for contact form notifications |

---

## Design System

```css
:root {
  --bg: #050810;
  --border: rgba(255,255,255,0.07);
  --border-hi: rgba(255,255,255,0.13);
  --text: #E8EEF8;
  --muted: #6B7A94;
  --muted2: #2E3A52;
  --accent: #2B5EA7;
  --head: 'Syne', sans-serif;
  --body: 'Inter', sans-serif;
}
```

Custom cursor on every page — 4px blue dot + 26px bracket frame that expands on hover over links/buttons.

---

## WEBSITE-PROMPT.md — Reusable Build System

`WEBSITE-PROMPT.md` is a prompt file you feed to Claude (or any AI) to rebuild this entire website for a new client. It contains:

- All CUSTOMIZATION VARIABLES to swap out (company name, colors, tagline, phone, etc.)
- Full design system CSS
- Every shared component (nav, footer, cursor, canvas, cards, buttons)
- Complete 3D scene code for both SPACE and OCEAN
- GSAP scroll setup
- Sub-page layout patterns
- **Google Maps Reviews feature** — paste raw reviews in a structured format and the AI auto-builds the reviews chapter, extracts initials, trims text, and pulls stats numbers

### Reviews input format (in WEBSITE-PROMPT.md):
```
---
NAME: Jane Doe
RATING: 5
REVIEW: Full review text here.
ROLE: COO, Apex Capital
---
```

The AI picks the top 3, generates the HTML, and extracts any numbers mentioned (hours saved, days to deploy, cost eliminated, retention rate) to populate the stats chapter.

---

## How to Deploy a New Client Site

1. Copy all files to a new folder
2. Open `WEBSITE-PROMPT.md` and fill in the CUSTOMIZATION VARIABLES section
3. Paste the client's Google Maps reviews into the `REVIEWS_INPUT:` block
4. Feed the whole file to Claude — it builds the new site
5. Run `npx netlify-cli deploy --prod` from the new folder

---

## Known Issues / Notes

- `main.js` contains Three.js particle network code from an earlier version — it is not used by the current pages (each page has its own inline Three.js scene). It can be deleted without breaking anything.
- `contact-form.js` redirects to `/contact-thanks.html` which does not currently exist as a file — if a user submits the contact form they'll hit a 404. Either create that page or change the redirect.
- Stripe env vars must be set in the Netlify dashboard before payments work on the live site.

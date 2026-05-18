# Bicycle Kitchen LA — Project Overview

## Live Site
**Production URL:** https://friendly-platypus-2c497b.netlify.app
**Netlify Project:** https://app.netlify.com/projects/friendly-platypus-2c497b
**Netlify Site ID:** f4fd42ea-df89-4460-a06e-f4b9e0266f85

---

## About the Client
**Bicycle Kitchen LA** is a 100% volunteer-run, nonprofit community bike co-op based in East Hollywood, Los Angeles. Founded in 2002. EIN: 26-0454089 (501(c)(3)).

- **Address:** 4429 Fountain Ave, Los Angeles CA 90029
- **Phone:** (323) 662-2776
- **Email:** kitchen@bicyclekitchen.org
- **Instagram:** [@bicicocina](https://www.instagram.com/bicicocina/)
- **Facebook:** [bicyclekitchen](https://www.facebook.com/bicyclekitchen/)
- **Twitter/X:** [@bicyclekitchen](https://x.com/bicyclekitchen)
- **Donate (PayPal):** https://www.paypal.com/us/fundraiser/charity/2204283

### Hours
| Day | Hours |
|-----|-------|
| Monday | Closed |
| Tuesday | 6:00 – 9:00 pm |
| Wednesday | 6:00 – 9:00 pm |
| Thursday | Closed |
| Friday | Closed |
| Saturday | 12:00 – 4:00 pm |
| Sunday | 10:00 am – 1:00 pm |

Suggested donation: $5–$10. Nobody turned away.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vanilla HTML / CSS / JS (no framework) |
| 3D Engine | Three.js r128 |
| Animation | GSAP 3.12.4 + ScrollTrigger plugin |
| Fonts | Google Fonts — Syne (headings), Inter (body) |
| Hosting | Netlify (static site + serverless functions) |
| Functions | Node.js 18 (Netlify Functions) |
| Domain swap | Pending (client will connect their own domain) |

### External CDN Dependencies (index.html only)
- `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`
- `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js`
- `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js`

---

## Site Structure

| File | Page | Lines |
|------|------|-------|
| `index.html` | Homepage — 3D scroll experience | 729 |
| `about.html` | About — history, programs, impact stats | 370 |
| `faq.html` | FAQ — hours, location, visiting, programs, volunteering | 433 |
| `contact.html` | Donate & Volunteer | 369 |
| `events.html` | Events & Workshops | 175 |
| `programs.html` | Programs overview | 133 |
| `repair.html` | Bike Repair info | 154 |
| `support.html` | Support Us | 199 |
| `contact-thanks.html` | Post-contact-form thank you page | 25 |

---

## Homepage — 3D Scroll Experience

The homepage (`index.html`) features a sticky Three.js canvas with a procedurally-built 3D bicycle that animates through 6 scroll-driven chapters.

### How the scroll works
- The `#canvas-wrap` div is pinned with GSAP ScrollTrigger over **7000px** of scroll distance
- Scroll progress `SP.p` (0 → 1) drives bike position, chapter opacity, and wheel rotation
- The bike enters from the right (x=32), travels through frame, and exits left (x=−25)
- A sidebar progress bar + chapter number indicator update live

### Chapter sequence
| Chapter | Scroll Range | Content |
|---------|-------------|---------|
| ch0 | 0–22% | Hero — "BICYCLE KITCHEN" |
| ch1 | 26–40% | Mission quote |
| ch2 | 43–57% | Programs grid (6 programs) |
| ch3 | 60–73% | Open hours + Get Directions |
| ch4 | 76–88% | Impact stats (20+ yrs, 800+ bikes, 200+ youth) |
| ch5 | 90–100% | CTA — "Come in. Ride out." |

### 3D Bike
- Built with merged `CylinderGeometry` (frame, saddle, cranks) — ~8 draw calls total
- Two wheels: `TorusGeometry` (tire) + `CylinderGeometry` (hub) + `LineSegments` (spokes)
- Materials: orange frame (`#E8601B`), dark tires (`#1A1A1A`), grey hub, gold chainring
- Wheel rotation synced to bike's X travel (rolling effect)

---

## Email / Contact Approach

All "Email Us" buttons open a **Gmail compose window** (not `mailto:`), because the client doesn't have a default mail client configured. This allows the domain to be swapped in later without breaking email links.

Gmail compose URL format used:
```
https://mail.google.com/mail/?view=cm&to=kitchen@bicyclekitchen.org&su=SUBJECT&body=BODY
```

### Newsletter Subscribe
The newsletter form on every page opens a pre-filled Gmail compose addressed to `kitchen@bicyclekitchen.org` with the subscriber's email in the body. No third-party email service is currently connected.

```javascript
function nlSub(inputId, okId, formId) {
  var email = document.getElementById(inputId).value.trim();
  if (!email) return;
  var url = 'https://mail.google.com/mail/?view=cm&to=kitchen@bicyclekitchen.org'
          + '&su=Newsletter+Subscribe&body=Please+add+'
          + encodeURIComponent(email) + '+to+the+Bicycle+Kitchen+newsletter+list.';
  window.open(url, '_blank');
  document.getElementById(formId).style.display = 'none';
  document.getElementById(okId).style.display = 'block';
}
```

---

## Netlify Functions

### `netlify/functions/contact-form.js`
Handles POST from the contact form. Logs the submission (name, email, subject, message) and redirects to `/contact-thanks.html`. Currently only logs — no email send logic wired up.

**Route:** `/api/contact-form` → `/.netlify/functions/contact-form`

---

## Deployment

Deploy to Netlify production from the project root:
```bash
npx netlify deploy --prod --dir .
```

The Netlify CLI will be auto-installed via npx if not globally available. The site is already linked via `.netlify/state.json`.

---

## Known Decisions & Notes

- **No git repo** — project is deployed manually via Netlify CLI from the local directory
- **Domain pending** — client will connect their own domain; all email links are structured to keep `bicyclekitchen.org` as the To: address so they remain valid after domain swap
- **No custom cursor** — the original design had an animated orange dot + ring cursor; it was removed at client request and replaced with the default browser cursor
- **Merch section** — a Cycling Cap is listed on the homepage and contact page, purchasable via email (Gmail compose to kitchen@bicyclekitchen.org)
- **Events** — three placeholder events are listed (Flat Tire Workshop May 10, Community Ride May 18, Youth Build-a-Bike June 3); these should be updated by the client
- **Stripe dependency** — `stripe` v14 is listed in `package.json` but not currently used in any function

---

## Color Palette

| Name | Hex |
|------|-----|
| Orange (brand) | `#E8601B` |
| Dark (text) | `#111111` |
| Cream (background) | `#F7F5F1` |
| Light border | `rgba(17,17,17,0.08)` |

## Typography
- **Headings:** Syne 700/800
- **Body:** Inter 300/400/500

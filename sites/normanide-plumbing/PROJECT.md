# Normandie Emergency Plumbers — Project Overview

## Client
**Business:** Normandie Emergency Plumbers
**Type:** Local emergency plumbing service, for-profit
**Operator:** Jessy (owner/lead plumber)
**Location:** Los Angeles, CA
**Phone:** (213) 337-7719
**Service area:** Los Angeles and nearby areas
**Hours:** Open until 9 PM

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vanilla HTML / CSS / JS (no framework) |
| Animation | GSAP 3.12.4 + ScrollTrigger (index.html only) |
| Scroll system | Lerp-chase (`lerpP += (targetP - lerpP) * 0.08`) — NO Three.js |
| Background | Pexels video (scrubbed by scroll) + Unsplash photo fallback |
| Fonts | Google Fonts — Syne (headings), Inter (body) |
| CSS | CSS custom properties (`--accent`, `--head`, `--body`) on `:root` |
| Cursor | Custom bracket cursor (`.c-dot` + `.c-frame`) |
| Hosting | Netlify static |

---

## Color Palette

| Name | Hex |
|------|-----|
| Accent (water blue) | `#1BA3CC` |
| Accent hover | `#1488AB` |
| Background (deep navy) | `#041520` |
| Inner page background | `#0B2436` |
| Text on dark glass cards | `#071825` / `#3A6070` |
| Highlight (hero em) | `#5CE0EE` |

---

## Site Structure

| File | Purpose |
|------|---------|
| `index.html` | Pinned scroll homepage — 5 chapters, video background |
| `services.html` | Full services list — 2-column glass cards |
| `how-it-works.html` | Process / how it works page |
| `contact.html` | Contact + directions |

---

## Homepage — Scroll System (NO Three.js)

This site uses a **lerp-chase scroll + video scrub** instead of Three.js. The video plays as a looping ocean background; scroll progress scrubs its current time AND pans the video via CSS transform.

### Lerp system
```javascript
var targetP = 0, lerpP = 0;
// targetP set instantly on scroll (zero lag)
// lerpP chases at 8% per frame = smooth inertial feel
lerpP += (targetP - lerpP) * 0.08;
```

### Video scrub
```javascript
var SCRUB_DURATION = 12; // seconds of video mapped to full scroll
if (vid.readyState >= 2) {
  var st = lerpP * SCRUB_DURATION;
  if (vid.fastSeek) vid.fastSeek(st);
  else vid.currentTime = st;
}
```

### Camera path (video pan)
Five keyframes, one per chapter. Smoothstep between them.
```javascript
var PATH = [
  { tx:  0,  ty:  0 },   // Hero
  { tx: -7,  ty: -4 },   // Stats
  { tx:  7,  ty: -7 },   // Services
  { tx: -5,  ty: -4 },   // Reviews
  { tx:  0,  ty: -9 }    // CTA
];
// Applied as: scale(1.15) translateX(tx%) translateY(ty%)
```

Video scaled to `scale(1.15)` to give room to pan without showing edges.

### Chapter ranges
```javascript
var chapters = [
  {el: ch-hero,     range: [0,    0.02, 0.15, 0.22]},
  {el: ch-stats,    range: [0.18, 0.25, 0.36, 0.42]},
  {el: ch-services, range: [0.38, 0.45, 0.60, 0.66]},
  {el: ch-reviews,  range: [0.62, 0.68, 0.78, 0.84]},
  {el: ch-cta,      range: [0.80, 0.87, 1.00, 1.00]}
];
```

GSAP ScrollTrigger pins `#journey` with `end:'+=5200'` (5200px scroll distance).

---

## Chapters

| Chapter | Content |
|---------|---------|
| 0 — Hero | Big heading, subline, Call Now + Services buttons, scroll hint |
| 1 — Stats | 4 stats with count-up animation (fires once on enter) |
| 2 — Services | 3-column frosted glass grid of 6 services |
| 3 — Reviews | 3 Google review cards with stars, text, avatar initials |
| 4 — CTA | Frosted glass card, heading, Call button |

---

## Stat Counter Animation
Fires once when scroll progress enters the stats chapter range. Uses `setInterval` at 16ms steps, counting from 0 to target over 1800ms.

```javascript
var statsTriggered = false;
function animateStats() {
  if (statsTriggered) return;
  statsTriggered = true;
  [{el: s0, end: 500, suffix: '+'}, ...].forEach(function(t) {
    var elapsed = 0, dur = 1800, step = 16;
    var ti = setInterval(function() {
      elapsed += step;
      var pct = Math.min(elapsed / dur, 1);
      t.el.textContent = Math.floor(t.end * pct) + t.suffix;
      if (pct >= 1) clearInterval(ti);
    }, step);
  });
}
```

---

## Custom Cursor
This client uses the bracket cursor (`.c-dot` + `.c-frame`). This is appropriate for dark, cinematic, professional-services sites. NOT for community nonprofits.

```javascript
var dot = document.getElementById('cdot'), frame = document.getElementById('cframe');
document.addEventListener('mousemove', function(e) {
  var t = 'translate(calc('+e.clientX+'px - 50%),calc('+e.clientY+'px - 50%))';
  dot.style.transform = t; frame.style.transform = t;
}, {passive: true});
document.querySelectorAll('a,button').forEach(function(el) {
  el.addEventListener('mouseenter', function() { frame.classList.add('hover'); });
  el.addEventListener('mouseleave', function() { frame.classList.remove('hover'); });
});
```

---

## Sun Glow Parallax
A radial gradient positioned top-right that follows the mouse at reduced speed — creates a sense of depth/atmosphere without 3D.

```javascript
var sunGlow = document.getElementById('sun-glow');
document.addEventListener('mousemove', function(e) {
  var mx = (e.clientX / window.innerWidth  - 0.5) * 30;
  var my = (e.clientY / window.innerHeight - 0.5) * 20;
  sunGlow.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
}, {passive: true});
```

---

## Video + Photo Layering

```
z-index -1  #beach-photo       (fixed, Unsplash fallback, always visible)
z-index  0  #ocean-video       (fixed, Pexels video, fades in when loaded)
z-index  1  #beach-overlay     (gradient overlay for contrast)
z-index  1  #sun-glow          (radial glow, mouse parallax)
z-index  2  .vignette          (edge darkening)
z-index  3  page content
z-index 200 #nav
```

Video fades in with `opacity: 0 → 1` on `loadeddata` event. Photo shows until then.

---

## Glass Cards
Frosted glass on dark background:
```css
background: rgba(255,255,255,.88);
backdrop-filter: blur(18px);
-webkit-backdrop-filter: blur(18px);
border: 1px solid rgba(255,255,255,.48);
border-radius: 14px;
```
Text on glass cards uses dark colors: `#071825` (heading), `#3A6070` (body).

---

## Button Style
Rounded rectangle, not pill:
```css
.btn { border-radius: 8px; padding: .9rem 1.75rem; font-size: .9rem; font-weight: 600; }
.btn-primary { background: var(--accent); color: #fff; }
.btn-ghost { background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.28); }
```

---

## Logo Mark
Rounded square (not circle):
```css
.logo-mark { width: 28px; height: 28px; border-radius: 7px; background: var(--accent); }
```

---

## Key Design Decisions

- **No Three.js** — video background is more appropriate for this client than a 3D object. The ocean/water theme connects visually to plumbing.
- **No newsletter** — emergency plumbers don't need email subscribers. Omitted entirely.
- **No search widget** — only 4 pages; search would be overkill.
- **Phone number is the primary CTA everywhere** — in nav ("Call Now"), in hero, in CTA chapter, in footer. Local service businesses live and die by phone calls.
- **Custom cursor kept** — dark cinematic theme justifies it. Would remove for community/nonprofit style.
- **Reviews chapter** — local service businesses live on Google reviews. Always include real reviews.
- **5 chapters not 6** — fewer chapters because the content is simpler. Don't pad.
- **CSS custom properties** — `--accent`, `--head`, `--body` on `:root`. Easier to maintain than hardcoding everywhere.
- **`cursor: none`** on `body` and all interactive elements — required when using custom cursor.
- **Scroll hint animation** — `.scroll-line` pulses width with `@keyframes sla`. Small but noticed.
- **`scale(1.28)` on services page** — inner page uses wider scale than homepage (`1.15`) because it's plain scroll (no pinned chapters), so more panning looks good.

---

## What NOT to do on dark/video sites

- Do NOT use the cream `#F7F5F1` background
- Do NOT use the pill button system (use `.btn` with `border-radius:8px`)
- Do NOT use `rgba(17,17,17,...)` for color references — use `rgba(0,0,0,...)` or `rgba(255,255,255,...)` on dark bg
- Do NOT put Three.js CDN on pages that don't need it
- Do NOT use `body { cursor: none }` without also adding `cursor: none` to all interactive elements (otherwise browser cursor reappears on hover)

---

## Deployment
Static site on Netlify. No functions needed (phone is primary contact, no form).

Deploy:
```bash
npx netlify deploy --prod --dir .
```

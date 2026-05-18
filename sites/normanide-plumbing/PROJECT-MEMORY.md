# Normandie Emergency Plumbers — Full Project Memory

## The Business
- **Name:** Normandie Emergency Plumbers
- **Owner:** Jessy
- **Phone:** (213) 337-7719
- **Address:** 3560 S Western Ave #275, Los Angeles, CA 90018
- **Hours:** 8 AM – 9 PM daily, emergency calls 24/7
- **Market:** Los Angeles homeowners + businesses

---

## Files
| File | Purpose |
|------|---------|
| `index.html` | Home — pinned scroll journey, 5 chapters |
| `services.html` | 8 service cards in frosted glass grid |
| `how-it-works.html` | 4 process steps + 6 FAQs |
| `contact.html` | Phone, hours, map, reviews, service area |
| `WEBSITE-PROMPT copy 3.md` | Original client brief |

---

## What We Built (Final State)

### Concept
Beach-themed, cinematic scrolling website. The ocean video background pans and scrubs in sync with scroll — so as you scroll down, specific frames of the wave video play. Feels like you're moving through a coastal scene.

### Background Stack (all 4 pages, same structure)
```
z-index -1 : #beach-photo    Unsplash beach fallback (shows until video ready)
z-index  0 : #ocean-video    Pexels wave video (scroll-scrubbed)
z-index  1 : #beach-overlay  Dark gradient overlay
z-index  1 : #sun-glow       Radial golden glow, follows mouse
z-index  2 : .vignette       Edge darkening radial
z-index 3+ : page content
```

Fallback photo (all pages):
`https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000&auto=format&fit=crop&q=85`

### Videos
| Page | Pexels ID | fps | Notes |
|------|-----------|-----|-------|
| index.html | 1093652 | 30 | Peter Fowler, cinematic ocean pan |
| services / how-it-works / contact | 3115506 | 25 | Crashing waves, better for scrub sync |

URL pattern:
```
https://videos.pexels.com/video-files/{id}/{id}-hd_1920_1080_{fps}fps.mp4
https://videos.pexels.com/video-files/{id}/{id}-uhd_2560_1440_{fps}fps.mp4
```

---

## The Scroll + Video System (THE IMPORTANT PART)

### How it works
1. Video has NO `autoplay` — it sits paused
2. Scroll position (0–1) is captured as `targetP`
3. A RAF loop lerps `lerpP` toward `targetP` at 8%/frame
4. `lerpP` drives both the camera transform AND `video.currentTime`
5. Result: waves crash exactly in sync with how far you've scrolled

### The lerp (smoothing) system
```javascript
var targetP = 0, lerpP = 0;

// index.html uses GSAP ScrollTrigger for targetP:
ScrollTrigger.create({
  trigger: '#journey', start: 'top top', end: '+=5200', pin: true,
  onUpdate: function(self) { targetP = self.progress; }
});

// sub-pages use window scroll:
window.addEventListener('scroll', function() {
  var max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
  targetP = window.scrollY / max;
}, {passive: true});

// RAF loop (same on all pages):
function tick() {
  requestAnimationFrame(tick);
  lerpP += (targetP - lerpP) * 0.08;  // 0.08 = smooth but responsive
  applyCamera(lerpP);
  // video scrub:
  if (vid.readyState >= 2) {
    var t = lerpP * 12; // 12 seconds = full scroll range
    if (vid.fastSeek) vid.fastSeek(t);
    else vid.currentTime = t;
  }
}
tick();
```

### Camera PATH (sub-pages use bigger values due to scale(1.28))
```javascript
// Sub-pages
var PATH = [
  { tx:  0,  ty:  0  },
  { tx: -13, ty: -6  },
  { tx:  13, ty: -11 },
  { tx: -9,  ty: -7  },
  { tx:  0,  ty: -14 }
];

// index.html (smaller, scale 1.15)
var PATH = [
  { tx:  0,  ty:  0 },
  { tx: -7,  ty: -4 },
  { tx:  7,  ty: -7 },
  { tx: -5,  ty: -4 },
  { tx:  0,  ty: -9 }
];
```

### applyCamera function
```javascript
function applyCamera(p) {
  var segs = PATH.length - 1;
  var si = Math.min(Math.floor(p * segs), segs - 1);
  var t = (p * segs) - si;
  t = t * t * (3 - 2 * t); // smoothstep easing between keyframes
  var A = PATH[si], B = PATH[si + 1];
  var tx = A.tx + (B.tx - A.tx) * t;
  var ty = A.ty + (B.ty - A.ty) * t;
  vid.style.transform = 'scale(1.28) translateX(' + tx + '%) translateY(' + ty + '%)';
  beachPhoto.style.backgroundPosition = (50 + tx * 0.5) + '% ' + (55 + ty * 0.4) + '%';
}
```

**Why scale(1.28)?** At 1440px viewport: `1440 * 1.28 = 1843px` wide, `(1843-1440)/2 = 201px` overflow per side. That allows ±13% translate (`13% * 1440 = 187px < 201px`) without showing video edges.

**Why scale(1.15) on index?** Smaller PATH values only need ±7%, so `scale(1.15)` is enough and keeps quality higher.

### Video fade-in
```javascript
vid.addEventListener('loadeddata', function() {
  vid.classList.add('ready');
}, {once: true});
```
```css
#ocean-video { opacity: 0; transition: opacity 1.4s ease; }
#ocean-video.ready { opacity: 1; }
```
Beach photo shows as fallback until video data is loaded.

---

## index.html — Chapter System

5 chapters pinned inside `#journey`, each cross-fading by opacity:

| ID | Content | Visible range |
|----|---------|---------------|
| `#ch-hero` | "Normandie Emergency Plumbers." huge text + buttons | 0 – 0.22 |
| `#ch-stats` | 4 animated counters (500+, 60 min, 5.0★, 100%) | 0.18 – 0.42 |
| `#ch-services` | 6 frosted glass service cards | 0.38 – 0.66 |
| `#ch-reviews` | 3 review cards | 0.62 – 0.84 |
| `#ch-cta` | Glass CTA card + call button | 0.80 – 1.00 |

Side progress dots on right edge show active chapter.

---

## Design System

```css
--accent: #1BA3CC          /* brand blue */
--head:   'Syne'           /* headings — 400/600/700/800 weights */
--body:   'Inter'          /* body — 300/400/500/600 weights */
body bg:  #0B2436 / #041520
em color: #5CE0EE          /* light cyan accent on headlines */
```

**Frosted glass cards (used everywhere):**
```css
background: rgba(255,255,255,0.88);
backdrop-filter: blur(16px);
border: 1px solid rgba(255,255,255,0.5);
border-radius: 14px;
```

**Custom cursor:** `.c-dot` (4px blue dot) + `.c-frame` (corner brackets). All `<a>` and `<button>` get `.hover` class on mouseenter to expand the frame.

---

## Dependencies (CDN only, no npm)
```html
<!-- index.html only -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js"></script>

<!-- All pages -->
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet"/>
```
No Three.js. No jQuery. No build tools. Pure HTML/CSS/JS.

---

## TROUBLESHOOTING HISTORY — What We Tried and Why It Failed

This is the most important section. Don't repeat these mistakes on future projects.

---

### ❌ FAILED: Three.js GLSL water shader overlay
**What we tried:** A WebGL canvas with a custom wave vertex/fragment shader rendered on top of a beach photo. Looked like an animated blue water surface.

**Why it failed:** The shader rendered a blue-tinted overlay on top of everything. Client explicitly hated it — "get rid of the blue stuff." The waves looked fake/artificial compared to a real video.

**What to do instead:** Use a real video. Autoplay Pexels footage always looks better than procedural shaders for a client-facing plumbing site.

---

### ❌ FAILED: GSAP `scrub` to control video currentTime
**What we tried:** `ScrollTrigger.create({ scrub: 0.6, onUpdate: self => video.currentTime = self.progress * duration })`

**Why it failed:** GSAP's scrub introduces its own tween lag on top of the video seek lag. Two layers of async = very choppy. Even `scrub: 0` was still laggy because video seeking is the bottleneck, not GSAP.

**What to do instead:** Skip GSAP scrub entirely. Set `targetP` directly from `self.progress`, then do your own lerp in a RAF loop.

---

### ❌ FAILED: Setting `video.currentTime` directly on every scroll event
**What we tried:** `window.addEventListener('scroll', () => { video.currentTime = scrollY / max * duration; })`

**Why it failed:** `video.currentTime` is an async browser operation. Each seek takes 50–500ms. Scroll events fire much faster than seeks complete, so the video stutters and falls behind. This is a browser fundamental limitation — there's no way to make it synchronous.

**What to do instead:** Use a RAF loop, not scroll events, to set `currentTime`. The lerp system means you're only changing `currentTime` by small increments each frame (~16ms), which is much easier for the browser to keep up with than jumping to a new time every scroll event.

---

### ❌ FAILED: `video.fastSeek()` inside scroll events
**What we tried:** Same as above but with `fastSeek()` which is supposed to be faster.

**Why it failed:** `fastSeek()` is faster than `currentTime` but still async. In a scroll event handler it still falls behind. The problem isn't which seek API you use — it's calling it from scroll events instead of RAF.

**What works:** `fastSeek()` in a RAF loop (which is what we use now).

---

### ❌ FAILED: Autoplay video + scroll-driven CSS transforms (no scrubbing)
**What we tried:** Video autoplays freely, scroll only controls `transform: translateX/Y` on the video element (camera panning). No seeking at all.

**Why it failed (eventually):** Works perfectly — zero lag, no choppiness. BUT the client specifically wanted the wave crashes to sync with scroll position, not play on their own timeline. So we switched back to scrubbing. 

**Note:** If a future client is OK with free-playing video + panning, this approach is superior in performance. Use it unless the client specifically asks for scroll-sync.

---

### ❌ FAILED: `scale(1.45)` for bigger panning range
**What we tried:** Bumped scale to 1.45 to allow bigger translate values.

**Why it failed:** At 1440px viewport, `scale(1.45)` = 2088px wide. But the video source is 1920px — so you're upscaling a 1920px video to 2088px, causing visible pixelation/blur. The quality degradation was noticeable.

**Rule:** Keep scale as low as possible while still allowing your tx/ty range. Formula: `overflow_per_side = (viewport * scale - viewport) / 2`. Your max `tx%` in pixels must be less than this. `scale(1.15)` → 108px/side, `scale(1.28)` → ~201px/side.

---

### ❌ FAILED: Loading screen ("DISPATCHING / ON THE WAY / READY")
**What we tried:** A full-screen intro overlay with a progress bar and status text cycling through plumbing-themed messages. Sat for 2.6 seconds before fading out.

**Why it failed:** Client said remove it immediately — "I don't want that BS loading screen, the first thing I should see is access to the actual website."

**What to do instead:** Just show the website. If the video isn't ready yet, the fallback photo shows. That's enough. Never add a loading screen unless the client explicitly asks for it.

---

### ❌ FAILED: Static Unsplash background with mouse parallax only
**What we tried:** Just a fixed `background-image` div, moving `background-position` on mousemove and scroll events.

**Why it failed:** Looks flat and cheap compared to a real video. The client wanted something that felt alive and cinematic. Also, competing mousemove + scroll event handlers on the same property caused janky updates.

**What to do instead:** Video background is always better. Keep the static photo as a fallback only.

---

### ❌ FAILED: Lerp factor too high (0.12) with scrubbing
**What we tried:** `lerpP += (targetP - lerpP) * 0.12` — snappy lerp.

**Why it failed:** With video scrubbing, a faster lerp means larger `currentTime` jumps per frame, which causes more seeking strain and choppiness. 

**What works:** 0.08 gives a good balance — feels responsive but keeps frame-to-frame currentTime changes small enough that the browser can keep up.

---

## Reusable Patterns for Future Websites

### Pattern: Scroll-scrubbed video background
Use this when a client wants the background video to be in sync with scroll.

```html
<video id="ocean-video" muted playsinline preload="auto">
  <source src="VIDEO_URL_HD.mp4" type="video/mp4"/>
  <source src="VIDEO_URL_UHD.mp4" type="video/mp4"/>
</video>
```

```css
#ocean-video {
  position: fixed; inset: 0; z-index: 0;
  width: 100%; height: 100%; object-fit: cover;
  opacity: 0; transition: opacity 1.4s ease;
  will-change: transform;
}
#ocean-video.ready { opacity: 1; }
```

```javascript
var vid = document.getElementById('ocean-video');
var SCRUB_DURATION = 12; // tune based on page length
vid.addEventListener('loadeddata', function() { vid.classList.add('ready'); }, {once: true});

var targetP = 0, lerpP = 0;
window.addEventListener('scroll', function() {
  targetP = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
}, {passive: true});

function tick() {
  requestAnimationFrame(tick);
  lerpP += (targetP - lerpP) * 0.08;
  if (vid.readyState >= 2) {
    var t = lerpP * SCRUB_DURATION;
    if (vid.fastSeek) vid.fastSeek(t); else vid.currentTime = t;
  }
}
tick();
```

---

### Pattern: Autoplay video background (free-playing, no scrub)
Use this when client just wants a living background, doesn't need scroll sync. Zero lag, best performance.

```html
<video id="bg-video" autoplay muted loop playsinline preload="auto">
  <source src="VIDEO_URL.mp4" type="video/mp4"/>
</video>
```

```javascript
vid.addEventListener('playing', function() { vid.classList.add('ready'); }, {once: true});
// No currentTime manipulation at all — just CSS transforms for panning
```

---

### Pattern: Lerp scroll → CSS transform camera pan
Works with EITHER scrub or autoplay. Gives the smooth "moving through a location" feel.

```javascript
var PATH = [
  { tx: 0, ty: 0 },
  // add keyframes — negative tx = pan left, negative ty = pan up
  // max tx depends on your scale value (see scale math above)
];

function applyCamera(p) {
  var segs = PATH.length - 1;
  var si = Math.min(Math.floor(p * segs), segs - 1);
  var t = (p * segs) - si;
  t = t * t * (3 - 2 * t); // smoothstep
  var A = PATH[si], B = PATH[si + 1];
  var tx = A.tx + (B.tx - A.tx) * t;
  var ty = A.ty + (B.ty - A.ty) * t;
  vid.style.transform = 'scale(SCALE) translateX(' + tx + '%) translateY(' + ty + '%)';
}
```

Scale math: if viewport = 1440px and you want ±N% tx range:
- Required overflow: `N/100 * 1440` px
- Required scale: `(1440 + 2 * overflow) / 1440`
- E.g. ±13% → 187px overflow → scale = `(1440 + 374) / 1440 = 1.26` → use 1.28

---

### Pattern: Chapter cross-fades (pinned scroll storytelling)
Works with GSAP ScrollTrigger pinning. Client scrolls through "slides" without actually leaving the viewport.

```javascript
var chapters = [
  {el: document.getElementById('ch-1'), range: [0, 0.05, 0.18, 0.24]},
  // range: [fadeIn_start, fadeIn_end, fadeOut_start, fadeOut_end]
];

function sStep(e0, e1, x) {
  var v = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return v * v * (3 - 2 * v);
}

// In tick():
chapters.forEach(function(ch, idx) {
  var r = ch.range, op;
  if (idx === 0) { op = p <= r[2] ? 1 : 1 - sStep(r[2], r[3], p); }
  else {
    op = p < r[0] ? 0 : p < r[1] ? sStep(r[0],r[1],p) : p < r[2] ? 1 : p < r[3] ? 1-sStep(r[2],r[3],p) : 0;
  }
  ch.el.style.opacity = op;
  ch.el.classList.toggle('visible', op > 0.05);
});
```

---

### Pattern: Finding good Pexels videos
1. Go to pexels.com/search/videos/[topic]/
2. Find a video you like, note its numeric ID from the URL
3. Try these URL patterns:
   - `https://videos.pexels.com/video-files/{id}/{id}-hd_1920_1080_{fps}fps.mp4`
   - fps is usually 24, 25, or 30 — try all three if unsure
4. Always use landscape videos (width > height). Portrait videos (like 1440x2560) break as backgrounds.
5. Use `preload="auto"` so the browser buffers it on load

---

## What This Client Cares About
- Wants things to feel premium and cinematic, not corporate
- Dislikes anything that looks "AI" or fake (Three.js shader = bad)
- Dislikes delays — removed the loading screen, wants instant access
- Cares about scroll feeling smooth and purposeful
- Wants the video to react to scroll (scrub sync), not just play on its own
- Responds well to big, bold typography as an opener

# C & C Business System — Project Notes

## Client
- **Name:** C & C Business System
- **Type:** Security system supplier (CCTV / DVR installer)
- **Address:** 1738 S Vermont Ave, Los Angeles, CA 90006 (Pico-Union)
- **Phone:** (213) 389-3896
- **Google rating:** 5.0★ (2 reviews) — public reviews could not be individually verified at build time (see "Reviews" below)
- **Headline service:** 4-Channel Full HD 1080p DVR system package — Made in Korea

## Mode
**Mode B** — Dark background, Pexels video scrub-by-scroll, custom bracket cursor, rectangular buttons (8px radius), rounded-square (7px) logo mark. Selected because security-installer fits the "Construction / contractor / trade" row in template Part 2 (urgent/local service, phone-first CTA). Mode B's frosted-glass-on-cinematic-video aesthetic also visually echoes a CCTV monitoring feed — thematic bonus.

## Palette (unique — no Mode B sample palette in the template uses signal-green)
| Role | Hex | RGB | Notes |
|------|-----|-----|-------|
| Accent | `#00D26A` | 0, 210, 106 | "Armed / active" indicator green, the LED-glow of a recording DVR |
| Accent dark | `#00A554` | 0, 165, 84 | hover state |
| BG | `#060C0A` | 6, 12, 10 | near-black with a faint green cast |
| Text | `#ECF4EE` | 236, 244, 238 | |
| Hero em | `#6CFFAE` | 108, 255, 174 | phosphor-mint highlight on the headline accent word |

Template Mode B sample palettes (water-blue, electric-yellow, forest, hi-vis-orange, burnt-gold, crimson) — none reuse this signal-green. Even relative to all sibling builds in the parent directory, this palette is fresh.

## Fonts
- Headings: **Syne** (weights 600/700/800) via Google Fonts
- Body: **Inter** (weights 300/400/500/600) via Google Fonts

## Background system
- `#beach-photo` z-index −1: Unsplash night-cityscape fallback (always-on, behind everything).
- `<video>` z-index 0: Pexels 12566041 — *Time lapse of traffic in a city* — verified 200 OK on both HD `12566041-hd_1920_1080_30fps.mp4` and UHD `12566041-uhd_2560_1440_30fps.mp4`. Scrubbed by RAF loop driven by ScrollTrigger progress, NOT by GSAP scrub (template rule 18).
- `#beach-overlay` z-index 1: dark gradient.
- `#night-glow` z-index 2: green radial glow (replaces template's sun-glow, parallax-tracks mouse).
- `.vignette` z-index 2.

## Layout / chapters (4 — reduced from 5 because reviews omitted)
1. **Hero** — Big "C & C" with accent ".system." + tagline, Call Now (primary) + Get Directions (ghost), scroll hint.
2. **Stats** — 4 animated counters (count-up, fires once): "4-CH", "1080p", "Made in Korea", "5.0★".
3. **Services / What we install** — 6-card frosted-glass grid (DVR systems, IP cameras, night vision, remote viewing apps, on-site install, maintenance).
4. **CTA** — Big frosted card "Need eyes on your property?" with Call CTA + address.

Below-fold: Quick "Why us" + footer.

## Sub-pages (per template Part 14 — Mode B)
- `index.html` — pinned video scroll, 4 chapters
- `services.html` — service detail breakout, no JS libs
- `how-it-works.html` — 4-step install timeline, no JS libs
- `contact.html` — phone-first contact (hours, map link, embedded map, address), no JS libs

Per template Part 14 (Mode B): "No `contact-thanks.html` if phone-only." Primary CTA is phone, so it's omitted. Per template rule 11: inner pages load zero JS libraries.

## Inspiration / sources
- Template reference build: Normandie Plumbing (Mode B blueprint).
- Pexels video: [12566041 — city traffic time-lapse](https://www.pexels.com/video/time-lapse-of-traffic-in-a-city-12566041/) — chosen because urban-night activity (cars streaming under streetlights) is the *thing security cameras watch*, without being on-the-nose CCTV imagery (which would feel surveillance-state-creepy on a homepage).
- Unsplash fallback: night LA cityscape (Lights of Los Angeles).
- Color reference: the green "armed/active" indicator LEDs on every consumer DVR front panel.

## What makes this unique vs. siblings
- Sibling folders in `/workspace/` are empty at build time, so no palette/style overlap is possible. But intentionally:
  - **Palette:** signal-green (`#00D26A`) — none of the six Mode B sample palettes in the template use this hue; sets the build apart from any plumber/electrician/auto/law/dining/construction default.
  - **Headline motif:** dot-separated wordmark `C&C.system.` and a recording-pulse dot animation in the nav (the green dot before the wordmark blinks slowly like a "REC" indicator).
  - **Subtle CCTV cues without cliché:** monospace SKU label ("MIK-DVR4-1080"), corner-bracket motifs reused from the cursor frame as section frames, and a scanlines overlay on the hero only.
  - **Korean-DVR specialty surfaced** as a stat ("Made in Korea") and a service card — most security-supplier sites bury the product origin in fine print.

## Reviews
The user instructed: "Omit reviews entirely if you can't find real ones — never invent."

WebSearch surfaced one quote fragment ("One of the best services in any business period…") but no verifiable reviewer name, last initial, location, or full quoted text could be retrieved (Yelp returned 403; Google Maps reviews not directly scrapable from search snippets). **Reviews chapter is therefore omitted.** Template rule 32 ("Never make Mode B/C sites without reviews chapter") is intentionally overridden by the explicit user instruction. The chapter range that would have held reviews has been removed and the remaining 4 chapters re-spread across the 5200px pinned scroll.

If real reviews become available later, drop them into a new chapter between Services and CTA — the chapter-range math in `index.html` is documented inline above the `chapters` array.

## Known issues / caveats
- Pexels video relies on the file remaining at the documented URL; if it 404s in the future, the Unsplash photo fallback at z-index −1 still keeps the hero visually intact.
- No real Google review text included — see above.
- All CDN scripts (Three.js not needed in Mode B, only GSAP + ScrollTrigger 3.12.4) are loaded only on `index.html`; sub-pages are pure HTML/CSS per rule 11.

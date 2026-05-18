# Websites Portfolio

A consolidated archive of every website project built so far, plus the prompts, templates, and operational docs that produced them.

All sites are **vanilla HTML / CSS / JS** with no framework, no build step, and Netlify hosting. Each one was generated from a single reusable master prompt (`templates/WEBSITE-PROMPT-TEMPLATE.md`) that picks one of eight design modes based on the client.

---

## Sites

| Folder | Client | Mode | Stack highlights | Live URL |
|---|---|---|---|---|
| [`sites/nexus-original`](sites/nexus-original) | Nexus AI Agency | C — dark / Three.js space + ocean / GSAP fly-through | Three.js r128, GSAP 3.12.4, Stripe checkout, Calendly | https://ubiquitous-starburst-58ee31.netlify.app |
| [`sites/nexus-v2`](sites/nexus-v2) | Nexus AI Agency (v2) | C variant | Same as above, slimmed layout | — |
| [`sites/bicycle-kitchen`](sites/bicycle-kitchen) | Bicycle Kitchen LA (nonprofit) | A — light cream / Three.js bicycle object | Three.js + GSAP, Netlify form, contact-form function | https://friendly-platypus-2c497b.netlify.app |
| [`sites/bicycle-kitchen-v2`](sites/bicycle-kitchen-v2) | Bicycle Kitchen LA (alt layout) | A variant | Slimmer page set: index/programs/visit/contact/faq | — |
| [`sites/normanide-plumbing`](sites/normanide-plumbing) | Normandie Emergency Plumbers | B — dark / Pexels video scrub / bracket cursor | GSAP + ScrollTrigger, lerp-chase scroll, no Three.js | — |
| [`sites/c-and-c-business-system`](sites/c-and-c-business-system) | C & C Business System (CCTV installer) | B — green signal palette, security-cam aesthetic | Same Mode B engine, custom green palette | — |

Each `sites/*/PROJECT.md` (where present) captures client info, palette, copy, deploy IDs, and any quirks specific to that build.

---

## Templates

| File | Purpose |
|---|---|
| [`templates/WEBSITE-PROMPT-TEMPLATE.md`](templates/WEBSITE-PROMPT-TEMPLATE.md) | The current master prompt. Fill in **PART 1** (client info), feed the whole file to Claude Code, and it will produce a finished site. Picks from 8 design modes automatically. |
| [`templates/WEBSITE-PROMPT.md`](templates/WEBSITE-PROMPT.md) | The earlier version of the prompt, kept for reference. |

### The 8 modes the template can produce

**Primary (90% of builds):**
- **Mode A** — Light cream background, Three.js 3D *object* drifting across scroll. Community / nonprofit. *(Reference build: Bicycle Kitchen)*
- **Mode B** — Dark background, Pexels *video* scrubbed by scroll, custom bracket cursor. Local-service / trade. *(Reference: Normandie Plumbing, C&C)*
- **Mode C** — Dark background, Three.js immersive scene (space rocket / ocean), CatmullRom camera fly-through, optional Stripe + Calendly. Premium / agency. *(Reference: Nexus)*

**Specialty:**
- **Mode D** — Playable 3D world (drive a car / walk a character). *(Bruno Simon vibe)*
- **Mode E** — Procedural "encased" showcase, items inside generated crystals. *(Igloo Inc vibe)*
- **Mode F** — Papercraft / illustrated 3D, warm and handmade. *(Aimee Weis vibe)*
- **Mode G** — First-person WASD walkthrough of an interior. *(Samsy.ninja vibe)*
- **Mode H** — Floating diorama / island the camera orbits. *(Jordan Breton vibe)*

All 8 modes share the same fonts (Syne / Inter), code conventions, and Netlify deploy flow.

---

## Docs (operational knowledge)

| File | What's in it |
|---|---|
| [`docs/NEXUS-MASTER.md`](docs/NEXUS-MASTER.md) | Deep-dive on the Nexus site: branding, file structure, 3D scenes, scroll chapters, Netlify functions, Stripe wiring, env vars, design system. |
| [`docs/HOW-TO-PREVIEW-A-BUILD.md`](docs/HOW-TO-PREVIEW-A-BUILD.md) | Step-by-step for pulling a Railway-built site to the Mac mini and previewing it locally on port 8765. |
| [`docs/MAC-MINI-SETUP.md`](docs/MAC-MINI-SETUP.md) | The Mac mini build-machine setup. |
| [`docs/MASTER-PROMPT-TELEGRAM.md`](docs/MASTER-PROMPT-TELEGRAM.md) | The Telegram → Claude bot workflow that triggers builds remotely. |
| [`docs/mont-fort-clone-spec.md`](docs/mont-fort-clone-spec.md) | Spec / notes for the Mont-Fort clone reference build. |

---

## Things learned along the way

These are conventions that emerged across builds and are now baked into the template:

- **No frameworks, no bundlers.** Plain HTML/CSS/JS + CDN-loaded Three.js / GSAP. Every site can be opened by double-clicking `index.html`.
- **Fonts are always Syne (headings) + Inter (body)** via Google Fonts. Picking new fonts per client is not worth the time.
- **CSS custom properties on `:root`** drive every color (`--accent`, `--bg`, `--text`, etc.). Re-skinning a site = change ~6 hex values.
- **Three.js scroll scrubs use a lerp-chase loop, not GSAP scrub.** `lerpP += (targetP - lerpP) * 0.08` inside a RAF loop reads ScrollTrigger's progress and applies it. Smoother than GSAP scrub on video scrubbing.
- **Custom bracket cursor on Mode B** (`.c-dot` + `.c-frame`) — 4px dot inside an expanding 26px bracket frame that grows on hover. It's the signature for dark builds.
- **Netlify Forms + a companion function.** Forms are captured by `data-netlify="true"`; the function is for logging / future email notification. Don't try to replace Forms with the function.
- **Stripe checkout via `netlify/functions/create-checkout.js`.** Receives `{amount, description, email, name}`, returns a Stripe-hosted URL, frontend redirects. Env vars (`STRIPE_SECRET_KEY`, `URL`) must be set in the Netlify dashboard before live payments work.
- **`pay.html` has its own theme** — completely separate from the rest of the site, cyan/violet/pink. Keep it visually distinct so clients know it's the payment page.
- **Reviews are pasted as a structured block** at the top of the prompt; Claude picks the top 3, extracts initials and stat numbers, and builds the reviews chapter. Don't hand-write the markup.
- **PROJECT.md per site** — every build keeps a project doc with the live URL, Netlify site ID, palette, copy decisions, and any quirks. Treat it as the single source of truth for that client.
- **`contact-thanks.html` is a real file.** Earlier Nexus builds had the contact function redirect to a path that didn't exist — fixed in Bicycle Kitchen.
- **Deploy with `npx netlify-cli deploy --prod`** from the site folder. Local dev: `npx netlify-cli dev --port 8888`.

---

## Directory layout

```
websites-portfolio/
├── README.md                          # this file
├── sites/
│   ├── nexus-original/                # Nexus AI Agency — original (Mode C)
│   ├── nexus-v2/                      # Nexus AI Agency — second iteration
│   ├── bicycle-kitchen/               # Bicycle Kitchen LA — full Mode A build
│   ├── bicycle-kitchen-v2/            # Bicycle Kitchen LA — alt page set
│   ├── normanide-plumbing/            # Normandie Plumbers — Mode B
│   └── c-and-c-business-system/       # C & C Business System — Mode B (green)
├── templates/
│   ├── WEBSITE-PROMPT-TEMPLATE.md     # current master prompt (8 modes)
│   └── WEBSITE-PROMPT.md              # earlier version of the prompt
└── docs/
    ├── NEXUS-MASTER.md
    ├── HOW-TO-PREVIEW-A-BUILD.md
    ├── MAC-MINI-SETUP.md
    ├── MASTER-PROMPT-TELEGRAM.md
    └── mont-fort-clone-spec.md
```

# Normandie Emergency Plumbers

For-profit local emergency plumber in Los Angeles. Mode B from the master prompt: dark background, Pexels water-themed video scrubbed by scroll, custom bracket cursor, urgent phone-first CTA.

## Pages
- `index.html` — hero, stats, services, CTA (GSAP + ScrollTrigger, video scrub)
- `services.html` — full service list
- `how-it-works.html` — process / what to expect
- `contact.html` — call + form

See [`PROJECT.md`](PROJECT.md) for client info, palette (`#1BA3CC` water blue on `#041520` navy), copy decisions. [`PROJECT-MEMORY.md`](PROJECT-MEMORY.md) has the longer build narrative.

## Run locally
Plain static — no build step.
```bash
python3 -m http.server 8765
```
Open http://localhost:8765.

## Deploy
Drag this folder onto https://app.netlify.com/drop, or `npx netlify-cli deploy --prod` if you've linked it to a Netlify site.

# C & C Business System

CCTV / DVR installer in Pico-Union, Los Angeles. Mode B from the master prompt with a custom signal-green palette (`#00D26A` on near-black) that evokes a CCTV monitor / armed-system LED.

## Pages
- `index.html` — hero, stats, services, CTA (Pexels city night-traffic video scrub)
- `services.html` — what they install (DVR, IP cameras, night vision, remote viewing, install, maintenance)
- `how-it-works.html` — process
- `contact.html` — call + form

See [`PROJECT.md`](PROJECT.md) for client info, palette decisions, why Mode B was picked for a security installer, and the unique green-glow background system.

## Run locally
```bash
python3 -m http.server 8765
```
Open http://localhost:8765.

## Deploy
Drag this folder onto https://app.netlify.com/drop, or use Netlify CLI.

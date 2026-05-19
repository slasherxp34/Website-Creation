# Bicycle Kitchen LA

100% volunteer-run, nonprofit community bike co-op in East Hollywood, LA. Mode A from the master prompt: light cream background, Three.js bicycle object drifting across scroll, warm community vibe.

**Live:** https://friendly-platypus-2c497b.netlify.app

## Pages
- `index.html` — hero, mission, hours, donate
- `about.html` — story, founding, 501(c)(3) info
- `programs.html` — open shops, classes, youth programs
- `events.html` — upcoming events
- `repair.html` — what you can fix here, suggested donations
- `support.html` — donate, volunteer, sponsor
- `faq.html`
- `contact.html` + `contact-thanks.html`

See [`PROJECT.md`](PROJECT.md) for client details, palette, hours, deploy IDs.

## Run locally
```bash
npm install
npx netlify-cli dev --port 8888
```

## Deploy
```bash
npx netlify-cli deploy --prod
```

No Stripe / paid env vars — this site uses PayPal donations only (link in the site footer).

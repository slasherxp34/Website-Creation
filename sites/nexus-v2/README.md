# Nexus — V2

Second iteration of the Nexus AI Agency site. Same Mode C engine as [`../nexus-original`](../nexus-original) — dark Three.js scenes, GSAP CatmullRom fly-through, Stripe + Calendly. Slimmer layout (no `how-it-works` FAQ chapter overhaul, refreshed copy).

## Files
| File | Purpose |
|---|---|
| `index.html` | Pinned scroll page |
| `services.html` | Services list |
| `how-it-works.html` | Process |
| `contact.html` | Contact + Calendly |
| `contact-thanks.html` | Post-submission confirmation |
| `pay.html` | Stripe checkout custom-amount page |
| `payment-success.html` | Post-payment confirmation |
| `netlify/functions/create-checkout.js` | Stripe checkout creator |
| `netlify/functions/contact-form.js` | Contact form logger |

## Run locally
```bash
npm install
npx netlify-cli dev --port 8888
```

## Deploy
```bash
npx netlify-cli deploy --prod
```

## Env vars
- `STRIPE_SECRET_KEY`
- `URL` *(Netlify auto-sets)*
- `NOTIFICATION_EMAIL` *(optional)*

# Nexus — Original Build

The first production build for Nexus AI Agency. Mode C from the master prompt: dark background, immersive Three.js scenes (space rocket on `index.html`, ocean on sub-pages), CatmullRom camera fly-through, custom bracket cursor, Stripe checkout for client invoices, Calendly for discovery calls.

**Live:** https://ubiquitous-starburst-58ee31.netlify.app

## Files
| File | Purpose |
|---|---|
| `index.html` | 5-chapter pinned scroll page (hero / stats / services / reviews / CTA) — space scene |
| `services.html` | Full services list — ocean scene |
| `how-it-works.html` | Process + FAQ — ocean scene |
| `contact.html` | Calendly + contact form — ocean scene |
| `contact-thanks.html` | Post-submission confirmation |
| `pay.html` | Custom-amount invoice page (Stripe checkout) — separate dark cyan/violet/pink theme |
| `payment-success.html` | Post-payment confirmation |
| `netlify.toml` | Routes `/api/*` to functions |
| `netlify/functions/create-checkout.js` | Stripe checkout session creator |
| `netlify/functions/contact-form.js` | Logs contact submissions, redirects to `contact-thanks.html` |

See [`../../docs/NEXUS-MASTER.md`](../../docs/NEXUS-MASTER.md) for the full architecture write-up.

## Run locally
```bash
npm install
npx netlify-cli dev --port 8888
```
Open http://localhost:8888 — Netlify functions load locally too.

## Deploy
```bash
npx netlify-cli deploy --prod
```

## Env vars (set in Netlify dashboard before live payments work)
- `STRIPE_SECRET_KEY` — Stripe secret key for checkout sessions
- `URL` — site base URL (Netlify sets this automatically)
- `NOTIFICATION_EMAIL` *(optional)* — for future email integration on contact form

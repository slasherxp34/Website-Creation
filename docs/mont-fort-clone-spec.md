# Building a Website Like Mont-Fort.com

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Astro](https://astro.build) | Static site framework (used by mont-fort.com) |
| Tailwind CSS | Styling |
| GSAP | Scroll animations |
| Leaflet.js | Interactive world map |

---

## 1. Project Setup

```bash
npm create astro@latest my-site
cd my-site
npx astro add tailwind
npm install gsap leaflet
npm run dev
```

---

## 2. File Structure

```
/src
  /components
    Nav.astro
    Hero.astro
    Divisions.astro
    GlobalMap.astro
    Sustainability.astro
    Footer.astro
  /layouts
    Layout.astro
  /pages
    index.astro
/public
  /images
```

---

## 3. Sections to Build

### Navigation
- Sticky top bar
- Hamburger menu (mobile)
- Anchor links: Who we are, What we do, Global connectivity, Sustainability, News
- Sub-nav for divisions: Trading, Capital, Maritime, Energy

### Hero
- Full-screen section
- Large bold headline (e.g. "we trade, refine, store, and transport energy")
- Scroll prompt ("Swipe down / Scroll down")
- Background image or video

### Business Divisions
- Numbered card grid (1, 2, 3, 4)
- Each card: division name, short description, link
- Divisions: Trading, Capital, Maritime, Fort Energy

### Global Map
- Interactive SVG or Leaflet map
- 12 office location pins
- Key cities: Geneva, Dubai, Singapore + others

### Sustainability / ESG
- Environmental, Social, Governance pillars
- Diversity stats (e.g. "36% female team")
- Partner logos: Mercy Corps, The Doyenne Initiative

### Footer
- 3-column layout: Geneva | Dubai | Singapore
- Phone + email per office
- Legal links

---

## 4. Design System

### Colors
```css
--color-bg:       #0a0a0a;   /* near black */
--color-text:     #ffffff;
--color-accent:   #c8a96e;   /* gold */
--color-muted:    #6b6b6b;
```

### Typography
```css
font-family: 'Inter', sans-serif;
/* Hero: 64-96px, bold */
/* Body: 16-18px, regular */
/* Labels: 12px, uppercase, tracked */
```

### Spacing
- Generous padding between sections (120px+)
- Full-width sections
- Max content width: ~1280px centered

---

## 5. Key Components

### Nav.astro
```astro
---
const links = ['Who we are', 'What we do', 'Global connectivity', 'Sustainability']
---
<nav class="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4">
  <a href="/">Montfort</a>
  <ul class="flex gap-8">
    {links.map(link => <li><a href={`#${link}`}>{link}</a></li>)}
  </ul>
  <button id="hamburger">☰</button>
</nav>
```

### Hero.astro
```astro
<section class="h-screen flex flex-col justify-end pb-24 px-16">
  <p class="text-sm uppercase tracking-widest text-gold mb-4">Montfort Group</p>
  <h1 class="text-7xl font-bold leading-tight max-w-4xl">
    we trade, refine, store, and transport energy and commodities
  </h1>
  <p class="mt-8 text-sm animate-bounce">Scroll down ↓</p>
</section>
```

### Divisions.astro
```astro
---
const divisions = [
  { n: '01', name: 'Trading', desc: 'Physical commodity trading across global markets.' },
  { n: '02', name: 'Capital', desc: 'Financial solutions and investment strategies.' },
  { n: '03', name: 'Maritime', desc: 'Shipping and vessel operations worldwide.' },
  { n: '04', name: 'Fort Energy', desc: 'Energy storage and distribution infrastructure.' },
]
---
<section class="grid grid-cols-2 gap-px bg-gray-800">
  {divisions.map(d => (
    <div class="bg-black p-12">
      <span class="text-gold text-sm">{d.n}</span>
      <h2 class="text-3xl font-bold mt-2">{d.name}</h2>
      <p class="text-gray-400 mt-4">{d.desc}</p>
    </div>
  ))}
</section>
```

---

## 6. Animations (GSAP)

```js
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Fade in sections on scroll
gsap.utils.toArray('section').forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 60,
    duration: 1,
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
    }
  })
})
```

---

## 7. World Map (Leaflet)

```js
import L from 'leaflet'

const map = L.map('map', { zoomControl: false, scrollWheelZoom: false })

const offices = [
  { city: 'Geneva',    coords: [46.2, 6.15] },
  { city: 'Dubai',     coords: [25.2, 55.27] },
  { city: 'Singapore', coords: [1.35, 103.82] },
  // add remaining 9 offices
]

offices.forEach(({ city, coords }) => {
  L.marker(coords).addTo(map).bindPopup(city)
})
```

---

## 8. Deployment

```bash
npm run build        # outputs to /dist
npx astro preview    # preview before deploy
```

Deploy to **Vercel** or **Netlify** by connecting your GitHub repo — both support Astro out of the box.

---

## Resources

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Leaflet.js Docs](https://leafletjs.com/reference.html)

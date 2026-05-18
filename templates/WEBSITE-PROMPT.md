# AI Agency Website — Reusable Build Prompt

Use this document to recreate this exact website design for a new client. Feed the entire file to an AI (Claude, ChatGPT, etc.) and it will build a working copy. Then swap out the **CUSTOMIZATION VARIABLES** section and the 3D scene type.

---

## TASK

Build a multi-page, cinematic dark-theme agency website using only vanilla HTML, CSS, and JavaScript (no frameworks, no build tools). Every page is a self-contained `.html` file. Three.js r128 is loaded via CDN for 3D backgrounds.

---

## CUSTOMIZATION VARIABLES — CHANGE THESE PER CLIENT

```
COMPANY_NAME:       Nexus
COMPANY_LETTER:     N           ← single letter shown in logo mark and intro screen
TAGLINE:            AI Automation Systems
PHONE:              (310) 955-0456
EMAIL:              hello@nexus.ai
ACCENT_COLOR:       #2B5EA7     ← primary blue used in buttons, logo mark, highlights
HERO_HEADLINE:      We eliminate the work that shouldn't exist.
HERO_SUB:           Custom AI automations for PE firms and operators. Your team stops doing the work. The system does it for them.
TARGET_INDUSTRY:    PE Firms & Operators
SERVICES_COUNT:     8
CTA_TEXT:           Pick a time
CTA_URL:            contact.html
DISCOVERY_CALL:     30-minute discovery call.
SCENE_INDEX:        SPACE       ← 3D scene on index.html: "SPACE" or "OCEAN" or "FOREST"
SCENE_SUBPAGES:     OCEAN       ← 3D scene on all other pages: "OCEAN" or "SPACE" or "FOREST"
COPYRIGHT_YEAR:     2025
```

---

## DESIGN SYSTEM

### CSS Custom Properties (paste into every page's `:root`)

```css
:root {
  --bg: #050810;
  --border: rgba(255,255,255,0.07);
  --border-hi: rgba(255,255,255,0.13);
  --text: #E8EEF8;
  --muted: #6B7A94;
  --muted2: #2E3A52;
  --accent: #2B5EA7;           /* ← swap to client accent color */
  --head: 'Syne', sans-serif;
  --body: 'Inter', sans-serif;
}
```

### Fonts (Google Fonts — paste into every `<head>`)

```html
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet"/>
```

### Global Body Styles

```css
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html, body { height: 100%; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--body);
  overflow-x: hidden;
  cursor: none;
}
::-webkit-scrollbar { width: 0; }
```

---

## SHARED COMPONENTS (used on every page)

### 1. WebGL Canvas + Vignette

```html
<canvas id="gl-canvas"></canvas>
<div class="vignette"></div>
```

```css
#gl-canvas { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
.vignette  { position: fixed; inset: 0; z-index: 1; pointer-events: none;
             background: radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(5,8,16,.6) 100%); }
```

### 2. Custom Cursor (paste into every page's HTML, before `</body>`)

```html
<div class="c-dot" id="cdot"></div>
<div class="c-frame" id="cframe">
  <div class="c-frame-tl"></div><div class="c-frame-tr"></div>
  <div class="c-frame-bl"></div><div class="c-frame-br"></div>
</div>
```

```css
.c-dot { position: fixed; left: 0; top: 0; width: 4px; height: 4px; background: #7BA7D0;
         border-radius: 50%; pointer-events: none; z-index: 10000; will-change: transform; }
.c-frame { position: fixed; left: 0; top: 0; width: 26px; height: 26px; pointer-events: none;
           z-index: 9999; will-change: transform; transition: width .18s, height .18s; }
.c-frame-tl, .c-frame-tr, .c-frame-bl, .c-frame-br { position: absolute; width: 8px; height: 8px;
  border-color: rgba(123,167,208,.6); border-style: solid;
  transition: width .18s, height .18s, border-color .18s, transform .18s; }
.c-frame-tl { top: 0; left: 0; border-width: 1.5px 0 0 1.5px; }
.c-frame-tr { top: 0; right: 0; border-width: 1.5px 1.5px 0 0; }
.c-frame-bl { bottom: 0; left: 0; border-width: 0 0 1.5px 1.5px; }
.c-frame-br { bottom: 0; right: 0; border-width: 0 1.5px 1.5px 0; }
.c-frame.hover { width: 44px; height: 44px; }
.c-frame.hover .c-frame-tl, .c-frame.hover .c-frame-tr,
.c-frame.hover .c-frame-bl, .c-frame.hover .c-frame-br { width: 13px; height: 13px; border-color: rgba(123,167,208,1); }
.c-frame.hover .c-frame-tl { transform: translate(-2px,-2px); }
.c-frame.hover .c-frame-tr { transform: translate(2px,-2px); }
.c-frame.hover .c-frame-bl { transform: translate(-2px,2px); }
.c-frame.hover .c-frame-br { transform: translate(2px,2px); }
```

```javascript
/* Cursor JS — paste inside the main IIFE on every page */
var dot = document.getElementById('cdot'), frame = document.getElementById('cframe');
document.addEventListener('mousemove', function(e) {
  var t = 'translate(calc('+e.clientX+'px - 50%),calc('+e.clientY+'px - 50%))';
  dot.style.transform = t; frame.style.transform = t;
}, {passive: true});
document.querySelectorAll('a,button').forEach(function(el) {
  el.addEventListener('mouseenter', function() { frame.classList.add('hover'); });
  el.addEventListener('mouseleave', function() { frame.classList.remove('hover'); });
});
document.addEventListener('mouseleave', function() { dot.style.opacity='0'; frame.style.opacity='0'; });
document.addEventListener('mouseenter', function() { dot.style.opacity='1'; frame.style.opacity='1'; });
```

### 3. Navigation Bar (same on all pages)

```html
<nav id="nav">
  <div class="nav-inner">
    <a href="index.html" class="logo">
      <div class="logo-mark">N</div>Nexus   <!-- swap letter + name -->
    </a>
    <div class="nav-links">
      <a href="how-it-works.html">How It Works</a>
      <a href="services.html">Services</a>
      <a href="contact.html">Contact</a>
    </div>
    <a href="contact.html" class="btn-nav">Book a Call</a>
    <button class="hamburger" id="hamburger"><span></span><span></span><span></span></button>
  </div>
</nav>
<div class="mobile-menu" id="mobile-menu">
  <a href="how-it-works.html">How It Works</a>
  <a href="services.html">Services</a>
  <a href="contact.html">Contact</a>
  <a href="contact.html" class="btn btn-primary">Book a Call</a>
</div>
```

```css
#nav { position: fixed; inset: 0 0 auto; z-index: 200; padding: 1.75rem 0; transition: padding .3s, background .3s; }
#nav.scrolled { padding: 1.1rem 0; background: rgba(5,8,16,.88); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }
.nav-inner { max-width: 1180px; margin: 0 auto; padding: 0 2.5rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-family: var(--head); font-size: 1.35rem; font-weight: 800; color: var(--text); text-decoration: none;
        letter-spacing: -.02em; flex-shrink: 0; display: flex; align-items: center; gap: .55rem; }
.logo-mark { width: 28px; height: 28px; border-radius: 7px; background: var(--accent);
             display: flex; align-items: center; justify-content: center; font-size: .75rem; font-weight: 900; color: #fff; }
.nav-links { display: flex; gap: 2.5rem; margin-left: auto; }
.nav-links a { color: rgba(232,238,248,.4); text-decoration: none; font-size: .875rem; font-weight: 500; transition: color .18s; }
.nav-links a:hover, .nav-links a.active { color: var(--text); }
.btn-nav { display: inline-flex; align-items: center; padding: .6rem 1.25rem; border-radius: 8px;
           font-size: .85rem; font-weight: 600; text-decoration: none; cursor: none;
           border: 1px solid var(--border-hi); color: var(--text); background: transparent; transition: all .18s; }
.btn-nav:hover { background: var(--accent); border-color: var(--accent); }
/* hamburger + mobile menu — same pattern, see full code in files */
```

```javascript
/* Nav scroll state */
window.addEventListener('scroll', function() {
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 60);
}, {passive: true});
/* Mobile menu toggle */
(function() {
  var btn = document.getElementById('hamburger'), menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', function() {
    var o = menu.classList.toggle('open'); btn.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      menu.classList.remove('open'); btn.classList.remove('open'); document.body.style.overflow = '';
    });
  });
})();
```

### 4. Footer (same on all pages)

```html
<footer>
  <div class="footer-row">
    <div>
      <a href="index.html" class="footer-logo"><div class="footer-logo-mark">N</div>Nexus</a>
      <p class="footer-tagline">We automate the work.<br/>You scale the business.</p>
    </div>
    <div class="footer-links">
      <a href="how-it-works.html">How It Works</a>
      <a href="services.html">Services</a>
      <a href="contact.html">Contact</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2025 Nexus. All rights reserved.</p>
    <a href="tel:3109550456">(310) 955-0456</a>
  </div>
</footer>
```

```css
footer { position: relative; z-index: 2; background: #020406; padding: 4rem 0 3rem; border-top: 1px solid var(--border); }
.footer-row { display: flex; justify-content: space-between; align-items: flex-start;
              margin-bottom: 3rem; gap: 2rem; max-width: 1180px; margin-left: auto; margin-right: auto; padding: 0 2.5rem; }
.footer-logo { font-family: var(--head); font-size: 1.25rem; font-weight: 800; color: #fff;
               text-decoration: none; display: flex; align-items: center; gap: .5rem; margin-bottom: .65rem; }
.footer-logo-mark { width: 24px; height: 24px; border-radius: 6px; background: var(--accent);
                    display: flex; align-items: center; justify-content: center; font-size: .68rem; font-weight: 900; color: #fff; }
.footer-tagline { color: var(--muted2); font-size: .82rem; line-height: 1.6; }
.footer-links { display: flex; gap: 2.5rem; align-items: center; }
.footer-links a { color: var(--muted2); text-decoration: none; font-size: .85rem; transition: color .18s; }
.footer-links a:hover { color: var(--text); }
.footer-bottom { border-top: 1px solid var(--border); padding-top: 1.75rem; display: flex;
                 justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;
                 max-width: 1180px; margin: 0 auto; padding-left: 2.5rem; padding-right: 2.5rem; }
.footer-bottom p, .footer-bottom a { color: var(--muted2); font-size: .75rem; text-decoration: none; transition: color .18s; }
```

### 5. Glassmorphism Content Cards

Use this CSS for every content card on sub-pages:

```css
.card {
  background: rgba(8,12,24,0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 2.75rem;
  transition: background .2s;
}
.card:hover { background: rgba(43,94,167,.14); }
```

### 6. Button Styles

```css
.btn { display: inline-flex; align-items: center; gap: .5rem; padding: .9rem 1.75rem;
       border-radius: 8px; font-family: var(--body); font-size: .9rem; font-weight: 600;
       text-decoration: none; transition: all .2s; cursor: none; border: none; white-space: nowrap; }
.btn svg { width: 15px; height: 15px; transition: transform .18s; }
.btn:hover svg { transform: translateX(3px); }
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: #234d8a; transform: translateY(-1px); box-shadow: 0 8px 28px rgba(43,94,167,.4); }
.btn-ghost { background: transparent; color: rgba(232,238,248,.75); border: 1px solid var(--border-hi); }
.btn-ghost:hover { color: #fff; border-color: rgba(255,255,255,.3); }
.btn-lg { padding: 1rem 2rem; font-size: .95rem; }
```

### 7. Eye Label (small uppercase section label)

```css
.eye { display: inline-flex; align-items: center; gap: .65rem; font-size: .68rem; font-weight: 700;
       letter-spacing: .18em; color: rgba(123,167,208,.7); text-transform: uppercase; margin-bottom: 1.75rem; }
.eye::before { content: ''; width: 22px; height: 1px; background: rgba(123,167,208,.45); }
```

---

## INDEX.HTML — CINEMATIC SCROLL EXPERIENCE

### Dependencies

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js"></script>
```

### Intro Loading Screen

On first load, a full-screen overlay plays for ~2.5 seconds then fades out. Paste before `<canvas>`.

```html
<div id="intro">
  <div class="intro-scanlines"></div>
  <div class="intro-corner tl"></div>
  <div class="intro-corner tr"></div>
  <div class="intro-corner bl"></div>
  <div class="intro-corner br"></div>
  <div class="intro-content">
    <div class="intro-mark">N</div>              <!-- company letter -->
    <div class="intro-wordmark">NEXUS</div>      <!-- company name uppercase -->
    <div class="intro-tag">AI Automation Systems</div>  <!-- tagline -->
    <div class="intro-bar-wrap"><div class="intro-bar" id="ibar"></div></div>
    <div class="intro-status" id="istatus">INITIALIZING</div>
  </div>
</div>
```

```css
#intro { position: fixed; inset: 0; z-index: 3000; background: #010208;
         display: flex; align-items: center; justify-content: center; overflow: hidden; }
.intro-scanlines { position: absolute; inset: 0;
  background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,40,80,.05) 2px, rgba(0,40,80,.05) 4px);
  animation: iscan 8s linear infinite; }
@keyframes iscan { 0% { background-position: 0 0; } 100% { background-position: 0 100px; } }
.intro-corner { position: absolute; width: 40px; height: 40px; border-color: rgba(123,167,208,.3); border-style: solid; }
.intro-corner.tl { top: 2.5rem; left: 2.5rem; border-width: 1.5px 0 0 1.5px; }
.intro-corner.tr { top: 2.5rem; right: 2.5rem; border-width: 1.5px 1.5px 0 0; }
.intro-corner.bl { bottom: 2.5rem; left: 2.5rem; border-width: 0 0 1.5px 1.5px; }
.intro-corner.br { bottom: 2.5rem; right: 2.5rem; border-width: 0 1.5px 1.5px 0; }
.intro-content { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 1.1rem; }
.intro-mark { width: 56px; height: 56px; border-radius: 14px; background: var(--accent);
              display: flex; align-items: center; justify-content: center;
              font-family: var(--head); font-size: 1.6rem; font-weight: 900; color: #fff;
              box-shadow: 0 0 30px rgba(43,94,167,.5); }
.intro-wordmark { font-family: var(--head); font-size: 2.8rem; font-weight: 800;
                  letter-spacing: -.02em; color: #E8EEF8; }
.intro-tag { font-size: .6rem; letter-spacing: .25em; text-transform: uppercase; color: rgba(123,167,208,.45); }
.intro-bar-wrap { width: 200px; height: 1px; background: rgba(123,167,208,.1); margin-top: .4rem; overflow: hidden; }
.intro-bar { height: 100%; width: 0; background: linear-gradient(90deg, #1A3A78, #7BA7D0);
             transition: width 1.7s cubic-bezier(.4,0,.15,1); }
.intro-status { font-size: .58rem; letter-spacing: .22em; text-transform: uppercase; color: rgba(123,167,208,.3); }
```

```javascript
/* Intro JS — run at page load inside the main IIFE */
var ibar = document.getElementById('ibar'), istatus = document.getElementById('istatus');
var intro = document.getElementById('intro');
setTimeout(function() { ibar.style.width = '100%'; }, 120);
var msgs = ['INITIALIZING','LOADING 3D ENGINE','READY'];
var mi = 0;
var si = setInterval(function() { mi++; if(mi < msgs.length) istatus.textContent = msgs[mi]; else clearInterval(si); }, 700);
setTimeout(function() {
  intro.style.transition = 'opacity .6s ease';
  intro.style.opacity = '0';
  setTimeout(function() { intro.remove(); }, 620);
}, 2500);
```

### Journey Structure (5 pinned chapters)

The entire page is a single pinned scroll container. GSAP ScrollTrigger pins `#journey` while the user scrolls 5200px. Camera flies through 5 waypoints.

```html
<!-- Progress dots -->
<div id="scroll-progress">
  <div class="sp-dot active" data-ch="0"></div>
  <div class="sp-dot" data-ch="1"></div>
  <div class="sp-dot" data-ch="2"></div>
  <div class="sp-dot" data-ch="3"></div>
  <div class="sp-dot" data-ch="4"></div>
</div>

<div id="journey">
  <!-- Chapter 0: Hero -->
  <div class="chapter" id="ch-hero"><div class="ch-inner">
    <div class="eye"><!-- TARGET_INDUSTRY --></div>
    <h1><!-- HERO_HEADLINE --></h1>
    <p class="sub"><!-- HERO_SUB --></p>
    <div class="hero-btns">
      <a href="contact.html" class="btn btn-primary btn-lg">CTA_TEXT →</a>
      <a href="how-it-works.html" class="btn btn-ghost btn-lg">See how it works</a>
    </div>
    <div class="scroll-hint"><div class="scroll-line"></div>Scroll to explore</div>
  </div></div>

  <!-- Chapter 1: Stats (4 animated counters) -->
  <div class="chapter" id="ch-stats"><div class="ch-inner">
    <div class="eye">The numbers</div>
    <div class="stats-grid">
      <div class="stat"><div class="stat-n" id="s0">0</div><div class="stat-l">Hours saved per client<br/>in the first 90 days</div></div>
      <div class="stat"><div class="stat-n" id="s1">0</div><div class="stat-l">Average days from<br/>call to live automation</div></div>
      <div class="stat"><div class="stat-n" id="s2">~$0M</div><div class="stat-l">In manual labor cost<br/>eliminated across clients</div></div>
      <div class="stat"><div class="stat-n" id="s3">0%</div><div class="stat-l">Client retention rate<br/>since founding</div></div>
    </div>
  </div></div>

  <!-- Chapter 2: Services (3-column grid, 6 cards) -->
  <div class="chapter" id="ch-services"><div class="ch-inner">
    <div class="eye">What we build</div>
    <div class="svc-grid">
      <!-- 6 x .svc-card with .svc-n (01–06), .svc-title, .svc-desc -->
    </div>
    <a href="services.html" class="view-all">View all services →</a>
  </div></div>

  <!-- Chapter 3: Reviews (3-column grid) -->
  <div class="chapter" id="ch-reviews"><div class="ch-inner">
    <div class="eye">Client results</div>
    <div class="rev-grid">
      <!-- 3 x .rev-card with stars, .rev-text, .reviewer (.av initials + name + title) -->
    </div>
  </div></div>

  <!-- Chapter 4: CTA -->
  <div class="chapter" id="ch-cta"><div class="ch-inner">
    <div class="eye">Get started</div>
    <h2>Ready to stop doing<br/><em>work that<br/>shouldn't exist?</em></h2>
    <p class="sub">DISCOVERY_CALL description.</p>
    <div class="cta-btns">
      <a href="contact.html" class="btn btn-primary btn-lg">CTA_TEXT →</a>
      <a href="tel:PHONE" class="btn btn-ghost btn-lg">PHONE</a>
    </div>
  </div></div>
</div>
```

### GSAP Pinned Scroll + Camera Path

```javascript
gsap.registerPlugin(ScrollTrigger);

var SP = {p: 0};
gsap.to(SP, {
  p: 1, ease: 'none',
  scrollTrigger: { trigger: '#journey', start: 'top top', end: '+=5200', pin: true, scrub: 1.8 }
});

var camWaypoints = [
  {pos: new THREE.Vector3(0,18,90),   look: new THREE.Vector3(0,15,0)},   /* hero */
  {pos: new THREE.Vector3(-75,-2,20), look: new THREE.Vector3(0,-5,0)},   /* stats */
  {pos: new THREE.Vector3(22,90,30),  look: new THREE.Vector3(0,45,0)},   /* services */
  {pos: new THREE.Vector3(12,28,48),  look: new THREE.Vector3(0,22,0)},   /* reviews */
  {pos: new THREE.Vector3(-5,28,88),  look: new THREE.Vector3(0,18,0)}    /* cta */
];
var camCurve  = new THREE.CatmullRomCurve3(camWaypoints.map(function(w){return w.pos;}));
var lookCurve = new THREE.CatmullRomCurve3(camWaypoints.map(function(w){return w.look;}));

/* Chapter fade ranges: [fadeInStart, peakStart, peakEnd, fadeOutEnd] — SP.p 0→1 */
var chapters = [
  {el: document.getElementById('ch-hero'),     range: [0,    0.02, 0.15, 0.22]},
  {el: document.getElementById('ch-stats'),    range: [0.18, 0.25, 0.36, 0.42]},
  {el: document.getElementById('ch-services'), range: [0.38, 0.45, 0.60, 0.66]},
  {el: document.getElementById('ch-reviews'),  range: [0.62, 0.68, 0.78, 0.84]},
  {el: document.getElementById('ch-cta'),      range: [0.80, 0.87, 1.00, 1.00]}
];
```

---

## 3D SCENE A — SPACE (use on index.html)

CDN: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`

Scene contains: **Falcon 9 rocket**, **star field**, **ringed gas giant planet**, **nebula dust clouds**, **drifting asteroids**.

```javascript
renderer.setClearColor(0x000514, 1);
scene.fog = new THREE.FogExp2(0x000514, 0.0012);

/* Stars — two layers */
scene.add(makeStars(6000, 550, 0.4, 0.65, 0xBBCCFF));
scene.add(makeStars(300, 350, 1.2, 0.9, 0xFFFFFF));

/* Gas Giant Planet */
var planet = new THREE.Mesh(new THREE.SphereGeometry(45,32,32),
  new THREE.MeshStandardMaterial({color:0x1A3A6A,emissive:0x0A1A40,emissiveIntensity:0.5,roughness:0.65,metalness:0.18}));
planet.position.set(220, 55, -480); scene.add(planet);
var pRing = new THREE.Mesh(new THREE.TorusGeometry(70,5,4,64),
  new THREE.MeshStandardMaterial({color:0x2A4078,emissive:0x0A1A40,emissiveIntensity:0.28,roughness:0.6,metalness:0.3,transparent:true,opacity:0.6}));
pRing.rotation.x = 1.2; planet.add(pRing);
planet.add(new THREE.Mesh(new THREE.SphereGeometry(54,20,20),
  new THREE.MeshBasicMaterial({color:0x2266AA,transparent:true,opacity:0.055,side:THREE.BackSide})));

/* Nebula dust clouds */
function makeNebula(count,cx,cy,cz,spread,col,size,opacity){
  var pos=new Float32Array(count*3);
  for(var i=0;i<count;i++){pos[i*3]=cx+(Math.random()-.5)*spread;pos[i*3+1]=cy+(Math.random()-.5)*spread*0.45;pos[i*3+2]=cz+(Math.random()-.5)*spread;}
  var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  return new THREE.Points(g,new THREE.PointsMaterial({color:col,size:size,transparent:true,opacity:opacity,sizeAttenuation:true}));
}
scene.add(makeNebula(900,130,30,-380,200,0x2244AA,1.9,0.14));
scene.add(makeNebula(700,-150,50,-420,170,0x441A88,2.1,0.11));
scene.add(makeNebula(550,60,-20,-310,150,0x113366,1.6,0.12));

/* Falcon 9 rocket — vertical, full detail */
/* Materials */
var whiteMat  = new THREE.MeshStandardMaterial({color:0xDDE4EE,roughness:0.26,metalness:0.62});
var darkMat   = new THREE.MeshStandardMaterial({color:0x131620,roughness:0.4,metalness:0.78});
var engineMat = new THREE.MeshStandardMaterial({color:0x2A2E3C,roughness:0.16,metalness:0.96});
var nozzleMat = new THREE.MeshStandardMaterial({color:0x181C24,roughness:0.1,metalness:1.0,emissive:0x050810,emissiveIntensity:0.35});
var fireMat   = new THREE.MeshStandardMaterial({color:0xFF6600,emissive:0xFF4400,emissiveIntensity:4.5,transparent:true,opacity:0.9});
var fire2Mat  = new THREE.MeshStandardMaterial({color:0xFFBB00,emissive:0xFF9900,emissiveIntensity:3.0,transparent:true,opacity:0.6});

var rocketGroup = new THREE.Group(); scene.add(rocketGroup);
rocketGroup.position.set(-5,-10,0);

/* Stage 1 body */ rocketGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,42,24),whiteMat));
/* Black band */   var band=new THREE.Mesh(new THREE.CylinderGeometry(3.52,3.52,2.2,24),darkMat);band.position.y=4;rocketGroup.add(band);
/* Grid fins (4) */ for(var fi=0;fi<4;fi++){var fa=(fi/4)*Math.PI*2+Math.PI/4;var gf=new THREE.Mesh(new THREE.BoxGeometry(3.8,3.2,0.4),darkMat);gf.position.set(Math.sin(fa)*3.6,17,Math.cos(fa)*3.6);gf.rotation.y=fa;rocketGroup.add(gf);}
/* Landing legs (4) */ for(var li=0;li<4;li++){var la=(li/4)*Math.PI*2;var lx=Math.sin(la),lz=Math.cos(la);var leg=new THREE.Mesh(new THREE.BoxGeometry(0.3,11,0.5),darkMat);leg.position.set(lx*5.6,-25,lz*5.6);leg.rotation.z=lx*0.34;leg.rotation.x=-lz*0.34;rocketGroup.add(leg);}
/* Interstage */   var ist=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.5,3.5,24),darkMat);ist.position.y=22.75;rocketGroup.add(ist);
/* Stage 2 */      var s2=new THREE.Mesh(new THREE.CylinderGeometry(3.0,3.15,20,24),whiteMat);s2.position.y=34.5;rocketGroup.add(s2);
/* Fairing base */ var fairBase=new THREE.Mesh(new THREE.CylinderGeometry(2.55,3.0,5,24),whiteMat);fairBase.position.y=47.5;rocketGroup.add(fairBase);
/* Fairing cone */ var fairCone=new THREE.Mesh(new THREE.ConeGeometry(2.55,13,24),whiteMat);fairCone.position.y=56.5;rocketGroup.add(fairCone);
/* 9 engines + octaweb ring (center + 8 outer) */
var cNoz=new THREE.Mesh(new THREE.CylinderGeometry(0.98,0.58,2.8,10),nozzleMat);cNoz.position.y=-25.6;rocketGroup.add(cNoz);
for(var ei=0;ei<8;ei++){var ea=(ei/8)*Math.PI*2;var ex=Math.sin(ea)*2.1,ez=Math.cos(ea)*2.1;var noz=new THREE.Mesh(new THREE.CylinderGeometry(0.82,0.5,2.4,10),nozzleMat);noz.position.set(ex,-25.1,ez);rocketGroup.add(noz);}
var oct=new THREE.Mesh(new THREE.TorusGeometry(2.1,0.22,6,16),engineMat);oct.rotation.x=Math.PI/2;oct.position.y=-21.5;rocketGroup.add(oct);
/* Fire plumes (flip cone down via rotation.x=Math.PI) */
var firePlume=new THREE.Mesh(new THREE.ConeGeometry(3.4,18,18),fireMat);firePlume.rotation.x=Math.PI;firePlume.position.y=-35;rocketGroup.add(firePlume);
var fireCore=new THREE.Mesh(new THREE.ConeGeometry(1.6,13,14),fire2Mat);fireCore.rotation.x=Math.PI;fireCore.position.y=-32;rocketGroup.add(fireCore);
/* Engine lights */
var engineLight=new THREE.PointLight(0xFF5500,14,110);engineLight.position.y=-34;rocketGroup.add(engineLight);
var engineLight2=new THREE.PointLight(0xFF8800,7,65);engineLight2.position.y=-27;rocketGroup.add(engineLight2);

/* Asteroids (18 drifting rocks) */
var asteroids=[];
var aRockMat=new THREE.MeshStandardMaterial({color:0x222030,roughness:0.92,metalness:0.12});
for(var ai=0;ai<18;ai++){
  var aMesh=new THREE.Mesh(new THREE.IcosahedronGeometry(Math.random()*3.5+0.8,1),aRockMat);
  aMesh.position.set((Math.random()-.5)*260,(Math.random()-.5)*90+5,(Math.random()-.5)*320);
  scene.add(aMesh);
  asteroids.push({mesh:aMesh,vr:new THREE.Vector3((Math.random()-.5)*.0025,(Math.random()-.5)*.0025,0),vy:(Math.random()-.5)*.004});
}

/* Lights */
scene.add(new THREE.AmbientLight(0x08102A,0.55));
var sun=new THREE.DirectionalLight(0xB0C8E8,2.4);sun.position.set(80,50,-60);scene.add(sun);

/* In RAF updateScene(p): */
rocketGroup.rotation.y = elapsedTime * 0.04;
/* Engine pulse: */ firePlume.scale.set(fp, 1+Math.sin(et*3.5)*0.14, fp);
/* Asteroid drift: */ asteroids.forEach(function(a){ a.mesh.position.y+=a.vy; });
/* Planet spin: */ planet.rotation.y += 0.0006;
```

---

## 3D SCENE B — OCEAN (use on sub-pages)

Scene contains: **animated ocean surface**, **moon with glow**, **star field**, **8 floating holographic AI rings**.

Camera orbits the scene as the user scrolls (no GSAP — pure scroll percentage).

```javascript
renderer.setClearColor(0x00080F, 1);
scene.fog = new THREE.Fog(0x000C1A, 150, 520);

/* Stars */ scene.add(makeStars(5000,480,0.36,0.6,0xBBCCFF)); scene.add(makeStars(220,300,1.0,0.85,0xFFFFFF));

/* Moon */
var moon=new THREE.Mesh(new THREE.SphereGeometry(28,32,32),
  new THREE.MeshStandardMaterial({color:0xB8C4D0,emissive:0x445566,emissiveIntensity:0.28,roughness:0.88,metalness:0.04}));
moon.position.set(-160,110,-420); scene.add(moon);
moon.add(new THREE.Mesh(new THREE.SphereGeometry(36,16,16),
  new THREE.MeshBasicMaterial({color:0x667799,transparent:true,opacity:0.06,side:THREE.BackSide})));

/* Ocean — PlaneGeometry in XY plane, rotated -PI/2 on X to lie flat. Animate Z values = wave height. */
var oceanGeo=new THREE.PlaneGeometry(700,700,72,72);
var ocean=new THREE.Mesh(oceanGeo,
  new THREE.MeshStandardMaterial({color:0x00243A,emissive:0x001122,emissiveIntensity:0.35,roughness:0.06,metalness:0.72,transparent:true,opacity:0.96}));
ocean.rotation.x=-Math.PI/2; ocean.position.y=-10; scene.add(ocean);
var oceanPos=oceanGeo.attributes.position;

/* In RAF each frame — wave vertex displacement: */
for(var i=0;i<oceanPos.count;i++){
  var wx=oceanPos.getX(i), wy=oceanPos.getY(i);
  oceanPos.setZ(i,
    Math.sin(wx*0.042+t*0.85)*1.7 + Math.sin(wy*0.058+t*0.65)*1.2 +
    Math.sin((wx+wy)*0.028+t*1.2)*0.8 + Math.sin(wx*0.09-t*1.1)*0.4
  );
}
oceanPos.needsUpdate=true; oceanGeo.computeVertexNormals();

/* Floating AI rings (8) */
var ringBaseColors=[0x00CCFF,0x0088FF,0x00FFCC,0x4466FF,0x00DDFF,0x0099FF,0x22EEBB,0x3377FF];
var rings=[];
/* For each ring: new THREE.TorusGeometry(radius, 0.1, 8, 40), position in scene, store userData.baseY */
/* In RAF: rings[ri].position.y = baseY + Math.sin(t*0.55+fo)*1.1; rings[ri].rotation.y += ss; */

/* Moon shimmer point light */
var shimmerL=new THREE.PointLight(0x005588,3.5,80); shimmerL.position.set(-20,2,-60); scene.add(shimmerL);
/* In RAF: drift shimmerL position slowly with sin/cos for moving moon reflection */

/* Scroll orbit camera */
var camRadius=80, camHeight=16, camAngle=0, camAngleTarget=0;
window.addEventListener('scroll',function(){
  var maxS=Math.max(document.body.scrollHeight-window.innerHeight,1);
  camAngleTarget=(window.scrollY/maxS)*Math.PI;
},{passive:true});
/* In RAF: camAngle += (camAngleTarget-camAngle)*0.032;
   camera.position.x = Math.sin(camAngle)*camRadius;
   camera.position.z = Math.cos(camAngle)*camRadius;
   camera.position.y = camHeight+Math.sin(t*0.09)*0.7;
   camera.lookAt(0,-2,0); */
```

---

## SUB-PAGE STRUCTURE (services / how-it-works / contact)

All sub-pages follow this layout:

```
NAV
WEBGL CANVAS (fixed, z-index:0)
VIGNETTE OVERLAY (fixed, z-index:1)
PAGE CONTENT (position:relative, z-index:2)
  ├── .page-hero  (padding-top: 11rem to clear nav)
  ├── .content-section
  └── .cta-section
FOOTER
THREE.JS SCRIPT (CDN load + inline IIFE)
```

### Content Card Grid CSS (for any sub-page)

```css
.container { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; padding: 0 2.5rem; }
.page-hero { position: relative; z-index: 2; padding: 11rem 0 5rem; }
.page-hero h1 { font-family: var(--head); font-size: clamp(2.6rem,5vw,4.2rem); font-weight: 800;
                line-height: 1.06; letter-spacing: -.04em; margin-bottom: 1.25rem; }
.page-hero h1 em { font-style: normal; color: #7BA7D0; }
.page-hero p { color: var(--muted); font-size: 1.05rem; line-height: 1.8; max-width: 520px; }

/* 2-column grid for service cards, FAQ, steps */
.two-col { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px;
           background: var(--border); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
.two-col > * { background: rgba(8,12,24,0.82); backdrop-filter: blur(14px); padding: 2.75rem; transition: background .2s; }
.two-col > *:hover { background: rgba(43,94,167,.14); }

/* CTA section at bottom of every sub-page */
.cta-section { position: relative; z-index: 2; padding: 8rem 0; }
.cta-wrap { background: rgba(43,94,167,.15); border: 1px solid rgba(43,94,167,.3);
            border-radius: 18px; padding: 5rem; backdrop-filter: blur(16px); }
```

---

## FILE LIST

| File | Purpose |
|------|---------|
| `index.html` | Cinematic pinned scroll, space scene, GSAP |
| `services.html` | Full services list, ocean scene, scroll orbit |
| `how-it-works.html` | Process steps + FAQ, ocean scene, scroll orbit |
| `contact.html` | Contact cards + booking info, ocean scene, scroll orbit |
| `payment-success.html` | Post-payment confirmation, static, no Three.js |

---

## GOOGLE MAPS REVIEWS — PASTE & BUILD

Paste the client's raw Google Maps reviews below in the exact format shown. The AI will parse each entry and auto-generate the `#ch-reviews` chapter HTML and the social proof stats for `#ch-stats`.

### How to paste reviews

Copy reviews directly from Google Maps. Each review goes in one block separated by a blank line. Include as many as you have — the AI will select the best 3–6 for the website.

```
REVIEWS_INPUT:

---
NAME: Jane Doe
RATING: 5
TITLE: (optional short title — use the review's first sentence if none)
REVIEW: They completely transformed how our team handles reporting. What used to take 4 hours every Monday now runs automatically overnight. Couldn't recommend them more.
ROLE: COO, Apex Capital
---

---
NAME: Michael Torres
RATING: 5
TITLE: (optional)
REVIEW: The team built a custom pipeline that pulls data from three different platforms and drops a clean summary into our Slack every morning. Our analysts stopped doing manual work entirely.
ROLE: Director of Operations, Meridian Group
---

---
NAME: Sarah Kim
RATING: 5
TITLE: (optional)
REVIEW: Extremely professional. They scoped the project quickly, built it fast, and it's been running without issues for 6 months. We've already expanded the engagement twice.
ROLE: VP Finance, Ridgeline Partners
---
```

### What the AI does with the input

When you feed this file with `REVIEWS_INPUT` filled in, the AI will:

1. **Pick the top 3 reviews** — prioritize specificity (hours saved, time frames, concrete outcomes) and 5-star ratings.
2. **Extract initials** from `NAME` for the avatar circle (e.g. `Jane Doe` → `JD`).
3. **Shorten the review text** to 2–3 punchy sentences if it's longer than ~200 characters.
4. **Pull any numbers mentioned** (hours saved, days, % improvement) and use the strongest one to populate a stat counter in `#ch-stats`.
5. **Build the HTML below** using those reviews, injected into Chapter 3.

### Generated HTML template (AI fills `{{ }}` placeholders from review data)

```html
<!-- Chapter 3: Reviews — generated from REVIEWS_INPUT -->
<div class="chapter" id="ch-reviews"><div class="ch-inner">
  <div class="eye">Client results</div>
  <div class="rev-grid">

    <div class="rev-card">
      <div class="rev-stars">★★★★★</div>
      <p class="rev-text">"{{ REVIEW_TEXT_1 }}"</p>
      <div class="reviewer">
        <div class="av">{{ INITIALS_1 }}</div>
        <div>
          <div class="rev-name">{{ NAME_1 }}</div>
          <div class="rev-role">{{ ROLE_1 }}</div>
        </div>
      </div>
    </div>

    <div class="rev-card">
      <div class="rev-stars">★★★★★</div>
      <p class="rev-text">"{{ REVIEW_TEXT_2 }}"</p>
      <div class="reviewer">
        <div class="av">{{ INITIALS_2 }}</div>
        <div>
          <div class="rev-name">{{ NAME_2 }}</div>
          <div class="rev-role">{{ ROLE_2 }}</div>
        </div>
      </div>
    </div>

    <div class="rev-card">
      <div class="rev-stars">★★★★★</div>
      <p class="rev-text">"{{ REVIEW_TEXT_3 }}"</p>
      <div class="reviewer">
        <div class="av">{{ INITIALS_3 }}</div>
        <div>
          <div class="rev-name">{{ NAME_3 }}</div>
          <div class="rev-role">{{ ROLE_3 }}</div>
        </div>
      </div>
    </div>

  </div>
</div></div>
```

### CSS for review cards (add to page styles)

```css
.rev-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
@media(max-width:900px) { .rev-grid { grid-template-columns: 1fr; } }

.rev-card {
  background: rgba(8,12,24,0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  transition: background .2s;
}
.rev-card:hover { background: rgba(43,94,167,.14); }

.rev-stars { color: #F5B800; font-size: .9rem; letter-spacing: .05em; }
.rev-text  { color: rgba(232,238,248,.82); font-size: .9rem; line-height: 1.75; flex: 1; }

.reviewer  { display: flex; align-items: center; gap: .9rem; margin-top: auto; }
.av {
  width: 38px; height: 38px; border-radius: 50%;
  background: var(--accent); color: #fff;
  font-family: var(--head); font-size: .72rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.rev-name  { font-size: .82rem; font-weight: 600; color: var(--text); }
.rev-role  { font-size: .72rem; color: var(--muted); margin-top: .1rem; }
```

### Stat extraction rules

When parsing `REVIEWS_INPUT`, scan all review bodies for:

| Pattern found | Stat to update |
|--------------|---------------|
| "X hours saved / per week / per month" | → `s0` (Hours saved) |
| "X days to go live / from call to live" | → `s1` (Days to deploy) |
| "$XM / $XK in labor / cost eliminated" | → `s2` (Labor cost eliminated) |
| "X% retention / X% of clients / never left" | → `s3` (Retention rate) |

If no number is found for a stat slot, keep the Nexus default value for that slot.

---

## HOW TO ADAPT FOR A NEW CLIENT

1. **Find/replace all 9 CUSTOMIZATION VARIABLES** at the top of this file throughout every HTML file.
2. **Swap `--accent` color** in `:root` — affects logo, buttons, hover states, CTA sections.
3. **Change the 3D scene** — `SCENE_INDEX` and `SCENE_SUBPAGES` tell you which scene to use. Space and Ocean scenes are both documented above. For a different environment (forest, city, etc.) follow the same Three.js pattern: replace the object geometry, keep the camera/cursor/lighting/orbit code.
4. **Update content** — headline, sub-headline, stats numbers, service cards (title + description), testimonials, phone, email.
5. **Update nav links** if pages are renamed.
6. **Payment success page** — update phone/email only, no 3D changes needed.

---

## QUICK REFERENCE: COLOR SWAPS FOR COMMON INDUSTRIES

| Industry | Accent Color | Space Tint | Suggested Scene |
|----------|-------------|-----------|----------------|
| Finance / PE | `#2B5EA7` (blue) | deep navy | SPACE |
| Legal | `#6B3A2A` (burgundy) | dark amber | FOREST |
| Healthcare | `#1A6B5A` (teal) | deep teal | OCEAN |
| Real Estate | `#7A5C1E` (gold) | warm dark | SPACE |
| SaaS / Tech | `#5B2EA7` (purple) | deep purple | SPACE |
| Logistics | `#2A5E3A` (green) | dark forest | OCEAN |

---

*Build with Three.js r128 · GSAP 3.12.4 · Google Fonts: Syne + Inter · No frameworks · No build tools*

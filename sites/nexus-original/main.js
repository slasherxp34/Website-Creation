/* =====================================================
   AXIOM AI — main.js
   Three.js particle network + all interactive effects
   ===================================================== */

/* ==============================
   1. THREE.JS NEURAL NETWORK
   ============================== */
(function initThree() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene    = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const camera   = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);

  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  camera.position.z = 22;

  /* --- Particles --- */
  const COUNT  = 110;
  const BOUNDS = { x: 22, y: 14 };
  const CONN_DIST = 6.5;

  const pos   = new Float32Array(COUNT * 3);
  const vel   = [];

  for (let i = 0; i < COUNT; i++) {
    pos[i * 3]     = (Math.random() - 0.5) * BOUNDS.x * 2;
    pos[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS.y * 2;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
    vel.push({
      x: (Math.random() - 0.5) * 0.013,
      y: (Math.random() - 0.5) * 0.013
    });
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

  const ptMat = new THREE.PointsMaterial({
    color: 0x00C2FF,
    size: 0.065,
    transparent: true,
    opacity: 0.55
  });

  const points = new THREE.Points(ptGeo, ptMat);
  scene.add(points);

  /* --- Connection Lines --- */
  const MAX_SEGS   = COUNT * COUNT;
  const lineBuf    = new Float32Array(MAX_SEGS * 6);
  const lineGeo    = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(lineBuf, 3));

  const lineMat = new THREE.LineBasicMaterial({
    color: 0x8B5CF6,
    transparent: true,
    opacity: 0.09
  });

  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  /* --- Mouse --- */
  let mX = 0, mY = 0;
  window.addEventListener('mousemove', e => {
    mX = (e.clientX / innerWidth  - 0.5) * 5;
    mY = -(e.clientY / innerHeight - 0.5) * 2.5;
  });

  /* --- Resize --- */
  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  /* --- Animate --- */
  function animate() {
    requestAnimationFrame(animate);

    // Move particles
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     += vel[i].x;
      pos[i * 3 + 1] += vel[i].y;
      if (Math.abs(pos[i * 3])     > BOUNDS.x) vel[i].x *= -1;
      if (Math.abs(pos[i * 3 + 1]) > BOUNDS.y) vel[i].y *= -1;
    }
    ptGeo.attributes.position.needsUpdate = true;

    // Draw connection lines
    let li = 0;
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx   = pos[i * 3] - pos[j * 3];
        const dy   = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONN_DIST && li + 5 < lineBuf.length) {
          lineBuf[li++] = pos[i * 3];
          lineBuf[li++] = pos[i * 3 + 1];
          lineBuf[li++] = pos[i * 3 + 2];
          lineBuf[li++] = pos[j * 3];
          lineBuf[li++] = pos[j * 3 + 1];
          lineBuf[li++] = pos[j * 3 + 2];
        }
      }
    }
    for (let k = li; k < lineBuf.length; k++) lineBuf[k] = 0;
    lineGeo.setDrawRange(0, li / 3);
    lineGeo.attributes.position.needsUpdate = true;

    // Subtle camera parallax from mouse
    camera.position.x += (mX - camera.position.x) * 0.025;
    camera.position.y += (mY - camera.position.y) * 0.025;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
}());


/* ==============================
   2. CUSTOM CURSOR
   ============================== */
(function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let cx = 0, cy = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    cx = e.clientX;
    cy = e.clientY;
    dot.style.left = cx + 'px';
    dot.style.top  = cy + 'px';
  });

  function trackRing() {
    rx += (cx - rx) * 0.11;
    ry += (cy - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(trackRing);
  }
  trackRing();

  // Grow on hover
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = 'rgba(0, 194, 255, 0.8)';
      dot.style.transform = 'translate(-50%, -50%) scale(1.6)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '34px';
      ring.style.height = '34px';
      ring.style.borderColor = 'rgba(0, 194, 255, 0.45)';
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });

  // Hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}());


/* ==============================
   3. NAV SCROLL STATE
   ============================== */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 60);
  }, { passive: true });
}());


/* ==============================
   4. MOBILE MENU
   ============================== */
(function initMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}());


/* ==============================
   5. SCROLL REVEAL
   ============================== */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside the same parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        const order    = siblings.indexOf(entry.target);
        const delay    = Math.min(order * 80, 400);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
}());


/* ==============================
   6. COUNTER ANIMATION
   ============================== */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      let start    = null;
      const dur    = 1800;

      function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / dur, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
}());


/* ==============================
   7. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

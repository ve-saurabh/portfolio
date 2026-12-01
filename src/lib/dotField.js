/*
 * Hero dots: a layered, interactive field (ported unchanged from main.js).
 *  - Back layer: the dot grid, carried by a flowing current whose
 *    strength breathes (speeds up and settles) over time.
 *  - Pulses: rings of light ripple through the grid on load, every few
 *    seconds, and wherever the visitor clicks.
 *  - Front layers: glowing particles at three depths, drifting with the
 *    same current and linked by fine lines when close.
 *  - Pointer: layers shift by depth (parallax), the grid parts around a
 *    soft light, and nearby particles orbit and link to the cursor.
 * Runs only while the hero is on screen and the tab is visible; with
 * reduced motion a single still frame is drawn.
 *
 * createDotField(wrap, canvas, reduce) returns a destroy() function.
 */
export default function createDotField(wrap, cv, reduce) {
  if (!cv.getContext) return () => {};
  const root = document.documentElement;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, raf = 0, vis = true, hov = false, last = 0, time = 0, small = false,
    grid = [], nextWave = 0.5, intro = true, gap = 30,
    mx = 0, my = 0, sx = 0, sy = 0, // pointer target / smoothed pointer
    lens = 0, pan = 0, tx = 0, ty = 0, // pointer presence, parallax strength, parallax offset (-1..1)
    cDot = '#4A5576', cHot = '#2B4BFF', i;
  const parts = [], waves = [], glow = document.createElement('canvas');
  const LEVELS = 10, dotB = [], lineB = [];
  for (i = 0; i < LEVELS; i++) { dotB.push([]); lineB.push([]); }

  let LENS_R = 170, LINK = 140;
  const CURSOR_LINK = 190, WAVE_DUR = 3.4, WAVE_BAND = 46;

  function colors() {
    const st = getComputedStyle(root);
    cDot = st.getPropertyValue('--muted').trim() || cDot;
    cHot = st.getPropertyValue('--accent').trim() || cHot;
    // Pre-rendered soft glow, reused for particles, pulses and the cursor light.
    glow.width = glow.height = 64;
    const g = glow.getContext('2d');
    g.fillStyle = cHot; // normalises any CSS colour to #rrggbb
    const hex = g.fillStyle, rgb = [1, 3, 5].map((n) => parseInt(hex.substr(n, 2), 16) || 0).join(',');
    const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, `rgba(${rgb},1)`); rg.addColorStop(0.22, `rgba(${rgb},.5)`);
    rg.addColorStop(0.55, `rgba(${rgb},.12)`); rg.addColorStop(1, `rgba(${rgb},0)`);
    g.clearRect(0, 0, 64, 64); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  }
  function ease(v, to, rate, dt) { v += (to - v) * (1 - Math.exp(-rate * dt)); return Math.abs(to - v) < 0.001 ? to : v; }
  function smooth(q) { return q * q * (3 - 2 * q); }
  function dot(x, y, r) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832); }
  function halo(x, y, s, a) { ctx.globalAlpha = a; ctx.drawImage(glow, x - s / 2, y - s / 2, s, s); }
  function level(a, max) { return Math.max(0, Math.min(LEVELS - 1, Math.round(a / max * (LEVELS - 1)))); }

  function addWave(x, y) {
    if (waves.length > 3) waves.shift();
    waves.push({ x, y, age: 0, max: Math.sqrt(W * W + H * H) * 0.8 });
  }
  function spawnParticle() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      z: [0.35, 0.65, 1][Math.floor(Math.random() * 3)], // three depth layers
      vx: 0, vy: 0, ph: Math.random() * 6.28,
    };
  }
  // Shared current: an angle that varies smoothly over space and time.
  function flowAngle(x, y) {
    return Math.sin(x * 0.0028 + time * 0.35) * 2.2 + Math.cos(y * 0.0036 - time * 0.28) * 2.2;
  }

  function step(dt) {
    // Ambient pulses; the first one fires shortly after load.
    nextWave -= dt;
    if (nextWave <= 0) {
      // The intro pulse starts beside the headline; later ones anywhere on the left.
      if (intro) addWave(W * 0.22, H * 0.45);
      else addWave(W * (0.08 + Math.random() * 0.55), H * (0.15 + Math.random() * 0.7));
      intro = false;
      nextWave = 3.8 + Math.random() * 2.6;
    }
    for (i = waves.length - 1; i >= 0; i--) { waves[i].age += dt; if (waves[i].age > WAVE_DUR) waves.splice(i, 1); }

    // Particles: inertia toward the current, plus an orbit around the cursor.
    for (i = 0; i < parts.length; i++) {
      const p = parts[i], a = flowAngle(p.x, p.y), sp = 16 + 22 * p.z;
      let gx = Math.cos(a) * sp, gy = Math.sin(a) * sp;
      if (lens > 0) {
        const dx = p.x + tx * p.z * 26 - sx, dy = p.y + ty * p.z * 16 - sy, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < CURSOR_LINK * 1.4) {
          const f = (1 - d / (CURSOR_LINK * 1.4)) * lens * p.z, pull = d > 70 ? 46 : -30; // drawn in, but kept off the cursor
          gx += (-dx / d * pull - dy / d * 80) * f;
          gy += (-dy / d * pull + dx / d * 80) * f;
        }
      }
      const k = 1 - Math.exp(-1.6 * dt);
      p.vx += (gx - p.vx) * k; p.vy += (gy - p.vy) * k;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < -40) p.x = W + 40; else if (p.x > W + 40) p.x = -40;
      if (p.y < -40) p.y = H + 40; else if (p.y > H + 40) p.y = -40;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    let j, b;
    const hot = [], amp = 5 + 3 * Math.sin(time * 0.45) + 1.5 * Math.sin(time * 1.1);
    for (i = 0; i < LEVELS; i++) { dotB[i].length = 0; lineB[i].length = 0; }

    // Cursor light, behind everything.
    if (lens > 0.01) halo(sx, sy, LENS_R * 2.6, 0.1 * lens);

    // --- Back layer: grid -------------------------------------------------
    for (i = 0; i < grid.length; i += 2) {
      const x = grid[i], y = grid[i + 1];
      const a = x * 0.006 + y * 0.004 - time * 0.9, c = x * 0.0035 - y * 0.0065 + time * 0.6;
      let px = x + (Math.sin(a) + 0.6 * Math.sin(c * 1.3)) * amp + tx * 7;
      let py = y + (Math.cos(a * 0.9) + 0.6 * Math.cos(c)) * amp * 0.8 + ty * 5;
      const w = 0.5 + 0.5 * Math.sin(x * 0.005 + y * 0.0035 - time * 0.7), al = 0.12 + 0.24 * w * w * w;
      let heat = 0;

      for (j = 0; j < waves.length; j++) {
        const wv = waves[j], q = wv.age / WAVE_DUR, r = wv.max * (1 - Math.pow(1 - q, 3)); // fast out, easing to rest
        const wx = px - wv.x, wy = py - wv.y, wd = Math.sqrt(wx * wx + wy * wy), band = 1 - Math.abs(wd - r) / WAVE_BAND;
        if (band > 0) {
          const e = smooth(band) * Math.pow(1 - q, 1.4);
          heat += e; px += wx / (wd || 1) * e * 7; py += wy / (wd || 1) * e * 7;
        }
      }
      if (lens > 0) {
        const lx = px - sx, ly = py - sy, l2 = lx * lx + ly * ly;
        if (l2 < LENS_R * LENS_R) {
          const ld = Math.sqrt(l2) || 1, lk = smooth(1 - ld / LENS_R) * lens;
          heat += lk; px += lx / ld * lk * 14; py += ly / ld * lk * 14;
        }
      }
      if (heat > 0.02) hot.push(px, py, al, Math.min(heat, 1));
      else dotB[level(al, 0.45)].push(px, py);
    }
    ctx.fillStyle = cDot;
    for (i = 0; i < LEVELS; i++) {
      b = dotB[i];
      if (!b.length) continue;
      ctx.globalAlpha = i / (LEVELS - 1) * 0.45;
      ctx.beginPath();
      for (j = 0; j < b.length; j += 2) dot(b[j], b[j + 1], 1.25);
      ctx.fill();
    }
    // Lit grid dots: grow, glow and blend from muted to accent.
    for (i = 0; i < hot.length; i += 4) {
      const hx = hot[i], hy = hot[i + 1], ha = hot[i + 2], hk = hot[i + 3], hr = 1.25 + hk * 1.8;
      if (hk > 0.3) halo(hx, hy, 10 + hk * 12, hk * 0.35);
      ctx.globalAlpha = ha * (1 - hk); ctx.fillStyle = cDot;
      ctx.beginPath(); dot(hx, hy, hr); ctx.fill();
      ctx.globalAlpha = Math.min(ha + hk * 0.8, 0.95) * hk; ctx.fillStyle = cHot;
      ctx.beginPath(); dot(hx, hy, hr); ctx.fill();
    }

    // --- Front layers: particles and links ------------------------------
    const n = parts.length, pos = [];
    for (i = 0; i < n; i++) { const p = parts[i]; pos.push(p.x + tx * p.z * 26, p.y + ty * p.z * 16); }
    for (i = 0; i < n; i++) {
      for (j = i + 1; j < n; j++) {
        const dx = pos[i * 2] - pos[j * 2], dy = pos[i * 2 + 1] - pos[j * 2 + 1], d2 = dx * dx + dy * dy;
        if (d2 < LINK * LINK) {
          const la = Math.pow(1 - Math.sqrt(d2) / LINK, 2) * Math.min(parts[i].z, parts[j].z);
          lineB[level(la, 1)].push(pos[i * 2], pos[i * 2 + 1], pos[j * 2], pos[j * 2 + 1]);
        }
      }
      if (lens > 0) {
        const cx = pos[i * 2] - sx, cy = pos[i * 2 + 1] - sy, c2 = cx * cx + cy * cy;
        if (c2 < CURSOR_LINK * CURSOR_LINK) lineB[level((1 - Math.sqrt(c2) / CURSOR_LINK) * lens * 1.6, 1)].push(pos[i * 2], pos[i * 2 + 1], sx, sy);
      }
    }
    ctx.strokeStyle = cHot; ctx.lineWidth = 1;
    for (i = 1; i < LEVELS; i++) {
      b = lineB[i];
      if (!b.length) continue;
      ctx.globalAlpha = i / (LEVELS - 1) * 0.32;
      ctx.beginPath();
      for (j = 0; j < b.length; j += 4) { ctx.moveTo(b[j], b[j + 1]); ctx.lineTo(b[j + 2], b[j + 3]); }
      ctx.stroke();
    }
    ctx.fillStyle = cHot;
    for (i = 0; i < n; i++) {
      const z = parts[i].z, tw = 0.7 + 0.3 * Math.sin(time * 1.8 + parts[i].ph);
      halo(pos[i * 2], pos[i * 2 + 1], 8 + z * 20, (0.18 + 0.3 * z) * tw);
      ctx.globalAlpha = (0.45 + 0.45 * z) * tw;
      ctx.beginPath(); dot(pos[i * 2], pos[i * 2 + 1], 0.7 + z * 1.5); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function size() {
    const r = wrap.getBoundingClientRect();
    small = r.width < 700;
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gap = small ? 34 : 30;
    LENS_R = small ? 120 : 170; LINK = small ? 110 : 140;
    grid = [];
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) grid.push(x, y);
    // Particle count scales with area; existing particles are kept across resizes.
    const want = Math.max(16, Math.min(small ? 28 : 60, Math.round(W * H / 15000)));
    while (parts.length < want) parts.push(spawnParticle());
    parts.length = want;
    colors();
    draw();
  }
  function loop(t) {
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    lens = ease(lens, hov ? 1 : 0, 4, dt);
    pan = ease(pan, hov ? 1 : 0, 2, dt);
    sx = ease(sx, mx, 9, dt); sy = ease(sy, my, 9, dt);
    tx = ease(tx, hov ? (mx / W - 0.5) * 2 * pan : 0, 3, dt);
    ty = ease(ty, hov ? (my / H - 0.5) * 2 * pan : 0, 3, dt);
    time += dt * (1 - 0.35 * lens); // the current calms a little under the cursor
    step(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && vis && !document.hidden && !reduce) raf = requestAnimationFrame(loop); }
  function halt() { cancelAnimationFrame(raf); raf = 0; last = 0; }
  function point(e) {
    const r = wrap.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  }
  const onVisibility = () => (document.hidden ? halt() : start());
  const onMove = (e) => {
    point(e);
    if (!lens) { sx = mx; sy = my; } // the light appears under the pointer, not sliding in
    hov = true;
  };
  const onLeave = () => { hov = false; };
  // A click or tap sends a pulse out from that point.
  const onDown = (e) => { if (!raf) return; point(e); addWave(mx, my); };
  const recolor = () => { colors(); if (!raf) draw(); };

  const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) start(); else halt(); });
  io.observe(wrap);
  let rt = 0;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(size); });
  ro.observe(wrap);
  const darkMq = matchMedia('(prefers-color-scheme:dark)');
  document.addEventListener('visibilitychange', onVisibility);
  wrap.addEventListener('pointermove', onMove);
  wrap.addEventListener('pointerleave', onLeave);
  wrap.addEventListener('pointerdown', onDown);
  darkMq.addEventListener('change', recolor);
  addEventListener('themechange', recolor);
  size();
  start();

  return function destroy() {
    halt();
    cancelAnimationFrame(rt);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    wrap.removeEventListener('pointermove', onMove);
    wrap.removeEventListener('pointerleave', onLeave);
    wrap.removeEventListener('pointerdown', onDown);
    darkMq.removeEventListener('change', recolor);
    removeEventListener('themechange', recolor);
  };
}

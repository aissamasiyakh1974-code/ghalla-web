// Ghalla dotted globe: rotating Earth with highlighted countries and arcs from Morocco.
// Usage: ghallaGlobe(canvas, {land:'#..', hl:'#..', mark:'#..', ring:'#..', label:'#..'})
window.ghallaGlobe = function (cv, o) {
  o = Object.assign({ land: 'rgba(169,242,191,.28)', hl: '#a9f2bf', mark: '#ff4f8b', ring: 'rgba(169,242,191,.55)', label: '#f6f1ea', ocean: 'rgba(11,61,44,.55)' }, o || {});
  const cx = cv.getContext('2d');
  const marks = [
    ['Maroc', 31.8, -7], ['Égypte', 26.8, 30.8], ['Pérou', -9.2, -75], ['Brésil', -12, -50], ['Mexique', 23.6, -102.5],
    ['USA', 39, -98], ['Espagne', 40, -3.7], ['Ukraine', 49, 31.2], ['Chili', -33, -71], ['Afrique du Sud', -29, 25],
    ['Turquie', 39, 35], ['Inde', 22, 79], ['Kenya', 0.2, 37.9], ['Pologne', 52, 19.4], ['Colombie', 4.5, -74], ['Portugal', 39.6, -8.2]
  ];
  let D = null, rot = 10, tilt = 0.32, drag = null, vel = 0.12, W = 0, H = 0, R = 0, t0 = performance.now();
  const rad = Math.PI / 180;
  fetch('globe.json').then(r => r.json()).then(j => { D = j; }).catch(() => {});
  function size() { const d = Math.min(devicePixelRatio || 1, 2), b = cv.getBoundingClientRect(); W = cv.width = b.width * d; H = cv.height = b.height * d; R = Math.min(W, H) * 0.43; }
  new ResizeObserver(size).observe(cv); size();
  function proj(la, lo) {
    const p = la * rad, l = (lo + rot) * rad, x = Math.cos(p) * Math.sin(l), y = Math.sin(p), z = Math.cos(p) * Math.cos(l);
    const y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
    return [W / 2 + x * R, H / 2 - y2 * R, z2];
  }
  function arc(a, b, n) { // great circle points
    const f = (la, lo) => [Math.cos(la * rad) * Math.cos(lo * rad), Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad)];
    const A = f(a[1], a[2]), B = f(b[1], b[2]), dot = Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])), w = Math.acos(dot), out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w);
      const x = s1 * A[0] + s2 * B[0], y = s1 * A[1] + s2 * B[1], z = s1 * A[2] + s2 * B[2], h = 1 + Math.sin(t * Math.PI) * 0.18 * w;
      out.push([Math.asin(z) / rad, Math.atan2(y, x) / rad, h]);
    }
    return out;
  }
  const arcs = marks.slice(1).map(m => arc(marks[0], m, 48));
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, r: rot }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (drag) { rot = drag.r + (e.clientX - drag.x) * 0.35; } });
  cv.addEventListener('pointerup', () => { drag = null; });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(now) {
    const t = (now - t0) / 1000;
    if (!drag && !reduce) rot += vel;
    cx.clearRect(0, 0, W, H);
    // glow + ocean
    const g = cx.createRadialGradient(W / 2, H / 2, R * 0.2, W / 2, H / 2, R * 1.25);
    g.addColorStop(0, o.ocean); g.addColorStop(0.78, o.ocean); g.addColorStop(0.8, 'rgba(169,242,191,.10)'); g.addColorStop(1, 'rgba(169,242,191,0)');
    cx.fillStyle = g; cx.beginPath(); cx.arc(W / 2, H / 2, R * 1.25, 0, 7); cx.fill();
    cx.strokeStyle = o.ring; cx.lineWidth = R * 0.025; cx.shadowColor = o.ring; cx.shadowBlur = R * 0.12;
    cx.beginPath(); cx.arc(W / 2, H / 2, R * 1.02, 0, 7); cx.stroke(); cx.shadowBlur = 0;
    const ds = Math.max(1, R * 0.0105);
    if (D) {
      const d = D.d;
      for (let i = 0; i < d.length; i += 3) {
        const p = proj(d[i], d[i + 1]); if (p[2] <= 0) continue;
        const h = d[i + 2]; cx.globalAlpha = 0.35 + p[2] * 0.65;
        cx.fillStyle = h ? o.hl : o.land; const s = h ? ds * 1.25 : ds;
        cx.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
      }
      cx.globalAlpha = 1;
    }
    // arcs
    cx.lineWidth = Math.max(1, R * 0.006);
    arcs.forEach((a, k) => {
      const ph = ((t * 0.35 + k * 0.13) % 1.6), end = Math.min(a.length, Math.floor(ph * a.length)), start = Math.max(0, end - 22);
      cx.beginPath(); let on = false;
      for (let i = start; i < end; i++) {
        const [la, lo, h] = a[i], p = proj(la, lo); if (p[2] < -0.05) { on = false; continue; }
        const x = W / 2 + (p[0] - W / 2) * h, y = H / 2 + (p[1] - H / 2) * h;
        on ? cx.lineTo(x, y) : cx.moveTo(x, y); on = true;
      }
      cx.strokeStyle = o.mark; cx.globalAlpha = 0.85; cx.stroke(); cx.globalAlpha = 1;
    });
    // markers
    const fs = Math.max(11 * (W / cv.getBoundingClientRect().width), R * 0.045);
    cx.font = `600 ${fs}px "Plus Jakarta Sans",system-ui,sans-serif`;
    marks.forEach((m, k) => {
      const p = proj(m[1], m[2]); if (p[2] <= 0.08) return;
      const a = Math.min(1, (p[2] - 0.08) * 4), pulse = (t * 0.8 + k * 0.17) % 1;
      cx.globalAlpha = a * (1 - pulse); cx.strokeStyle = o.mark; cx.lineWidth = Math.max(1, R * 0.006);
      cx.beginPath(); cx.arc(p[0], p[1], ds * 2 + pulse * R * 0.07, 0, 7); cx.stroke();
      cx.globalAlpha = a; cx.fillStyle = o.mark; cx.beginPath(); cx.arc(p[0], p[1], ds * 2.2, 0, 7); cx.fill();
      if (k < 9 || p[2] > 0.5) { cx.fillStyle = o.label; cx.fillText(m[0], p[0] + ds * 4, p[1] - ds * 2.5); }
      cx.globalAlpha = 1;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};

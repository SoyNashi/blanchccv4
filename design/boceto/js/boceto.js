// Blanch.cc · Boceto
// Un único motor: un listener pasivo + un requestAnimationFrame.
// Cada escena recibe --p (0–1). El CSS decide cómo se mueve cada capa.

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

const scenes = [...document.querySelectorAll("[data-scene]")].map((el) => ({
  el,
  name: el.dataset.scene,
  steps: +el.dataset.steps || 0,
  items: [...el.querySelectorAll(".gate, .sign")],
  pans: [...el.querySelectorAll("[data-pan]")],
  p: -1,
}));

let vw = innerWidth, vh = innerHeight, dirty = true;
addEventListener("scroll", () => (dirty = true), { passive: true });
addEventListener("resize", () => { vw = innerWidth; vh = innerHeight; dirty = true; resizeCanvas(); });

// ── Escenas ──────────────────────────────────────────────
function updateScenes() {
  let current = null;
  for (const s of scenes) {
    const r = s.el.getBoundingClientRect();
    const range = r.height - vh;
    const p = clamp(range > 0 ? -r.top / range : 0);
    if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5) current = s;
    if (r.bottom < -vh || r.top > vh * 2) continue; // fuera de alcance: no se toca
    if (Math.abs(p - s.p) < 0.0005) continue;
    s.p = p;
    s.el.style.setProperty("--p", p.toFixed(4));
    if (s.name === "hero" || s.name === "shift") panPlates(s, p);
    if (s.name === "shift") shift(s, p);
    if (s.steps) steps(s, p);
  }
  return current;
}

// Móvil en vertical: la placa 21:9 es más ancha que la pantalla y se recorre en horizontal.
function panPlates(s, p) {
  for (const plate of s.pans) {
    const w = plate.offsetWidth, over = w - vw;
    if (over <= 0 || vw > vh) { plate.style.setProperty("--pan", "0px"); continue; }
    const focus = s.name === "hero" ? 0.6 - 0.37 * smooth(p) : 0.25; // del sol (61 %) al torii (23 %)
    const x = clamp((0.5 - focus) * w, -over / 2, over / 2);
    plate.style.setProperty("--pan", x.toFixed(1) + "px");
  }
}

function shift(s, p) {
  s.el.style.setProperty("--d", clamp(p * 2.2, 0, 0.85).toFixed(3));        // crepúsculo
  s.el.style.setProperty("--m", smooth(clamp((p - 0.2) / 0.55)).toFixed(4)); // tinta que sube
  s.el.style.setProperty("--c", clamp((p - 0.55) / 0.2) * (1 - clamp((p - 0.9) / 0.1)) + "");
}

// Puertas de la senda y rótulos del callejón: cada uno tiene su tramo de scroll.
function steps(s, p) {
  const n = s.steps;
  s.items.forEach((el, i) => {
    const l = clamp(p * n - i * 0.92 + 0.15, 0, 1.2);
    if (el.classList.contains("gate")) {
      const k = 0.06 * Math.pow(40, l);                   // crece y pasa por encima de la cámara
      const o = clamp(l * 6) * (1 - clamp((l - 0.9) / 0.18));
      const t = clamp((l - 0.42) / 0.12) * (1 - clamp((l - 0.82) / 0.08));
      el.style.setProperty("--k", k.toFixed(3));
      el.style.setProperty("--o", o.toFixed(3));
      el.style.setProperty("--t", t.toFixed(3));
    } else {
      const o = clamp(l * 5) * (1 - clamp((l - 0.88) / 0.12));
      el.style.setProperty("--l", l.toFixed(4));
      el.style.setProperty("--o", o.toFixed(3));
      el.toggleAttribute("data-far", o < 0.5);
    }
  });
}

// Accesibilidad: al tabular a un rótulo o una puerta, el scroll lleva a su posición legible.
for (const s of scenes) {
  s.items.forEach((el, i) => el.addEventListener("focusin", () => {
    if (reduced) return;
    const top = s.el.offsetTop, range = s.el.offsetHeight - vh;
    const p = (i * 0.92 - 0.15 + 0.62) / s.steps;
    scrollTo({ top: top + range * p, behavior: "instant" });
  }));
}

// ── Hilo rojo ────────────────────────────────────────────
// Se dibuja en coordenadas de pantalla uniendo anclas en orden de documento,
// así sigue a las capas fijas y a las que se mueven con el parallax.
const anchors = [...document.querySelectorAll("[data-thread]")];
const pathInk = document.querySelector(".thread__ink");
const pathLight = document.querySelector(".thread__light");

function curve(pts) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], dy = (b.y - a.y) * 0.5;
    d += ` C${a.x.toFixed(1)},${(a.y + dy).toFixed(1)} ${b.x.toFixed(1)},${(b.y - dy).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  }
  return d;
}

function updateThread() {
  const pts = anchors.map((a) => {
    const r = a.getBoundingClientRect();
    return { x: r.left, y: r.top, light: a.dataset.thread === "light" };
  });
  // Solo el tramo cercano a la pantalla (más un punto a cada lado para salir del encuadre).
  let first = pts.findIndex((p) => p.y > -vh * 0.25);
  if (first === -1) first = pts.length - 1;
  let last = pts.length - 1;
  for (let i = first; i < pts.length; i++) if (pts[i].y > vh * 1.25) { last = i; break; }
  const vis = pts.slice(Math.max(0, first - 1), last + 1);
  const split = vis.findIndex((p) => p.light);
  const ink = split === -1 ? vis : vis.slice(0, split + 1);
  const light = split === -1 ? [] : vis.slice(split);
  // El hilo nace en el wordmark: antes de él no hay nada.
  pathInk.setAttribute("d", curve(ink));
  pathLight.setAttribute("d", curve(light));
}

// ── Partículas: un canvas para toda la página ───────────
const cv = document.querySelector(".particles");
const ctx = cv.getContext("2d");
const lowPower = (navigator.hardwareConcurrency || 4) <= 4 || vw < 700;
let dpr = 1, parts = [], mode = "", rainLevel = 0, inkLevel = 0;

// Atlas de sprites generados (pétalos H10, hojas P06, tinta→píxel T08)
const atlases = {};
function loadAtlas(key, base) {
  fetch(base + ".json").then((r) => r.json()).then((meta) => {
    const img = new Image();
    img.onload = () => (atlases[key] = { img, frames: meta.frames });
    img.src = base + ".webp";
  }).catch(() => {});
}
if (!reduced) {
  loadAtlas("petal", "assets/hero/h10-petalos-sprites");
  loadAtlas("leaf", "assets/filosofia/p06-hojas-bambu-sprites");
  loadAtlas("ink", "assets/transicion/t08-tinta-pixeles-sprites");
}
function sprite(key, frame, x, y, size, rot, alpha) {
  const a = atlases[key]; if (!a) return false;
  const [sx, sy, sw, sh] = a.frames[frame % a.frames.length];
  const k = size / Math.max(sw, sh);
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
  ctx.drawImage(a.img, sx, sy, sw, sh, -sw * k / 2, -sh * k / 2, sw * k, sh * k);
  ctx.restore(); return true;
}

function resizeCanvas() {
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  cv.width = vw * dpr; cv.height = vh * dpr;
}
resizeCanvas();

function spawn(kind) {
  const r = Math.random;
  if (kind === "petal" || kind === "leaf") return { kind, x: r() * vw, y: -20 - r() * vh, s: kind === "leaf" ? 18 + r() * 22 : 10 + r() * 12, f: (r() * 12) | 0, vx: 0.3 + r() * 0.6, vy: 0.5 + r() * 0.7, a: r() * 6.28, va: (r() - 0.5) * 0.04 };
  if (kind === "rain") return { kind, x: r() * vw * 1.1, y: r() * vh - vh, l: 10 + r() * 22, v: 12 + r() * 10, o: 0.15 + r() * 0.35 };
  return { kind, x: vw * (0.1 + r() * 0.8), y: vh * (0.55 + r() * 0.5), s: 14 + r() * 30, vy: -0.4 - r() * 0.9, o: 1, t: 0, a: r() * 6.28 };
}

function setMode(next) {
  if (next === mode) return;
  mode = next;
  const n = { petals: lowPower ? 12 : 24, leaves: lowPower ? 8 : 16, rain: lowPower ? 50 : 90, shift: lowPower ? 60 : 120 }[mode] || 0;
  parts = [];
  const leafy = mode === "leaves";
  for (let i = 0; i < n; i++) parts.push(spawn(mode === "petals" ? "petal" : leafy ? "leaf" : mode === "rain" ? "rain" : i % 3 ? "rain" : "pixel"));
}

function drawParticles() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, vw, vh);
  for (const q of parts) {
    if (q.kind === "petal" || q.kind === "leaf") {
      q.x += q.vx + Math.sin(q.y * 0.01) * 0.4; q.y += q.vy; q.a += q.va;
      if (q.y > vh + 40 || q.x > vw + 40) Object.assign(q, spawn(q.kind), { y: -40 });
      if (sprite(q.kind, q.f, q.x, q.y, q.s, q.a, q.kind === "leaf" ? 0.8 : 0.95)) continue;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.a);
      ctx.fillStyle = "rgba(236,214,212,.9)"; ctx.beginPath(); ctx.ellipse(0, 0, q.s, q.s * 0.55, 0, 0, 6.28); ctx.fill();
      ctx.fillStyle = "rgba(208,50,30,.5)"; ctx.beginPath(); ctx.ellipse(-q.s * 0.6, 0, q.s * 0.25, q.s * 0.2, 0, 0, 6.28); ctx.fill();
      ctx.restore();
    } else if (q.kind === "rain") {
      if (q.o * rainLevel < 0.01) { q.y += q.v; if (q.y > vh) q.y -= vh * 1.2; continue; }
      q.y += q.v; q.x -= q.v * 0.14;
      if (q.y > vh) Object.assign(q, spawn("rain"), { y: -q.l });
      ctx.strokeStyle = `rgba(190,215,225,${(q.o * rainLevel).toFixed(3)})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.l * 0.14, q.y + q.l); ctx.stroke();
    } else {
      // tinta → píxel: sube y recorre los fotogramas de T08, de mancha orgánica a píxeles
      q.y += q.vy; q.o -= 0.0035; q.t += 0.0035;
      if (q.o <= 0) Object.assign(q, spawn("pixel"));
      const alpha = Math.max(0, q.o) * inkLevel;
      if (alpha < 0.01) continue;
      if (!sprite("ink", Math.min(15, (q.t * 16) | 0), q.x, q.y, q.s, q.a, alpha)) {
        ctx.globalAlpha = alpha; ctx.fillStyle = "#0E0E10";
        ctx.fillRect(Math.round(q.x / 4) * 4, Math.round(q.y / 4) * 4, 4, 4); ctx.globalAlpha = 1;
      }
    }
  }
}

// ── Bucle ────────────────────────────────────────────────
function frame() {
  if (dirty) {
    dirty = false;
    const cur = updateScenes();
    updateThread();
    const name = cur ? cur.name : "intro";
    document.body.dataset.mode = ["shift", "alley", "roof"].includes(name) && !(name === "shift" && cur.p < 0.3) ? "night" : "ink";
    if (!reduced) {
      if (name === "hero") { setMode("petals"); rainLevel = 0; }
      else if (name === "path") { setMode("leaves"); rainLevel = 0; }
      else if (name === "shift") {
        setMode("shift");
        rainLevel = clamp((cur.p - 0.45) / 0.25);
        inkLevel = clamp((cur.p - 0.15) / 0.15) * (1 - clamp((cur.p - 0.75) / 0.2));
      }
      else if (name === "alley" || name === "roof") { setMode("rain"); rainLevel = name === "roof" ? 1 - cur.p * 0.7 : 1; }
      else setMode("none");
    }
  }
  if (!reduced && parts.length && !document.hidden) drawParticles();
  else if (!parts.length) ctx.clearRect(0, 0, cv.width, cv.height);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Las fuentes cambian la maqueta: recolocar el hilo cuando cargan.
document.fonts?.ready.then(() => (dirty = true));
addEventListener("load", () => (dirty = true));

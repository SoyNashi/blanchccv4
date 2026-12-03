// Motor de scroll de Blanch.cc
// Un listener pasivo + un requestAnimationFrame. Cada escena fija (sticky) recibe --p (0–1)
// y el CSS decide cómo se mueve cada capa. Además:
//  · asentado por puntos clave: al soltar el scroll dentro de una escena, avanza al
//    siguiente punto en la dirección del gesto (sin quedarse a medias);
//  · hilo rojo continuo dibujado en coordenadas de pantalla;
//  · partículas con sprites reales que entran y salen sin cortes;
//  · tono de la navegación (tinta / noche) según la sección visible.

type Scene = {
  el: HTMLElement;
  name: string;
  steps: number;
  keyAt: number;
  items: HTMLElement[];
  pans: HTMLElement[];
  keys: number[];
  top: number;
  range: number;
  p: number;
};

type Kind = "petal" | "leaf" | "rain" | "ink";
type Particle = {
  kind: Kind;
  x: number; y: number; vx: number; vy: number;
  s: number; a: number; va: number; f: number;
  o: number; life: number; leaving: boolean;
};
type Atlas = { img: HTMLImageElement; frames: [number, number, number, number][] };
type Mode = "" | "petals" | "leaves" | "shift" | "rain";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export function startEngine(): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const body = document.body;
  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dirty = true;
  let raf = 0;
  let alive = true;

  // ── Escenas ───────────────────────────────────────────
  const scenes: Scene[] = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((el) => {
    const steps = Number(el.dataset.steps || 0);
    return {
      el,
      name: el.dataset.scene || "",
      steps,
      keyAt: Number(el.dataset.keyAt || 0.6),
      items: Array.from(el.querySelectorAll<HTMLElement>(".gate, .sign")),
      pans: Array.from(el.querySelectorAll<HTMLElement>("[data-pan]")),
      keys: [],
      top: 0,
      range: 0,
      p: -1,
    };
  });
  // tramo de scroll de cada puerta / rótulo: l = p·n − i·STEP + LEAD
  const STEP = 0.92, LEAD = 0.15;
  for (const s of scenes) {
    if (s.steps) {
      const k = [0];
      for (let i = 0; i < s.steps; i++) k.push(clamp((s.keyAt + i * STEP - LEAD) / s.steps, 0, 1));
      // sin punto final: tras la última puerta / rótulo el scroll queda libre para salir
      s.keys = Array.from(new Set(k.map((v) => +v.toFixed(4)))).sort((a, b) => a - b);
    } else {
      s.keys = (s.el.dataset.keys || "0,1").split(",").map(Number);
    }
  }
  const tones = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]")).filter((el) => !el.classList.contains("nav"));

  function measure() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    const y = window.scrollY;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      s.top = r.top + y;
      s.range = Math.max(0, r.height - vh);
      s.p = -1;
    }
    resizeCanvas();
    dirty = true;
  }

  function updateScenes(y: number): Scene | null {
    let current: Scene | null = null;
    const mid = y + vh * 0.5;
    for (const s of scenes) {
      if (mid >= s.top && mid <= s.top + s.range + vh) current = s;
      if (y + vh * 2 < s.top || y > s.top + s.range + vh * 2) continue; // fuera de alcance
      const p = s.range > 0 ? clamp((y - s.top) / s.range) : 0;
      if (Math.abs(p - s.p) < 0.0004) continue;
      s.p = p;
      s.el.style.setProperty("--p", p.toFixed(4));
      if (s.pans.length) pan(s, p);
      if (s.name === "shift") shift(s, p);
      if (s.steps) steps(s, p);
    }
    return current;
  }

  // Móvil en vertical: la placa 21:9 es más ancha que la pantalla y se recorre en horizontal.
  function pan(s: Scene, p: number) {
    for (const plate of s.pans) {
      const w = plate.offsetWidth;
      const over = w - vw;
      if (over <= 0 || vw > vh) { plate.style.setProperty("--pan", "0px"); continue; }
      const focus = s.name === "hero" ? 0.6 - 0.37 * smooth(p) : 0.25; // del sol (61 %) al torii (23 %)
      plate.style.setProperty("--pan", clamp((0.5 - focus) * w, -over / 2, over / 2).toFixed(1) + "px");
    }
  }

  function shift(s: Scene, p: number) {
    s.el.style.setProperty("--d", clamp(p * 2.2, 0, 0.85).toFixed(3));        // crepúsculo
    s.el.style.setProperty("--m", smooth(clamp((p - 0.18) / 0.5)).toFixed(4)); // la tinta sube
    s.el.style.setProperty("--c", (clamp((p - 0.5) / 0.14) * (1 - clamp((p - 0.9) / 0.1))).toFixed(3));
  }

  function steps(s: Scene, p: number) {
    const n = s.steps;
    s.items.forEach((el, i) => {
      const l = clamp(p * n - i * STEP + LEAD, 0, 1.2);
      if (el.classList.contains("gate")) {
        const k = 0.06 * Math.pow(40, l);                  // crece y pasa por encima de la cámara
        const o = clamp(l * 6) * (1 - clamp((l - 0.9) / 0.18));
        const t = clamp((l - 0.42) / 0.12) * (1 - clamp((l - 0.84) / 0.08));
        el.style.setProperty("--k", k.toFixed(3));
        el.style.setProperty("--o", o.toFixed(3));
        el.style.setProperty("--t", t.toFixed(3));
        el.toggleAttribute("data-far", t < 0.5);
      } else {
        const o = clamp(l * 5) * (1 - clamp((l - 0.88) / 0.12));
        el.style.setProperty("--l", l.toFixed(4));
        el.style.setProperty("--o", o.toFixed(3));
        el.toggleAttribute("data-far", o < 0.6);
      }
    });
  }

  // Accesibilidad: al tabular a un rótulo o una puerta, el scroll lleva a su posición legible.
  const focusHandlers: [HTMLElement, () => void][] = [];
  for (const s of scenes) {
    s.items.forEach((el, i) => {
      const h = () => {
        if (reduced) return;
        const key = s.keys[i + 1];
        if (key !== undefined) window.scrollTo({ top: s.top + s.range * key, behavior: "instant" as ScrollBehavior });
      };
      el.addEventListener("focusin", h);
      focusHandlers.push([el, h]);
    });
  }

  // ── Asentado por puntos clave ─────────────────────────
  let lastY = window.scrollY;
  let dir = 0;
  let idle = 0;
  let touching = false;
  let settling = false;

  function settle() {
    if (reduced || touching || root.dataset.settle === "off") return;
    const y = window.scrollY;
    const s = scenes.find((sc) => sc.range > 0 && y > sc.top + 1 && y < sc.top + sc.range - 1);
    if (!s) { settling = false; return; }
    const p = (y - s.top) / s.range;
    if (p > s.keys[s.keys.length - 1]) { settling = false; return; }
    let i = 0;
    while (i < s.keys.length - 2 && p >= s.keys[i + 1]) i++;
    const k0 = s.keys[i], k1 = s.keys[i + 1];
    const frac = (p - k0) / (k1 - k0 || 1);
    const target = settling ? (frac < 0.5 ? k0 : k1)
      : dir > 0 ? (frac > 0.1 ? k1 : k0)
      : dir < 0 ? (frac < 0.9 ? k0 : k1)
      : (frac < 0.5 ? k0 : k1);
    const ty = Math.round(s.top + target * s.range);
    if (Math.abs(ty - y) < 3) { settling = false; return; }
    settling = true;
    window.scrollTo({ top: ty, behavior: "smooth" });
  }

  function onScroll() {
    const y = window.scrollY;
    if (y !== lastY && !settling) dir = Math.sign(y - lastY);
    scrollDelta += y - lastY;
    lastY = y;
    dirty = true;
    window.clearTimeout(idle);
    idle = window.setTimeout(settle, 170);
    wake();
  }
  const onTouchStart = () => { touching = true; settling = false; };
  const onTouchEnd = () => { touching = false; window.clearTimeout(idle); idle = window.setTimeout(settle, 220); };
  const onUserInput = () => { settling = false; };

  // ── Hilo rojo ─────────────────────────────────────────
  const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-thread]"));
  const pathInk = document.querySelector<SVGPathElement>(".thread__ink");
  const pathLight = document.querySelector<SVGPathElement>(".thread__light");
  type Pt = { x: number; y: number; light: boolean };
  const curve = (pts: Pt[]) => {
    if (pts.length < 2) return "";
    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dy = (b.y - a.y) * 0.5;
      d += ` C${a.x.toFixed(1)},${(a.y + dy).toFixed(1)} ${b.x.toFixed(1)},${(b.y - dy).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
    }
    return d;
  };
  function updateThread() {
    if (!pathInk || !pathLight) return;
    const pts: Pt[] = anchors.map((a) => {
      const r = a.getBoundingClientRect();
      return { x: r.left, y: r.top, light: a.dataset.thread === "light" };
    });
    let first = pts.findIndex((p) => p.y > -vh * 0.25);
    if (first === -1) first = pts.length - 1;
    let last = pts.length - 1;
    for (let i = first; i < pts.length; i++) if (pts[i].y > vh * 1.25) { last = i; break; }
    const vis = pts.slice(Math.max(0, first - 1), last + 1);
    const split = vis.findIndex((p) => p.light);
    pathInk.setAttribute("d", curve(split === -1 ? vis : vis.slice(0, split + 1)));
    pathLight.setAttribute("d", curve(split === -1 ? [] : vis.slice(split)));
  }

  // ── Tono de la navegación ─────────────────────────────
  function updateTone() {
    const probe = 48;
    let tone = "ink";
    for (const el of tones) {
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { tone = el.dataset.tone || "ink"; break; }
    }
    if (body.dataset.mode !== tone) body.dataset.mode = tone;
  }

  // ── Revelados al entrar en pantalla ───────────────────
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

  // ── Partículas ────────────────────────────────────────
  const cv = document.querySelector<HTMLCanvasElement>(".particles");
  const ctx = cv?.getContext("2d") || null;
  const lowPower = (navigator.hardwareConcurrency || 4) <= 4 || vw < 700;
  let dpr = 1;
  let parts: Particle[] = [];
  let mode: Mode = "";
  let target = 0;
  let rainLevel = 0;
  let inkLevel = 0;
  let scrollDelta = 0;
  let lastT = performance.now();
  const atlases: Partial<Record<"petal" | "leaf" | "ink", Atlas>> = {};

  function resizeCanvas() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(vw * dpr);
    cv.height = Math.round(vh * dpr);
  }

  function loadAtlas(key: "petal" | "leaf" | "ink", base: string) {
    fetch(base + ".json").then((r) => r.json()).then((meta: { frames: [number, number, number, number][] }) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { atlases[key] = { img, frames: meta.frames }; };
      img.src = base + ".webp";
    }).catch(() => undefined);
  }
  if (!reduced && ctx) {
    const idleLoad = () => {
      loadAtlas("petal", "/assets/hero/h10-petalos-sprites");
      loadAtlas("leaf", "/assets/filosofia/p06-hojas-bambu-sprites");
      loadAtlas("ink", "/assets/transicion/t08-tinta-pixeles-sprites");
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (ric) ric(idleLoad); else window.setTimeout(idleLoad, 600);
  }

  const R = Math.random;
  function spawn(kind: Kind, fresh: boolean): Particle {
    const p: Particle = { kind, x: R() * vw, y: 0, vx: 0, vy: 0, s: 10, a: R() * 6.28, va: 0, f: (R() * 16) | 0, o: 1, life: 0, leaving: false };
    if (kind === "petal" || kind === "leaf") {
      p.y = fresh ? -30 - R() * vh * 0.6 : R() * vh;
      p.s = kind === "leaf" ? 20 + R() * 24 : 12 + R() * 12;
      p.vx = 20 + R() * 50;
      p.vy = (kind === "leaf" ? 120 : 95) + R() * 90; // px/s, más rápidas que antes
      p.va = (R() - 0.5) * 2.4;
    } else if (kind === "rain") {
      p.x = R() * vw * 1.15; p.y = R() * vh - (fresh ? vh : 0);
      p.s = 10 + R() * 24; p.vy = 900 + R() * 600; p.o = 0.15 + R() * 0.35;
    } else {
      p.x = vw * (0.08 + R() * 0.84); p.y = vh * (0.55 + R() * 0.5);
      p.s = 16 + R() * 30; p.vy = -(30 + R() * 60); p.life = 0;
    }
    return p;
  }

  function setMode(next: Mode) {
    if (next === mode) return;
    mode = next;
    // las que ya están no desaparecen: aceleran y se desvanecen
    for (const q of parts) q.leaving = true;
    target = ({ petals: lowPower ? 12 : 24, leaves: lowPower ? 8 : 16, shift: lowPower ? 60 : 120, rain: lowPower ? 50 : 90, "": 0 } as Record<Mode, number>)[next];
  }

  function sprite(key: "petal" | "leaf" | "ink", frame: number, x: number, y: number, size: number, rot: number, alpha: number) {
    const a = atlases[key];
    if (!a || !ctx) return false;
    const [sx, sy, sw, sh] = a.frames[frame % a.frames.length];
    const k = size / Math.max(sw, sh);
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
    ctx.drawImage(a.img, sx, sy, sw, sh, (-sw * k) / 2, (-sh * k) / 2, sw * k, sh * k);
    ctx.restore();
    return true;
  }

  function drawParticles(dt: number) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    // altas graduales de la escena actual
    const active = parts.reduce((n, q) => n + (q.leaving ? 0 : 1), 0);
    for (let i = active; i < target && i < active + 3; i++) {
      const kind: Kind = mode === "petals" ? "petal" : mode === "leaves" ? "leaf" : mode === "rain" ? "rain" : i % 3 ? "rain" : "ink";
      parts.push(spawn(kind, true));
    }
    const shiftY = scrollDelta * 0.35; // las partículas responden al scroll
    scrollDelta = 0;
    const next: Particle[] = [];
    for (const q of parts) {
      if (q.leaving) { q.vy += (q.kind === "ink" ? -400 : 1600) * dt; q.o -= 1.6 * dt; }
      if (q.kind === "petal" || q.kind === "leaf") {
        q.x += (q.vx + Math.sin(q.y * 0.012) * 30) * dt; q.y += q.vy * dt - shiftY; q.a += q.va * dt;
        if (q.y > vh + 50 || q.x > vw + 50 || q.o <= 0) { if (!q.leaving) next.push(spawn(q.kind, true)); continue; }
        const ok = sprite(q.kind, q.f, q.x, q.y, q.s, q.a, Math.max(0, q.o) * (q.kind === "leaf" ? 0.85 : 0.95));
        if (!ok) { ctx.globalAlpha = Math.max(0, q.o); ctx.fillStyle = q.kind === "leaf" ? "#3a3a36" : "#ecd6d4"; ctx.beginPath(); ctx.ellipse(q.x, q.y, q.s * 0.4, q.s * 0.22, q.a, 0, 6.28); ctx.fill(); ctx.globalAlpha = 1; }
      } else if (q.kind === "rain") {
        q.y += q.vy * dt - shiftY * 0.5; q.x -= q.vy * 0.14 * dt;
        if (q.y > vh || q.o <= 0) { if (!q.leaving) next.push(spawn("rain", true)); continue; }
        const a = q.o * rainLevel;
        if (a > 0.01) {
          ctx.strokeStyle = `rgba(190,215,225,${a.toFixed(3)})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.s * 0.14, q.y + q.s); ctx.stroke();
        }
      } else {
        // tinta → píxel: sube y recorre los fotogramas de T08, de mancha orgánica a píxeles
        q.y += q.vy * dt - shiftY; q.life += dt * 0.32; q.o = Math.min(q.o, 1 - q.life);
        if (q.o <= 0) { if (!q.leaving) next.push(spawn("ink", true)); continue; }
        const a = Math.max(0, q.o) * inkLevel;
        if (a > 0.01 && !sprite("ink", Math.min(15, (q.life * 16) | 0), q.x, q.y, q.s, q.a, a)) {
          ctx.globalAlpha = a; ctx.fillStyle = "#0E0E10"; ctx.fillRect(Math.round(q.x / 4) * 4, Math.round(q.y / 4) * 4, 4, 4); ctx.globalAlpha = 1;
        }
      }
      next.push(q);
    }
    parts = next;
  }

  // ── Bucle ─────────────────────────────────────────────
  let sleeping = false;
  function wake() { if (sleeping && alive) { sleeping = false; lastT = performance.now(); raf = requestAnimationFrame(frame); } }

  function frame(t: number) {
    if (!alive) return;
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    if (dirty) {
      dirty = false;
      const y = window.scrollY;
      const cur = updateScenes(y);
      updateThread();
      updateTone();
      if (!reduced) {
        const name = cur ? cur.name : "";
        const p = cur ? cur.p : 0;
        if (name === "hero") { setMode("petals"); rainLevel = 0; }
        else if (name === "path") { setMode("leaves"); rainLevel = 0; }
        else if (name === "shift") {
          setMode("shift");
          rainLevel = clamp((p - 0.42) / 0.25);
          inkLevel = clamp((p - 0.12) / 0.14) * (1 - clamp((p - 0.74) / 0.2));
        } else if (name === "alley") { setMode("rain"); rainLevel = 1; }
        else if (name === "roof") { setMode("rain"); rainLevel = 1 - p * 0.7; }
        else setMode("");
      }
    }
    if (ctx && !reduced && !document.hidden) drawParticles(dt);
    // si no hay nada que animar, el bucle duerme hasta el siguiente scroll
    if (!dirty && parts.length === 0) { sleeping = true; ctx?.clearRect(0, 0, cv?.width || 0, cv?.height || 0); return; }
    raf = requestAnimationFrame(frame);
  }

  // ── Arranque ──────────────────────────────────────────
  root.classList.add("engine-on");
  measure();
  const onResize = () => { measure(); wake(); };
  const ro = new ResizeObserver(onResize);
  ro.observe(document.body);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("wheel", onUserInput, { passive: true });
  window.addEventListener("keydown", onUserInput);
  document.fonts?.ready.then(onResize).catch(() => undefined);
  window.addEventListener("load", onResize);
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.clearTimeout(idle);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchend", onTouchEnd);
    window.removeEventListener("wheel", onUserInput);
    window.removeEventListener("keydown", onUserInput);
    window.removeEventListener("load", onResize);
    for (const [el, h] of focusHandlers) el.removeEventListener("focusin", h);
    root.classList.remove("engine-on");
    delete body.dataset.mode;
  };
}

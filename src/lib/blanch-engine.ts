// Motor de scroll de Blanch.cc
// Un listener pasivo + un requestAnimationFrame. Cada escena fija (sticky) recibe --p (0–1)
// y el CSS decide cómo se mueve cada capa. Además:
//  · navegación por paradas: cada gesto (rueda, trackpad, deslizar, teclado) reproduce
//    la animación completa y aterriza en la siguiente parada; nunca se queda a medias;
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
  stops: number[];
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
      stops: [],
      top: 0,
      range: 0,
      p: -1,
    };
  });
  // tramo de scroll de cada puerta / rótulo: l = p·n − i·STEP + lead
  const STEP = 0.92;
  const leadOf = (s: Scene) => Number(s.el.dataset.lead ?? 0.15);
  for (const s of scenes) {
    if (s.steps) {
      const k = [0];
      for (let i = 0; i < s.steps; i++) k.push(clamp((s.keyAt + i * STEP - leadOf(s)) / s.steps, 0, 1));
      s.keys = Array.from(new Set(k.map((v) => +v.toFixed(4)))).sort((a, b) => a - b);
      s.stops = s.keys;
    } else {
      s.stops = (s.el.dataset.stops || "0").split(",").map(Number);
      s.keys = s.stops;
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
    buildStops();
    resizeCanvas();
    dirty = true;
  }

  function updateScenes(y: number): Scene | null {
    let current: Scene | null = null;
    const mid = y + vh * 0.5;
    for (const s of scenes) {
      if (mid >= s.top && mid <= s.top + s.range + vh) current = s;
      // solo se pintan las escenas a menos de una pantalla (el resto: visibility hidden)
      const near = y + vh * 1.2 > s.top && y < s.top + s.range + vh * 1.2;
      if (near !== s.el.hasAttribute("data-near")) s.el.toggleAttribute("data-near", near);
      if (!near) continue;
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
    s.el.style.setProperty("--m", smooth(clamp((p - 0.15) / 0.45)).toFixed(4)); // la tinta sube
    s.el.style.setProperty("--c", (clamp((p - 0.48) / 0.12) * (1 - clamp((p - 0.9) / 0.1))).toFixed(3));
  }

  function steps(s: Scene, p: number) {
    const n = s.steps;
    s.items.forEach((el, i) => {
      const l = clamp(p * n - i * STEP + leadOf(s), 0, 1.2);
      if (el.classList.contains("gate")) {
        const k = 0.06 * Math.pow(40, l);                  // crece y pasa por encima de la cámara
        const o = clamp(l * 6) * (1 - clamp((l - 0.9) / 0.18));
        const t = clamp((l - 0.42) / 0.12) * (1 - clamp((l - 0.84) / 0.08));
        el.style.setProperty("--k", k.toFixed(3));
        el.style.setProperty("--o", o.toFixed(3));
        el.style.setProperty("--t", t.toFixed(3));
        el.toggleAttribute("data-far", t < 0.5);
        el.toggleAttribute("data-hidden", o < 0.005);
      } else {
        const o = clamp(l * 5) * (1 - clamp((l - 0.88) / 0.12));
        el.style.setProperty("--l", l.toFixed(4));
        el.style.setProperty("--o", o.toFixed(3));
        el.toggleAttribute("data-far", o < 0.6);
        el.toggleAttribute("data-hidden", o < 0.005);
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

  // ── Navegación por paradas ────────────────────────────
  // Paradas = estados completos: cada puerta / rótulo legible, el título de cada escena,
  // cada pantalla de las secciones de texto y el pie. Entre parada y parada la animación
  // se reproduce entera y el scroll nunca se queda a medias.
  let stops: number[] = [];
  let anim: { from: number; to: number; start: number; dur: number } | null = null;
  let animEnd = 0;
  let lastWheel = 0;
  let lastDelta = 0;
  let touchY = 0;
  let touchX = 0;
  let idle = 0;
  const off = () => reduced || root.dataset.settle === "off";
  const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  function buildStops() {
    const y = window.scrollY;
    const list: number[] = [];
    const main = document.getElementById("contenido");
    const blocks = main ? Array.from(main.children) as HTMLElement[] : [];
    for (const el of blocks) {
      const sc = scenes.find((s) => s.el === el);
      const r = el.getBoundingClientRect();
      const top = r.top + y;
      if (sc) { for (const k of sc.stops) list.push(sc.top + k * sc.range); continue; }
      // sección de texto: una parada por pantalla hasta mostrarla entera
      list.push(top);
      const end = top + r.height - vh;
      for (let t = top + vh * 0.85; t < end; t += vh * 0.85) list.push(t);
      if (end > top + 2) list.push(end);
    }
    list.push(document.documentElement.scrollHeight - vh); // pie
    const max = document.documentElement.scrollHeight - vh;
    stops = Array.from(new Set(list.map((v) => Math.round(clamp(v, 0, max))))).sort((a, b) => a - b)
      .filter((v, i, a) => i === 0 || v - a[i - 1] > 24);
  }

  function nearest(y: number) {
    let best = 0;
    for (let i = 1; i < stops.length; i++) if (Math.abs(stops[i] - y) < Math.abs(stops[best] - y)) best = i;
    return best;
  }

  // Precarga y decodifica las imágenes del tramo que se va a recorrer (y el siguiente),
  // para que la animación no espere a la red ni a la decodificación.
  const warmed = new WeakSet<Element>();
  function warm(fromY: number, toY: number) {
    const lo = Math.min(fromY, toY) - vh * 0.5, hi = Math.max(fromY, toY) + vh * 2.5;
    const main = document.getElementById("contenido");
    if (!main) return;
    for (const block of Array.from(main.children) as HTMLElement[]) {
      if (warmed.has(block)) continue;
      const r = block.getBoundingClientRect(), top = r.top + window.scrollY;
      if (top > hi || top + r.height < lo) continue;
      warmed.add(block);
      block.classList.add("is-warm"); // activa las texturas CSS de la escena
      block.querySelectorAll("img").forEach((img) => {
        if (img.loading === "lazy") img.loading = "eager";
        img.decode?.().catch(() => undefined);
      });
    }
  }

  function goTo(to: number) {
    const from = window.scrollY;
    warm(from, to);
    const dist = Math.abs(to - from);
    if (dist < 2) return;
    const dur = clamp(650 + (dist / vh) * 380, 700, 2100);
    anim = { from, to, start: performance.now(), dur };
    wake();
  }

  function step(dir: number) {
    if (!stops.length) return;
    const y = anim ? anim.to : window.scrollY;
    let target: number | undefined;
    if (dir > 0) target = stops.find((v) => v > y + 4);
    else for (let i = stops.length - 1; i >= 0; i--) if (stops[i] < y - 4) { target = stops[i]; break; }
    if (target !== undefined) goTo(target);
  }

  function runAnim(t: number) {
    if (!anim) return;
    const k = clamp((t - anim.start) / anim.dur);
    window.scrollTo(0, Math.round(anim.from + (anim.to - anim.from) * ease(k)));
    if (k >= 1) { anim = null; animEnd = t; }
  }

  function onWheel(e: WheelEvent) {
    if (off() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    e.preventDefault();
    const now = performance.now();
    const d = Math.abs(e.deltaY);
    const gap = now - lastWheel;
    lastWheel = now;
    // un gesto nuevo: tras una pausa, o un impulso claramente mayor que la inercia anterior
    const fresh = gap > 200 || (d > lastDelta * 1.6 && d > 20);
    lastDelta = d;
    if (anim || d < 3 || !fresh || now - animEnd < 120) return;
    step(Math.sign(e.deltaY));
  }

  function onKey(e: KeyboardEvent) {
    if (off() || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
    let dir = 0;
    if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) dir = 1;
    else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) dir = -1;
    else if (e.key === "Home") { e.preventDefault(); goTo(stops[0]); return; }
    else if (e.key === "End") { e.preventDefault(); goTo(stops[stops.length - 1]); return; }
    if (!dir) return;
    e.preventDefault();
    if (!anim) step(dir);
  }

  function onTouchStart(e: TouchEvent) {
    if (e.touches.length !== 1) return;
    touchY = e.touches[0].clientY;
    touchX = e.touches[0].clientX;
  }
  function onTouchMove(e: TouchEvent) {
    if (off() || e.touches.length !== 1 || body.classList.contains("menu-open")) return;
    e.preventDefault(); // el gesto lo resuelve la parada, no el scroll nativo
  }
  function onTouchEnd(e: TouchEvent) {
    if (off() || body.classList.contains("menu-open")) return;
    const t = e.changedTouches[0];
    const dy = touchY - t.clientY;
    const dx = touchX - t.clientX;
    if (Math.abs(dy) < 36 || Math.abs(dy) < Math.abs(dx) || anim) return;
    step(Math.sign(dy));
  }

  // Enlaces internos (#proyectos, /#contacto…): llevan a la parada de esa sección
  function onClick(e: MouseEvent) {
    const a = (e.target as HTMLElement | null)?.closest?.("a");
    if (!a || off()) return;
    const href = a.getAttribute("href") || "";
    const hash = href.startsWith("#") ? href : href.startsWith("/#") ? href.slice(1) : "";
    if (!hash || hash.length < 2) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = stops.find((v) => v >= top - 2) ?? stops[stops.length - 1];
    goTo(target);
    history.replaceState(null, "", hash);
  }

  // Barra de scroll o saltos externos: al soltar, ir a la parada más cercana
  function onScroll() {
    dirty = true;
    const y = window.scrollY;
    scrollDelta += y - lastY;
    lastY = y;
    wake();
    if (anim || off()) return;
    window.clearTimeout(idle);
    idle = window.setTimeout(() => {
      if (anim) return;
      const i = nearest(window.scrollY);
      if (Math.abs(stops[i] - window.scrollY) > 2) goTo(stops[i]);
    }, 220);
  }
  let lastY = window.scrollY;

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
  }, { rootMargin: "0px 0px 15% 0px" });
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
    dpr = Math.min(window.devicePixelRatio || 1, vw < 700 ? 1 : 1.25);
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
  // Sprites bajo demanda: pétalos tras la primera carga, hojas y tinta al acercarse a su escena
  const ATLAS = { petal: "/assets/hero/h10-petalos-sprites", leaf: "/assets/filosofia/p06-hojas-bambu-sprites", ink: "/assets/transicion/t08-tinta-pixeles-sprites" } as const;
  const requested = new Set<string>();
  const need = (key: keyof typeof ATLAS) => { if (!reduced && ctx && !requested.has(key)) { requested.add(key); loadAtlas(key, ATLAS[key]); } };
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  const afterLoad = () => {
    need("petal");
    warm(window.scrollY, window.scrollY + vh); // la escena siguiente, en segundo plano
  };
  if (document.readyState === "complete") (ric ? ric(afterLoad) : window.setTimeout(afterLoad, 300));
  else window.addEventListener("load", () => (ric ? ric(afterLoad) : window.setTimeout(afterLoad, 300)), { once: true });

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
      p.s = 8 + R() * 16; p.vy = -(40 + R() * 70); p.life = 0;
    }
    return p;
  }

  function setMode(next: Mode) {
    if (next === mode) return;
    mode = next;
    // las que ya están no desaparecen: aceleran y se desvanecen
    for (const q of parts) q.leaving = true;
    target = ({ petals: lowPower ? 12 : 24, leaves: lowPower ? 8 : 16, shift: lowPower ? 40 : 70, rain: lowPower ? 50 : 90, "": 0 } as Record<Mode, number>)[next];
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
    runAnim(t);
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
        else if (name === "path") { setMode("leaves"); rainLevel = 0; need("ink"); }
        if (name !== "hero" || (cur && cur.p > 0.3)) need("leaf");
        else if (name === "shift") {
          setMode("shift");
          rainLevel = clamp((p - 0.42) / 0.25);
          inkLevel = clamp((p - 0.12) / 0.12) * (1 - clamp((p - 0.45) / 0.12));
        } else if (name === "alley") { setMode("rain"); rainLevel = 1; }
        else if (name === "roof") { setMode("rain"); rainLevel = 1 - p * 0.7; }
        else setMode("");
      }
    }
    if (ctx && !reduced && !document.hidden) drawParticles(dt);
    // si no hay nada que animar, el bucle duerme hasta el siguiente scroll
    if (!dirty && !anim && parts.length === 0) { sleeping = true; ctx?.clearRect(0, 0, cv?.width || 0, cv?.height || 0); return; }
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
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  document.addEventListener("click", onClick);
  document.fonts?.ready.then(onResize).catch(() => undefined);
  window.addEventListener("load", onResize);
  raf = requestAnimationFrame(frame);
  window.setTimeout(() => { if (!off() && !anim) { const i = nearest(window.scrollY); if (Math.abs(stops[i] - window.scrollY) > 2) goTo(stops[i]); } }, 400);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.clearTimeout(idle);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    document.removeEventListener("click", onClick);
    window.removeEventListener("load", onResize);
    for (const [el, h] of focusHandlers) el.removeEventListener("focusin", h);
    root.classList.remove("engine-on");
    delete body.dataset.mode;
  };
}

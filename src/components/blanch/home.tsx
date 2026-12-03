import Link from "next/link";
import type { CSSProperties } from "react";
import HomeEngine from "./home-engine";
import SiteNav from "./site-nav";
import type { Certification, Post, Project, SecondaryProject, Service } from "./types";

// Todo el contenido vive dentro del mundo ilustrado: rótulos, panel de estación, notas y tablillas ema.

const A = "/assets";

// Contenido que ya existía en la home anterior (no se inventa nada nuevo).
const MANIFESTO =
  "El mundo se está moviendo hacia lo digital. Cada vez más partes de nuestra vida y nuestro trabajo dependen de herramientas conectadas. Y, sin embargo, muchas veces confiamos nuestros datos a servicios que hablan de transparencia sin explicar qué hacen realmente con ellos. Prefiero construir aplicaciones que sean tuyas: instaladas en tu servidor, con tus datos y bajo tus reglas.";
const PRINCIPLES: [string, string][] = [
  ["Diseño con intención", "Cada interfaz tiene una personalidad. No trabajo desde plantillas que podrían pertenecer a cualquiera."],
  ["Software a medida", "La herramienta se adapta a tu forma de trabajar, no al revés."],
  ["Tus datos, tus reglas", "Si puede vivir en tu servidor y bajo tu control, esa es la opción que prefiero."],
  ["Transparencia demostrable", "No basta con prometer privacidad: hay que explicar qué se guarda, dónde y por qué."],
];
const PROJECT_URLS: Record<string, string> = {
  "2": "https://bastetproject.com",
  "1": "https://blau360.com",
  bitzeta: "https://bitzeta.xyz",
};
const PROJECT_POSTS: Record<string, string[]> = { ghostnet: ["13", "9", "10"], "2": ["7", "10"], "1": ["2", "6"] };
// Ilustración de cada rótulo (arte generado para la web, no capturas)
const PROJECT_ART: Record<string, string> = {
  ghostnet: `${A}/proyectos/j04-ghostnet.webp`,
  "2": `${A}/proyectos/j07-tema-sistemas.webp`,
  "1": `${A}/proyectos/j05-tema-redes.webp`,
  bitzeta: `${A}/proyectos/j08-tema-senal.webp`,
};
const SOCIAL = [
  ["correo", "nil@blanch.cc", "mailto:nil@blanch.cc"],
  ["linkedin", "in/nil-blanch", "https://www.linkedin.com/in/nil-blanch/"],
  ["github", "SoyNashi", "https://github.com/SoyNashi"],
  ["reddit", "u/soyNashi", "https://www.reddit.com/user/soyNashi/"],
];
const SECURITY_SERVICE: Service = {
  id: "security",
  title: "Seguridad y privacidad digital",
  description: "Revisión de buenas prácticas para aplicaciones y webs: control de accesos, protección de datos, configuración segura, actualizaciones y reducción de superficies de exposición.",
  order: 5,
};


type Props = {
  projects: Project[];
  services: Service[];
  certifications: Certification[];
  secondaryProjects: Record<string, SecondaryProject[]>;
  posts: Post[];
};

export default function BlanchHome({ projects, services, certifications, secondaryProjects, posts }: Props) {
  const published = posts.filter((p) => p.published);
  const postById = (id: string) => published.find((p) => p.id === id);
  const steps = PRINCIPLES.length;
  const firstSentence = (t: string) => (t.match(/^.*?[.!?](\s|$)/)?.[0] || t).trim();
  type Sign = { key: string; art: string; kicker?: string; title: string; text?: string; tags?: string[];
    groups?: { name: string; items: { label: string; href?: string }[] }[]; link?: { href: string; label: string; external?: boolean } };
  const signs: Sign[] = projects.map((p) => {
    const post = (PROJECT_POSTS[p.id] || p.relatedPostIds || []).map(postById).find(Boolean);
    const url = PROJECT_URLS[p.id];
    return {
      key: p.id,
      art: PROJECT_ART[p.id] || `${A}/proyectos/j07-tema-sistemas.webp`,
      kicker: p.status,
      title: p.title,
      text: firstSentence(p.description),
      tags: p.tags || p.tech?.map((t) => t.value),
      link: url ? { href: url, label: "Visitar sitio", external: true } : post ? { href: `/blog/${post.slug}`, label: "Leer el artículo" } : undefined,
    };
  });
  const groups = Object.entries(secondaryProjects).filter(([, items]) => items.length);
  if (groups.length) signs.push({ key: "archivo", art: `${A}/proyectos/j03-vapor.webp`, kicker: "Archivo", title: "Otros proyectos",
    groups: groups.map(([name, items]) => ({ name, items: items.map((a) => ({ label: a.name, href: a.link })) })) });
  const allServices = [...services, SECURITY_SERVICE];
  const ideas = published.slice(0, 3);

  return (
    <div className="bl" data-page="home">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav />
      <svg className="thread" aria-hidden="true"><path className="thread__ink" /><path className="thread__light" /></svg>
      <canvas className="particles" aria-hidden="true" />

      <main id="contenido">
        {/* ── I · Amanecer ───────────────────────────── */}
        <section className="scene scene--hero" id="inicio" data-scene="hero" data-stops="0" data-tone="ink" aria-labelledby="hero-title">
          <div className="stage">
            <div className="plate" data-pan>
              <div className="layer" style={{ "--y": -4 } as CSSProperties}><img className="sky" src={`${A}/hero/h01-cielo.webp`} alt="" fetchPriority="high" /></div>
              <div className="layer" style={{ "--y": -26 } as CSSProperties}><img className="sun" src={`${A}/hero/h02-sol.webp`} alt="" /></div>
              <div className="layer" style={{ "--y": -10, "--x": 5 } as CSSProperties}><img className="wide clouds" src={`${A}/hero/h03-nubes-oro.webp`} alt="" /></div>
              <div className="layer mult" style={{ "--y": -1 } as CSSProperties}><img className="wide" style={{ "--oy": "-26%" } as CSSProperties} src={`${A}/hero/h04-cordillera-lejana.webp`} alt="" /></div>
              <div className="layer mist" style={{ "--y": -4, "--x": -4 } as CSSProperties}><img className="full" style={{ "--oy": "-6%" } as CSSProperties} src={`${A}/hero/h07-niebla.webp`} alt="" /></div>
              <div className="layer" style={{ "--y": 5 } as CSSProperties}>
                <img className="full" src={`${A}/hero/h05-cordillera-media.webp`} alt="" fetchPriority="high" />
                <span className="anchor" style={{ left: "23.2%", top: "69.5%" }} data-thread="" />
              </div>
              <div className="layer" style={{ "--y": 22, "--s": 0.08 } as CSSProperties}><img className="full" style={{ "--oy": "18%" } as CSSProperties} src={`${A}/hero/h06-valle-cercano.webp`} alt="" /></div>
              <div className="layer layer--corner" style={{ "--y": -40, "--s": 0.5 } as CSSProperties}><img className="branch" src={`${A}/hero/h09-rama-cerezo.webp`} alt="" /></div>
            </div>
            <div className="hero__copy">
              <p className="vert hero__kanji" aria-hidden="true" translate="no">夜明け</p>
              <h1 id="hero-title" className="wordmark" translate="no">Blanch<span>.cc</span></h1>
              <span className="brush" aria-hidden="true"><span className="anchor anchor--brush" data-thread="" /></span>
              <p className="hero__line">Nil Blanch · Webs con identidad. Tus datos, bajo tu control.</p>
            </div>
          </div>
        </section>

        {/* ── II · Quién ─────────────────────────────── */}
        <section className="intro" id="quien" data-tone="ink" aria-labelledby="quien-title">
          <img className="intro__torn" src={`${A}/global/tx05-borde-rasgado.webp`} alt="" aria-hidden="true" />
          <div className="intro__room" aria-hidden="true">
            <img className="cover" src={`${A}/intro/i01-estancia-shoji.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover intro__shadows" src={`${A}/intro/i02-sombras-shoji.webp`} alt="" loading="lazy" decoding="async" />
          </div>
          <p className="intro__kanji" aria-hidden="true" translate="no">縁</p>
          <div className="intro__text" data-reveal="">
            <h2 id="quien-title">Nil Blanch</h2>
            <p className="lead">Soy Nil Blanch. Diseño y desarrollo webs y aplicaciones a medida, con identidad propia, seguridad y control sobre tus datos.</p>
            <div id="manifiesto" className="manifesto">
              <p className="label">Enfoque · una postura personal</p>
              <p>{MANIFESTO}</p>
            </div>
          </div>
          <span className="anchor intro__a1" data-thread="" />
          <span className="anchor intro__a2" data-thread="" />
          <figure className="intro__photo torn" data-reveal="">
            <img src={`${A}/intro/i04-mesa-monitor.webp`} width={1536} height={1024} alt="Mesa baja sobre tatami con teclado, monitor apagado y piedra de tinta" loading="lazy" decoding="async" />
          </figure>
          <img className="intro__suzuri" src={`${A}/intro/i03-suzuri-pincel.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </section>

        {/* ── III · La senda (principios) ───────────── */}
        <section className="scene scene--path" id="enfoque" data-scene="path" data-steps={steps} data-key-at="0.66" data-tone="ink" style={{ "--steps": steps } as CSSProperties} aria-labelledby="enfoque-title">
          <div className="stage">
            <img className="cover bg-path" src={`${A}/filosofia/p01-senda-torii.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover mist" src={`${A}/filosofia/p04-niebla-bosque.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover rays" src={`${A}/filosofia/p07-rayos-luz.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover bamboo bamboo--mid bamboo--l" src={`${A}/filosofia/p02-bambu-medio.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover bamboo bamboo--mid bamboo--r" src={`${A}/filosofia/p02-bambu-medio.webp`} alt="" loading="lazy" decoding="async" />
            <span className="anchor anchor--vp" data-thread="" />
            <h2 id="enfoque-title" className="path__title">La senda<small>Cuatro principios, cuatro puertas.</small></h2>
            <ol className="gates">
              {PRINCIPLES.map(([title, text], i) => (
                <li className="gate" key={title} style={{ "--i": i } as CSSProperties}>
                  <img className="gate__torii" src={`${A}/filosofia/p05-torii-frontal.webp`} alt="" loading="lazy" decoding="async" />
                  <div className="gate__text"><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <img className="kitsune" src={`${A}/guardianes/k01-kitsune-piedra.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover bamboo bamboo--near bamboo--l" src={`${A}/filosofia/p03-bambu-cercano.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover bamboo bamboo--near bamboo--r" src={`${A}/filosofia/p03-bambu-cercano.webp`} alt="" loading="lazy" decoding="async" />
            <div className="path__exit" />
          </div>
        </section>

        {/* ── IV · Mil años después ──────────────────── */}
        <section className="scene scene--shift" data-scene="shift" data-stops="0.62" data-tone="night" aria-label="Transición: el mismo valle, mil años después">
          <div className="stage">
            <div className="plate" data-pan>
              <div className="layer"><img className="sky" src={`${A}/hero/h01-cielo.webp`} alt="" loading="lazy" /></div>
              <div className="layer"><img className="sun" src={`${A}/hero/h02-sol.webp`} alt="" loading="lazy" /></div>
              <div className="layer mult"><img className="wide" style={{ "--oy": "-26%" } as CSSProperties} src={`${A}/hero/h04-cordillera-lejana.webp`} alt="" loading="lazy" /></div>
              <div className="layer"><img className="full" src={`${A}/hero/h05-cordillera-media.webp`} alt="" loading="lazy" /></div>
              <div className="layer"><img className="full" style={{ "--oy": "18%" } as CSSProperties} src={`${A}/hero/h06-valle-cercano.webp`} alt="" loading="lazy" /></div>
            </div>
            <div className="dusk" />
            <div className="plate plate--city" data-pan>
              <div className="layer"><img className="sky" src={`${A}/transicion/t01-cielo-noche.webp`} alt="" loading="lazy" /></div>
              <div className="layer layer--screen"><img className="sun led" src={`${A}/transicion/t02-disco-led.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": -2 } as CSSProperties}><img className="full" style={{ "--oy": "-6%" } as CSSProperties} src={`${A}/transicion/t03-megaestructuras-lejanas.webp`} alt="" loading="lazy" /></div>
              <div className="layer mist" style={{ "--y": -3 } as CSSProperties}><img className="full" src={`${A}/transicion/t09-smog-neon.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 3 } as CSSProperties}><img className="full" style={{ "--oy": "-6%" } as CSSProperties} src={`${A}/transicion/t04-ciudad-media.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 6 } as CSSProperties}><img className="full" style={{ "--oy": "11%" } as CSSProperties} src={`${A}/transicion/t05-ciudad-cercana.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 6 } as CSSProperties}>
                <img className="gate-slot" src={`${A}/transicion/t06-puerta-hormigon.webp`} alt="" loading="lazy" />
                <span className="anchor" style={{ left: "23.2%", top: "70.5%" }} data-thread="light" />
              </div>
              <div className="layer layer--corner" style={{ "--y": -10, "--s": 0.2 } as CSSProperties}><img className="branch" src={`${A}/transicion/t07-cables-primer-plano.webp`} alt="" loading="lazy" /></div>
            </div>
            <p className="shift__caption"><span aria-hidden="true" translate="no" className="vert">千年後</span>El mismo lugar,<br />mil años después.</p>
          </div>
        </section>

        {/* ── V · El callejón (proyectos) ─────────────── */}
        <section className="scene scene--alley" id="proyectos" data-scene="alley" data-steps={signs.length} data-key-at="0.68" data-lead="0" data-tone="night" style={{ "--steps": signs.length } as CSSProperties} aria-labelledby="proyectos-title">
          <div className="stage">
            <img className="cover bg-alley" src={`${A}/proyectos/j01-callejon.webp`} alt="" loading="lazy" decoding="async" />
            <span className="anchor anchor--vp" data-thread="light" />
            <div className="alley__head">
              <h2 id="proyectos-title">En qué trabajo</h2>
              <p>Mi foco está en desarrollar proyectos propios, desde la idea hasta el producto. También estoy abierto a colaboraciones y a asumir proyectos externos cuando encajan.</p>
            </div>
            {signs.map((sg, i) => (
              <article className={`sign${i === 0 ? " sign--main" : ""}`} key={sg.key} style={{ "--i": i, "--side": i % 2 ? 1 : -1 } as CSSProperties}>
                <div className="sign__media"><img src={sg.art} alt="" loading="lazy" decoding="async" /></div>
                {sg.kicker && <p className="sign__status">{sg.kicker}</p>}
                <h3>{sg.title}</h3>
                {sg.text && <p className="sign__desc">{sg.text}</p>}
                {sg.groups && sg.groups.map((g) => (
                  <div className="sign__group" key={g.name}>
                    <p>{g.name}</p>
                    <ul className="sign__list">
                      {g.items.map((l) => <li key={l.label}>{l.href ? <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a> : l.label}</li>)}
                    </ul>
                  </div>
                ))}
                {sg.tags && sg.tags.length > 0 && <ul className="tags">{sg.tags.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>}
                {sg.link && (sg.link.external
                  ? <a className="sign__link" href={sg.link.href} target="_blank" rel="noreferrer">{sg.link.label} ↗</a>
                  : <Link className="sign__link" href={sg.link.href}>{sg.link.label} →</Link>)}
              </article>
            ))}
            <img className="cover alley__frame" src={`${A}/proyectos/j02-callejon-marco.webp`} alt="" loading="lazy" decoding="async" />
            <div className="rain rain--near" aria-hidden="true" />
          </div>
        </section>

        {/* ── Estación (qué hago) ─────────────────────── */}
        <section className="station" id="hago" data-tone="night" aria-labelledby="hago-title">
          <img className="cover station__bg" src={`${A}/proyectos/j03-vapor.webp`} alt="" loading="lazy" decoding="async" />
          <span className="anchor anchor--margin" data-thread="light" />
          <div className="board" data-reveal="">
            <div className="board__head">
              <span className="board__kanji" aria-hidden="true" translate="no">案内</span>
              <h2 id="hago-title">Qué hago</h2>
            </div>
            <ol className="board__rows">
              {allServices.map((sv) => (
                <li key={sv.id}>
                  <span className="board__line">{sv.title}</span>
                  <span className="board__desc">{firstSentence(sv.description)}</span>
                </li>
              ))}
            </ol>
            <p className="board__note">Principalmente dedico mi tiempo a mis propios proyectos, pero estoy abierto a colaborar.</p>
          </div>
        </section>

        {/* ── Escritorio (últimas ideas) ─────────────── */}
        <section className="desk" id="ideas" data-tone="night" aria-labelledby="ideas-title">
          <img className="cover desk__bg" src={`${A}/proyectos/j09-tema-escritura.webp`} alt="" loading="lazy" decoding="async" />
          <span className="anchor anchor--margin" data-thread="light" />
          <div className="desk__head" data-reveal="">
            <h2 id="ideas-title">Últimas ideas</h2>
            <Link className="more" href="/blog">Abrir el blog →</Link>
          </div>
          <div className="notes" data-reveal="">
            {ideas.map((p, i) => (
              <Link className="note" key={p.id} href={`/blog/${p.slug}`} style={{ "--r": `${[-2.4, 1.6, -0.8][i] ?? 0}deg` } as CSSProperties}>
                <span className="note__meta">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{firstSentence(p.description)}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── VI · La azotea (formación → contacto) ──── */}
        <section className="scene scene--roof" id="contacto" data-scene="roof" data-stops="0,1" data-tone="night" aria-labelledby="contacto-title">
          <div className="stage">
            <div className="roof">
              <img className="roof__bg" src={`${A}/contacto/c01-azotea.webp`} alt="" loading="lazy" decoding="async" />
              <div className="roof__sunclip"><img className="roof__sun" src={`${A}/hero/h02-sol.webp`} alt="" loading="lazy" /></div>
            </div>
            <div className="ema-rack" aria-labelledby="formacion-title" id="formacion">
              <h2 id="formacion-title">Formación</h2>
              <div className="ema-rack__bar" aria-hidden="true" />
              <ul className="ema">
                {certifications.map((c, i) => (
                  <li className="ema__tablet" key={c.id} style={{ "--r": `${[-3, 2, -1.5, 2.5][i % 4]}deg`, "--d": `${i * -1.3}s` } as CSSProperties}>
                    <span className="ema__issuer">{c.issuer || "Formación"}</span>
                    <span className="ema__name">{c.name}</span>
                    <span className="ema__date">{c.date}</span>
                  </li>
                ))}
              </ul>
              <Link className="more" href="/certifications">Ver toda la formación →</Link>
            </div>
            <img className="roof__kitsune" src={`${A}/guardianes/k02-kitsune-neon.webp`} alt="" loading="lazy" decoding="async" />
            <img className="roof__parapet" src={`${A}/contacto/c02-parapeto.webp`} alt="" loading="lazy" decoding="async" />
            <div className="rain rain--near rain--soft" aria-hidden="true" />
            <div className="terminal">
              <div className="terminal__port" aria-hidden="true">
                <span className="anchor" data-thread="light" />
                <img src={`${A}/contacto/c03-puerto-red.webp`} alt="" loading="lazy" decoding="async" />
              </div>
              <h2 id="contacto-title">¿Hablamos?</h2>
              <dl>
                {SOCIAL.map(([k, label, href]) => (
                  <div key={k}><dt>{k}</dt><dd><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{label}</a></dd></div>
                ))}
              </dl>
              <p className="terminal__cursor" aria-hidden="true">_</p>
            </div>
            <footer className="roof__foot">
              <span className="hanko hanko--sm" aria-hidden="true" />
              <span>© {new Date().getFullYear()} Nil Blanch</span>
              <nav aria-label="Enlaces del pie">
                <Link href="/blog">Blog</Link>
                <Link href="/certifications">Formación</Link>
                <a href="/rss.xml">RSS</a>
                <a href="https://github.com/SoyNashi" target="_blank" rel="noreferrer">GitHub</a>
              </nav>
            </footer>
          </div>
        </section>
      </main>

      <HomeEngine />
    </div>
  );
}

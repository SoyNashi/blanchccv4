import Link from "next/link";
import type { CSSProperties } from "react";
import HomeEngine from "./home-engine";
import SiteNav from "./site-nav";
import SiteFooter from "./site-footer";
import type { Certification, Post, Project, SecondaryProject, Service } from "./types";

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
const SECURITY_SERVICE: Service = {
  id: "security",
  title: "Seguridad y privacidad digital",
  description:
    "Revisión de buenas prácticas para aplicaciones y webs: control de accesos, protección de datos, configuración segura, actualizaciones y reducción de superficies de exposición. Un enfoque práctico, sin vender auditorías ni certificaciones que no correspondan.",
  tags: ["Seguridad web", "Privacidad", "Control de accesos", "Hardening básico"],
  order: 5,
};
const PROJECT_URLS: Record<string, string> = {
  "2": "https://bastetproject.com",
  "1": "https://blau360.com",
  bitzeta: "https://bitzeta.xyz",
};
const PROJECT_POSTS: Record<string, string[]> = { ghostnet: ["13", "9", "10"], "2": ["7", "10"], "1": ["2", "6"] };
const PROJECT_MEDIA: Record<string, { src: string; logo?: string; fit?: "cover" | "logo" }> = {
  ghostnet: { src: `${A}/proyectos/j04-ghostnet.webp`, logo: `${A}/proyectos/logo-ghostnet.webp` },
  "2": { src: `${A}/proyectos/real-bastet.webp` },
  "1": { src: `${A}/proyectos/real-blau360.webp` },
  bitzeta: { src: `${A}/proyectos/j08-tema-senal.webp`, logo: `${A}/proyectos/logo-bitzeta.webp` },
};
const SOCIAL = [
  ["correo", "nil@blanch.cc", "mailto:nil@blanch.cc"],
  ["linkedin", "in/nilblanch", "https://linkedin.com/in/nilblanch"],
  ["github", "nilblanch", "https://github.com/nilblanch"],
  ["reddit", "u/nilblanch", "https://reddit.com/u/nilblanch"],
];

const dateShort = (d: string) =>
  new Date(d).toLocaleDateString("es-ES", { month: "short", year: "numeric" });

type Props = {
  projects: Project[];
  services: Service[];
  certifications: Certification[];
  secondaryProjects: Record<string, SecondaryProject[]>;
  posts: Post[];
};

export default function BlanchHome({ projects, services, certifications, secondaryProjects, posts }: Props) {
  const published = posts.filter((p) => p.published);
  const latest = published.slice(0, 3);
  const postById = (id: string) => published.find((p) => p.id === id);
  const allServices = [...services, SECURITY_SERVICE];
  const steps = PRINCIPLES.length;

  return (
    <div className="bl" data-page="home">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav />
      <svg className="thread" aria-hidden="true"><path className="thread__ink" /><path className="thread__light" /></svg>
      <canvas className="particles" aria-hidden="true" />

      <main id="contenido">
        {/* ── I · Amanecer ───────────────────────────── */}
        <section className="scene scene--hero" id="inicio" data-scene="hero" data-tone="ink" aria-labelledby="hero-title">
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
              <p className="vert hero__kanji" aria-hidden="true">夜明け</p>
              <h1 id="hero-title" className="wordmark">Blanch<span>.cc</span></h1>
              <span className="brush" aria-hidden="true"><span className="anchor anchor--brush" data-thread="" /></span>
              <p className="hero__line">Nil Blanch · Webs con identidad. Tus datos, bajo tu control.</p>
              <p className="hero__links"><a href="#proyectos">Ver proyectos</a><a href="#contacto">Hablemos</a></p>
            </div>
            <p className="hero__scroll" aria-hidden="true">Desciende</p>
          </div>
        </section>

        {/* ── II · Quién ─────────────────────────────── */}
        <section className="intro" id="quien" data-tone="ink" aria-labelledby="quien-title">
          <img className="intro__torn" src={`${A}/global/tx05-borde-rasgado.webp`} alt="" aria-hidden="true" />
          <div className="intro__room" aria-hidden="true">
            <img className="cover" src={`${A}/intro/i01-estancia-shoji.webp`} alt="" loading="lazy" decoding="async" />
            <img className="cover intro__shadows" src={`${A}/intro/i02-sombras-shoji.webp`} alt="" loading="lazy" decoding="async" />
          </div>
          <p className="intro__kanji" aria-hidden="true">縁</p>
          <div className="intro__text" data-reveal="">
            <h2 id="quien-title">Nil Blanch</h2>
            <p className="lead">Soy Nil Blanch. Diseño y desarrollo webs y aplicaciones a medida, con identidad propia, seguridad y control sobre tus datos.</p>
            <div id="manifiesto" className="manifesto">
              <p className="label">Enfoque · una postura personal</p>
              <p>{MANIFESTO}</p>
            </div>
          </div>
          <div className="intro__cable" aria-hidden="true">
            <span className="anchor" data-thread="" />
            <img src={`${A}/intro/i05-cable-tatami.webp`} alt="" loading="lazy" decoding="async" />
            <span className="anchor anchor--bottom" data-thread="" />
          </div>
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
        <section className="scene scene--shift" data-scene="shift" data-keys="0,0.62,1" data-tone="night" aria-label="Transición: el mismo valle, mil años después">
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
              <div className="layer" style={{ "--y": -2 } as CSSProperties}><img className="full" style={{ "--oy": "-9%" } as CSSProperties} src={`${A}/transicion/t03-megaestructuras-lejanas.webp`} alt="" loading="lazy" /></div>
              <div className="layer mist" style={{ "--y": -3 } as CSSProperties}><img className="full" src={`${A}/transicion/t09-smog-neon.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 3 } as CSSProperties}><img className="full" style={{ "--oy": "-10%" } as CSSProperties} src={`${A}/transicion/t04-ciudad-media.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 6 } as CSSProperties}><img className="full" style={{ "--oy": "11%" } as CSSProperties} src={`${A}/transicion/t05-ciudad-cercana.webp`} alt="" loading="lazy" /></div>
              <div className="layer" style={{ "--y": 6 } as CSSProperties}>
                <img className="gate-slot" src={`${A}/transicion/t06-puerta-hormigon.webp`} alt="" loading="lazy" />
                <span className="anchor" style={{ left: "23.2%", top: "70.5%" }} data-thread="light" />
              </div>
              <div className="layer layer--corner" style={{ "--y": -10, "--s": 0.2 } as CSSProperties}><img className="branch" src={`${A}/transicion/t07-cables-primer-plano.webp`} alt="" loading="lazy" /></div>
            </div>
            <p className="shift__caption"><span aria-hidden="true" className="vert">千年後</span>El mismo lugar,<br />mil años después.</p>
          </div>
        </section>

        {/* ── V · El callejón (proyectos) ─────────────── */}
        <section className="scene scene--alley" id="proyectos" data-scene="alley" data-steps={projects.length} data-key-at="0.6" data-tone="night" style={{ "--steps": projects.length } as CSSProperties} aria-labelledby="proyectos-title">
          <div className="stage">
            <img className="cover bg-alley" src={`${A}/proyectos/j01-callejon.webp`} alt="" loading="lazy" decoding="async" />
            <div className="rain rain--far" aria-hidden="true" />
            <img className="lantern lantern--a" src={`${A}/proyectos/j11-linternas-1.webp`} alt="" loading="lazy" decoding="async" />
            <img className="lantern lantern--b" src={`${A}/proyectos/j11-linternas-2.webp`} alt="" loading="lazy" decoding="async" />
            <img className="lantern lantern--c" src={`${A}/proyectos/j11-linternas-3.webp`} alt="" loading="lazy" decoding="async" />
            <span className="anchor anchor--vp" data-thread="light" />
            <div className="alley__head">
              <h2 id="proyectos-title">En qué trabajo</h2>
              <p>Mi foco está en desarrollar proyectos propios, desde la idea hasta el producto. También estoy abierto a colaboraciones y a asumir proyectos externos cuando encajan.</p>
            </div>
            {projects.map((project, i) => {
              const media = PROJECT_MEDIA[project.id] || (project.image ? { src: project.image } : undefined);
              const url = PROJECT_URLS[project.id];
              const tags = project.tags || project.tech?.map((t) => t.value) || [];
              const related = (PROJECT_POSTS[project.id] || project.relatedPostIds || []).map(postById).filter((p): p is Post => Boolean(p)).slice(0, 2);
              return (
                <article className={`sign${i === 0 ? " sign--main" : ""}`} key={project.id} style={{ "--i": i, "--side": i % 2 ? 1 : -1 } as CSSProperties}>
                  {media && (
                    <div className={`sign__media${media.logo ? " sign__media--logo" : ""}`}>
                      <img src={media.src} alt={media.logo ? "" : `Captura de ${project.title}`} loading="lazy" decoding="async" />
                      {media.logo && <img className="sign__logo" src={media.logo} alt={`Logotipo de ${project.title}`} loading="lazy" decoding="async" />}
                    </div>
                  )}
                  {project.status && <p className="sign__status">{project.status}</p>}
                  <h3>{project.title}</h3>
                  <p className="sign__desc">{project.description}</p>
                  {tags.length > 0 && <ul className="tags">{tags.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>}
                  <div className="sign__links">
                    {url && <a href={url} target="_blank" rel="noreferrer">Visitar sitio ↗</a>}
                    {related.map((p) => <Link key={p.id} href={`/blog/${p.slug}`}>{p.title}</Link>)}
                  </div>
                </article>
              );
            })}
            <img className="cover alley__frame" src={`${A}/proyectos/j02-callejon-marco.webp`} alt="" loading="lazy" decoding="async" />
            <div className="rain rain--near" aria-hidden="true" />
          </div>
        </section>

        {/* ── Archivo (otros proyectos) ───────────────── */}
        {Object.keys(secondaryProjects).length > 0 && (
          <section className="district district--archive" id="otros-proyectos" data-tone="night" aria-labelledby="archivo-title">
            <img className="district__bg" src={`${A}/proyectos/j03-vapor.webp`} alt="" loading="lazy" decoding="async" />
            <span className="anchor anchor--right" data-thread="light" />
          <div className="district__inner" data-reveal="">
              <p className="label">Archivo · más trabajos</p>
              <h2 id="archivo-title">Otros proyectos</h2>
              <div className="archive">
                {Object.entries(secondaryProjects).map(([category, items]) => (
                  <details className="fold" key={category}>
                    <summary><span>{category}</span><span className="fold__count">{items.length} proyectos</span></summary>
                    <div className="archive__list">
                      {items.map((item) => (
                        <article className="archive__item" key={item.id + item.name}>
                          <h3>{item.name}</h3>
                          {item.description && <p>{item.description}</p>}
                          {item.details && <p className="muted">{item.details}</p>}
                          {item.tech && item.tech.length > 0 && <ul className="tags">{item.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
                          <div className="archive__links">
                            {item.link && <a href={item.link} target="_blank" rel="noreferrer">Visitar ↗</a>}
                            {(item.relatedPostIds || []).map((id) => {
                              const p = postById(id);
                              return p ? <Link key={id} href={`/blog/${p.slug}`}>Leer: {p.title}</Link> : null;
                            })}
                          </div>
                        </article>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Qué hago ───────────────────────────────── */}
        <section className="district district--services" id="hago" data-tone="night" aria-labelledby="hago-title">
          <img className="district__bg" src={`${A}/proyectos/j05-tema-redes.webp`} alt="" loading="lazy" decoding="async" />
          <span className="anchor anchor--right" data-thread="light" />
          <div className="district__inner" data-reveal="">
            <p className="label">Servicios · lo que puedo construir</p>
            <h2 id="hago-title">Qué hago</h2>
            <p className="district__intro">Principalmente dedico mi tiempo a mis propios proyectos. Aun así, estoy abierto a colaborar y a desarrollar soluciones para otras personas o equipos. Me muevo sobre todo entre desarrollo web, aplicaciones, automatización, infraestructura y buenas prácticas de seguridad.</p>
            <div className="folds">
              {allServices.map((s, i) => (
                <details className="fold" key={s.id} open={i === 0}>
                  <summary><span>{s.title}</span><span className="fold__icon" aria-hidden="true" /></summary>
                  <div className="fold__body">
                    <p>{s.description}</p>
                    {s.tags && <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Formación ──────────────────────────────── */}
        <section className="district district--training" id="formacion" data-tone="night" aria-labelledby="formacion-title">
          <img className="district__bg" src={`${A}/proyectos/j06-tema-seguridad.webp`} alt="" loading="lazy" decoding="async" />
          <span className="anchor anchor--left" data-thread="light" />
          <div className="district__inner" data-reveal="">
            <p className="label">Aprendizaje</p>
            <h2 id="formacion-title">Formación</h2>
            <ul className="certs">
              {certifications.map((c) => (
                <li key={c.id}><span className="hanko-mini" aria-hidden="true" /><b>{c.issuer || "Formación"}</b><span className="certs__name">{c.name}</span><span className="certs__date">{c.date}</span></li>
              ))}
            </ul>
            <Link className="more" href="/certifications">Ver todas las certificaciones →</Link>
          </div>
        </section>

        {/* ── Últimas ideas (blog) ───────────────────── */}
        <section className="district district--ideas" id="ideas" data-tone="night" aria-labelledby="ideas-title">
          <img className="district__bg" src={`${A}/proyectos/j09-tema-escritura.webp`} alt="" loading="lazy" decoding="async" />
          <span className="anchor anchor--right" data-thread="light" />
          <div className="district__inner" data-reveal="">
            <p className="label">Blog</p>
            <h2 id="ideas-title">Últimas ideas</h2>
            <div className="ideas">
              {latest.map((p) => (
                <Link className="idea" key={p.id} href={`/blog/${p.slug}`}>
                  <span className="idea__meta">{dateShort(p.createdAt)} · {p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </Link>
              ))}
            </div>
            <Link className="more" href="/blog">Ver todo el blog →</Link>
          </div>
        </section>

        {/* ── VI · La azotea (contacto) ──────────────── */}
        <section className="scene scene--roof" id="contacto" data-scene="roof" data-keys="0,1" data-tone="night" aria-labelledby="contacto-title">
          <div className="stage">
            <div className="roof">
              <img className="roof__bg" src={`${A}/contacto/c01-azotea.webp`} alt="" loading="lazy" decoding="async" />
              <div className="roof__sunclip"><img className="roof__sun" src={`${A}/hero/h02-sol.webp`} alt="" loading="lazy" /></div>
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
          </div>
        </section>
      </main>

      <SiteFooter />
      <HomeEngine />
    </div>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import posts from "@/data/posts";
import SiteNav from "@/components/blanch/site-nav";
import Pic from "@/components/blanch/pic";
import SiteFooter from "@/components/blanch/site-footer";

type Post = (typeof posts)[number];
const WORDS = ["privacidad", "redes libres", "internet", "software propio"];
const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString("es-ES", o);

export default function BlogPage() {
  const published = useMemo(
    () => posts.filter((p) => p.published).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [],
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [page, setPage] = useState(1);
  const [showIndex, setShowIndex] = useState(false);
  const [word, setWord] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const listRef = useRef<HTMLElement>(null);

  // Palabra rotativa del titular (igual que antes, respetando movimiento reducido)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap = 0;
    const cycle = window.setInterval(() => {
      if (document.hidden) return;
      setSwapping(true);
      swap = window.setTimeout(() => { setWord((w) => (w + 1) % WORDS.length); setSwapping(false); }, 500);
    }, 3600);
    return () => { window.clearInterval(cycle); window.clearTimeout(swap); };
  }, []);

  const categories = Array.from(new Set(published.map((p) => p.category))).filter(Boolean);
  const keywords = Array.from(new Set<string>(published.flatMap((p) => p.keywords || []))).sort();
  const latest = published[0];
  const seriesMap = new Map<string, Post[]>();
  published.forEach((p) => {
    if (p.series) {
      if (!seriesMap.has(p.series)) seriesMap.set(p.series, []);
      seriesMap.get(p.series)!.push(p);
    }
  });
  seriesMap.forEach((v) => v.sort((a, b) => (a.seriesOrder || 0) - (b.seriesOrder || 0)));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = published
      .filter((p) => p.id !== latest?.id)
      .filter((p) => (category === "all" || p.category === category) && (!q || (p.title + " " + p.description + " " + (p.keywords || []).join(" ")).toLowerCase().includes(q)));
    const [field, order] = sort.split("-");
    list.sort((a, b) => {
      const n = field === "date" ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : field === "title" ? a.title.localeCompare(b.title)
        : (a.readingTime || 0) - (b.readingTime || 0);
      return order === "desc" ? -n : n;
    });
    return list;
  }, [query, category, sort, published, latest?.id]);

  useEffect(() => setPage(1), [query, category, sort]);
  const perPage = 12;
  const totalPages = Math.ceil(filtered.length / perPage);
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const goTo = (n: number) => { setPage(n); listRef.current?.scrollIntoView({ block: "start" }); };

  return (
    <div className="page bl" data-page="blog">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav tone="night" />
      <main id="contenido">
        <header className="page-head">
          <Pic className="page-head__bg" src="/assets/proyectos/j09-tema-escritura.webp" alt="" priority />
          <div className="page-head__inner">
            <p className="label">Blog · ideas y artículos</p>
            <h1>Opinión sobre <em className={swapping ? "is-swapping" : ""}>{WORDS[word]}</em></h1>
            <div className="page-head__sub">
              <p>Artículos sobre internet, redes descentralizadas y la libertad de usar tecnología sin pagar con tus datos. Escritos para que cualquiera los entienda.</p>
              <span className="page-head__count">{published.length} artículos</span>
            </div>
          </div>
        </header>

        {latest && (
          <div className="wrap">
            <Link href={`/blog/${latest.slug}`} className="feature">
              <span className="feature__meta">
                <span>Última entrada · {latest.category}</span>
                <span>{fmt(latest.createdAt, { day: "2-digit", month: "long", year: "numeric" })} · {latest.readingTime || 1} min</span>
              </span>
              <h2>{latest.title}</h2>
              <p>{latest.description}</p>
              <span className="feature__go">Leer la última entrada →</span>
            </Link>
          </div>
        )}

        {seriesMap.size > 0 && (
          <section className="series-index" aria-label="Series">
            <p className="label">Series · lecturas conectadas</p>
            {Array.from(seriesMap.entries()).map(([name, items]) => (
              <article key={name}>
                <h3>{name}</h3>
                {items.map((p) => <Link key={p.id} href={`/blog/${p.slug}`}>{p.seriesPartTitle || `Parte ${p.seriesOrder}`} →</Link>)}
              </article>
            ))}
          </section>
        )}

        <section className="wrap list" ref={listRef} aria-label="Archivo de artículos">
          <div className="archive-controls">
            <div className="chips" role="group" aria-label="Categorías">
              {["all", ...categories].map((c) => (
                <button className="chip" type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c === "all" ? "Todas" : c}
                </button>
              ))}
            </div>
            <label className="field">Buscar en el archivo
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Palabras, temas, ideas…" />
            </label>
            <label className="field">Ordenar
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="date-desc">Más recientes</option>
                <option value="date-asc">Más antiguos</option>
                <option value="title-asc">Título A–Z</option>
                <option value="readingTime-asc">Lectura más corta</option>
              </select>
            </label>
          </div>
          <div className="archive-tools">
            <button type="button" aria-expanded={showIndex} onClick={() => setShowIndex(!showIndex)}>{showIndex ? "Ocultar índice −" : "Índice de temas +"}</button>
            <span aria-live="polite">{filtered.length} resultados</span>
          </div>
          {showIndex && (
            <div className="keywords">
              {keywords.map((k) => <button type="button" key={k} onClick={() => setQuery(k)}>#{k}</button>)}
            </div>
          )}
          <div>
            {visible.map((p, i) => (
              <Link className="post-row" key={p.id} href={`/blog/${p.slug}`}>
                <span className="post-row__meta">{String((page - 1) * perPage + i + 1).padStart(2, "0")} · {fmt(p.createdAt, { month: "short", year: "numeric" })} · {p.readingTime || 1} min</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {(p.keywords || []).length > 0 && <small>{(p.keywords || []).slice(0, 4).map((k) => "#" + k).join(" · ")}</small>}
                </div>
                <b aria-hidden="true">→</b>
              </Link>
            ))}
          </div>
          {!visible.length && <p className="none">No hay artículos que coincidan con la búsqueda.</p>}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Paginación">
              <button type="button" disabled={page === 1} onClick={() => goTo(page - 1)}>← Anterior</button>
              <span>{page} / {totalPages}</span>
              <button type="button" disabled={page === totalPages} onClick={() => goTo(page + 1)}>Siguiente →</button>
            </nav>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

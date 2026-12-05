"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["/#quien", "Quién"],
  ["/#enfoque", "Enfoque"],
  ["/#proyectos", "Proyectos"],
  ["/#hago", "Qué hago"],
  ["/plantillas", "Plantillas"],
  ["/blog", "Blog"],
  ["/#contacto", "Contacto"],
];

/** Navegación común. En la home el tono (tinta / noche) lo decide el motor de scroll;
 *  en el resto de páginas se fija con `tone`. */
export default function SiteNav({ tone }: { tone?: "ink" | "night" }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => document.body.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${open ? " nav--open" : ""}`} data-tone={tone} aria-label="Navegación principal">
      <Link className="nav__mark" href="/" aria-label="Blanch.cc, inicio" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="11" r="8" /><rect x="15" y="19" width="2" height="12" /></svg>
        <span translate="no">Blanch.cc</span>
      </Link>
      <button className="nav__toggle" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        <span>{open ? "Cerrar" : "Menú"}</span><i aria-hidden="true" />
      </button>
      <nav id="nav-links" className="nav__links">
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <p className="footer__name">Blanch.cc</p>
      <p className="footer__text">Desarrollo páginas web y aplicaciones a medida. Diseño brutalista, software propio y tecnología que puedes entender, alojar y controlar.</p>
      <nav aria-label="Enlaces del pie">
        <ul>
          <li><Link href="/">Inicio</Link></li>
          <li><Link href="/plantillas">Plantillas web</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/certifications">Formación</Link></li>
          <li><a href="/rss.xml">RSS</a></li>
          <li><a href="https://github.com/SoyNashi" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href="mailto:nil@blanch.cc">Contacto</a></li>
        </ul>
      </nav>
      <p className="footer__year">© {new Date().getFullYear()} Nil Blanch · Hecho con criterio. Sin cajas negras.</p>
    </footer>
  );
}

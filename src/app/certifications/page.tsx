import Link from "next/link";
import type { Metadata } from "next";
import certifications from "@/data/certifications.json";
import SiteNav from "@/components/blanch/site-nav";
import Pic from "@/components/blanch/pic";
import SiteFooter from "@/components/blanch/site-footer";

export const metadata: Metadata = {
  title: "Certificaciones",
  description: "Formación y certificaciones técnicas de Nil Blanch: desarrollo web, cloud, redes y seguridad.",
  openGraph: { title: "Certificaciones · Nil Blanch", url: "https://blanch.cc/certifications", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  alternates: { canonical: "https://blanch.cc/certifications" },
};

export default function CertificationsPage() {
  const items = [...certifications].sort((a, b) => a.order - b.order);
  return (
    <div className="page bl" data-page="certifications">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav tone="night" />
      <main id="contenido">
        <header className="page-head">
          <Pic className="page-head__bg" src="/assets/proyectos/j06-tema-seguridad.webp" alt="" priority />
          <div className="page-head__inner">
            <p className="label">Archivo · formación y aprendizaje</p>
            <h1>Seguir <em>aprendiendo.</em></h1>
            <div className="page-head__sub">
              <p>Formación técnica y aprendizaje continuo. La base para seguir construyendo, cuestionando y mejorando cada proyecto.</p>
              <span className="page-head__count">{items.length} registros</span>
            </div>
          </div>
        </header>
        <section className="wrap" aria-label="Credenciales">
          <div className="cert-grid">
            {items.map((cert) => (
              <article className="cert" key={cert.id}>
                <div className="cert__icon">
                  <img src={cert.badge && /^https?:|^\//.test(cert.badge) ? cert.badge : `/certifications/${cert.icon}.svg`} alt="" width={64} height={64} />
                </div>
                <span>{cert.issuer || "Formación"}</span>
                <h2>{cert.name}</h2>
                <p>{cert.date}{cert.credentialId ? ` · ${cert.credentialId}` : ""}</p>
              </article>
            ))}
          </div>
          <Link href="/" className="more">← Volver al inicio</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

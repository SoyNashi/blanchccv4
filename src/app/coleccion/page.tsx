import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import SiteNav from "@/components/blanch/site-nav";
import SiteFooter from "@/components/blanch/site-footer";
import Pic from "@/components/blanch/pic";
import TemplateMock from "@/components/coleccion/template-mock";
import { SITE, sellerLd, annualPerMonth, annualSaving, contactHref, faq, money, pricing, savingPct, steps, templates } from "@/lib/templates";

const URL = `${SITE}/coleccion`;
const TITLE = `Diseños web de autor en alquiler desde ${money(annualPerMonth)} €/mes`;
const DESCRIPTION = `Webs de diseño propio adaptadas a tu marca por ${money(pricing.monthly.price)} €/mes, con hosting, SSL y mantenimiento incluidos. Plan anual con 2 meses gratis.`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Blanch.cc` },
  description: DESCRIPTION,
  keywords: ["alquiler de páginas web", "web por cuota mensual", "plantillas web", "web con hosting incluido", "web para pymes", "web para autónomos", "diseño web de autor", ...templates.flatMap((t) => t.keywords?.slice(0, 1) ?? [])],
  alternates: { canonical: URL },
  openGraph: {
    type: "website", locale: "es_ES", url: URL, siteName: "Blanch.cc",
    title: `Colección · diseños web de autor en alquiler`,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Blanch.cc · colección de diseños web en alquiler" }],
  },
  twitter: { card: "summary_large_image", title: "Colección · diseños web de autor en alquiler", description: DESCRIPTION, images: ["/og.jpg"] },
};

export default function ColeccionPage() {
  const seller = { "@type": "Person", "@id": `${SITE}/#nil`, name: "Nil Blanch", url: SITE, email: pricing.contact };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": `${URL}#page`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: "es-ES",
        isPartOf: { "@type": "WebSite", "@id": `${SITE}/#web`, name: "Blanch.cc", url: SITE },
        breadcrumb: { "@id": `${URL}#breadcrumb` }, mainEntity: { "@id": `${URL}#list` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
          { "@type": "ListItem", position: 2, name: "Colección", item: URL },
        ],
      },
      {
        "@type": "ItemList", "@id": `${URL}#list`, name: "Colección de diseños web en alquiler", numberOfItems: templates.length,
        itemListElement: templates.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: `${URL}/${t.slug}`, name: `Diseño web ${t.name}` })),
      },
      {
        "@type": "Service", "@id": `${URL}#service`, name: "Alquiler de diseños web de autor con hosting y mantenimiento",
        serviceType: "Diseño web por suscripción", provider: seller, broker: sellerLd, areaServed: { "@type": "Country", name: "España" }, url: URL,
        offers: [
          { "@type": "Offer", seller: sellerLd, name: "Plan mensual", price: pricing.monthly.price, priceCurrency: pricing.currency,
            priceSpecification: { "@type": "UnitPriceSpecification", price: pricing.monthly.price, priceCurrency: pricing.currency, unitCode: "MON", valueAddedTaxIncluded: false } },
          { "@type": "Offer", seller: sellerLd, name: "Plan anual", price: pricing.annual.price, priceCurrency: pricing.currency,
            priceSpecification: { "@type": "UnitPriceSpecification", price: pricing.annual.price, priceCurrency: pricing.currency, unitCode: "ANN", valueAddedTaxIncluded: false } },
          { "@type": "Offer", seller: sellerLd, name: pricing.setup.label, price: pricing.setup.price, priceCurrency: pricing.currency },
        ],
      },
      {
        "@type": "FAQPage", "@id": `${URL}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="page bl" data-page="coleccion">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav tone="night" />
      <main id="contenido">
        <header className="page-head tpl-head">
          <Pic className="page-head__bg" src="/assets/proyectos/j01-callejon.webp" alt="" priority />
          <div className="page-head__inner">
            <nav className="crumbs" aria-label="Migas de pan"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><span aria-current="page">Colección</span></nav>
            <p className="label">Colección · 作品</p>
            <h1>Diseño de autor, <em>en alquiler.</em></h1>
            <div className="page-head__sub">
              <p>
                Webs que diseño e ilustro como piezas únicas. Eliges una, la convierto a tu marca, tu producto y tus imágenes,
                y la publico en mi infraestructura: tú no tocas nada técnico. Todos los diseños cuestan lo mismo: {money(pricing.monthly.price)} €/mes, o {money(pricing.annual.price)} €/año con dos meses gratis.
              </p>
              <span className="page-head__count">{templates.length} {templates.length === 1 ? "diseño" : "diseños"} · más en camino</span>
            </div>
            <ul className="tpl-head__facts">
              <li><b>{money(pricing.monthly.price)} €</b><span>al mes, sin permanencia</span></li>
              <li><b>−{savingPct} %</b><span>pagando el año</span></li>
              <li><b>5 días</b><span>hasta publicarla</span></li>
            </ul>
          </div>
        </header>

        {/* La colección */}
        <section className="wrap tpl-section" aria-labelledby="catalogo-title">
          <div className="tpl-section__head">
            <h2 id="catalogo-title">Las piezas</h2>
            <p>Cada diseño tiene su demo navegable. Ábrela, haz clic en todo y mírala en el móvil antes de decidir.</p>
          </div>
          <ul className="tpl-grid">
            {templates.map((t, i) => (
              <li key={t.slug}>
                <article className="tpl-card" style={{ "--ac": t.palette.accent } as CSSProperties}>
                  <Link href={`/coleccion/${t.slug}`} className="tpl-card__media" tabIndex={-1} aria-hidden="true">
                    <TemplateMock t={t} priority={i < 2} />
                  </Link>
                  <div className="tpl-card__body">
                    <p className="tpl-card__kanji" aria-hidden="true" translate="no">{t.kanji}</p>
                    <p className="tpl-card__sector">{t.sector} · {t.style}</p>
                    <h3><Link href={`/coleccion/${t.slug}`} translate="no">{t.name}</Link></h3>
                    <p className="tpl-card__desc">{t.tagline}</p>
                    <ul className="tags">{t.idealFor.slice(0, 3).map((x) => <li key={x}>{x}</li>)}</ul>
                    <div className="tpl-card__foot">
                      <p className="tpl-card__price"><b>{money(pricing.monthly.price)} €</b>/mes</p>
                      <div className="tpl-card__actions">
                        {t.previewUrl
                          ? <a href={t.previewUrl} target="_blank" rel="noopener" className="tpl-card__demo">Demo ↗</a>
                          : <span className="tpl-card__demo is-off">Demo pronto</span>}
                        <Link href={`/coleccion/${t.slug}`} className="tpl-card__more">Ver diseño →</Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            ))}
            <li>
              <div className="tpl-soon">
                <span className="tpl-soon__kanji" aria-hidden="true" translate="no">準備中</span>
                <p className="tpl-soon__title">Nuevos diseños en camino</p>
                <p>Estoy preparando nuevas piezas. Si buscas algo para tu sector, escríbeme y lo tengo en cuenta.</p>
                <a className="tpl-card__more" href={contactHref("Colección · busco un diseño para mi sector")}>Proponer un sector →</a>
              </div>
            </li>
          </ul>
        </section>

        {/* Precios */}
        <section className="tpl-pricing" id="precios" aria-labelledby="precios-title">
          <div className="wrap">
            <div className="tpl-section__head">
              <h2 id="precios-title">Un precio. Todos los diseños.</h2>
              <p>Sin letra pequeña: una cuota que incluye todo lo técnico y una personalización inicial para dejarla a tu medida. {pricing.taxNote}. {pricing.billing.note}</p>
            </div>
            <div className="plans">
              <article className="plan">
                <p className="plan__name">{pricing.monthly.label}</p>
                <p className="plan__price"><b>{money(pricing.monthly.price)} €</b><span>/mes</span></p>
                <p className="plan__note">{pricing.monthly.note}</p>
                <p className="plan__setup">+ {money(pricing.setup.price)} € de personalización inicial</p>
                <a className="btn btn--ghost" href={contactHref("Colección · plan mensual")}>Empezar con el mensual</a>
              </article>
              <article className="plan plan--hi">
                <p className="plan__badge">{pricing.annual.badge}</p>
                <p className="plan__name">{pricing.annual.label}</p>
                <p className="plan__price"><b>{money(annualPerMonth)} €</b><span>/mes</span></p>
                <p className="plan__note">{money(pricing.annual.price)} € al año · ahorras {money(annualSaving)} € ({savingPct} %). {pricing.annual.note}</p>
                <p className="plan__setup">+ <s>{money(pricing.setup.price)} €</s> {money(pricing.setup.annualPrice)} € de personalización inicial</p>
                <a className="btn" href={contactHref("Colección · plan anual")}>Quiero el plan anual</a>
              </article>
              <div className="plan plan--list">
                <p className="plan__name">La cuota incluye</p>
                <ul className="checks">{pricing.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
            <div className="tpl-split">
              <div>
                <h3>{pricing.setup.label}</h3>
                <p className="muted">{pricing.setup.note} {pricing.delivery}</p>
                <ul className="checks">{pricing.setup.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3>Extras, si los necesitas</h3>
                <dl className="extras">
                  {pricing.extras.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.price}</dd></div>)}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="wrap tpl-section" aria-labelledby="como-title">
          <div className="tpl-section__head"><h2 id="como-title">Cómo funciona</h2></div>
          <ol className="tpl-steps">
            {steps.map((s, i) => (
              <li key={s.title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </section>

        {/* Preguntas */}
        <section className="wrap tpl-section" aria-labelledby="faq-title">
          <div className="tpl-section__head"><h2 id="faq-title">Preguntas frecuentes</h2></div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="wrap tpl-cta" aria-labelledby="cta-title">
          <h2 id="cta-title">¿Ninguna encaja del todo?</h2>
          <p>Escríbeme igualmente. Puedo adaptar un diseño más de lo habitual o hacerte una web a medida.</p>
          <a className="btn" href={contactHref("Colección · consulta")}>Escribir a {pricing.contact}</a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import SiteNav from "@/components/blanch/site-nav";
import SiteFooter from "@/components/blanch/site-footer";
import TemplateMock from "@/components/plantillas/template-mock";
import { SITE, sellerLd, annualPerMonth, annualSaving, contactHref, getTemplate, money, pricing, savingPct, templates } from "@/lib/templates";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return templates.map((t) => ({ slug: t.slug }));
}

const abs = (src: string) => (/^https?:/.test(src) ? src : `${SITE}${src}`);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return {};
  const url = `${SITE}/plantillas/${t.slug}`;
  const title = `Plantilla web ${t.name} para ${t.sector.toLowerCase()} · ${money(pricing.monthly.price)} €/mes`;
  const description = `${t.description} Hosting, SSL y mantenimiento incluidos por ${money(pricing.monthly.price)} €/mes o ${money(pricing.annual.price)} €/año.`;
  const image = t.image ? abs(t.image) : "/og.jpg";
  return {
    title: { absolute: `${title} | Blanch.cc` },
    description,
    keywords: t.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "es_ES", url, siteName: "Blanch.cc",
      title: `${t.name} · plantilla web para ${t.sector.toLowerCase()}`, description,
      images: [{ url: image, width: 1200, height: 630, alt: `Plantilla web ${t.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${t.name} · plantilla web`, description, images: [image] },
  };
}

export default async function TemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();

  const url = `${SITE}/plantillas/${t.slug}`;
  const others = templates.filter((x) => x.slug !== t.slug).slice(0, 3);
  const offer = (name: string, price: number, unitCode?: string) => ({
    "@type": "Offer", name, url, price, priceCurrency: pricing.currency, availability: "https://schema.org/InStock",
    seller: sellerLd,
    ...(unitCode ? { priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: pricing.currency, unitCode, valueAddedTaxIncluded: false } } : {}),
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product", "@id": `${url}#product`, name: `Plantilla web ${t.name}`, url,
        description: [t.description, ...t.longDescription].join(" "),
        image: abs(t.image || "/og.jpg"), category: `Plantillas web · ${t.sector}`,
        brand: { "@type": "Brand", name: "Blanch.cc" }, keywords: t.keywords?.join(", "),
        audience: { "@type": "BusinessAudience", audienceType: t.idealFor.join(", ") },
        offers: [offer("Plan mensual", pricing.monthly.price, "MON"), offer("Plan anual", pricing.annual.price, "ANN"), offer(pricing.setup.label, pricing.setup.price)],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
          { "@type": "ListItem", position: 2, name: "Plantillas", item: `${SITE}/plantillas` },
          { "@type": "ListItem", position: 3, name: t.name, item: url },
        ],
      },
    ],
  };
  const accent = { "--ac": t.palette.accent } as CSSProperties;

  return (
    <div className="page bl" data-page="plantilla" style={accent}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav tone="night" />
      <main id="contenido">
        <header className="tpl-hero">
          <div className="tpl-hero__copy">
            <nav className="crumbs" aria-label="Migas de pan">
              <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
              <Link href="/plantillas">Plantillas</Link><span aria-hidden="true">/</span>
              <span aria-current="page" translate="no">{t.name}</span>
            </nav>
            <p className="label">Plantilla · {t.sector}</p>
            <h1><span translate="no">{t.name}</span><span className="tpl-hero__kanji" aria-hidden="true" translate="no">{t.kanji}</span></h1>
            <p className="tpl-hero__lede">{t.tagline} {t.description}</p>
            <div className="tpl-hero__actions">
              {t.previewUrl
                ? <a className="btn" href={t.previewUrl} target="_blank" rel="noopener">Abrir la demo ↗</a>
                : <span className="btn btn--off" aria-disabled="true">Demo en preparación</span>}
              <a className="btn btn--ghost" href={contactHref(`Plantilla ${t.name}`)}>La quiero</a>
            </div>
            <p className="tpl-hero__meta">{t.style} · {t.pages.length} páginas · desde {money(annualPerMonth)} €/mes</p>
          </div>
          <div className="tpl-hero__media">
            {t.previewUrl
              ? <a href={t.previewUrl} target="_blank" rel="noopener" aria-label={`Abrir la demo de ${t.name} en una pestaña nueva`}><TemplateMock t={t} priority /></a>
              : <TemplateMock t={t} priority />}
          </div>
        </header>

        <div className="wrap tpl-detail">
          <div className="tpl-detail__main">
            <section aria-labelledby="sobre-title">
              <h2 id="sobre-title">Sobre {t.name}</h2>
              {t.longDescription.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </section>
            <section aria-labelledby="incluye-title">
              <h2 id="incluye-title">Qué trae</h2>
              <ul className="checks checks--2">{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </section>
            <section className="tpl-detail__duo">
              <div>
                <h2>Páginas</h2>
                <ol className="pages">{t.pages.map((p) => <li key={p}>{p}</li>)}</ol>
              </div>
              <div>
                <h2>Ideal para</h2>
                <ul className="tags tags--lg">{t.idealFor.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="swatches" aria-label="Paleta de la demo">
                  {Object.entries(t.palette).map(([k, c]) => <span key={k} style={{ background: c }} title={c} />)}
                  <small>Paleta de la demo · se adapta a tu marca</small>
                </div>
              </div>
            </section>
          </div>

          <aside className="price-card" aria-labelledby="precio-title">
            <h2 id="precio-title" className="price-card__title">Precio</h2>
            <div className="price-card__row">
              <p><b>{money(pricing.monthly.price)} €</b>/mes</p>
              <span>Mensual, sin permanencia</span>
            </div>
            <div className="price-card__row price-card__row--hi">
              <p><b>{money(pricing.annual.price)} €</b>/año</p>
              <span>{pricing.annual.badge} · ahorras {money(annualSaving)} € (−{savingPct} %)</span>
            </div>
            <p className="price-card__setup">
              Personalización inicial: {money(pricing.setup.price)} € · {money(pricing.setup.annualPrice)} € con el plan anual
            </p>
            <a className="btn btn--block" href={contactHref(`Plantilla ${t.name} · plan anual`)}>Quiero {t.name}</a>
            <a className="price-card__alt" href={contactHref(`Plantilla ${t.name} · plan mensual`)}>Prefiero el plan mensual</a>
            <p className="price-card__fine">{pricing.taxNote}. {pricing.delivery} {pricing.billing.note}</p>
            <Link className="price-card__link" href="/plantillas#precios">Qué incluye la cuota →</Link>
          </aside>
        </div>

        {others.length > 0 && <section className="wrap tpl-section" aria-labelledby="otras-title">
          <div className="tpl-section__head"><h2 id="otras-title">Otras plantillas</h2><Link className="more" href="/plantillas">Ver el catálogo →</Link></div>
          <ul className="tpl-mini">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/plantillas/${o.slug}`} className="tpl-mini__card">
                  <TemplateMock t={o} chrome={false} />
                  <span><b translate="no">{o.name}</b>{o.sector}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>}
      </main>
      <SiteFooter />
    </div>
  );
}

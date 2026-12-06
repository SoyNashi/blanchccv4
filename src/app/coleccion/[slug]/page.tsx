import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import SiteNav from "@/components/blanch/site-nav";
import SiteFooter from "@/components/blanch/site-footer";
import TemplateMock from "@/components/coleccion/template-mock";
import { SITE, sellerLd, annualSaving, contactHref, getTemplate, money, pricing, savingPct, templates } from "@/lib/templates";

type Params = { slug: string };

// Sin dynamicParams = false: en Cloudflare (OpenNext con caché «dummy») las páginas
// pregeneradas no se leen de caché y se renderizan al vuelo; los slugs desconocidos dan notFound().
export function generateStaticParams(): Params[] {
  return templates.map((t) => ({ slug: t.slug }));
}

const abs = (src: string) => (/^https?:/.test(src) ? src : `${SITE}${src}`);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return {};
  const url = `${SITE}/coleccion/${t.slug}`;
  const title = `${t.name} · diseño web para ${t.sector.toLowerCase()}`;
  const description = `${t.tagline} Diseño adaptado a tu marca, con hosting, SSL y mantenimiento incluidos por ${money(pricing.monthly.price)} €/mes.`;
  const image = t.ogImage ? abs(t.ogImage) : t.image ? abs(t.image) : "/og.jpg";
  return {
    title: { absolute: `${title} | Blanch.cc` },
    description,
    keywords: t.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "es_ES", url, siteName: "Blanch.cc",
      title: `${t.name} · diseño web para ${t.sector.toLowerCase()}`, description,
      images: [{ url: image, width: 1200, height: 630, alt: `Diseño web ${t.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${t.name} · diseño web de autor`, description, images: [image] },
  };
}

export default async function TemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();

  const url = `${SITE}/coleccion/${t.slug}`;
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
        "@type": "Product", "@id": `${url}#product`, name: `Diseño web ${t.name}`, url,
        description: [t.description, ...t.longDescription].join(" "),
        image: abs(t.ogImage || t.image || "/og.jpg"), category: `Diseño web · ${t.sector}`,
        brand: { "@type": "Brand", name: "Blanch.cc" }, keywords: t.keywords?.join(", "),
        audience: { "@type": "BusinessAudience", audienceType: t.idealFor.join(", ") },
        offers: [offer("Plan mensual", pricing.monthly.price, "MON"), offer("Plan anual", pricing.annual.price, "ANN"), offer(pricing.setup.label, pricing.setup.price)],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
          { "@type": "ListItem", position: 2, name: "Colección", item: `${SITE}/coleccion` },
          { "@type": "ListItem", position: 3, name: t.name, item: url },
        ],
      },
    ],
  };
  const accent = { "--ac": t.palette.accent } as CSSProperties;

  return (
    <div className="page bl" data-page="diseno" style={accent}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <SiteNav tone="night" />
      <main id="contenido">
        <header className="tpl-hero">
          <div className="tpl-hero__copy">
            <nav className="crumbs" aria-label="Migas de pan">
              <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
              <Link href="/coleccion">Colección</Link><span aria-hidden="true">/</span>
              <span aria-current="page" translate="no">{t.name}</span>
            </nav>
            <p className="label">Colección · {t.sector}</p>
            <h1><span translate="no">{t.name}</span><span className="tpl-hero__kanji" translate="no"><span aria-hidden="true">{t.kanji}</span>{t.meaning && <small> ({t.meaning})</small>}</span></h1>
            <p className="tpl-hero__lede">{t.tagline}</p>
            <div className="tpl-hero__actions">
              {t.previewUrl
                ? <a className="btn" href={t.previewUrl} target="_blank" rel="noopener">Abrir la demo ↗</a>
                : <span className="btn btn--off" aria-disabled="true">Demo en preparación</span>}
              {t.kitUrl && <a className="btn btn--ghost" href={t.kitUrl} target="_blank" rel="noopener">Ver los elementos ↗</a>}
              <a className="btn btn--ghost" href={contactHref(`Diseño ${t.name}`)}>La quiero</a>
            </div>
            <p className="tpl-hero__meta">{t.style} · {t.pages.length} secciones</p>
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
              <p className="tpl-for"><b>Para quién:</b> {t.idealFor.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join(", ")}.</p>
            </section>

            {(t.mood || t.colors?.length || t.fonts?.length) && (
              <section aria-labelledby="estilo-title">
                <h2 id="estilo-title">Estilo</h2>
                {t.mood && <p><b className="tpl-k">Ambiente</b> {t.mood}</p>}
                {t.colors?.length ? (
                  <ul className="colors" aria-label="Colores">
                    {t.colors.map((c) => (
                      <li key={c.hex}><span style={{ background: c.hex }} /><b>{c.name}</b><code>{c.hex}</code></li>
                    ))}
                  </ul>
                ) : null}
                {t.fonts?.length ? (
                  <dl className="fonts">
                    {t.fonts.map((f) => <div key={f.name}><dt translate="no">{f.name}</dt><dd>{f.role}</dd></div>)}
                  </dl>
                ) : null}
                {t.details?.length ? <ul className="checks">{t.details.map((x) => <li key={x}>{x}</li>)}</ul> : null}
              </section>
            )}

            {t.animations?.length ? (
              <section aria-labelledby="anim-title">
                <h2 id="anim-title">Animaciones</h2>
                <ul className="checks checks--2">{t.animations.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            ) : null}

            {t.features?.length ? (
              <section aria-labelledby="incluye-title">
                <h2 id="incluye-title">Qué trae</h2>
                <ul className="checks checks--2">{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </section>
            ) : null}

            <section className="tpl-detail__duo">
              <div>
                <h2>Secciones incluidas</h2>
                <ol className="pages">{t.pages.map((p) => <li key={p}>{p}</li>)}</ol>
              </div>
              <div>
                {t.tech?.length ? (<><h2>Técnica</h2><ul className="checks">{t.tech.map((x) => <li key={x}>{x}</li>)}</ul></>) : null}
                {t.customization?.length ? (
                  <div className="tpl-custom">
                    <h2>Qué personalizo</h2>
                    <ul className="tags tags--lg">{t.customization.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ) : null}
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
            <a className="btn btn--block" href={contactHref(`Diseño ${t.name} · plan anual`)}>Quiero {t.name}</a>
            <a className="price-card__alt" href={contactHref(`Diseño ${t.name} · plan mensual`)}>Prefiero el plan mensual</a>
            <p className="price-card__fine">{pricing.taxNote}. {pricing.delivery} {pricing.billing.note}</p>
            <Link className="price-card__link" href="/coleccion#precios">Qué incluye la cuota →</Link>
          </aside>
        </div>

        {others.length > 0 && <section className="wrap tpl-section" aria-labelledby="otras-title">
          <div className="tpl-section__head"><h2 id="otras-title">Otras piezas</h2><Link className="more" href="/coleccion">Ver la colección →</Link></div>
          <ul className="tpl-mini">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/coleccion/${o.slug}`} className="tpl-mini__card">
                  <TemplateMock t={o} chrome={false} small />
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

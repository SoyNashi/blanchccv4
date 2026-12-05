import Link from "next/link";
import type { CSSProperties } from "react";
import Pic from "@/components/blanch/pic";
import TemplateMock from "./template-mock";
import { money, pricing, savingPct, templates } from "@/lib/templates";

/** Sección de la home: una máquina expendedora de neón con la colección de diseños en alquiler. */
export default function HomeVending() {
  const items = templates.slice(0, 6);
  // Los huecos vacíos de la máquina se ven como «en preparación» hasta que haya más diseños
  const empty = Math.max(0, (items.length <= 3 ? 3 : 6) - items.length);
  return (
    <section className="vend" id="coleccion" data-tone="night" aria-labelledby="coleccion-title">
      <Pic className="cover vend__bg" src="/assets/proyectos/j01-callejon.webp" alt="" />
      <span className="anchor anchor--margin vend__anchor" data-thread="light" />

      <div className="vend__copy" data-reveal="">
        <p className="vend__kicker"><span aria-hidden="true" translate="no">作</span>Colección · diseños de autor</p>
        <h2 id="coleccion-title">Diseño de autor,<br />hecho tuyo.</h2>
        <p className="vend__lead">
          Webs que diseño e ilustro como piezas únicas, disponibles en alquiler. Eliges una, la convierto
          a tu marca, tu producto y tus imágenes, y del hosting y el mantenimiento me encargo yo.
        </p>
        <div className="vend__price">
          <p><b>{money(pricing.monthly.price)} €</b><span>/mes</span></p>
          <p className="vend__price-alt">o {money(pricing.annual.price)} €/año, {pricing.annual.badge} <em>−{savingPct} %</em></p>
          <p className="vend__price-setup">+ {money(pricing.setup.price)} € de personalización inicial · {pricing.taxNote}</p>
        </div>
        <Link className="vend__cta" href="/coleccion">Entrar en la colección <span aria-hidden="true">→</span></Link>
      </div>

      <div className="machine" data-reveal="">
        <div className="machine__top">
          <span className="machine__kanji" aria-hidden="true" translate="no">作品</span>
          <p className="machine__sign">Colección</p>
          <span className="machine__led" aria-hidden="true">{items.length} {items.length === 1 ? "DISEÑO" : "DISEÑOS"}</span>
        </div>
        <ul className="machine__glass">
          {items.map((t, i) => (
            <li key={t.slug} style={{ "--i": i } as CSSProperties}>
              <Link className="slot" href={`/coleccion/${t.slug}`} aria-label={`${t.name}: ${t.tagline} Desde ${money(pricing.monthly.price)} € al mes.`}>
                <TemplateMock t={t} chrome={false} small className="slot__mock" />
                <span className="slot__name" translate="no">{t.name}</span>
                <span className="slot__sector">{t.sector}</span>
                <span className="slot__tag" aria-hidden="true"><i />{money(pricing.monthly.price)}€<small>/mes</small></span>
              </Link>
            </li>
          ))}
          {Array.from({ length: empty }, (_, k) => (
            <li key={`soon-${k}`} style={{ "--i": items.length + k } as CSSProperties} aria-hidden="true">
              <div className="slot slot--soon">
                <span className="slot__soon" translate="no">準備中</span>
                <span className="slot__name">Próximamente</span>
                <span className="slot__sector">Nuevo diseño</span>
                <span className="slot__tag slot__tag--off"><i />— €</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="machine__base">
          <div className="machine__panel" aria-hidden="true">
            <span className="machine__display">ANUAL −{savingPct}%</span>
            <span className="machine__coin" />
          </div>
          <Link className="machine__tray" href="/coleccion">
            <span>Diseños y precios</span><span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

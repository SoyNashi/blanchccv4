import type { CSSProperties } from "react";
import Pic from "@/components/blanch/pic";
import type { SiteTemplate } from "@/lib/templates";

type Props = { t: SiteTemplate; chrome?: boolean; priority?: boolean; small?: boolean; className?: string };

/** Miniatura de una plantilla. Usa la captura si existe; si no, dibuja en CSS una maqueta
 *  con la paleta y la composición de la plantilla (escala sola gracias a container queries). */
export default function TemplateMock({ t, chrome = true, priority, small, className = "" }: Props) {
  const shot = (small && t.thumb) || t.image;
  const style = { "--bg": t.palette.bg, "--ink": t.palette.ink, "--ac": t.palette.accent, "--soft": t.palette.soft || t.palette.accent } as CSSProperties;
  const host = `${t.slug}.blanch.cc`;
  const [first, ...rest] = t.headline.split(" ");
  return (
    <div className={`mock${chrome ? " mock--chrome" : ""} ${className}`} style={style} role="img" aria-label={`Vista previa del diseño ${t.name}`}>
      {chrome && (
        <div className="mock__bar" aria-hidden="true">
          <i /><i /><i />
          <span translate="no">{host}</span>
        </div>
      )}
      <div className="mock__screen" aria-hidden="true" style={shot ? { aspectRatio: t.imageRatio || "16 / 9" } : undefined}>
        {shot ? (
          /^https?:/.test(shot)
            ? <img className="mock__shot" src={shot} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />
            : <Pic className="mock__shot" src={shot} alt="" priority={priority} />
        ) : (
          <div className={`mk mk--${t.layout}`}>
            <div className="mk__nav"><b translate="no">{t.name}</b><span /><span /><span /><em /></div>
            {t.layout === "split" && (
              <>
                <div className="mk__hero">
                  <div className="mk__copy"><p className="mk__k">{t.sector}</p><strong className="mk__h">{t.headline}</strong><span className="mk__l" /><span className="mk__l mk__l--s" /><em className="mk__btn" /></div>
                  <div className="mk__img"><i className="mk__sun" /></div>
                </div>
                <div className="mk__row"><span /><span /><span /></div>
              </>
            )}
            {t.layout === "editorial" && (
              <>
                <div className="mk__full"><i className="mk__sun" /><strong className="mk__h" translate="no">{t.name}<em>.</em></strong></div>
                <div className="mk__thumbs"><span /><span /><span /><span /></div>
              </>
            )}
            {t.layout === "centered" && (
              <>
                <div className="mk__center"><p className="mk__k">{t.sector}</p><strong className="mk__h">{t.headline}</strong><span className="mk__l" /><em className="mk__btn" /></div>
                <div className="mk__cards"><span /><span /><span /></div>
              </>
            )}
            {t.layout === "ink" && (
              <>
                <div className="mk__ink">
                  <p className="mk__k">{t.sector}</p>
                  <strong className="mk__h">{[first, rest[0]].join(" ")} <em>{rest.slice(1).join(" ")}</em></strong>
                  <em className="mk__btn" />
                </div>
                <div className="mk__scene">
                  <i className="mk__sun" />
                  <span className="mk__far" /><span className="mk__mid" />
                  <span className="mk__twig" /><span className="mk__bloom" />
                </div>
              </>
            )}
            {t.layout === "grid" && (
              <>
                <div className="mk__banner"><strong className="mk__h">{t.headline}</strong><i className="mk__sun" /></div>
                <div className="mk__grid"><span /><span /><span /><span /><span /><span /></div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

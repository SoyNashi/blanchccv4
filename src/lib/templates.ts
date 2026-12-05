import data from "@/data/templates.json";

export type TemplatePalette = { bg: string; ink: string; accent: string; soft?: string };
export type TemplateLayout = "split" | "editorial" | "centered" | "grid" | "ink";

export type SiteTemplate = {
  slug: string;
  name: string;
  kanji: string;
  /** Significado del nombre, p. ej. «amanecer». */
  meaning?: string;
  order: number;
  featured?: boolean;
  sector: string;
  tagline: string;
  /** Titular corto que aparece en la maqueta. */
  headline: string;
  description: string;
  longDescription: string[];
  style: string;
  layout: TemplateLayout;
  palette: TemplatePalette;
  idealFor: string[];
  features?: string[];
  /** Ambiente del diseño en una frase. */
  mood?: string;
  colors?: { name: string; hex: string }[];
  fonts?: { name: string; role: string }[];
  /** Detalles de estilo (logo, botones, tarjetas…). */
  details?: string[];
  animations?: string[];
  tech?: string[];
  /** Qué se cambia al personalizar. */
  customization?: string[];
  /** Enlace a la sección de elementos / kit de diseño de la demo. */
  kitUrl?: string;
  pages: string[];
  /** Enlace a la demo navegable. Vacío = «demo en preparación». */
  previewUrl?: string;
  /** Captura opcional (ruta en /public o URL). Si falta se dibuja una maqueta con la paleta. */
  image?: string;
  /** Versión ligera de la captura para miniaturas (≈960 px). */
  thumb?: string;
  /** Proporción de la captura («ancho / alto», p. ej. «1920 / 1080») para mostrarla entera, sin recortes. */
  imageRatio?: string;
  /** Imagen 1200×630 para redes sociales. */
  ogImage?: string;
  keywords?: string[];
};

export type Pricing = {
  currency: string;
  taxNote: string;
  /** Empresa que factura y cobra. */
  billing: { company: string; url: string; note: string };
  /** Correo de contratación: siempre por email. */
  contact: string;
  monthly: { price: number; label: string; note: string };
  annual: { price: number; label: string; badge: string; note: string };
  setup: { price: number; annualPrice: number; label: string; note: string; includes: string[] };
  includes: string[];
  extras: { name: string; price: string }[];
  delivery: string;
};

export const SITE = "https://blanch.cc";
export const pricing = data.pricing as Pricing;
export const steps = data.steps as { title: string; text: string }[];
export const faq = data.faq as { q: string; a: string }[];
export const templates = ([...data.templates] as SiteTemplate[]).sort((a, b) => a.order - b.order);
export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);

/** Mensualidad equivalente del plan anual (p. ej. 190 / 12 = 15,83). */
export const annualPerMonth = pricing.annual.price / 12;
export const annualSaving = pricing.monthly.price * 12 - pricing.annual.price;
export const savingPct = Math.round((annualSaving / (pricing.monthly.price * 12)) * 100);

const fmt = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
/** 19 → «19», 15.8333 → «15,83» */
export const money = (n: number) => fmt.format(Math.round(n * 100) / 100);

export const contactHref = (subject: string) =>
  `mailto:${pricing.contact}?subject=${encodeURIComponent(subject)}`;

/** Quien vende y factura (datos estructurados). */
export const sellerLd = { "@type": "Organization", "@id": `${pricing.billing.url}/#org`, name: pricing.billing.company, url: pricing.billing.url };

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Insights y Artículos sobre Desarrollo Web | Nil Blanch",
    template: "%s | Nil Blanch",
  },
  description: "Artículos sobre desarrollo web, seguridad, arquitectura de sistemas y tecnología",
  alternates: {
    canonical: "https://blanch.cc/blog",
  },
};

// Antes este layout volvía a declarar <html> y <body> dentro del layout raíz (HTML anidado).
// Ahora hereda el layout raíz y solo aporta los metadatos del blog.
export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

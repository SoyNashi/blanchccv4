import type { Metadata, Viewport } from "next";
import { DotGothic16, Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const mincho = Shippori_Mincho_B1({ subsets: ["latin"], weight: ["500", "800"], variable: "--font-mincho", display: "swap" });
const gothic = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-gothic", display: "swap" });
const dot = DotGothic16({ subsets: ["latin"], weight: "400", variable: "--font-dot", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://blanch.cc"),
  title: { default: "Nil Blanch | Desarrollo web y aplicaciones propias", template: "%s | Nil Blanch" },
  description: "Desarrollo páginas web y aplicaciones a medida. Diseño brutalista, software propio y tecnología bajo tu control.",
  icons: { icon: "/favicon.ico", apple: "/favicon.ico" },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://blanch.cc",
    siteName: "Blanch.cc",
    title: "Blanch.cc · Nil Blanch",
    description: "El mismo lugar, mil años después. Webs y aplicaciones con identidad propia.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Blanch.cc: un valle de tinta que se convierte en ciudad" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0E0E10", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${mincho.variable} ${gothic.variable} ${dot.variable}`}>
      <body>{children}</body>
    </html>
  );
}

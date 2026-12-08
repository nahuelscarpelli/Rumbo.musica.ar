import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Cursor } from "@/components/ui/Cursor";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ScrollToTopFab } from "@/components/ScrollToTopFab";
import { MusicGroupSchema, WebsiteSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL("https://rumbo.musica.ar"),
  title: {
    default: "RUMBO — Banda de folclore fusión de Mendoza, Argentina",
    template: "%s · RUMBO",
  },
  description:
    "RUMBO es una banda mendocina de folclore fusión. Fusionamos chacarera, zamba, gato y cueca con electrónica, guitarra eléctrica y sintetizadores. Música argentina contemporánea desde Mendoza.",
  applicationName: "RUMBO",
  generator: "Next.js",
  keywords: [
    "rumbo",
    "rumbo banda",
    "rumbo mendoza",
    "rumbo folclore",
    "rumbo folclore fusión",
    "rumbo música",
    "banda rumbo",
    "folclore argentino",
    "folclore mendoza",
    "folclore fusión",
    "música argentina contemporánea",
    "banda de mendoza",
    "chacarera fusión",
    "zamba fusión",
    "del silencio a la luna",
    "rumbo folclore argentino",
    "rumbo música argentina",
    "banda mendocina",
    "cuyo",
    "INAMU Nuevo Cuyo",
  ],
  authors: [{ name: "RUMBO", url: "https://rumbo.musica.ar" }],
  creator: "RUMBO",
  publisher: "RUMBO",
  category: "music",
  alternates: {
    canonical: "https://rumbo.musica.ar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "RUMBO — Banda de folclore fusión de Mendoza",
    description:
      "Folclore argentino fusionado con sonidos modernos. Chacareras, zambas y gatos con electrónica, guitarra eléctrica y sintetizadores.",
    url: "https://rumbo.musica.ar",
    siteName: "RUMBO",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "RUMBO — Música argentina, sin etiquetas.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUMBO — Banda de folclore fusión de Mendoza",
    description: "Folclore argentino fusionado con sonidos modernos.",
    images: ["/og/og-default.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    // Reemplazar cuando se registre el sitio en Google Search Console
    // google: "REEMPLAZAR-CON-CODIGO-DE-VERIFICACION",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Mono:wght@300;400;500&display=swap"
        />
        <MusicGroupSchema />
        <WebsiteSchema />
      </head>
      <body className="grain-overlay min-h-screen bg-bg text-text antialiased">
        <Cursor />
        {children}
        <WhatsAppFab />
        <ScrollToTopFab />
      </body>
    </html>
  );
}

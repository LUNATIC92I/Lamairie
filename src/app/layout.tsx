import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { brand, siteUrl } from "@/config/site";
import { MotionProvider } from "@/components/motion/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${brand.name} — Portail officiel de la capitale du Tchad`, template: `%s · ${brand.name}` },
  description:
    "Portail officiel de la Commune de la Ville de N'Djamena : services municipaux, état civil, projets urbains, actualités, publications et espace citoyen.",
  applicationName: brand.name,
  keywords: ["Mairie de N'Djamena", "Commune de N'Djamena", "Tchad", "état civil", "services municipaux", "N'Djamena"],
  openGraph: {
    type: "website",
    locale: "fr_TD",
    siteName: brand.name,
    images: [{ url: brand.ogImage, width: 1200, height: 630, alt: brand.name }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#12345A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

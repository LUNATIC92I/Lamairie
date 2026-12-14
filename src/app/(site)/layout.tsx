import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SiteLoader } from "@/components/motion/SiteLoader";
import { BackToTop } from "@/components/layout/BackToTop";
import { brand, siteUrl } from "@/config/site";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSiteSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    name: brand.officialName,
    alternateName: brand.name,
    url: siteUrl,
    logo: `${siteUrl}${brand.logo}`,
    address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "N'Djamena", addressCountry: "TD" },
    areaServed: "N'Djamena",
  };
  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteLoader />
      <ScrollProgress />
      <Header />
      <main id="contenu" className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}

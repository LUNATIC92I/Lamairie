import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/site/Gallery";
import { getGallery } from "@/lib/queries";
import { galleryCategoryLabels, options } from "@/lib/labels";
import { photos } from "@/config/images";

export const metadata: Metadata = {
  title: "Galerie multimédia",
  description: "N'Djamena en images : la ville, ses infrastructures, son patrimoine culturel, les activités et événements municipaux.",
  alternates: { canonical: "/galerie" },
};
export const revalidate = 300;

export default async function GaleriePage() {
  const items = await getGallery();
  return (
    <>
      <PageHero
        eyebrow="Galerie multimédia"
        title="N'Djamena en images"
        intro="La capitale, ses fleuves, son patrimoine et la vie municipale, à travers l'objectif des photographes."
        image={photos.sunset.src}
        imageAlt={photos.sunset.alt}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Galerie" }]}
      />
      <section className="section !pt-14">
        <div className="container">
          <Gallery
            items={items.map((i) => ({ id: i.id, title: i.title, caption: i.caption, category: i.category, url: i.url, credit: i.credit, width: i.width, height: i.height }))}
            categories={options(galleryCategoryLabels)}
          />
        </div>
      </section>
    </>
  );
}

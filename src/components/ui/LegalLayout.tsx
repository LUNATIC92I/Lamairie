import { PageHero } from "./PageHero";

export function LegalLayout({ title, eyebrow = "Informations légales", updated, children }: { title: string; eyebrow?: string; updated?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} crumbs={[{ label: "Accueil", href: "/" }, { label: title }]} />
      <section className="section !pt-14">
        <div className="container max-w-3xl">
          {updated && <p className="mb-8 text-sm text-stone-500">Dernière mise à jour : {updated}</p>}
          <div className="prose-mairie">{children}</div>
        </div>
      </section>
    </>
  );
}

/**
 * Configuration centrale de l'identité du portail.
 * Pour remplacer le logo : déposer le nouveau fichier dans /public/brand/
 * puis mettre à jour `brand.logo` ci-dessous (aucune autre modification requise).
 */
export const brand = {
  name: "Mairie de N'Djamena",
  officialName: "Commune de la Ville de N'Djamena",
  arabicName: "بلدية مدينة أنجمينا",
  shortName: "Mairie de N'Djamena",
  slogan: "Une capitale qui avance, une ville au service de ses citoyens.",
  logo: "/brand/logo-mairie-ndjamena.png",
  logoAlt: "Logo officiel de la Commune de la Ville de N'Djamena",
  ogImage: "/images/og-default.jpg",
  country: "République du Tchad",
  motto: "Unité – Travail – Progrès",
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "La Municipalité",
    href: "/municipalite",
    children: [
      { label: "Présentation", href: "/municipalite#presentation", description: "La Commune de la Ville de N'Djamena" },
      { label: "Historique", href: "/municipalite#historique", description: "De Fort-Lamy à N'Djamena" },
      { label: "Missions", href: "/municipalite#missions", description: "Compétences et responsabilités" },
      { label: "Conseil municipal", href: "/municipalite#conseil", description: "L'assemblée délibérante" },
      { label: "Organigramme", href: "/municipalite/organigramme", description: "Directions et services" },
    ],
  },
  {
    label: "Le Maire",
    href: "/le-maire",
    children: [
      { label: "Biographie", href: "/le-maire#biographie" },
      { label: "Vision pour N'Djamena", href: "/le-maire#vision" },
      { label: "Discours & messages", href: "/le-maire/discours" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Tous les services", href: "/services", description: "Rechercher une démarche" },
      { label: "État civil", href: "/services?categorie=ETAT_CIVIL" },
      { label: "Urbanisme", href: "/services?categorie=URBANISME" },
      { label: "Cadre de vie", href: "/services?categorie=CADRE_DE_VIE" },
      { label: "Espace citoyen", href: "/participation", description: "Signaler, réclamer, suggérer" },
    ],
  },
  {
    label: "Projets",
    href: "/projets",
    children: [
      { label: "Tous les projets", href: "/projets" },
      { label: "Carte des projets", href: "/projets#carte" },
      { label: "Avant / après", href: "/projets#transformations" },
    ],
  },
  {
    label: "Actualités",
    href: "/actualites",
    children: [
      { label: "Toutes les actualités", href: "/actualites" },
      { label: "Communiqués officiels", href: "/actualites?categorie=COMMUNIQUE" },
      { label: "Événements", href: "/actualites?categorie=EVENEMENT" },
      { label: "Galerie multimédia", href: "/galerie" },
    ],
  },
  { label: "Publications", href: "/publications" },
  { label: "Contact", href: "/contact" },
];

/** Les dix arrondissements municipaux de N'Djamena. */
export const districts = Array.from({ length: 10 }, (_, i) => `${i + 1}${i === 0 ? "er" : "e"} arrondissement`);

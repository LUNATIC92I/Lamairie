/**
 * Définition déclarative des contenus administrables.
 * Chaque ressource décrit son modèle Prisma, ses champs de formulaire et ses colonnes de liste :
 * l'interface d'administration (listes, formulaires, enregistrement) est générée à partir de ces données.
 */
import {
  articleCategoryLabels, galleryCategoryLabels, options, orgUnitTypeLabels, projectCategoryLabels,
  projectStatusLabels, publicationTypeLabels, serviceCategoryLabels,
} from "@/lib/labels";
import type { Permission } from "@/lib/permissions";

export type FieldType = "text" | "textarea" | "markdown" | "select" | "checkbox" | "date" | "number" | "float" | "image" | "pdf" | "lines" | "slug" | "relation";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  help?: string;
  max?: number;
  min?: number;
  half?: boolean;
  placeholder?: string;
  /** Pour type "relation" : ressource liée (même table pour l'organigramme). */
  relation?: "orgUnit";
  /** Champ de taille de fichier renseigné automatiquement (PDF). */
  sizeField?: string;
};

export type Column = { name: string; label: string; format?: "date" | "enum" | "bool" | "status" | "image" | "progress"; labels?: Record<string, string> };

export type Resource = {
  key: string;
  model: "article" | "publication" | "project" | "service" | "galleryImage" | "orgUnit";
  label: string;
  singular: string;
  feminine?: boolean;
  permission: Permission;
  titleField: string;
  slugFrom?: string;
  publicPath?: (row: Record<string, unknown>) => string | null;
  searchFields: string[];
  orderBy: Record<string, "asc" | "desc">[];
  columns: Column[];
  fields: Field[];
  filter?: { name: string; label: string; options: { value: string; label: string }[] };
};

const placeholderField: Field = {
  name: "isPlaceholder",
  label: "Contenu provisoire / de démonstration",
  type: "checkbox",
  help: "Affiche une mention « provisoire » sur le site public. Décocher une fois les informations validées officiellement.",
};

export const resources: Resource[] = [
  {
    key: "actualites",
    model: "article",
    label: "Actualités & communiqués",
    singular: "publication",
    feminine: true,
    permission: "articles",
    titleField: "title",
    slugFrom: "title",
    publicPath: (r) => (r.status === "PUBLISHED" ? `/actualites/${r.slug}` : null),
    searchFields: ["title", "excerpt"],
    orderBy: [{ publishedAt: "desc" }],
    filter: { name: "category", label: "Catégorie", options: options(articleCategoryLabels) },
    columns: [
      { name: "coverImage", label: "", format: "image" },
      { name: "title", label: "Titre" },
      { name: "category", label: "Catégorie", format: "enum", labels: articleCategoryLabels },
      { name: "status", label: "Statut", format: "status" },
      { name: "publishedAt", label: "Date", format: "date" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 200 },
      { name: "slug", label: "Adresse (URL)", type: "slug", help: "Générée automatiquement à partir du titre si laissée vide." },
      { name: "category", label: "Catégorie", type: "select", required: true, options: options(articleCategoryLabels), half: true },
      { name: "status", label: "Statut", type: "select", required: true, options: [{ value: "DRAFT", label: "Brouillon" }, { value: "PUBLISHED", label: "Publié" }], half: true },
      { name: "publishedAt", label: "Date de publication", type: "date", required: true, half: true, help: "Une date future programme la publication." },
      { name: "featured", label: "Mettre à la une", type: "checkbox", half: true },
      { name: "excerpt", label: "Chapô (résumé)", type: "textarea", required: true, max: 400 },
      { name: "content", label: "Contenu", type: "markdown", required: true, max: 50000 },
      { name: "coverImage", label: "Image principale", type: "image" },
      { name: "coverAlt", label: "Description de l'image (accessibilité)", type: "text", max: 200 },
      { name: "eventDate", label: "Date de l'événement", type: "date", half: true, help: "Pour les événements uniquement." },
      { name: "eventPlace", label: "Lieu de l'événement", type: "text", half: true, max: 160 },
      placeholderField,
    ],
  },
  {
    key: "publications",
    model: "publication",
    label: "Publications officielles",
    singular: "document",
    permission: "publications",
    titleField: "title",
    slugFrom: "title",
    publicPath: () => "/publications",
    searchFields: ["title", "reference", "description"],
    orderBy: [{ publishedAt: "desc" }],
    filter: { name: "type", label: "Type", options: options(publicationTypeLabels) },
    columns: [
      { name: "title", label: "Titre" },
      { name: "type", label: "Type", format: "enum", labels: publicationTypeLabels },
      { name: "reference", label: "Référence" },
      { name: "status", label: "Statut", format: "status" },
      { name: "publishedAt", label: "Date", format: "date" },
    ],
    fields: [
      { name: "title", label: "Intitulé", type: "text", required: true, max: 240 },
      { name: "slug", label: "Identifiant", type: "slug" },
      { name: "type", label: "Type de document", type: "select", required: true, options: options(publicationTypeLabels), half: true },
      { name: "reference", label: "Référence / numéro", type: "text", half: true, max: 80 },
      { name: "status", label: "Statut", type: "select", required: true, options: [{ value: "DRAFT", label: "Brouillon" }, { value: "PUBLISHED", label: "Publié" }], half: true },
      { name: "publishedAt", label: "Date", type: "date", required: true, half: true },
      { name: "description", label: "Description", type: "textarea", required: true, max: 800 },
      { name: "fileUrl", label: "Document PDF", type: "pdf", sizeField: "fileSize" },
      placeholderField,
    ],
  },
  {
    key: "projets",
    model: "project",
    label: "Projets & développement",
    singular: "projet",
    permission: "projects",
    titleField: "title",
    slugFrom: "title",
    publicPath: (r) => (r.published ? `/projets/${r.slug}` : null),
    searchFields: ["title", "location", "summary"],
    orderBy: [{ updatedAt: "desc" }],
    filter: { name: "status", label: "État", options: options(projectStatusLabels) },
    columns: [
      { name: "coverImage", label: "", format: "image" },
      { name: "title", label: "Projet" },
      { name: "category", label: "Catégorie", format: "enum", labels: projectCategoryLabels },
      { name: "status", label: "État", format: "enum", labels: projectStatusLabels },
      { name: "progress", label: "Avancement", format: "progress" },
    ],
    fields: [
      { name: "title", label: "Intitulé du projet", type: "text", required: true, max: 200 },
      { name: "slug", label: "Adresse (URL)", type: "slug" },
      { name: "category", label: "Catégorie", type: "select", required: true, options: options(projectCategoryLabels), half: true },
      { name: "status", label: "État", type: "select", required: true, options: options(projectStatusLabels), half: true },
      { name: "progress", label: "Avancement (%)", type: "number", min: 0, max: 100, half: true },
      { name: "published", label: "Visible sur le site", type: "checkbox", half: true },
      { name: "summary", label: "Résumé", type: "textarea", required: true, max: 400 },
      { name: "description", label: "Description détaillée", type: "markdown", required: true, max: 30000 },
      { name: "location", label: "Localisation (lieu)", type: "text", required: true, max: 200, half: true },
      { name: "district", label: "Arrondissement", type: "text", half: true, max: 80 },
      { name: "latitude", label: "Latitude", type: "float", half: true, help: "Ex. 12.1048 — clic droit sur OpenStreetMap > « Afficher l'adresse »." },
      { name: "longitude", label: "Longitude", type: "float", half: true, help: "Ex. 15.0445" },
      { name: "startDate", label: "Date de démarrage", type: "date", half: true },
      { name: "endDate", label: "Date d'achèvement (prévue)", type: "date", half: true },
      { name: "budget", label: "Budget", type: "text", half: true, max: 120 },
      { name: "funding", label: "Financement", type: "text", half: true, max: 200 },
      { name: "coverImage", label: "Photographie principale", type: "image" },
      { name: "beforeImage", label: "Photographie « avant »", type: "image", half: true },
      { name: "afterImage", label: "Photographie « après »", type: "image", half: true },
      placeholderField,
    ],
  },
  {
    key: "services",
    model: "service",
    label: "Services municipaux",
    singular: "fiche service",
    feminine: true,
    permission: "services",
    titleField: "title",
    slugFrom: "title",
    publicPath: (r) => (r.published ? `/services/${r.slug}` : null),
    searchFields: ["title", "summary", "keywords"],
    orderBy: [{ category: "asc" }, { order: "asc" }],
    filter: { name: "category", label: "Catégorie", options: options(serviceCategoryLabels) },
    columns: [
      { name: "title", label: "Démarche" },
      { name: "category", label: "Catégorie", format: "enum", labels: serviceCategoryLabels },
      { name: "office", label: "Service" },
      { name: "published", label: "En ligne", format: "bool" },
    ],
    fields: [
      { name: "title", label: "Intitulé de la démarche", type: "text", required: true, max: 160 },
      { name: "slug", label: "Adresse (URL)", type: "slug" },
      { name: "category", label: "Catégorie", type: "select", required: true, options: options(serviceCategoryLabels), half: true },
      { name: "order", label: "Ordre d'affichage", type: "number", min: 0, max: 999, half: true },
      { name: "summary", label: "Résumé", type: "textarea", required: true, max: 300 },
      { name: "description", label: "Présentation", type: "markdown", required: true, max: 20000 },
      { name: "conditions", label: "Conditions", type: "lines", required: true, help: "Une condition par ligne." },
      { name: "documents", label: "Documents à fournir", type: "lines", required: true, help: "Un document par ligne." },
      { name: "procedure", label: "Étapes de la démarche", type: "lines", help: "Une étape par ligne." },
      { name: "fees", label: "Coût", type: "text", half: true, max: 160 },
      { name: "delay", label: "Délai", type: "text", half: true, max: 160 },
      { name: "hours", label: "Horaires", type: "text", half: true, max: 200 },
      { name: "office", label: "Service compétent", type: "text", half: true, max: 160 },
      { name: "phone", label: "Téléphone", type: "text", half: true, max: 40 },
      { name: "email", label: "Courriel", type: "text", half: true, max: 160 },
      { name: "keywords", label: "Mots-clés de recherche", type: "text", max: 300, help: "Synonymes facilitant la recherche (séparés par des espaces)." },
      { name: "published", label: "Visible sur le site", type: "checkbox", half: true },
      placeholderField,
    ],
  },
  {
    key: "galerie",
    model: "galleryImage",
    label: "Galerie photographique",
    singular: "photographie",
    feminine: true,
    permission: "gallery",
    titleField: "title",
    publicPath: () => "/galerie",
    searchFields: ["title", "caption", "credit"],
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    filter: { name: "category", label: "Catégorie", options: options(galleryCategoryLabels) },
    columns: [
      { name: "url", label: "", format: "image" },
      { name: "title", label: "Titre" },
      { name: "category", label: "Catégorie", format: "enum", labels: galleryCategoryLabels },
      { name: "credit", label: "Crédit" },
    ],
    fields: [
      { name: "url", label: "Image", type: "image", required: true },
      { name: "title", label: "Titre", type: "text", required: true, max: 160 },
      { name: "category", label: "Catégorie", type: "select", required: true, options: options(galleryCategoryLabels), half: true },
      { name: "order", label: "Ordre d'affichage", type: "number", min: 0, max: 9999, half: true },
      { name: "caption", label: "Légende", type: "textarea", max: 400 },
      { name: "credit", label: "Crédit photographique", type: "text", max: 160 },
    ],
  },
  {
    key: "organisation",
    model: "orgUnit",
    label: "Organisation & organigramme",
    singular: "entité",
    feminine: true,
    permission: "organisation",
    titleField: "name",
    publicPath: () => "/municipalite/organigramme",
    searchFields: ["name", "headName"],
    orderBy: [{ type: "asc" }, { order: "asc" }],
    filter: { name: "type", label: "Type", options: options(orgUnitTypeLabels) },
    columns: [
      { name: "name", label: "Entité" },
      { name: "type", label: "Type", format: "enum", labels: orgUnitTypeLabels },
      { name: "headName", label: "Responsable" },
      { name: "order", label: "Ordre" },
    ],
    fields: [
      { name: "name", label: "Intitulé", type: "text", required: true, max: 160 },
      { name: "type", label: "Type", type: "select", required: true, options: options(orgUnitTypeLabels), half: true },
      { name: "parentId", label: "Rattachée à", type: "relation", relation: "orgUnit", half: true },
      { name: "headName", label: "Nom du responsable", type: "text", half: true, max: 120 },
      { name: "headTitle", label: "Fonction du responsable", type: "text", half: true, max: 120 },
      { name: "description", label: "Présentation", type: "textarea", max: 600 },
      { name: "missions", label: "Missions", type: "lines", help: "Une mission par ligne." },
      { name: "phone", label: "Téléphone", type: "text", half: true, max: 40 },
      { name: "email", label: "Courriel", type: "text", half: true, max: 160 },
      { name: "order", label: "Ordre d'affichage", type: "number", min: 0, max: 999, half: true },
    ],
  },
];

export function getResource(key: string) {
  return resources.find((r) => r.key === key);
}

import type {
  ArticleCategory, GalleryCategory, OrgUnitType, ProjectCategory, ProjectStatus,
  PublicationType, RequestStatus, RequestType, Role, ServiceCategory,
} from "@prisma/client";

export const articleCategoryLabels: Record<ArticleCategory, string> = {
  ACTUALITE: "Actualité municipale",
  COMMUNIQUE: "Communiqué officiel",
  ANNONCE: "Annonce publique",
  EVENEMENT: "Événement",
  DISCOURS: "Discours & déclarations",
  SENSIBILISATION: "Campagne de sensibilisation",
};

export const publicationTypeLabels: Record<PublicationType, string> = {
  ARRETE: "Arrêté municipal",
  DELIBERATION: "Délibération du conseil",
  BUDGET: "Budget & finances",
  RAPPORT: "Rapport d'activité",
  AVIS: "Avis & appels d'offres",
  GUIDE: "Guide pratique",
};

export const serviceCategoryLabels: Record<ServiceCategory, string> = {
  ETAT_CIVIL: "État civil",
  DEMARCHES: "Démarches administratives",
  URBANISME: "Urbanisme & aménagement",
  CADRE_DE_VIE: "Cadre de vie",
  ECONOMIE: "Marchés & activités économiques",
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  VOIRIE: "Infrastructures routières",
  ASSAINISSEMENT: "Assainissement & drainage",
  ECLAIRAGE: "Éclairage public",
  ESPACES_VERTS: "Espaces verts",
  AMENAGEMENT: "Aménagement urbain",
  EQUIPEMENTS: "Marchés & équipements publics",
  MODERNISATION: "Modernisation des services",
  ECONOMIE_LOCALE: "Développement économique local",
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  PLANIFIE: "Planifié",
  EN_COURS: "En cours",
  ACHEVE: "Achevé",
  SUSPENDU: "Suspendu",
};

export const projectStatusColors: Record<ProjectStatus, string> = {
  PLANIFIE: "#7C8AA0",
  EN_COURS: "#3466BB",
  ACHEVE: "#21A039",
  SUSPENDU: "#A64B3C",
};

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  VILLE: "N'Djamena en images",
  ACTIVITES: "Activités municipales",
  INFRASTRUCTURES: "Infrastructures",
  EVENEMENTS: "Événements officiels",
  PROJETS: "Projets urbains",
  PATRIMOINE: "Patrimoine culturel",
};

export const orgUnitTypeLabels: Record<OrgUnitType, string> = {
  EXECUTIF: "Exécutif municipal",
  CONSEIL: "Conseil municipal",
  CABINET: "Cabinet",
  DIRECTION: "Direction",
  SERVICE: "Service",
  ARRONDISSEMENT: "Mairie d'arrondissement",
};

export const requestTypeLabels: Record<RequestType, string> = {
  RECLAMATION: "Réclamation",
  SIGNALEMENT: "Signalement d'un problème urbain",
  ASSAINISSEMENT: "Problème d'assainissement",
  VOIRIE: "Dégradation de la voirie",
  SUGGESTION: "Suggestion",
  INFORMATION: "Demande d'information",
  CONTACT: "Message à un service",
};

export const requestStatusLabels: Record<RequestStatus, string> = {
  RECU: "Reçu",
  EN_COURS: "En cours de traitement",
  TRAITE: "Traité",
  CLOS: "Clos",
};

export const roleLabels: Record<Role, string> = {
  SUPER_ADMIN: "Super-administrateur",
  ADMIN: "Administrateur",
  EDITOR: "Éditeur (communication)",
  AGENT: "Agent (relation citoyens)",
};

export function options<T extends string>(labels: Record<T, string>) {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

import { cache } from "react";
import { prisma } from "./db";

/**
 * Paramètres éditables depuis l'administration (Paramètres / Le Maire / Chiffres clés).
 * Les valeurs par défaut ci-dessous sont PROVISOIRES et signalées comme telles sur le site.
 */

export type SiteSettings = {
  isPlaceholder: boolean;
  address: string;
  postalBox: string;
  phone: string;
  phoneSecondary: string;
  email: string;
  hours: string;
  mapLatitude: number;
  mapLongitude: number;
  socials: { facebook: string; x: string; youtube: string; instagram: string; linkedin: string };
  emergencyNote: string;
};

export type MayorSettings = {
  isPlaceholder: boolean;
  name: string;
  title: string;
  portrait: string;
  inOfficeSince: string;
  shortBio: string;
  biography: string;
  career: { period: string; role: string }[];
  vision: string;
  priorities: { title: string; text: string }[];
  message: string;
  signature: string;
};

export type StatItem = { value: number; suffix?: string; label: string; source?: string };
export type StatsSettings = { items: StatItem[] };

export const defaultSite: SiteSettings = {
  isPlaceholder: true,
  address: "Hôtel de Ville, Avenue Charles de Gaulle, N'Djamena",
  postalBox: "B.P. [à compléter]",
  phone: "+235 00 00 00 00",
  phoneSecondary: "+235 00 00 00 01",
  email: "contact@mairie-ndjamena.td",
  hours: "Du lundi au jeudi : 7h30 – 15h30 · Vendredi : 7h30 – 12h00",
  mapLatitude: 12.1071,
  mapLongitude: 15.0444,
  socials: { facebook: "", x: "", youtube: "", instagram: "", linkedin: "" },
  emergencyNote: "",
};

export const defaultMayor: MayorSettings = {
  isPlaceholder: true,
  name: "[Nom du Maire de la Ville]",
  title: "Maire de la Ville de N'Djamena",
  portrait: "",
  inOfficeSince: "[Date de prise de fonction]",
  shortBio:
    "Cette page est prête à accueillir la présentation officielle du Maire de la Ville de N'Djamena. Les informations biographiques seront publiées par le Cabinet du Maire depuis l'espace d'administration.",
  biography:
    "## Biographie\n\n[Contenu à fournir par le Cabinet du Maire.] Aucune information biographique n'est publiée tant qu'elle n'a pas été validée officiellement.\n\nCette section présentera le parcours personnel, la formation et les engagements du Maire de la Ville de N'Djamena.",
  career: [
    { period: "[Période]", role: "[Fonction administrative ou élective — à compléter]" },
    { period: "[Période]", role: "[Fonction administrative ou élective — à compléter]" },
    { period: "[Période]", role: "[Fonction administrative ou élective — à compléter]" },
  ],
  vision:
    "Le texte de la vision municipale sera publié par le Cabinet du Maire. Il exposera les orientations retenues pour le développement de la capitale : cadre de vie, services de proximité, infrastructures et gouvernance.",
  priorities: [
    { title: "Cadre de vie", text: "[Orientation à préciser par le Cabinet du Maire]" },
    { title: "Services de proximité", text: "[Orientation à préciser par le Cabinet du Maire]" },
    { title: "Infrastructures urbaines", text: "[Orientation à préciser par le Cabinet du Maire]" },
    { title: "Gouvernance & transparence", text: "[Orientation à préciser par le Cabinet du Maire]" },
  ],
  message:
    "Ce message à la population sera remplacé par le mot officiel du Maire de la Ville de N'Djamena, dès sa transmission par le Cabinet.",
  signature: "Le Maire de la Ville de N'Djamena",
};

export const defaultStats: StatsSettings = {
  items: [{ value: 10, label: "arrondissements municipaux", source: "Organisation administrative de la Ville" }],
};

const getSetting = cache(async <T,>(key: string, fallback: T): Promise<T> => {
  try {
    const row = await prisma.setting.findUnique({ where: { key } });
    if (!row) return fallback;
    return { ...fallback, ...(row.value as object) } as T;
  } catch {
    return fallback;
  }
});

export const getSiteSettings = () => getSetting<SiteSettings>("site", defaultSite);
export const getMayorSettings = () => getSetting<MayorSettings>("mayor", defaultMayor);
export const getStatsSettings = () => getSetting<StatsSettings>("stats", defaultStats);

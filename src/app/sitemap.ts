import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/config/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const statics = ["", "/municipalite", "/municipalite/organigramme", "/le-maire", "/le-maire/discours", "/services", "/projets", "/actualites", "/publications", "/galerie", "/participation", "/participation/suivi", "/contact", "/mentions-legales", "/confidentialite", "/accessibilite", "/plan-du-site", "/credits"];
  const [articles, services, projects] = await Promise.all([
    prisma.article.findMany({ where: { status: "PUBLISHED", publishedAt: { lte: new Date() } }, select: { slug: true, updatedAt: true } }).catch(() => []),
    prisma.service.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }).catch(() => []),
    prisma.project.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }).catch(() => []),
  ]);
  return [
    ...statics.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...articles.map((a) => ({ url: `${siteUrl}/actualites/${a.slug}`, lastModified: a.updatedAt, priority: 0.6 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: s.updatedAt, priority: 0.8 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projets/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
  ];
}

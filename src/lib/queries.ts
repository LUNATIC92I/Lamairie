import "server-only";
import { cache } from "react";
import { prisma } from "./db";
import type { ArticleCategory, Prisma } from "@prisma/client";

const published = { status: "PUBLISHED" as const, publishedAt: { lte: new Date() } };

export const getLatestArticles = cache(async (take = 4) =>
  prisma.article.findMany({ where: { status: "PUBLISHED", publishedAt: { lte: new Date() } }, orderBy: [{ featured: "desc" }, { publishedAt: "desc" }], take }),
);

export async function searchArticles({ q, category, page = 1, perPage = 9 }: { q?: string; category?: ArticleCategory; page?: number; perPage?: number }) {
  const where: Prisma.ArticleWhereInput = {
    status: "PUBLISHED",
    publishedAt: { lte: new Date() },
    ...(category ? { category } : {}),
    ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { excerpt: { contains: q, mode: "insensitive" } }, { content: { contains: q, mode: "insensitive" } }] } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.article.findMany({ where, orderBy: { publishedAt: "desc" }, skip: (page - 1) * perPage, take: perPage }),
    prisma.article.count({ where }),
  ]);
  return { items, total, pages: Math.max(1, Math.ceil(total / perPage)) };
}

export const getArticle = cache(async (slug: string) => prisma.article.findFirst({ where: { slug, ...published } }));

export const getServices = cache(async () => prisma.service.findMany({ where: { published: true }, orderBy: [{ category: "asc" }, { order: "asc" }, { title: "asc" }] }));
export const getService = cache(async (slug: string) => prisma.service.findFirst({ where: { slug, published: true } }));

export const getProjects = cache(async () => prisma.project.findMany({ where: { published: true }, orderBy: [{ status: "asc" }, { startDate: "desc" }] }));
export const getProject = cache(async (slug: string) => prisma.project.findFirst({ where: { slug, published: true } }));

export const getGallery = cache(async () => prisma.galleryImage.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }));

export const getPublications = cache(async () => prisma.publication.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } }));

export const getOrgUnits = cache(async () => prisma.orgUnit.findMany({ orderBy: [{ order: "asc" }, { name: "asc" }] }));

export const getPlatformCounts = cache(async () => {
  const [services, projects, publications] = await Promise.all([
    prisma.service.count({ where: { published: true } }),
    prisma.project.count({ where: { published: true } }),
    prisma.publication.count({ where: { status: "PUBLISHED" } }),
  ]);
  return { services, projects, publications };
});

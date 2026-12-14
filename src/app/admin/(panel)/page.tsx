import Link from "next/link";
import { ArrowRight, FileText, HardHat, Inbox, Mail, Newspaper, Plus, ConciergeBell, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { requestStatusLabels, requestTypeLabels } from "@/lib/labels";
import { AdminHeader, Card, StatusPill } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

const actionLabels: Record<string, string> = { create: "a créé", update: "a modifié", delete: "a supprimé", login: "s'est connecté(e)" };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ refus?: string }> }) {
  const user = (await getCurrentUser())!;
  const { refus } = await searchParams;
  const since = new Date(Date.now() - 30 * 86400_000);
  const [articles, drafts, projects, services, publications, subscribers, reqByStatus, reqByType, recentReq, logs, req30] = await Promise.all([
    prisma.article.count({ where: { status: "PUBLISHED" } }),
    prisma.article.count({ where: { status: "DRAFT" } }),
    prisma.project.count(),
    prisma.service.count({ where: { published: true } }),
    prisma.publication.count({ where: { status: "PUBLISHED" } }),
    prisma.newsletterSubscriber.count(),
    prisma.citizenRequest.groupBy({ by: ["status"], _count: true }),
    prisma.citizenRequest.groupBy({ by: ["type"], _count: true, where: { createdAt: { gte: since } } }),
    prisma.citizenRequest.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { user: { select: { name: true } } } }),
    prisma.citizenRequest.count({ where: { createdAt: { gte: since } } }),
  ]);
  const st = (s: string) => reqByStatus.find((r) => r.status === s)?._count ?? 0;
  const maxType = Math.max(1, ...reqByType.map((t) => t._count));

  const tiles = [
    { label: "Actualités publiées", value: articles, sub: `${drafts} brouillon(s)`, Icon: Newspaper, href: "/admin/contenus/actualites", perm: "articles" as const },
    { label: "Projets suivis", value: projects, Icon: HardHat, href: "/admin/contenus/projets", perm: "projects" as const },
    { label: "Fiches services", value: services, Icon: ConciergeBell, href: "/admin/contenus/services", perm: "services" as const },
    { label: "Documents publiés", value: publications, Icon: FileText, href: "/admin/contenus/publications", perm: "publications" as const },
    { label: "Abonnés newsletter", value: subscribers, Icon: Mail, href: "/admin/newsletter", perm: "newsletter" as const },
    { label: "Demandes (30 jours)", value: req30, Icon: Inbox, href: "/admin/demandes", perm: "requests" as const },
  ].filter((t) => can(user.role, t.perm));

  return (
    <>
      {refus && <p className="mb-6 flex items-center gap-2 rounded-xl bg-[#F6E1DC] px-4 py-3 text-sm text-[#8A3A2C]"><ShieldAlert className="h-4 w-4" /> Votre rôle ne permet pas d&apos;accéder à cette rubrique.</p>}
      <AdminHeader
        title={`Bonjour, ${user.name.split(" ")[0]}`}
        description="Vue d'ensemble de l'activité du portail."
        actions={
          <>
            {can(user.role, "articles") && <Link href="/admin/contenus/actualites/nouveau" className="btn btn-royal !py-2.5"><Plus className="h-4 w-4" /> Nouvelle actualité</Link>}
            {can(user.role, "requests") && <Link href="/admin/demandes?statut=RECU" className="btn btn-outline !py-2.5">Demandes à traiter ({st("RECU")})</Link>}
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(({ label, value, sub, Icon, href }) => (
          <Link key={label} href={href} className="group rounded-2xl border border-royal/10 bg-white p-6 transition hover:border-royal/30 hover:shadow-soft">
            <div className="flex items-center justify-between">
              <Icon className="h-5 w-5 text-leaf-600" />
              <ArrowRight className="h-4 w-4 text-royal/30 transition group-hover:translate-x-1 group-hover:text-royal" />
            </div>
            <p className="mt-5 font-serif text-4xl font-semibold text-royal">{value}</p>
            <p className="mt-1 text-sm font-semibold text-stone-700">{label}</p>
            {sub && <p className="text-xs text-stone-500">{sub}</p>}
          </Link>
        ))}
      </div>

      {can(user.role, "requests") && (
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2">
            <h2 className="font-semibold text-royal">Demandes citoyennes par statut</h2>
            <ul className="mt-5 space-y-3">
              {(["RECU", "EN_COURS", "TRAITE", "CLOS"] as const).map((s) => (
                <li key={s} className="flex items-center justify-between text-sm">
                  <Link href={`/admin/demandes?statut=${s}`} className="hover:underline">{requestStatusLabels[s]}</Link>
                  <span className="font-serif text-xl text-royal">{st(s)}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold text-royal">Par type (30 derniers jours)</h3>
            <ul className="mt-3 space-y-2.5">
              {reqByType.length === 0 && <li className="text-sm text-stone-500">Aucune demande sur la période.</li>}
              {reqByType.sort((a, b) => b._count - a._count).map((t) => (
                <li key={t.type}>
                  <div className="flex justify-between text-xs text-stone-700"><span>{requestTypeLabels[t.type]}</span><span className="font-semibold">{t._count}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-stone"><div className="h-full rounded-full bg-royal" style={{ width: `${(t._count / maxType) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-royal">Dernières demandes</h2>
              <Link href="/admin/demandes" className="text-sm font-semibold text-royal hover:underline">Tout voir</Link>
            </div>
            <ul className="mt-4 divide-y divide-royal/10">
              {recentReq.length === 0 && <li className="py-6 text-sm text-stone-500">Aucune demande reçue.</li>}
              {recentReq.map((r) => (
                <li key={r.id}>
                  <Link href={`/admin/demandes/${r.id}`} className="flex items-center justify-between gap-4 py-3 hover:bg-mist/60">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-royal">{r.subject}</span>
                      <span className="text-xs text-stone-500">{r.reference} · {requestTypeLabels[r.type]} · {formatDate(r.createdAt, true)}</span>
                    </span>
                    <StatusPill tone={r.status === "RECU" ? "amber" : r.status === "EN_COURS" ? "royal" : r.status === "TRAITE" ? "green" : "gray"}>{requestStatusLabels[r.status]}</StatusPill>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      <Card className="mt-6">
        <h2 className="font-semibold text-royal">Journal d&apos;activité</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {logs.map((l) => (
            <li key={l.id} className="flex flex-wrap justify-between gap-2">
              <span><strong className="text-royal">{l.user?.name || "Système"}</strong> {actionLabels[l.action] || l.action} {l.action !== "login" && <>« {l.label} » <span className="text-stone-500">({l.entity})</span></>}</span>
              <span className="text-xs text-stone-500">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Ndjamena" }).format(l.createdAt)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

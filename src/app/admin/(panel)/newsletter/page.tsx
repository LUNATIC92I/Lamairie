import { Download } from "lucide-react";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/auth";
import { deleteSubscriber } from "@/lib/actions/admin";
import { DeleteForm } from "@/components/admin/ConfirmButton";
import { AdminHeader } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Newsletter() {
  await requirePermission("newsletter");
  const subs = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <AdminHeader title="Lettre d'information" description={`${subs.length} abonné(s)`} actions={<a href="/admin/newsletter/export" className="btn btn-royal !py-2.5"><Download className="h-4 w-4" /> Exporter (CSV)</a>} />
      <div className="overflow-hidden rounded-2xl border border-royal/10 bg-white">
        <ul className="divide-y divide-royal/5">
          {subs.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
              <span className="font-semibold text-royal">{s.email}</span>
              <span className="flex items-center gap-4 text-stone-500">{formatDate(s.createdAt, true)} <DeleteForm action={deleteSubscriber.bind(null, s.id)} label="Retirer" confirm="Retirer cet abonné ?" /></span>
            </li>
          ))}
          {subs.length === 0 && <li className="px-5 py-12 text-center text-stone-500">Aucun abonné pour le moment.</li>}
        </ul>
      </div>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";
import { loadResource, relationOptions, toFormValues } from "@/lib/admin/load";
import { deleteResource, saveResource } from "@/lib/actions/admin";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { DeleteForm } from "@/components/admin/ConfirmButton";
import { AdminHeader } from "@/components/admin/ui";

export default async function EditResource({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource: key, id } = await params;
  const { resource } = await loadResource(key);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const row = await (prisma as any)[resource.model].findUnique({ where: { id } });
  if (!row) notFound();
  const pub = resource.publicPath?.(row);
  return (
    <>
      <AdminHeader
        title={String(row[resource.titleField])}
        description={`Dernière modification : ${row.updatedAt ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Ndjamena" }).format(row.updatedAt) : "—"}`}
        back={`/admin/contenus/${resource.key}`}
        actions={
          <>
            {pub && <Link href={pub} target="_blank" className="btn btn-outline !py-2"><ExternalLink className="h-4 w-4" /> Voir en ligne</Link>}
            <DeleteForm action={deleteResource.bind(null, resource.key, id)} />
          </>
        }
      />
      <ResourceForm fields={resource.fields} values={toFormValues(resource.fields, row)} action={saveResource.bind(null, resource.key, id)} relations={await relationOptions(resource.key, id)} />
    </>
  );
}

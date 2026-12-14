import { loadResource, relationOptions, toFormValues } from "@/lib/admin/load";
import { saveResource } from "@/lib/actions/admin";
import { ResourceForm } from "@/components/admin/ResourceForm";
import { AdminHeader } from "@/components/admin/ui";

export default async function NewResource({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await loadResource((await params).resource);
  const defaults = toFormValues(resource.fields, null);
  // Valeurs par défaut utiles
  if ("status" in defaults && resource.fields.find((f) => f.name === "status")?.options?.some((o) => o.value === "DRAFT")) defaults.status = "DRAFT";
  if ("publishedAt" in defaults) defaults.publishedAt = new Date().toISOString().slice(0, 10);
  if ("published" in defaults) defaults.published = true;
  if ("progress" in defaults) defaults.progress = 0;
  if ("order" in defaults) defaults.order = 0;

  return (
    <>
      <AdminHeader title={`${resource.feminine ? "Nouvelle" : "Nouveau"} ${resource.singular}`} back={`/admin/contenus/${resource.key}`} />
      <ResourceForm fields={resource.fields} values={defaults} action={saveResource.bind(null, resource.key, null)} relations={await relationOptions(resource.key)} />
    </>
  );
}

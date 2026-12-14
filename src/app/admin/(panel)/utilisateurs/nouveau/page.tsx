import { requirePermission } from "@/lib/auth";
import { saveUser } from "@/lib/actions/admin";
import { ActionForm } from "@/components/admin/ActionForm";
import { UserFields } from "@/components/admin/UserFields";
import { AdminHeader } from "@/components/admin/ui";

export default async function NewUser() {
  await requirePermission("users");
  return (
    <>
      <AdminHeader title="Nouvel utilisateur" back="/admin/utilisateurs" />
      <ActionForm action={saveUser.bind(null, null)} submitLabel="Créer le compte"><UserFields /></ActionForm>
    </>
  );
}

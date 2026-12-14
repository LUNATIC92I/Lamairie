import { requirePermission } from "@/lib/auth";
import { changeOwnPassword } from "@/lib/actions/auth";
import { ActionForm, F } from "@/components/admin/ActionForm";
import { AdminHeader } from "@/components/admin/ui";

export default async function Compte() {
  const me = await requirePermission("dashboard");
  return (
    <>
      <AdminHeader title="Mon mot de passe" description={me.email} />
      <ActionForm action={changeOwnPassword} submitLabel="Modifier le mot de passe" className="max-w-xl">
        <div className="grid gap-5">
          <F label="Mot de passe actuel" name="current" type="password" />
          <F label="Nouveau mot de passe" name="next" type="password" help="10 caractères minimum, avec majuscule, minuscule et chiffre." />
          <F label="Confirmation" name="confirm" type="password" />
        </div>
      </ActionForm>
    </>
  );
}

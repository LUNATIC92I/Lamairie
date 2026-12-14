import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/lib/auth";
import { deleteUser, saveUser } from "@/lib/actions/admin";
import { ActionForm } from "@/components/admin/ActionForm";
import { DeleteForm } from "@/components/admin/ConfirmButton";
import { UserFields } from "@/components/admin/UserFields";
import { AdminHeader } from "@/components/admin/ui";

export default async function EditUser({ params }: { params: Promise<{ id: string }> }) {
  const me = await requirePermission("users");
  const { id } = await params;
  const u = await prisma.user.findUnique({ where: { id } });
  if (!u) notFound();
  return (
    <>
      <AdminHeader title={u.name} description={u.email} back="/admin/utilisateurs" actions={u.id !== me.id ? <DeleteForm action={deleteUser.bind(null, u.id)} /> : undefined} />
      <ActionForm action={saveUser.bind(null, u.id)}><UserFields user={u} /></ActionForm>
    </>
  );
}

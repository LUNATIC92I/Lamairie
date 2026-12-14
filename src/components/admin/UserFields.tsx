import { roleLabels } from "@/lib/labels";
import { F } from "./ActionForm";

export function UserFields({ user }: { user?: { name: string; email: string; role: string; active: boolean } }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <F label="Nom complet" name="name" defaultValue={user?.name} half required />
      <F label="Courriel" name="email" type="email" defaultValue={user?.email} half required />
      <div>
        <label htmlFor="role" className="field-label">Rôle</label>
        <select id="role" name="role" defaultValue={user?.role || "EDITOR"} className="field">
          {Object.entries(roleLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </div>
      <label className="flex items-center gap-3 self-end pb-3 text-sm font-semibold text-royal">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} className="h-5 w-5 accent-[#124091]" /> Compte actif
      </label>
      <F label={user ? "Nouveau mot de passe (laisser vide pour conserver)" : "Mot de passe"} name="password" type="password" required={!user} help="10 caractères minimum, avec majuscule, minuscule et chiffre." />
    </div>
  );
}

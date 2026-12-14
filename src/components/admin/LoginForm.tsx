"use client";
import { useActionState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { login, type AuthState } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(login, { ok: false });
  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="email" className="field-label">Adresse électronique</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="field-label">Mot de passe</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      {state.message && <p role="alert" className="rounded-lg bg-[#A64B3C]/10 px-3 py-2 text-sm text-[#A64B3C]">{state.message}</p>}
      <button disabled={pending} className="btn btn-royal w-full">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Se connecter</button>
    </form>
  );
}

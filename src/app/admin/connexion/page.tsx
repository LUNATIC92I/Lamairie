import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getCurrentUser } from "@/lib/auth";
import { brand } from "@/config/site";
import { photos } from "@/config/images";

export const metadata: Metadata = { title: "Connexion" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/admin");
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-royal-950 lg:block">
        <Image src={photos.hero.src} alt="" fill sizes="50vw" className="object-cover opacity-40" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/40 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="eyebrow eyebrow-light">Espace réservé</p>
          <p className="mt-4 font-serif text-4xl">Administration du portail officiel de la Mairie de N&apos;Djamena.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Image src={brand.logo} alt={brand.logoAlt} width={84} height={84} className="mx-auto rounded-full" priority />
          <h1 className="mt-6 text-center font-serif text-3xl font-semibold text-royal">Connexion</h1>
          <p className="mb-8 mt-2 text-center text-sm text-stone-700">Accès réservé aux agents habilités.</p>
          <LoginForm />
          <p className="mt-8 text-center text-xs text-stone-500">
            Toutes les connexions sont journalisées. <Link href="/" className="underline">Retour au site public</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { brand } from "@/config/site";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-royal-950 px-6 text-center text-white">
      <div className="absolute inset-0 bg-weave-light opacity-50" aria-hidden />
      <Image src={brand.logo} alt="" width={88} height={88} className="relative rounded-full bg-white" />
      <p className="relative mt-10 font-serif text-[7rem] font-semibold leading-none text-leaf-300">404</p>
      <h1 className="relative mt-4 font-serif text-3xl text-white">Cette page est introuvable.</h1>
      <p className="relative mt-3 max-w-md text-white/70">Elle a peut-être été déplacée ou n&apos;existe plus. Revenez à l&apos;accueil ou consultez nos services.</p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-leaf">Retour à l&apos;accueil</Link>
        <Link href="/services" className="btn btn-ghost-light">Services municipaux</Link>
      </div>
    </main>
  );
}

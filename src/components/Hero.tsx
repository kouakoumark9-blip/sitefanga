import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/** Grand visuel plein écran, titre en majuscules aligné en bas à droite (mise en page du template). */
export function Hero() {
  return (
    <section id="accueil" className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-ink text-white on-dark sm:min-h-[36rem] lg:h-[calc(100svh-6rem)] lg:max-h-[48rem]">
      <Image
        src="/images/hero-chantier.webp"
        alt="Ouvriers en casque et gilet sur un chantier de construction, armatures et béton frais au premier plan"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[65%_50%]"
      />
      {/* Voile bleuté + dégradé sombre en bas à droite : lisibilité du titre (AA) */}
      <div className="absolute inset-0 -z-10 bg-brand/25 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" aria-hidden="true" />

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 text-right sm:pb-20">
        <h1 className="font-bold uppercase leading-tight drop-shadow-lg">
          <span className="block text-2xl sm:text-4xl">Bâtissons l&apos;avenir d&apos;Abidjan</span>
          <span className="block text-3xl sm:text-5xl lg:text-6xl">avec rigueur et expertise.</span>
        </h1>
        <div className="mt-6 flex flex-col items-end gap-3 sm:flex-row sm:justify-end">
          <Link prefetch={false} href="/contact/" className="inline-block bg-brand px-6 py-3 text-sm font-semibold uppercase hover:bg-brand-dark">
            Demander un devis
          </Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-track-place="hero"
            className="inline-flex items-center gap-2 bg-whatsapp px-6 py-3 text-sm font-semibold uppercase hover:bg-whatsapp-dark"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

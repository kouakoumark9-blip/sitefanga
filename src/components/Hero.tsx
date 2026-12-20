import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/** Héro plein écran : photo à droite fondue dans un fond sombre, titre géant à gauche, CTA carrés. */
export function Hero() {
  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-slate-900 text-white on-dark">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-1/2">
        <Image
          src="/images/affiche-equipe.webp"
          alt="Deux professionnels du BTP en casque et gilet de sécurité consultant un plan sur un chantier à Abidjan"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
        {/* Fondu vers le fond sombre : garantit la lisibilité du texte (AA) */}
        <div className="absolute inset-0 bg-slate-900/80 lg:bg-gradient-to-r lg:from-slate-900 lg:via-slate-900/0 lg:to-transparent lg:via-30%" aria-hidden="true" />
      </div>

      <div className="mx-auto flex min-h-[32rem] max-w-6xl flex-col justify-center px-4 py-20 sm:min-h-[38rem] lg:min-h-[42rem]">
        <p className="inline-block self-start rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold">
          Cocody Angré · Abidjan, Côte d&apos;Ivoire
        </p>
        <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
          Bâtissons l&apos;avenir d&apos;Abidjan avec <span className="text-accent">rigueur et expertise.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-slate-200">
          Construction de bâtiments, rénovation, génie civil et travaux publics : FANGA GROUP vous accompagne de
          l&apos;étude au chantier livré, avec un devis détaillé en FCFA et un suivi transparent.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-brand px-8 py-4 text-base font-bold text-white hover:bg-brand-dark">
            Demander un devis
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-track-place="hero"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp px-8 py-4 text-base font-bold text-white hover:bg-whatsapp-dark"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

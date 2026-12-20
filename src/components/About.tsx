import Image from "next/image";
import { company } from "@/data/company";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

/** « Qui sommes-nous ? » : texte à gauche, visuel avec logo à droite. */
export function About() {
  return (
    <section id="apropos" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Qui sommes-nous ?" />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg font-bold uppercase leading-snug text-ink sm:text-xl">
              {company.name} est une entreprise de bâtiment et travaux publics implantée à Cocody Angré, Abidjan,
              en Côte d&apos;Ivoire.
            </p>
            <p className="mt-4 text-slate-600">
              Construction de bâtiments, travaux publics, génie civil, réhabilitation et rénovation, études
              techniques : nous accompagnons particuliers, entreprises et membres de la diaspora, de l&apos;étude au
              chantier livré, avec des devis détaillés en FCFA.
            </p>
            <a href="#contact" className="mt-5 inline-block font-bold text-brand hover:underline">
              Nous contacter
            </a>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/realisations/construction-immeuble.webp"
              alt="Immeuble en construction à Abidjan"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-white/95 px-6 py-4 shadow-lg">
                <Image src={company.logoSrc} alt="" width={720} height={183} className="h-16 w-auto sm:h-20" />
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

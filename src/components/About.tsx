import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

/** « Qui sommes-nous ? » : texte à gauche, visuel avec logo à droite. */
export function About({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="apropos" className={`bg-white ${teaser ? "py-16 sm:py-24" : "py-12 sm:py-16"}`}>
      <div className="mx-auto max-w-6xl px-4">
        {teaser && <SectionHeading title="Qui sommes-nous ?" />}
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
            <Link
              prefetch={false}
              href={teaser ? "/qui-sommes-nous/" : "/contact/"}
              className="mt-5 inline-block font-bold text-brand hover:underline"
            >
              {teaser ? "En savoir plus" : "Nous contacter"}
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="relative ml-auto aspect-[1024/991] w-full max-w-md overflow-hidden bg-white">
            <Image
              src="/images/equipe.webp"
              alt="L'équipe FANGA GROUP"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-top mix-blend-multiply"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[12%] border-t-4 border-accent bg-navy" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

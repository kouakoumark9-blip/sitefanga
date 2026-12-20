import { FileText, HardHat, KeyRound, MessageCircle, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const steps: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Contact", text: "Vous nous écrivez, nous appelez ou envoyez un message WhatsApp. Nous écoutons votre besoin.", icon: MessageCircle },
  { title: "Étude et devis", text: "Visite ou analyse du projet, puis devis détaillé en FCFA, poste par poste, sans engagement.", icon: FileText },
  { title: "Réalisation", text: "Nos équipes interviennent selon le planning validé, avec un point d'avancement régulier.", icon: HardHat },
  { title: "Livraison et suivi", text: "Réception des travaux ensemble, remise de l'ouvrage et suivi après livraison.", icon: KeyRound },
];

/** Flèche courbe entre deux étapes (desktop uniquement). */
function Arrow() {
  return (
    <svg viewBox="0 0 90 30" className="hidden w-16 shrink-0 self-start text-accent lg:mt-20 lg:block" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M2 24C25 4 55 2 84 14" />
      <path d="m74 8 11 6-9 9" />
    </svg>
  );
}

export function Process() {
  return (
    <section id="process" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Comment ça marche" title="Votre projet en 4 étapes simples" intro="Un parcours clair, de votre premier message à la remise des clés." />
        <ol className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          {steps.map((step, index) => (
            <li key={step.title} className="contents">
              <Reveal delay={index * 0.08} className="w-full max-w-[16rem] text-center">
                <div className="relative mx-auto flex size-40 items-center justify-center rounded-full bg-white shadow-sm">
                  <div className="flex size-32 items-center justify-center rounded-full border border-dashed border-slate-400 text-ink">
                    <step.icon className="size-12" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className="absolute right-1 top-2 flex size-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-ink">
                  <span className="sr-only">Étape {index + 1} : </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-slate-700">{step.text}</p>
              </Reveal>
              {index < steps.length - 1 && <Arrow />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

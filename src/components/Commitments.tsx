import { HardHat, MapPin, ReceiptText, Video } from "lucide-react";
import { company } from "@/data/company";

const items = [
  { icon: MapPin, label: "Ancrage local à Angré" },
  { icon: ReceiptText, label: "Devis détaillés en FCFA" },
  { icon: HardHat, label: "Sécurité sur les chantiers" },
  { icon: Video, label: "Suivi à distance pour la diaspora" },
];

/** Bande bleue « Nos engagements » : grand mot en filigrane, 4 icônes au trait. */
export function Commitments() {
  return (
    <section aria-labelledby="engagements-titre" className="on-dark relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <p className="pointer-events-none absolute inset-x-0 top-10 select-none text-center text-6xl font-extrabold uppercase text-white/10 sm:top-12 sm:text-8xl" aria-hidden="true">
        Engagements
      </p>
      <div className="relative mx-auto max-w-6xl px-4 text-center">
        <h2 id="engagements-titre" className="text-3xl font-bold uppercase text-sky-light sm:text-5xl">Nos engagements</h2>
        <p className="mx-auto mt-6 max-w-xl text-blue-50">
          Chez <strong>{company.name}</strong>, chaque chantier repose sur quatre engagements :
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-10 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.label} className="flex flex-col items-center">
              <item.icon className="size-16" strokeWidth={1.1} aria-hidden="true" />
              <span className="mt-4 max-w-[14rem] text-sm uppercase sm:text-base">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

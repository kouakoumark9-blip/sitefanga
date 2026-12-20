import { Camera, HardHat, MapPin, ReceiptText } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const reasons = [
  {
    icon: MapPin,
    title: "Ancrés à Angré, à Abidjan",
    text: "Notre équipe est basée à Cocody Angré : nous connaissons le terrain, les quartiers, les fournisseurs et les contraintes locales. Venez nous voir, nous sommes proches.",
  },
  {
    icon: ReceiptText,
    title: "Devis détaillés en FCFA",
    text: "Chaque poste est chiffré en francs CFA, avec quantités et matériaux. Pas de mauvaise surprise : vous savez ce que vous payez avant de signer.",
  },
  {
    icon: HardHat,
    title: "La sécurité avant tout",
    text: "Équipements de protection, chantier balisé, consignes claires : nous protégeons nos équipes, vos proches et vos voisins du début à la fin des travaux.",
  },
  {
    icon: Camera,
    title: "Un suivi pensé pour la diaspora",
    text: "Vous vivez à l'étranger ? Suivez votre chantier à distance : photos régulières, appels vidéo et points d'avancement pour décider sereinement, où que vous soyez.",
  },
];

export function WhyUs() {
  return (
    <section id="apropos" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Pourquoi FANGA GROUP"
          title="Un partenaire de confiance, près de chez vous"
          intro="Construire est un engagement important. Voici ce que vous pouvez attendre de nous."
        />
        <ul className="grid gap-6 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal delay={(index % 2) * 0.08} className="h-full">
                <div className="flex h-full gap-4 rounded-lg card-top bg-surface p-6 shadow-sm">
                  <reason.icon className="size-9 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-bold text-ink">{reason.title}</h3>
                    <p className="mt-2 text-slate-700">{reason.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

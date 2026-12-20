import { Camera, HardHat, MapPin, ReceiptText } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const reasons = [
  { icon: MapPin, title: "Basés à Angré", text: "Une équipe locale, proche de vous." },
  { icon: ReceiptText, title: "Devis en FCFA", text: "Détaillé, poste par poste." },
  { icon: HardHat, title: "Chantiers sécurisés", text: "Protection de nos équipes et du voisinage." },
  { icon: Camera, title: "Suivi à distance", text: "Photos et appels vidéo pour la diaspora." },
];

export function WhyUs() {
  return (
    <section id="apropos" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHeading title="Pourquoi FANGA GROUP" />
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

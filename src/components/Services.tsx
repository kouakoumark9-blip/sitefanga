import Image from "next/image";
import { ArrowUpRight, Building2, ClipboardList, Construction, HardHat, Hammer, Ruler, type LucideIcon } from "lucide-react";
import { services, type ServiceId } from "@/data/services";
import { QuoteLink } from "./QuoteLink";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const icons: Record<ServiceId, LucideIcon> = {
  construction: Building2,
  "travaux-publics": Construction,
  "genie-civil": HardHat,
  renovation: Hammer,
  etudes: Ruler,
  divers: ClipboardList,
};

/** Cartes : titre, texte, lien devis, puis image avec pastille d'icône à cheval sur son coin. */
export function Services() {
  return (
    <section id="services" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Nos prestations"
          title="Un seul partenaire pour tous vos projets BTP"
          intro="Six domaines d'intervention, une même exigence : des ouvrages solides, des délais tenus et un prix clair dès le départ."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.id];
            return (
              <li key={service.id}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-lg">
                    <div className="flex flex-1 flex-col p-6 pb-4">
                      <h3 className="text-xl font-bold text-ink group-hover:text-brand">{service.title}</h3>
                      <p className="mt-3 flex-1 text-slate-700">{service.pitch}</p>
                      <QuoteLink
                        projectType={service.title}
                        className="mt-5 inline-flex items-center gap-3 font-bold text-ink hover:text-brand"
                        icon={
                          <span className="flex size-9 items-center justify-center rounded-full bg-accent/20 text-accent-text">
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </span>
                        }
                      />
                    </div>
                    <div className="relative mx-4 mb-4 aspect-[16/10] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-0 top-0 flex size-14 items-center justify-center bg-brand text-white">
                        <Icon className="size-7" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

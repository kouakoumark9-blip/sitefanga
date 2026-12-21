import Image from "next/image";
import { Building2, ClipboardList, Construction, HardHat, Hammer, Ruler, type LucideIcon } from "lucide-react";
import { services, type ServiceId } from "@/data/services";
import Link from "next/link";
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

/** Cartes photo avec bandeau bleu (intitulé + onglet biseauté avec icône). Un clic ouvre la page du service. */
export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <section id="services" className={`bg-white ${heading ? "py-16 sm:py-24" : "py-12 sm:py-16"}`}>
      <div className="mx-auto max-w-6xl px-4">
        {heading && <SectionHeading title="Nos services" />}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.id];
            return (
              <li key={service.id}>
                <Reveal delay={(index % 3) * 0.06}>
                  <Link href={`/services/${service.id}/`} prefetch={false} aria-label={`${service.title} : en savoir plus`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex h-14 items-stretch bg-brand text-white group-hover:bg-brand-dark">
                      <span className="flex flex-1 items-center px-4 text-sm font-bold uppercase sm:text-base">{service.title}</span>
                      <span className="flex w-20 items-center justify-center bg-navy [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%,12%_50%)]">
                        <Icon className="ml-3 size-6" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTop } from "@/components/ScrollToTop";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};
  return {
    title: `${service.title} à Abidjan`,
    description: `${service.title} à Abidjan avec FANGA GROUP : ${service.pitch} Demandez un devis gratuit.`.slice(0, 155),
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.id !== service.id);
  const message = `Bonjour FANGA GROUP, je souhaite un devis pour : ${service.title}.`;

  return (
    <>
      <Header />
      <main id="contenu">
        <section className="relative isolate flex min-h-[18rem] items-end overflow-hidden bg-ink text-white on-dark sm:min-h-[22rem]">
          <Image src={service.image} alt={service.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-black/20" aria-hidden="true" />
          <div className="mx-auto w-full max-w-6xl px-4 pb-10">
            <p className="text-sm font-semibold uppercase text-accent-soft">Nos services</p>
            <h1 className="mt-2 text-3xl font-extrabold uppercase drop-shadow-lg sm:text-5xl">{service.title}</h1>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[2fr_1fr]">
            <div>
              <p className="text-lg font-bold uppercase leading-snug text-ink sm:text-xl">{service.pitch}</p>
              <ul className="mt-6 space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-700">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-slate-600">
                Zone d&apos;intervention : {company.serviceArea}. Devis détaillé en FCFA.
              </p>
            </div>

            <aside className="h-fit bg-surface p-6 card-top">
              <h2 className="text-lg font-bold text-ink">Un projet ?</h2>
              <p className="mt-2 text-sm text-slate-600">Décrivez-le-nous, nous vous répondons avec un devis.</p>
              <Link
                href={`/?projet=${encodeURIComponent(service.title)}#contact`}
                prefetch={false}
                className="mt-5 block bg-brand px-5 py-3 text-center text-sm font-semibold uppercase text-white hover:bg-brand-dark"
              >
                Demander un devis
              </Link>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                data-track-place="service"
                className="mt-3 flex items-center justify-center gap-2 bg-whatsapp px-5 py-3 text-sm font-semibold uppercase text-white hover:bg-whatsapp-dark"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              <a
                href={`tel:${company.phones[0].tel}`}
                className="mt-3 flex items-center justify-center gap-2 border border-ink/20 px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
              >
                <Phone className="size-4" aria-hidden="true" /> {company.phones[0].display}
              </a>
            </aside>
          </div>
        </section>

        <section className="bg-surface py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-xl font-extrabold uppercase text-ink">Nos autres services</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {others.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.id}/`}
                    prefetch={false}
                    className="inline-block border-b-4 border-accent bg-white px-4 py-3 text-sm font-bold text-ink shadow-sm hover:bg-brand hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}

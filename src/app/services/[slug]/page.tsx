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

const steps = [
  { title: "Échange", text: "Vous nous présentez votre projet par téléphone, WhatsApp ou formulaire." },
  { title: "Étude et devis", text: "Nous étudions votre besoin et vous remettons un devis détaillé en FCFA." },
  { title: "Réalisation", text: "Nos équipes réalisent les travaux selon le devis et les plans validés." },
  { title: "Suivi et livraison", text: "Vous suivez l'avancement, sur place ou à distance, jusqu'à la remise du chantier." },
] as const;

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
              <p className="mt-4 leading-relaxed text-slate-600">{service.intro}</p>
              {service.details.map((para) => (
                <p key={para.slice(0, 24)} className="mt-4 leading-relaxed text-slate-600">{para}</p>
              ))}
              <h2 className="mt-8 text-xl font-extrabold uppercase text-ink">À qui s&apos;adresse ce service</h2>
              <ul className="mt-4 space-y-2">
                {service.who.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-slate-700">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-slate-600">Zone d&apos;intervention : {company.serviceArea}. Devis détaillé en FCFA.</p>
            </div>

            <aside className="h-fit bg-surface p-6 card-top">
              <h2 className="text-lg font-bold text-ink">Un projet ?</h2>
              <p className="mt-2 text-sm text-slate-600">Décrivez-le-nous, nous vous répondons avec un devis.</p>
              <Link
                href={`/contact/?projet=${encodeURIComponent(service.title)}`}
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

        <section className="bg-surface py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-extrabold uppercase text-ink">Ce que comprend ce service</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.scope.map((item) => (
                <li key={item.title} className="bg-white p-6 shadow-sm card-top">
                  <h3 className="flex items-center gap-2 text-base font-bold text-ink">
                    <Check className="size-5 shrink-0 text-brand" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="on-dark bg-navy py-14 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-extrabold uppercase text-accent-soft">Comment nous travaillons</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.title} className="border-t-4 border-accent pt-4">
                  <span className="text-3xl font-extrabold text-white/30">0{i + 1}</span>
                  <h3 className="mt-1 text-base font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-2xl font-extrabold uppercase text-ink">Questions fréquentes</h2>
            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {service.faq.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                    {item.q}
                    <span aria-hidden="true" className="text-xl text-brand transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-accent py-10 text-ink">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center">
            <p className="text-xl font-extrabold uppercase sm:text-2xl">{service.title} : parlons de votre projet</p>
            <Link
              href={`/contact/?projet=${encodeURIComponent(service.title)}`}
              prefetch={false}
              className="bg-ink px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-brand"
            >
              Demander un devis
            </Link>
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

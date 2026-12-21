import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { About } from "@/components/About";
import { Commitments } from "@/components/Commitments";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { company } from "@/data/company";
import { processSteps } from "@/data/process";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Qui sommes-nous ?",
  description:
    "FANGA GROUP, entreprise de bâtiment et travaux publics à Cocody Angré, Abidjan : notre activité, nos clients, notre façon de travailler et nos engagements.",
  alternates: { canonical: "/qui-sommes-nous" },
};

const clients = [
  { title: "Particuliers", text: "Vous construisez ou rénovez votre maison, votre villa ou votre logement." },
  { title: "Diaspora", text: "Vous vivez à l'étranger et vous voulez un chantier suivi à distance, avec des nouvelles régulières." },
  { title: "Entreprises", text: "Vous aménagez, agrandissez ou remettez en état vos bureaux, commerces ou locaux." },
  { title: "Investisseurs et promoteurs", text: "Vous lancez un immeuble ou un programme immobilier et cherchez un partenaire de réalisation." },
] as const;

export default function AboutPage() {
  return (
    <PageShell>
      <PageBanner
        title="Qui sommes-nous ?"
        intro="Bâtissons l'avenir d'Abidjan avec rigueur et expertise : c'est la promesse de FANGA GROUP."
      />
      <About />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold uppercase text-ink">Notre activité</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            {company.name} couvre l&apos;ensemble du bâtiment et des travaux publics, de l&apos;étude du projet à la
            livraison du chantier. Six prestations, un seul interlocuteur.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  prefetch={false}
                  href={`/services/${s.id}/`}
                  className="group block h-full bg-white p-5 shadow-sm card-top hover:bg-brand hover:text-white"
                >
                  <h3 className="flex items-center justify-between gap-3 font-bold">
                    {s.title}
                    <ArrowRight className="size-5 shrink-0 text-brand group-hover:text-white" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 group-hover:text-blue-50">{s.pitch}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold uppercase text-ink">Pour qui travaillons-nous ?</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c) => (
              <li key={c.title} className="border-t-4 border-accent bg-surface p-5">
                <h3 className="font-bold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold uppercase text-accent-soft">Notre façon de travailler</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="border-t-4 border-accent pt-4">
                <span className="text-3xl font-extrabold text-white/30">0{i + 1}</span>
                <h3 className="mt-1 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Commitments />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold uppercase text-ink">Où nous trouver</h2>
            <p className="mt-3 text-slate-600">
              Notre siège est à Cocody Angré, à Abidjan. Nous intervenons sur {company.serviceArea.toLowerCase()}.
            </p>
            <ul className="mt-6 space-y-4 text-slate-800">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {company.address.street}, {company.address.locality}
                  <br />
                  <span className="text-sm text-slate-600">{company.address.landmark}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="space-y-1">
                  {company.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="block font-medium hover:underline">
                      {p.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="font-medium hover:underline">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="text-sm">
                  {company.hours.map((h) => (
                    <span key={h.days} className="block">
                      <strong>{h.days} :</strong> {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-center bg-accent p-8 text-ink">
            <h2 className="text-2xl font-extrabold uppercase">Parlons de votre projet</h2>
            <p className="mt-3">Décrivez-nous votre besoin : nous vous répondons avec un devis détaillé en FCFA.</p>
            <Link
              prefetch={false}
              href="/contact/"
              className="mt-6 inline-block self-start bg-ink px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-brand"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

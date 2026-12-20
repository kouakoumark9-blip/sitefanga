import { ExternalLink } from "lucide-react";
import { company } from "@/data/company";
import { navLinks, withBase } from "@/lib/site";
import { Logo } from "./Logo";
import { FacebookIcon, TikTokIcon } from "./Icons";

export function Footer() {
  const { facebook, tiktok } = company.social;
  return (
    // pb-28 sur mobile : le bouton WhatsApp flottant ne masque jamais le bas du pied de page
    <footer className="on-dark bg-ink pb-28 text-white sm:pb-0">
      <div className="hazard-band" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <span className="inline-block rounded-md bg-white px-3 py-2"><Logo className="h-12" /></span>
          <p className="mt-4 text-sm text-blue-100">
            {company.address.street}, {company.address.locality}
            <br />
            Zone d&apos;intervention : {company.serviceArea}.
          </p>
        </div>

        <nav aria-label="Liens rapides">
          <h2 className="text-base font-bold text-accent-soft">Liens rapides</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={withBase(l.href)} className="underline-offset-4 hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold text-accent-soft">Horaires</h2>
          <dl className="mt-3 space-y-1 text-sm">
            {company.hours.map((h) => (
              <div key={h.days}>
                <dt className="inline font-semibold">{h.days} : </dt>
                <dd className="inline">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-base font-bold text-accent-soft">Suivez-nous</h2>
          <ul className="mt-3 flex gap-3">
            {facebook && (
              <li>
                <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="FANGA GROUP sur Facebook (nouvelle fenêtre)" className="flex size-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20">
                  <FacebookIcon className="size-6" />
                </a>
              </li>
            )}
            {tiktok && (
              <li>
                <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label="FANGA GROUP sur TikTok (nouvelle fenêtre)" className="flex size-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20">
                  <TikTokIcon className="size-6" />
                </a>
              </li>
            )}
          </ul>
          <a
            href={company.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
          >
            Notre fiche Google <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FANGA GROUP</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><a href={withBase("/mentions-legales/")} className="underline-offset-4 hover:underline">Mentions légales</a></li>
            <li><a href={withBase("/politique-de-confidentialite/")} className="underline-offset-4 hover:underline">Politique de confidentialité</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

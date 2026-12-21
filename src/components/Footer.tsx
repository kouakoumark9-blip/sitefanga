import { company } from "@/data/company";
import { navLinks, withBase } from "@/lib/site";
import { Logo } from "./Logo";

/** Pied de page en trois blocs : logo + navigation, téléphones, e-mail + adresse ; puis ligne de bas de page. */
export function Footer() {
  const { facebook, tiktok } = company.social;
  const socials = [
    facebook && { label: "Facebook", href: facebook },
    tiktok && { label: "TikTok", href: tiktok },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    // pb-28 sur mobile : le bouton WhatsApp flottant ne masque jamais le bas du pied de page
    <footer className="on-dark bg-navy pb-28 text-white sm:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-10 lg:flex-row lg:justify-between">
        <span className="inline-block shrink-0 rounded-md bg-white px-3 py-2">
          <Logo className="h-12" />
        </span>

        <nav aria-label="Liens rapides">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={withBase(l.href)} className="underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-1.5 text-center text-sm font-medium lg:text-left">
          {company.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className="hover:underline">
                {p.display}
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-1.5 text-center text-sm lg:text-left">
          <p>
            <a href={`mailto:${company.email}`} className="font-medium hover:underline">
              {company.email}
            </a>
          </p>
          <p className="text-blue-100">
            {company.address.street}, {company.address.locality}
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.name} — Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <a href={withBase("/mentions-legales/")} className="underline-offset-4 hover:underline">
                Mentions légales
              </a>
            </li>
            <li>
              <a href={withBase("/politique-de-confidentialite/")} className="underline-offset-4 hover:underline">
                Confidentialité
              </a>
            </li>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

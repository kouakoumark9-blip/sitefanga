import { MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { FacebookIcon, TikTokIcon } from "./Icons";

/** Bandeau supérieur : téléphone, adresse et réseaux (masqué sur petit écran). */
export function TopBar() {
  const { facebook, tiktok } = company.social;
  return (
    <div className="on-dark hidden bg-ink text-sm text-white md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2.5">
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-1">
          <li>
            <a href={`tel:${company.phones[0].tel}`} data-track-place="topbar" className="flex items-center gap-2 font-semibold hover:underline">
              <Phone className="size-4 text-accent" aria-hidden="true" />
              {company.phones[0].display}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {company.address.street}, {company.address.locality}
          </li>
        </ul>
        <ul className="flex gap-2">
          {facebook && (
            <li>
              <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="FANGA GROUP sur Facebook (nouvelle fenêtre)" className="flex size-8 items-center justify-center rounded-full border border-white/70 hover:bg-white/15">
                <FacebookIcon className="size-4" />
              </a>
            </li>
          )}
          {tiktok && (
            <li>
              <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label="FANGA GROUP sur TikTok (nouvelle fenêtre)" className="flex size-8 items-center justify-center rounded-full border border-white/70 hover:bg-white/15">
                <TikTokIcon className="size-4" />
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

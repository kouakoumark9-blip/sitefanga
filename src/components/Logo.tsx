import Image from "next/image";
import { company } from "@/data/company";

/**
 * Logo du site.
 * - `company.logoSrc` renseigné (ex. "/logo.svg" dans /public) : image officielle.
 * - Sinon : marque provisoire (pictogramme + texte).
 * - `onBrand` : version toute blanche pour les blocs de couleur (en-tête).
 */
export function Logo({ onBrand = false }: { onBrand?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {company.logoSrc ? (
        <Image src={company.logoSrc} alt="" width={44} height={44} className="h-10 w-auto sm:h-11" />
      ) : (
        <svg viewBox="0 0 40 40" className="size-10 shrink-0 sm:size-11" aria-hidden="true" focusable="false">
          <rect width="40" height="40" rx="6" fill={onBrand ? "#fff" : "#C2410C"} />
          <path d="M8 31V17l12-9 12 9v14h-6V19.5l-6-4.5-6 4.5V31Z" fill={onBrand ? "#C2410C" : "#fff"} />
          <path d="M8 34h24" stroke={onBrand ? "#C2410C" : "#fff"} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-wide sm:text-2xl">
          FANGA <span className={onBrand ? "" : "text-accent"}>GROUP</span>
        </span>
        <span className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.16em] sm:text-xs">{company.tagline}</span>
      </span>
    </span>
  );
}

import Image from "next/image";
import { company } from "@/data/company";

/** Logo officiel FANGA GROUP (image avec fond transparent, à placer sur fond clair). */
export function Logo({ className = "h-14 sm:h-16" }: { className?: string }) {
  return (
    <Image
      src={company.logoSrc}
      alt="FANGA GROUP – Bâtiment & Travaux Publics"
      width={720}
      height={183}
      priority
      className={`w-auto ${className}`}
    />
  );
}

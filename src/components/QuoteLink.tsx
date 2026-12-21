"use client";

import type { ProjectType } from "@/data/services";

/** Événement personnalisé écouté par ContactForm pour préremplir le type de projet. */
export const PREFILL_EVENT = "fanga:prefill-project";

/**
 * Lien vers le formulaire de devis. Reste un vrai lien (/contact/) sans JavaScript ;
 * avec JS, il préremplit en plus le type de projet.
 */
export function QuoteLink({
  projectType,
  className,
  children = "Demander un devis",
  ariaLabel,
}: {
  projectType: ProjectType;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href="/contact/"
      className={className}
      aria-label={ariaLabel}
      onClick={() => window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: projectType }))}
    >
      {children}
    </a>
  );
}

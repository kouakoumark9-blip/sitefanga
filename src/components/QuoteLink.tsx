"use client";

import type { ProjectType } from "@/data/services";

/** Événement personnalisé écouté par ContactForm pour préremplir le type de projet. */
export const PREFILL_EVENT = "fanga:prefill-project";

/**
 * Lien « Demander un devis » d'une carte de service.
 * Reste un vrai lien (#contact) sans JavaScript ; avec JS, il préremplit en plus le formulaire.
 */
export function QuoteLink({ projectType, className, icon }: { projectType: ProjectType; className?: string; icon?: React.ReactNode }) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: projectType }))}
    >
      {icon}
      Demander un devis
    </a>
  );
}

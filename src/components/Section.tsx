/**
 * Titre de section « à équerre » : trait vertical, trait horizontal et petit carré au croisement.
 * Couleur bleu clair du logo, réservée au gros texte (AA grand texte).
 */
export function SectionHeading({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <div className="relative mb-12 inline-block pl-6 pt-3">
      <span className={`absolute left-4 top-0 h-[calc(100%+0.75rem)] w-px ${light ? "bg-white/70" : "bg-ink"}`} aria-hidden="true" />
      <span className={`absolute -bottom-px left-0 h-px w-[calc(100%+1rem)] ${light ? "bg-white/70" : "bg-ink"}`} aria-hidden="true" />
      <span className="absolute -bottom-3 left-0 size-3 bg-sky" aria-hidden="true" />
      <h2 className={`pb-2 text-3xl font-bold uppercase sm:text-4xl ${light ? "text-sky-light" : "text-sky"}`}>{title}</h2>
    </div>
  );
}

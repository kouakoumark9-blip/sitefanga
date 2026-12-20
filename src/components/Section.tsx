import { Reveal } from "./Reveal";

/** En-tête de section : pastille avec filet, H2, introduction. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-1.5 text-sm font-bold uppercase tracking-widest text-brand shadow-sm">
        <span className="h-0.5 w-6 bg-brand" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className={`mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${dark ? "text-blue-100" : "text-slate-600"}`}>{intro}</p>}
    </Reveal>
  );
}

export function HazardBand() {
  return <div className="hazard-band" aria-hidden="true" />;
}

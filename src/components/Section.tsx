import { Reveal } from "./Reveal";

/** Titre de section sobre : H2 + petit filet orange. */
export function SectionHeading({ title }: { title: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-3 h-1 w-14 bg-accent" aria-hidden="true" />
    </Reveal>
  );
}

export function HazardBand() {
  return <div className="hazard-band" aria-hidden="true" />;
}

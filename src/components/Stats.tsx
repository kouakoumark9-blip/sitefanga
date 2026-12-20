import { stats } from "@/data/company";
import { Reveal } from "./Reveal";

/** Bande de chiffres pleine largeur collée sous le héro (100 % alimentée par `company.ts`). */
export function Stats() {
  return (
    <section aria-label="Nos engagements en chiffres" className="on-dark bg-brand text-white">
      <Reveal>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <li
              key={stat.label}
              className={`border-white/30 px-4 py-8 text-center ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""} ${i === 2 ? "lg:border-r" : ""}`}
            >
              <p className="font-display text-4xl font-extrabold sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wide sm:text-base">{stat.label}</p>
              {stat.hint && <p className="text-xs text-white/90 sm:text-sm">{stat.hint}</p>}
              {!stat.confirmed && <p className="mt-1 text-xs italic text-white/90">valeur d&apos;exemple</p>}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

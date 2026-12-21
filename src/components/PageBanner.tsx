import Link from "next/link";
import { BackButton } from "./BackButton";

/** Bandeau de titre des pages intérieures (fil d'Ariane + titre). */
export function PageBanner({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-5"><BackButton /></div>
        <nav aria-label="Fil d'Ariane" className="text-sm text-blue-100">
          <Link prefetch={false} href="/" className="underline-offset-4 hover:underline">
            Accueil
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold uppercase sm:text-5xl">{title}</h1>
        <span aria-hidden="true" className="mt-4 block h-1 w-16 bg-accent" />
        {intro && <p className="mt-5 max-w-2xl text-blue-50">{intro}</p>}
      </div>
    </section>
  );
}

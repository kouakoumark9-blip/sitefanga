"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, X, ZoomIn } from "lucide-react";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { SectionHeading } from "./Section";

type Filter = "Tout" | ProjectCategory;
const filters: Filter[] = ["Tout", ...projectCategories];

/** Galerie filtrable + lightbox (élément <dialog> natif : focus piégé, Échap, fond inerte). */
export function Projects() {
  const [filter, setFilter] = useState<Filter>("Tout");
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const visible = filter === "Tout" ? projects : projects.filter((p) => p.category === filter);

  const open = (index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setCurrent(index);
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) => setCurrent((i) => (i === null ? i : (i + delta + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current !== null && !dialog.open) dialog.showModal();
  }, [current]);

  // Flèches gauche/droite pour naviguer dans la lightbox.
  useEffect(() => {
    if (current === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current, step]);

  const project = current !== null ? visible[current] : null;

  return (
    <section id="realisations" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Réalisations"
          title="Des chantiers qui parlent pour nous"
          intro="Filtrez par type de travaux et touchez une photo pour l'agrandir."
        />

        <div role="group" aria-label="Filtrer les réalisations" className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                filter === f ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-slate-300 hover:bg-slate-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} réalisation{visible.length > 1 ? "s" : ""} affichée{visible.length > 1 ? "s" : ""}
        </p>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, index) => (
            <li key={p.id}>
              <article className="card-top overflow-hidden rounded-lg bg-white shadow-sm">
                <button
                  type="button"
                  onClick={(e) => open(index, e.currentTarget)}
                  className="group relative block aspect-[3/2] w-full overflow-hidden"
                  aria-label={`Agrandir la photo : ${p.title}`}
                >
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-ink/80 p-2 text-white">
                    <ZoomIn className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent-text">{p.category}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin className="size-4 shrink-0" aria-hidden="true" />
                    {p.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-700">{p.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={project ? `Photo : ${project.title}` : "Photo"}
        className="on-dark m-auto w-[min(96vw,64rem)] max-w-none rounded-lg bg-ink p-0 text-white backdrop:bg-black/80"
        onClose={() => {
          setCurrent(null);
          openerRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // clic sur le fond
        }}
      >
        {project && (
          <div>
            <div className="relative aspect-[3/2] w-full bg-black">
              <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1024px) 1024px, 96vw" className="object-contain" />
            </div>
            <div className="flex items-start justify-between gap-4 p-4 sm:p-6">
              <div>
                <h3 className="text-lg font-bold">{project.title}</h3>
                <p className="mt-1 text-sm text-blue-100">
                  {project.location} · {project.description}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Photo précédente" className="rounded-lg bg-white/10 p-2.5 hover:bg-white/20">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Photo suivante" className="rounded-lg bg-white/10 p-2.5 hover:bg-white/20">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer l'agrandissement"
              className="absolute right-3 top-3 rounded-full bg-ink/80 p-2.5 hover:bg-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { company } from "@/data/company";
import { navLinks, withBase } from "@/lib/site";
import { Logo } from "./Logo";

/** Header sticky : bloc logo coloré à gauche, navigation sur fond blanc, CTA à droite, burger accessible en mobile. */
export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-stretch justify-between">
        <Link
          prefetch={false}
          href="/#accueil"
          aria-label="FANGA GROUP – retour à l'accueil"
          className="on-dark flex items-center bg-brand px-4 text-white sm:px-6"
        >
          <Logo onBrand />
        </Link>

        <nav aria-label="Navigation principale" className="hidden flex-1 items-center pl-6 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={withBase(link.href)} className="rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wide text-slate-700 hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 px-4 lg:px-0">
          <Link
            prefetch={false}
            href="/#contact"
            className="hidden items-center gap-2 bg-brand px-6 py-4 text-sm font-bold text-white hover:bg-brand-dark sm:inline-flex"
          >
            Demander un devis
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-ink hover:bg-slate-100 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" ref={panelRef} className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-white px-4 pb-8 pt-4 lg:hidden">
          <nav aria-label="Menu mobile">
            <ul className="divide-y divide-slate-200">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={withBase(link.href)} onClick={close} className="block px-2 py-4 text-lg font-bold text-ink hover:text-brand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Link prefetch={false} href="/#contact" onClick={close} className="mt-6 block bg-brand px-4 py-3.5 text-center text-base font-bold text-white">
            Demander un devis
          </Link>
          <a
            href={`tel:${company.phones[0].tel}`}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-slate-400 px-4 py-3.5 font-semibold text-ink"
            data-track-place="menu-mobile"
          >
            <Phone className="size-5" aria-hidden="true" />
            Appeler {company.phones[0].display}
          </a>
        </div>
      )}
    </header>
  );
}

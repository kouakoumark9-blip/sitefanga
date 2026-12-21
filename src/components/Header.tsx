"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { company } from "@/data/company";
import { navLinks } from "@/lib/site";
import { Logo } from "./Logo";

/** Plan de bâtiment en filigrane, à droite de l'en-tête (décoratif). */
function Blueprint() {
  return (
    <svg viewBox="0 0 400 100" className="pointer-events-none absolute right-0 top-0 hidden h-full w-[28rem] text-slate-300 lg:block" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <path d="M40 100V30l60-25 60 25v70M60 100V45h80v55M100 5v95M60 65h80M60 85h80M180 100V20h90v80M180 40h90M180 60h90M180 80h90M210 20v80M240 20v80M290 100V50l50-35 50 35v50M300 70h80M300 90h80M340 15v85" />
    </svg>
  );
}

/** En-tête blanc : logo à gauche, menu en majuscules, burger accessible en mobile. */
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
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
    <header className="sticky top-0 z-40 overflow-hidden bg-white shadow-sm">
      <Blueprint />
      <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-4 sm:h-24">
        <Link prefetch={false} href="/" aria-label="FANGA GROUP – retour à l'accueil" className="flex items-center">
          <Logo className="h-12 sm:h-16" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  prefetch={false}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`border-b-4 py-2 text-sm font-bold uppercase hover:text-brand ${isActive(link.href) ? "border-accent text-brand" : "border-transparent text-ink"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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

      {open && (
        <div id="menu-mobile" ref={panelRef} className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-white px-4 pb-8 pt-4 sm:top-24 lg:hidden">
          <nav aria-label="Menu mobile">
            <ul className="divide-y divide-slate-200">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    prefetch={false}
                    href={link.href}
                    onClick={close}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block px-2 py-4 text-base font-bold uppercase hover:text-brand ${isActive(link.href) ? "text-brand" : "text-ink"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link prefetch={false} href="/contact/" onClick={close} className="mt-6 block bg-brand px-4 py-3.5 text-center font-bold uppercase text-white">
            Demander un devis
          </Link>
          <a href={`tel:${company.phones[0].tel}`} data-track-place="menu-mobile" className="mt-3 flex items-center justify-center gap-2 border border-slate-400 px-4 py-3.5 font-semibold text-ink">
            <Phone className="size-5" aria-hidden="true" />
            Appeler {company.phones[0].display}
          </a>
        </div>
      )}
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

/** Bouton rond « remonter », au-dessus du bouton WhatsApp, visible après 600 px de défilement. */
export function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Remonter en haut de la page"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-24 right-4 z-30 flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-2 ring-white transition-opacity hover:bg-brand-dark sm:bottom-28 sm:right-6 ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ChevronUp className="size-6" aria-hidden="true" />
    </button>
  );
}

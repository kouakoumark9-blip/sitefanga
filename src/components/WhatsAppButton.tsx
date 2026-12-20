"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

/**
 * Bouton WhatsApp flottant (bas droite).
 * Il s'efface pendant que la section Contact est à l'écran : il ne peut donc jamais
 * recouvrir les champs ni les boutons d'envoi du formulaire sur mobile.
 */
export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contact");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec FANGA GROUP sur WhatsApp"
      data-track-place="bouton-flottant"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
      className={`fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ring-2 ring-white transition-opacity duration-200 hover:bg-whatsapp-dark sm:bottom-6 sm:right-6 sm:size-16 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}

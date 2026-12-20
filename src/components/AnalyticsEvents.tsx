"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Suivi des conversions GA4 par délégation d'événements :
 * tout lien `tel:`, `mailto:` ou WhatsApp du site est mesuré sans câblage individuel.
 * (L'envoi du formulaire est tracé dans ContactForm.)
 */
export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a");
      const href = link?.getAttribute("href");
      if (!href) return;
      const place = link?.closest("[data-track-place]")?.getAttribute("data-track-place") ?? "page";

      if (href.startsWith("tel:")) trackEvent("phone_click", { phone: href.slice(4), place });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { place });
      else if (href.includes("wa.me/")) trackEvent("whatsapp_click", { place });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

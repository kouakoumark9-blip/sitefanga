import { company } from "@/data/company";

/** Message d'accroche par défaut des boutons WhatsApp. */
export const DEFAULT_WHATSAPP_MESSAGE = "Bonjour FANGA GROUP, je souhaite un devis pour…";

/** Construit un lien wa.me avec un message prérempli. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

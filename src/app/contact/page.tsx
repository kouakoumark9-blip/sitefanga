import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { MapSection } from "@/components/MapSection";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact et devis gratuit",
  description:
    "Contactez FANGA GROUP à Cocody Angré, Abidjan : téléphone, WhatsApp, e-mail ou formulaire de demande de devis.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell jsonLd>
      <PageBanner title="Contacts" intro="Décrivez-nous votre projet : nous vous répondons avec un devis détaillé en FCFA." />
      <Contact heading={false} />
      <MapSection />
    </PageShell>
  );
}

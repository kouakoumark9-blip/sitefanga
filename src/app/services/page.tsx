import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  title: "Nos services BTP à Abidjan",
  description:
    "Construction de bâtiments, travaux publics, génie civil, rénovation et études techniques à Abidjan avec FANGA GROUP.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageBanner title="Nos services" intro="Six prestations pour vos projets de bâtiment et de travaux publics. Cliquez sur un service pour en savoir plus." />
      <Services heading={false} />
    </PageShell>
  );
}

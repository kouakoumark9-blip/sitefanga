import type { Metadata } from "next";
import { About } from "@/components/About";
import { Commitments } from "@/components/Commitments";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Qui sommes-nous ?",
  description:
    "FANGA GROUP, entreprise de bâtiment et travaux publics à Cocody Angré, Abidjan : notre activité et nos engagements.",
  alternates: { canonical: "/qui-sommes-nous" },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageBanner title="Qui sommes-nous ?" />
      <About />
      <Commitments />
    </PageShell>
  );
}

import Link from "next/link";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Commitments } from "@/components/Commitments";
import { Services } from "@/components/Services";
import { PageShell } from "@/components/PageShell";

export default function HomePage() {
  return (
    <PageShell jsonLd>
      <Hero />
      <About teaser />
      <Services />
      <Commitments />
      <section className="bg-accent py-10 text-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center">
          <p className="text-xl font-extrabold uppercase sm:text-2xl">Un projet de construction ou de travaux ?</p>
          <Link prefetch={false} href="/contact/" className="bg-ink px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-brand">
            Demander un devis gratuit
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

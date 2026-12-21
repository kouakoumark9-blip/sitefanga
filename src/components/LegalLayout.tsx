import { BackButton } from "./BackButton";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { ScrollToTop } from "./ScrollToTop";

/** Gabarit commun des pages légales. */
export function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:py-20">
          <div className="mb-6"><BackButton tone="dark" /></div>
          <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h1>
          <div className="mt-8 space-y-6 leading-relaxed text-slate-800 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}

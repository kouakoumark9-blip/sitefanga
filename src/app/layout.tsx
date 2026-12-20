import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { company } from "@/data/company";
import { GA_ID, SITE_URL } from "@/lib/site";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FANGA GROUP | Entreprise de construction et BTP à Abidjan",
    template: "%s | FANGA GROUP",
  },
  description:
    "Entreprise de BTP à Abidjan (Cocody Angré) : construction, génie civil, travaux publics et rénovation. Devis détaillé en FCFA.",
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    siteName: company.fullName,
    title: "FANGA GROUP | Entreprise de construction et BTP à Abidjan",
    description:
      "Construction, génie civil, travaux publics et rénovation à Abidjan. Demandez votre devis détaillé en FCFA.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#3363AD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CI" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        {children}
        <AnalyticsEvents />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

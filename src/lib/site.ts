/** URL publique du site (SEO, sitemap, Open Graph). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const navLinks = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#services", label: "Services" },
  { href: "/#realisations", label: "Réalisations" },
  { href: "/#apropos", label: "À propos" },
  { href: "/#contact", label: "Contact" },
] as const;

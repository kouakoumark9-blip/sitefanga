/** URL publique du site (SEO, sitemap, Open Graph). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Préfixe d'URL (GitHub Pages : "/sitefanga"). Vide ailleurs. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** À utiliser pour les <a> classiques vers des chemins internes (next/link gère déjà le préfixe). */
export const withBase = (path: string) => `${BASE_PATH}${path}`;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const navLinks = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#services", label: "Services" },
  { href: "/#realisations", label: "Réalisations" },
  { href: "/#apropos", label: "À propos" },
  { href: "/#contact", label: "Contact" },
] as const;

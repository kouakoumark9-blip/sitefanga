/**
 * Source unique de vérité pour toutes les informations de l'entreprise.
 *
 * ⚠️  Les éléments marqués `// TODO: valeur réelle` sont des VALEURS D'EXEMPLE
 *     NEUTRES. Ils ne doivent pas être publiés tels quels : remplacez-les par les
 *     chiffres réels, puis passez `confirmed` à `true` (cela retire la mention
 *     « valeur d'exemple » affichée sous l'indicateur).
 */

const digits = (value: string) => value.replace(/\D/g, "");

export const company = {
  name: "FANGA GROUP",
  legalName: "FANGA GROUP",
  tagline: "Bâtiment & Travaux Publics",
  fullName: "FANGA GROUP – Bâtiment & Travaux Publics",
  /** Chemin du logo officiel déposé dans /public (ex. "/logo.svg"). Vide = marque provisoire. TODO: valeur réelle */
  logoSrc: "/logo.png",
  foundingYear: null as number | null, // TODO: valeur réelle (année de création)

  address: {
    street: "Rue L156, Cocody Angré",
    locality: "Abidjan",
    country: "Côte d'Ivoire",
    countryCode: "CI",
    landmark: "Non loin du complexe sportif",
    /** Coordonnées approximatives d'Angré pour la carte — TODO: valeur réelle (position exacte du siège) */
    mapCenter: { lat: 5.4035, lon: -3.9865 },
  },

  phones: [
    { display: "+225 07 01 311 010", tel: "+2250701311010" },
    { display: "+225 27 22 201 384", tel: "+2252722201384" },
    { display: "+225 01 50 224 488", tel: "+2250150224488" },
  ],

  /** Numéro WhatsApp : surchargeable via NEXT_PUBLIC_WHATSAPP (chiffres uniquement, indicatif inclus). */
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP || "2250701311010"),
  whatsappDisplay: "+225 07 01 311 010",

  email: "fangagroup2023@gmail.com",

  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
  },

  /** Fiche Google Business Profile. À défaut, recherche Google Maps sur l'adresse. */
  googleBusinessUrl:
    process.env.NEXT_PUBLIC_GBP_URL ||
    "https://www.google.com/maps/search/?api=1&query=FANGA+GROUP+Cocody+Angr%C3%A9+Abidjan",

  /** TODO: valeur réelle (horaires d'ouverture) */
  hours: [
    { days: "Lundi – Vendredi", time: "08h00 – 17h30" },
    { days: "Samedi", time: "08h00 – 13h00" },
    { days: "Dimanche", time: "Fermé" },
  ],

  serviceArea: "Abidjan et environs",
} as const;

export type Stat = {
  /** Valeur affichée (ex. « 10+ »). */
  value: string;
  label: string;
  hint?: string;
  /** `false` tant que la valeur n'a pas été remplacée par un chiffre réel. */
  confirmed: boolean;
};

/** Bandeau de réassurance : 4 indicateurs, rien n'est codé en dur dans le composant. */
export const stats: Stat[] = [
  // TODO: valeur réelle
  { value: "10+", label: "Années d'expérience", hint: "dans le BTP", confirmed: false },
  // TODO: valeur réelle
  { value: "50+", label: "Projets réalisés", hint: "bâtiment et travaux publics", confirmed: false },
  // TODO: valeur réelle
  { value: "24 h", label: "Réponse à votre demande", hint: "jours ouvrés", confirmed: false },
  // TODO: valeur réelle
  { value: "100 %", label: "Devis détaillés en FCFA", hint: "postes et quantités", confirmed: false },
];

/** TODO: valeur réelle — garanties, certifications, assurances (laisser vide tant que non confirmé). */
export const guarantees: string[] = [];

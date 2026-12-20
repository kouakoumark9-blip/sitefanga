/** Les 6 prestations officielles de FANGA GROUP (liste fermée). */
export const services = [
  {
    id: "construction",
    image: "/services/construction-batiments.webp",
    imageAlt: "Maçon montant des murs en parpaings sur un chantier de construction de bâtiment",
    title: "Construction de bâtiments",
    pitch:
      "Villas, immeubles et bureaux, du gros œuvre aux finitions.",
  },
  {
    id: "travaux-publics",
    image: "/realisations/travaux-publics-route.webp", // TODO: photo réelle
    imageAlt: "Travaux publics : aménagement de voirie à Abidjan",
    title: "Travaux publics",
    pitch:
      "Voiries, terrassements et assainissement.",
  },
  {
    id: "genie-civil",
    image: "/realisations/genie-civil-ouvrage.webp", // TODO: photo réelle
    imageAlt: "Ouvrage de génie civil en béton armé",
    title: "Génie civil",
    pitch:
      "Fondations, béton armé et ouvrages d'art.",
  },
  {
    id: "renovation",
    image: "/realisations/renovation-facade.webp", // TODO: photo réelle
    imageAlt: "Rénovation de façade avec échafaudage",
    title: "Réhabilitation et rénovation",
    pitch:
      "Reprise de structure, étanchéité et façades.",
  },
  {
    id: "etudes",
    image: "/realisations/etudes-plans.webp", // TODO: photo réelle
    imageAlt: "Plans et études techniques pour un projet BTP",
    title: "Études techniques",
    pitch:
      "Plans, métrés et estimations en FCFA.",
  },
  {
    id: "divers",
    image: "/realisations/divers-outils.webp", // TODO: photo réelle
    imageAlt: "Casque et équipements de chantier",
    title: "Divers",
    pitch:
      "Une autre demande liée au BTP ? Parlons-en.",
  },
] as const;

export type Service = (typeof services)[number];
export type ServiceId = Service["id"];

/** Intitulés utilisés comme valeurs du formulaire (enum Zod). */
export const projectTypes = [
  "Construction de bâtiments",
  "Travaux publics",
  "Génie civil",
  "Réhabilitation et rénovation",
  "Études techniques",
  "Divers",
] as const;

export type ProjectType = (typeof projectTypes)[number];

/** Libellés affichés dans la liste déroulante. */
export const projectTypeLabels: Record<ProjectType, string> = {
  "Construction de bâtiments": "Construction de bâtiments",
  "Travaux publics": "Travaux publics",
  "Génie civil": "Génie civil",
  "Réhabilitation et rénovation": "Réhabilitation et rénovation",
  "Études techniques": "Études techniques",
  Divers: "Divers (autres demandes liées au BTP)",
};

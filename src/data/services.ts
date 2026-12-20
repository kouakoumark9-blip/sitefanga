/** Les 6 prestations officielles de FANGA GROUP (liste fermée). */
export const services = [
  {
    id: "construction",
    image: "/realisations/construction-immeuble.webp", // TODO: photo réelle
    imageAlt: "Chantier de construction de bâtiment à Abidjan",
    title: "Construction de bâtiments",
    pitch:
      "Villas, immeubles, bureaux : du terrassement aux finitions, nous construisons solide et dans les délais convenus.",
  },
  {
    id: "travaux-publics",
    image: "/realisations/travaux-publics-route.webp", // TODO: photo réelle
    imageAlt: "Travaux publics : aménagement de voirie à Abidjan",
    title: "Travaux publics",
    pitch:
      "Voiries, terrassements, assainissement et aménagements extérieurs, exécutés avec rigueur et sécurité.",
  },
  {
    id: "genie-civil",
    image: "/realisations/genie-civil-ouvrage.webp", // TODO: photo réelle
    imageAlt: "Ouvrage de génie civil en béton armé",
    title: "Génie civil",
    pitch:
      "Fondations, ouvrages en béton armé, murs de soutènement : des structures durables, calculées pour le sol ivoirien.",
  },
  {
    id: "renovation",
    image: "/realisations/renovation-facade.webp", // TODO: photo réelle
    imageAlt: "Rénovation de façade avec échafaudage",
    title: "Réhabilitation et rénovation",
    pitch:
      "Redonnez vie à vos bâtiments : reprise de structure, étanchéité, façades et remise aux normes, sans surprises.",
  },
  {
    id: "etudes",
    image: "/realisations/etudes-plans.webp", // TODO: photo réelle
    imageAlt: "Plans et études techniques pour un projet BTP",
    title: "Études techniques",
    pitch:
      "Plans, métrés et estimations chiffrées en FCFA pour décider en connaissance de cause avant de lancer les travaux.",
  },
  {
    id: "divers",
    image: "/realisations/divers-outils.webp", // TODO: photo réelle
    imageAlt: "Casque et équipements de chantier",
    title: "Divers",
    pitch:
      "Un besoin lié au BTP qui ne rentre pas dans une case ? Décrivez-le-nous, nous étudions toute demande sérieuse.",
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

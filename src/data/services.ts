/** Les 6 prestations officielles de FANGA GROUP (liste fermée). */
export const services = [
  {
    id: "construction",
    points: ["Villas et logements", "Immeubles et bureaux", "Du gros œuvre aux finitions"],
    image: "/services/construction-batiments.webp",
    imageAlt: "Maçon montant des murs en parpaings sur un chantier de construction de bâtiment",
    title: "Construction de bâtiments",
    pitch:
      "Villas, immeubles et bureaux, du gros œuvre aux finitions.",
  },
  {
    id: "travaux-publics",
    points: ["Voiries", "Terrassements", "Assainissement"],
    image: "/services/travaux-publics.webp",
    imageAlt: "Pelleteuse et pose de canalisations d'assainissement dans une tranchée",
    title: "Travaux publics",
    pitch:
      "Voiries, terrassements et assainissement.",
  },
  {
    id: "genie-civil",
    points: ["Fondations", "Béton armé", "Ouvrages d'art"],
    image: "/services/genie-civil.webp",
    imageAlt: "Ingénieure en génie civil avec casque, gilet et plans sur un chantier",
    title: "Génie civil",
    pitch:
      "Fondations, béton armé et ouvrages d'art.",
  },
  {
    id: "renovation",
    points: ["Reprise de structure", "Étanchéité", "Façades"],
    image: "/services/renovation.webp",
    imageAlt: "Chantier de rénovation intérieure avec charpente apparente, gravats et échafaudage",
    title: "Réhabilitation et rénovation",
    pitch:
      "Reprise de structure, étanchéité et façades.",
  },
  {
    id: "etudes",
    points: ["Plans", "Métrés", "Estimations en FCFA"],
    image: "/services/etudes-techniques.webp",
    imageAlt: "Équipe de chantier étudiant des plans posés sur une table, casque jaune à côté",
    title: "Études techniques",
    pitch:
      "Plans, métrés et estimations en FCFA.",
  },
  {
    id: "divers",
    points: ["Toute demande liée au BTP", "Étude de votre besoin", "Devis sur demande"],
    image: "/services/divers.webp",
    imageAlt: "Ouvrier casqué posant des hourdis et des armatures sur une dalle en chantier",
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

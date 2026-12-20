/**
 * Réalisations affichées dans la galerie.
 *
 * ⚠️  Entrées d'EXEMPLE : images génériques (/public/realisations/) et légendes
 *     marquées « exemple ». Remplacez-les par vos vrais chantiers
 *     (TODO: valeur réelle — photos, lieux, descriptions techniques).
 */

export const projectCategories = [
  "Construction",
  "Travaux publics",
  "Génie civil",
  "Rénovation",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  /** Description technique courte. */
  description: string;
  image: string;
  alt: string;
  /** Tant que `true`, la légende « exemple » est affichée. */
  isExample: boolean;
};

export const projects: Project[] = [
  {
    id: "immeuble-r4",
    title: "Immeuble de bureaux R+4 (exemple)",
    category: "Construction",
    location: "Abidjan, Cocody — exemple",
    description:
      "Ossature béton armé, planchers dalle pleine, façade enduite. Exemple de légende technique à remplacer.",
    image: "/realisations/construction-immeuble.webp",
    alt: "Chantier d'immeuble de bureaux en construction à Abidjan avec grue de chantier",
    isExample: true, // TODO: valeur réelle
  },
  {
    id: "voirie-urbaine",
    title: "Voirie et assainissement (exemple)",
    category: "Travaux publics",
    location: "Abidjan, Yopougon — exemple",
    description:
      "Terrassement, couche de forme, revêtement bitumineux et caniveaux. Exemple de légende technique à remplacer.",
    image: "/realisations/travaux-publics-route.webp",
    alt: "Travaux de voirie à Abidjan : route en cours d'aménagement avec balisage de sécurité",
    isExample: true, // TODO: valeur réelle
  },
  {
    id: "ouvrage-art",
    title: "Ouvrage en béton armé (exemple)",
    category: "Génie civil",
    location: "Côte d'Ivoire — exemple",
    description:
      "Piles et tablier en béton armé, fondations sur pieux. Exemple de légende technique à remplacer.",
    image: "/realisations/genie-civil-ouvrage.webp",
    alt: "Ouvrage de génie civil en béton armé avec piles et tablier en Côte d'Ivoire",
    isExample: true, // TODO: valeur réelle
  },
  {
    id: "facade-renovation",
    title: "Rénovation de façade (exemple)",
    category: "Rénovation",
    location: "Abidjan, Plateau — exemple",
    description:
      "Échafaudage, reprise des fissures, étanchéité et peinture de façade. Exemple de légende technique à remplacer.",
    image: "/realisations/renovation-facade.webp",
    alt: "Rénovation de façade d'un immeuble à Abidjan avec échafaudage",
    isExample: true, // TODO: valeur réelle
  },
  {
    id: "villa-duplex",
    title: "Villa duplex (exemple)",
    category: "Construction",
    location: "Abidjan, Angré — exemple",
    description:
      "Fondations superficielles, maçonnerie en agglos, charpente et couverture. Exemple de légende technique à remplacer.",
    image: "/realisations/construction-villa.webp",
    alt: "Construction d'une villa individuelle à Angré, Abidjan",
    isExample: true, // TODO: valeur réelle
  },
  {
    id: "reseau-drainage",
    title: "Réseau de drainage (exemple)",
    category: "Génie civil",
    location: "Abidjan, Abobo — exemple",
    description:
      "Pose de buses en béton, remblaiement compacté et regards de visite. Exemple de légende technique à remplacer.",
    image: "/realisations/genie-civil-reseau.webp",
    alt: "Pose de canalisations de drainage en béton sur un chantier de génie civil à Abidjan",
    isExample: true, // TODO: valeur réelle
  },
];

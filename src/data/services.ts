/**
 * TODO: valeur réelle — les textes `intro` et `scope` sont rédigés de façon générale à partir des intitulés officiels ;
 * FANGA GROUP doit les relire et retirer ce qu'elle ne réalise pas.
 */
/** Les 6 prestations officielles de FANGA GROUP (liste fermée). */
export const services = [
  {
    id: "construction",
    intro:
      "Vous avez un terrain et un projet : villa, immeuble, bureaux ou local commercial. FANGA GROUP prend en charge la construction de votre bâtiment, de la préparation du chantier jusqu'aux finitions, pour que vous ayez un seul interlocuteur du début à la fin.",
    scope: [
      { title: "Gros œuvre", text: "Fondations, élévation des murs, poteaux, poutres et dalles." },
      { title: "Second œuvre", text: "Cloisons, enduits, électricité, plomberie et menuiseries." },
      { title: "Finitions", text: "Carrelage, peinture, faux plafonds et équipements." },
      { title: "Villas et logements", text: "Maisons individuelles et logements pour particuliers ou diaspora." },
      { title: "Immeubles et bureaux", text: "Bâtiments collectifs, commerces et locaux professionnels." },
      { title: "Suivi du chantier", text: "Visites sur site et points réguliers sur l'avancement." },
    ],
    image: "/services/construction-batiments.webp",
    imageAlt: "Maçon montant des murs en parpaings sur un chantier de construction de bâtiment",
    title: "Construction de bâtiments",
    pitch:
      "Villas, immeubles et bureaux, du gros œuvre aux finitions.",
  },
  {
    id: "travaux-publics",
    intro:
      "Routes, réseaux et aménagements : les travaux publics demandent de la rigueur et du matériel adapté. FANGA GROUP intervient à Abidjan et dans les environs pour préparer, aménager et assainir vos terrains et voiries.",
    scope: [
      { title: "Voiries", text: "Création et réfection de routes, accès et parkings." },
      { title: "Terrassements", text: "Décapage, déblais, remblais et mise à niveau des terrains." },
      { title: "Assainissement", text: "Caniveaux, canalisations et évacuation des eaux." },
      { title: "Réseaux", text: "Tranchées et pose de conduites pour les réseaux." },
      { title: "Aménagements extérieurs", text: "Cours, trottoirs, plateformes et abords de bâtiments." },
      { title: "Préparation de site", text: "Mise en état d'un terrain avant construction." },
    ],
    image: "/services/travaux-publics.webp",
    imageAlt: "Pelleteuse et pose de canalisations d'assainissement dans une tranchée",
    title: "Travaux publics",
    pitch:
      "Voiries, terrassements et assainissement.",
  },
  {
    id: "genie-civil",
    intro:
      "Un ouvrage solide commence par sa structure. Notre équipe réalise les ouvrages en béton armé et les fondations, en respectant les plans et les règles de l'art, pour des constructions qui durent.",
    scope: [
      { title: "Fondations", text: "Semelles, longrines, radiers et pieux selon le sol." },
      { title: "Béton armé", text: "Ferraillage, coffrage et coulage des éléments de structure." },
      { title: "Ouvrages d'art", text: "Dalots, ponceaux, murs de soutènement et petits ouvrages." },
      { title: "Dalles et planchers", text: "Planchers, dalles et escaliers en béton." },
      { title: "Soutènements", text: "Murs et structures pour terrains en pente." },
      { title: "Contrôle des travaux", text: "Vérification de l'exécution par rapport aux plans." },
    ],
    image: "/services/genie-civil.webp",
    imageAlt: "Ingénieure en génie civil avec casque, gilet et plans sur un chantier",
    title: "Génie civil",
    pitch:
      "Fondations, béton armé et ouvrages d'art.",
  },
  {
    id: "renovation",
    intro:
      "Votre bâtiment a vieilli, fuit ou ne répond plus à vos besoins ? FANGA GROUP réhabilite et rénove : on remet en état, on renforce et on redonne de la valeur, avec le moins de gêne possible pour les occupants.",
    scope: [
      { title: "Reprise de structure", text: "Réparation et renforcement de poteaux, poutres et dalles." },
      { title: "Étanchéité", text: "Traitement des toitures, terrasses et infiltrations." },
      { title: "Façades", text: "Ravalement, enduits, peinture et remise en état extérieure." },
      { title: "Rénovation intérieure", text: "Sols, murs, plafonds, électricité et plomberie." },
      { title: "Extension", text: "Agrandissement et surélévation d'un bâtiment existant." },
      { title: "Mise aux normes", text: "Remise en état des installations de votre bâtiment." },
    ],
    image: "/services/renovation.webp",
    imageAlt: "Chantier de rénovation intérieure avec charpente apparente, gravats et échafaudage",
    title: "Réhabilitation et rénovation",
    pitch:
      "Reprise de structure, étanchéité et façades.",
  },
  {
    id: "etudes",
    intro:
      "Un bon chantier se prépare sur le papier. Avant de construire, nous étudions votre projet pour le chiffrer correctement et éviter les mauvaises surprises : plans, quantités et budget en FCFA.",
    scope: [
      { title: "Plans", text: "Plans d'architecte et de structure à partir de votre besoin." },
      { title: "Métrés", text: "Calcul précis des quantités de matériaux et de travaux." },
      { title: "Estimations en FCFA", text: "Budget détaillé poste par poste, sans surprise." },
      { title: "Devis détaillés", text: "Un devis clair, comparable et facile à valider." },
      { title: "Conseil technique", text: "Choix des matériaux et des méthodes adaptés à votre budget." },
      { title: "Suivi à distance", text: "Photos et points réguliers pour la diaspora." },
    ],
    image: "/services/etudes-techniques.webp",
    imageAlt: "Équipe de chantier étudiant des plans posés sur une table, casque jaune à côté",
    title: "Études techniques",
    pitch:
      "Plans, métrés et estimations en FCFA.",
  },
  {
    id: "divers",
    intro:
      "Votre besoin ne rentre pas dans une case ? Beaucoup de demandes autour du bâtiment sont particulières : petits travaux, clôtures, aménagements ou autres. Expliquez-nous votre projet, nous vous dirons honnêtement si nous pouvons le réaliser.",
    scope: [
      { title: "Petits travaux", text: "Réparations et interventions ponctuelles sur votre bien." },
      { title: "Clôtures et murs", text: "Murs de clôture, portails et aménagements de parcelle." },
      { title: "Aménagements", text: "Cours, abris, locaux techniques et autres ouvrages." },
      { title: "Conseil", text: "Un avis sur la faisabilité et le coût de votre idée." },
      { title: "Demande sur mesure", text: "Un projet atypique : décrivez-le-nous simplement." },
      { title: "Réponse rapide", text: "Nous revenons vers vous par téléphone ou WhatsApp." },
    ],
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

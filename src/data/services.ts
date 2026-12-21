/**
 * TODO: valeur réelle — les textes `intro`, `scope`, `details`, `who` et `faq` sont rédigés de façon générale à partir des intitulés officiels ;
 * FANGA GROUP doit les relire et retirer ce qu'elle ne réalise pas.
 */
/** Les 6 prestations officielles de FANGA GROUP (liste fermée). */
export const services = [
  {
    id: "construction",
    details: [
      "Construire un bâtiment, c'est enchaîner plusieurs métiers dans le bon ordre. Nous commençons par la préparation du terrain et les fondations, puis nous élevons la structure (poteaux, poutres, dalles) et les murs. Vient ensuite le second œuvre : cloisons, réseaux électriques et de plomberie, menuiseries.",
      "Les finitions donnent son caractère au bâtiment : revêtements de sol et muraux, peinture, faux plafonds, équipements. Nous vous accompagnons dans les choix de matériaux pour rester cohérent avec votre budget et l'usage prévu.",
      "Que vous construisiez une villa pour votre famille, un immeuble de rapport ou des bureaux, vous gardez un seul interlocuteur et vous êtes tenu informé de l'avancement du chantier.",
    ],
    who: [
      "Particuliers qui construisent leur maison",
      "Membres de la diaspora qui construisent depuis l'étranger",
      "Promoteurs et investisseurs immobiliers",
      "Entreprises qui aménagent leurs bureaux ou locaux",
    ],
    faq: [
      { q: "Dois-je déjà avoir mes plans ?", a: "Pas forcément. Si vous avez déjà des plans, nous partons de ceux-ci. Sinon, notre service d'études techniques peut vous aider à les préparer." },
      { q: "Puis-je suivre mon chantier à distance ?", a: "Oui, c'est possible : nous pouvons vous tenir informé de l'avancement à distance, ce qui est pratique si vous vivez à l'étranger." },
      { q: "Comment obtenir un devis ?", a: "Remplissez le formulaire, écrivez-nous sur WhatsApp ou appelez-nous. Nous établissons un devis détaillé en FCFA." },
    ],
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
    details: [
      "Les travaux publics préparent et équipent le terrain sur lequel tout le reste s'appuie. Nous intervenons sur les terrassements (décapage, déblais, remblais, nivellement) pour donner au terrain la forme et la portance nécessaires.",
      "Nous réalisons aussi des voiries et des aménagements d'accès, ainsi que des ouvrages d'assainissement : caniveaux, canalisations et évacuation des eaux pluviales, indispensables à Abidjan pour protéger les biens pendant la saison des pluies.",
      "Ces travaux concernent aussi bien un lotissement qu'une cour d'entreprise ou l'accès à une propriété. Nous étudions chaque site avant de vous proposer une solution adaptée.",
    ],
    who: [
      "Propriétaires de terrains et lotisseurs",
      "Entreprises et sites industriels",
      "Syndics, copropriétés et collectivités",
      "Particuliers qui aménagent leurs abords",
    ],
    faq: [
      { q: "Intervenez-vous sur de petits chantiers ?", a: "Oui, vous pouvez nous présenter un projet de toute taille. Nous vous dirons ce que nous pouvons réaliser." },
      { q: "Faut-il une visite du site ?", a: "Pour les travaux de terrain, une visite est généralement utile pour établir un devis fiable." },
      { q: "Dans quelle zone intervenez-vous ?", a: "Notre zone d'intervention est Abidjan et ses environs." },
    ],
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
    details: [
      "Le génie civil, c'est la structure de l'ouvrage : tout ce qui porte le bâtiment et lui permet de durer. Nous réalisons les fondations adaptées à la nature du sol, puis les éléments en béton armé : poteaux, poutres, dalles, planchers et escaliers.",
      "Le béton armé demande de la rigueur à chaque étape : lecture des plans, ferraillage, coffrage, coulage et respect du temps de prise. Nous veillons à ce que l'exécution soit conforme aux plans de structure.",
      "Nous réalisons également des ouvrages d'art courants (dalots, ponceaux, murs de soutènement) et des structures pour les terrains en pente.",
    ],
    who: [
      "Maîtres d'ouvrage qui disposent de plans de structure",
      "Architectes et bureaux d'études",
      "Entreprises de construction qui sous-traitent le gros œuvre",
      "Propriétaires de terrains en pente",
    ],
    faq: [
      { q: "Travaillez-vous à partir de plans existants ?", a: "Oui. Nous exécutons les ouvrages d'après les plans qui nous sont remis et nous pouvons aussi vous aider à les faire établir." },
      { q: "Les fondations dépendent-elles du sol ?", a: "Oui, le type de fondations se choisit selon le sol et la charge du bâtiment. Cela fait partie de l'étude du projet." },
      { q: "Réalisez-vous uniquement le béton armé ?", a: "Non, nous pouvons aussi prendre en charge l'ensemble de la construction, selon votre besoin." },
    ],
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
    details: [
      "Rénover un bâtiment existant demande d'abord un diagnostic : où sont les fissures, d'où viennent les infiltrations, quelles parties sont à renforcer ? Nous examinons l'état de l'ouvrage avant de proposer les travaux nécessaires.",
      "Selon le cas, nous reprenons la structure, traitons l'étanchéité des toitures et terrasses, refaisons les façades (enduits, peinture) et remettons en état les intérieurs : sols, murs, plafonds, électricité et plomberie.",
      "Nous pouvons aussi étendre ou surélever un bâtiment pour l'adapter à l'évolution de vos besoins, en limitant la gêne pour les occupants.",
    ],
    who: [
      "Propriétaires de villas et d'immeubles anciens",
      "Entreprises qui remettent en état leurs locaux",
      "Syndics et copropriétés",
      "Investisseurs qui revalorisent un bien avant location ou vente",
    ],
    faq: [
      { q: "Faut-il quitter le bâtiment pendant les travaux ?", a: "Cela dépend de leur ampleur. Nous organisons le chantier pour limiter la gêne autant que possible." },
      { q: "Pouvez-vous traiter une fuite ou une infiltration ?", a: "Oui, l'étanchéité fait partie de ce service. Une visite permet d'identifier la cause avant de proposer la solution." },
      { q: "Peut-on agrandir un bâtiment existant ?", a: "Oui, l'extension et la surélévation sont possibles après étude de la structure en place." },
    ],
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
    details: [
      "Avant d'engager des travaux, il faut savoir précisément ce que l'on construit et ce que cela coûte. Nos études techniques transforment votre idée en documents exploitables : plans, descriptifs, quantités de matériaux et estimation du budget.",
      "Le métré consiste à calculer les quantités nécessaires poste par poste. C'est la base d'un devis juste, que vous pouvez comparer et valider en confiance, en FCFA et sans mauvaise surprise.",
      "Si vous vivez à l'étranger, ce travail préparatoire vous permet aussi de prendre vos décisions à distance, avec des documents clairs.",
    ],
    who: [
      "Particuliers qui préparent un projet de construction",
      "Membres de la diaspora qui veulent chiffrer leur projet",
      "Porteurs de projets immobiliers",
      "Entreprises qui comparent plusieurs offres",
    ],
    faq: [
      { q: "Puis-je ne commander que l'étude, sans les travaux ?", a: "Oui, vous pouvez demander uniquement l'étude, puis décider ensuite de la suite." },
      { q: "Dans quelle monnaie sont les estimations ?", a: "Les estimations et devis sont établis en FCFA." },
      { q: "Que dois-je fournir pour démarrer ?", a: "Une description de votre projet, l'emplacement du terrain et, si vous en avez, vos plans ou croquis." },
    ],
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
    details: [
      "Certaines demandes ne correspondent à aucune catégorie précise : réparation ponctuelle, clôture, aménagement d'une parcelle, abri ou local technique. Cette rubrique existe pour que vous puissiez nous les présenter simplement.",
      "Chaque demande est examinée individuellement. Si elle relève de notre métier, nous établissons un devis. Si elle est hors de notre champ, nous vous le disons clairement plutôt que de vous faire perdre du temps.",
      "Le plus simple est de nous décrire votre besoin par WhatsApp ou par téléphone, avec une photo si possible.",
    ],
    who: [
      "Particuliers avec un petit chantier",
      "Entreprises avec un besoin ponctuel",
      "Propriétaires qui entretiennent leur parcelle",
      "Toute personne dont le projet ne rentre pas dans les autres catégories",
    ],
    faq: [
      { q: "Prenez-vous les petits chantiers ?", a: "Vous pouvez nous présenter toute demande liée au bâtiment ; nous vous répondrons sur ce que nous pouvons réaliser." },
      { q: "Comment décrire ma demande ?", a: "Par WhatsApp ou formulaire, avec quelques lignes et une photo du lieu si possible." },
      { q: "Sous quel délai ai-je une réponse ?", a: "Nous revenons vers vous dès que possible par téléphone ou WhatsApp." },
    ],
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

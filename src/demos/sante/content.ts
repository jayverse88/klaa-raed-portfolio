/**
 * Every text of Itri, a fictional dental practice in Hydra (Algiers). French only.
 * In titles, the words between asterisks are set in italics, with a smile drawn under them.
 */
export const site = {
  name: 'Itri',
  kind: 'Cabinet dentaire',
  place: 'Hydra, Alger',
  meaning: 'Itri veut dire « étoile » en tamazight.',
  phone: '023 00 00 00',
  email: 'contact@itri-dentaire.dz',
  demoAction: 'Démo : sur le vrai site, ce bouton lance l’appel ou ouvre la conversation.',
};

export const meta = {
  home: {
    title: 'Itri · Cabinet dentaire à Hydra, Alger',
    description: 'Soins dentaires, implants et orthodontie invisible à Hydra. Rendez-vous en ligne. Cabinet fictif, site de démonstration.',
  },
  care: {
    title: 'Nos soins et leurs prix · Itri',
    description: 'Consultation, détartrage, caries, blanchiment, implants, orthodontie invisible, enfants et urgences.',
  },
  practice: {
    title: 'Le cabinet · Itri',
    description: 'Notre approche, l’hygiène et la stérilisation, notre équipement et les informations pratiques.',
  },
  booking: {
    title: 'Prendre rendez-vous · Itri',
    description: 'Choisissez le soin, le jour et l’heure : votre rendez-vous en une minute.',
  },
  contact: {
    title: 'Contact et horaires · Itri',
    description: 'Adresse, horaires, téléphone et formulaire de contact du cabinet Itri à Hydra.',
  },
};

export const nav = {
  main: 'Navigation principale',
  home: 'Accueil',
  care: 'Soins',
  practice: 'Le cabinet',
  contact: 'Contact',
  book: 'Prendre rendez-vous',
  menu: 'Menu',
  close: 'Fermer',
};

/** The live status shown in the header and on the contact page. */
export const status = {
  open: 'Ouvert',
  closed: 'Fermé',
  until: (time: string) => `jusqu’à ${time}`,
  opens: (day: string, time: string) => `ouvre ${day} à ${time}`,
  today: 'aujourd’hui',
  tomorrow: 'demain',
};

export const hoursText = {
  closed: 'Fermé',
  lunch: (from: string, to: string) => `pause de ${from} à ${to}`,
};

export const common = {
  duration: 'Durée',
  price: 'Prix indicatif',
  course: 'Traitement',
  book: 'Réserver ce soin',
  freeCount: (count: number) => (count === 0 ? 'Complet' : count === 1 ? '1 créneau' : `${count} créneaux`),
  closedDay: 'Fermé',
};

export const home = {
  eyebrow: 'Cabinet dentaire · Hydra, Alger',
  title: 'Des soins dentaires *tout en douceur*.',
  text: 'Consultations, détartrage, implants ou orthodontie invisible : chez Itri, on prend le temps de tout vous expliquer. Et votre rendez-vous se réserve en ligne, en une minute.',
  primary: 'Prendre rendez-vous',
  secondary: 'Découvrir nos soins',
  promises: ['Devis écrit avant chaque soin', 'Urgences reçues le jour même', 'Rendez-vous en ligne, jour et nuit'],
  imageAlt: 'Une jeune femme qui sourit, dans la lumière du jour',
  /** The band that scrolls under the opening. */
  marquee: {
    label: 'Bon à savoir',
    items: [
    'Anesthésie tout en douceur',
    'Cartes CIB et Edahabia',
    'Feuille de soins à chaque visite',
    'Accessible en fauteuil roulant',
    'Arabe, tamazight, français, anglais',
      'Un coin jeux pour les enfants',
    ],
  },
  needs: {
    label: 'Par où commencer',
    title: 'Qu’est-ce qui *vous amène* ?',
    text: 'Choisissez ce qui vous ressemble : on vous dit quel soin prévoir, combien de temps il dure et son prix indicatif.',
    choose: 'Ce que vous ressentez',
    answer: 'Le soin à prévoir',
    book: 'Réserver ce soin',
    more: 'Voir le détail du soin',
    note: 'Le dentiste confirme toujours le soin pendant le bilan.',
    items: [
      { care: 'urgence', label: 'J’ai mal, c’est urgent', text: 'Une douleur forte ou une dent cassée ne doit pas attendre : nous gardons des créneaux libres chaque jour pour vous recevoir.' },
      { care: 'caries', label: 'Une dent est sensible', text: 'Une dent qui réagit au froid ou au sucré cache souvent une carie qui commence. Soignée tôt, elle se règle en une séance.' },
      { care: 'detartrage', label: 'Mes gencives saignent', text: 'Des gencives qui saignent au brossage demandent souvent un bon détartrage, et quelques conseils pour la suite.' },
      { care: 'blanchiment', label: 'Je veux un sourire plus blanc', text: 'Après un bilan qui vérifie que vos dents s’y prêtent, une séance suffit pour un sourire plus lumineux.' },
      { care: 'implant', label: 'Il me manque une dent', text: 'Un implant remplace la racine et une couronne sur mesure remplace la dent. On en parle d’abord, devis en main.' },
      { care: 'aligneurs', label: 'Mes dents sont de travers', text: 'Des gouttières transparentes alignent les dents en douceur, presque sans que personne ne les voie.' },
      { care: 'enfants', label: 'C’est pour mon enfant', text: 'Un premier rendez-vous tout en jeu et en douceur, pour que votre enfant aime venir chez le dentiste.' },
      { care: 'consultation', label: 'Juste un contrôle', text: 'Un bilan complet une fois par an, c’est le meilleur moyen de ne jamais avoir mal.' },
    ],
  },
  next: {
    label: 'Prochain créneau libre',
    care: 'Consultation et bilan',
    cta: 'Réserver ce créneau',
    fallback: 'Voir les créneaux',
  },
  care: {
    label: 'Nos soins',
    title: 'Tout ce dont votre sourire *a besoin*.',
    link: 'Le détail des soins',
  },
  practice: {
    label: 'Le cabinet',
    title: 'Un lieu *lumineux*, pensé pour vous détendre.',
    text: 'Des salles baignées de lumière, du matériel récent et une équipe qui prend le temps. Ici, chaque geste vous est expliqué avant d’être fait.',
    points: [
      { title: 'Stérilisation contrôlée', text: 'Chaque instrument est stérilisé et tracé, patient après patient.' },
      { title: 'Radio numérique', text: 'Une image immédiate, avec très peu de rayons.' },
      { title: 'Empreinte en 3D', text: 'Fini la pâte : une caméra suffit pour les gouttières et les couronnes.' },
    ],
    link: 'Visiter le cabinet',
    imageAlt: 'Une salle de soins claire, avec un fauteuil orange',
    detailAlt: 'Des instruments dentaires colorés posés sur un plateau blanc',
  },
  visit: {
    label: 'Première visite',
    title: 'Comment ça se passe, *étape par étape*.',
    steps: [
      { title: 'Vous réservez', text: 'En ligne, en choisissant le soin, le jour et l’heure.' },
      { title: 'On vous le rappelle', text: 'Un SMS la veille, pour ne rien oublier.' },
      { title: 'On fait le bilan', text: 'Examen complet, radio si besoin, et tout est expliqué.' },
      { title: 'Vous décidez', text: 'Avec un devis écrit en main, sans aucune pression.' },
    ],
  },
  availability: {
    label: 'Disponibilités',
    title: 'Les *prochains jours*.',
    text: 'Choisissez un jour pour voir les heures libres, puis réservez en un clic.',
    link: 'Voir tous les créneaux',
    days: 'Les sept prochains jours',
    slotsOf: (day: string) => `Heures libres ${day}`,
    none: 'Plus aucune heure libre ce jour-là.',
    closed: 'Le cabinet est fermé ce jour-là.',
  },
  faq: {
    label: 'Questions fréquentes',
    title: 'Avant de *venir*.',
    items: [
      {
        question: 'Les soins sont-ils douloureux ?',
        answer: 'Les soins qui peuvent faire mal se font sous anesthésie locale. Et si vous avez besoin d’une pause, il suffit de lever la main.',
      },
      {
        question: 'Puis-je venir sans rendez-vous ?',
        answer: 'Pour une urgence, oui : appelez-nous, nous gardons des créneaux libres chaque jour. Pour le reste, la réservation en ligne est le plus simple.',
      },
      {
        question: 'Le blanchiment abîme-t-il les dents ?',
        answer: 'Non, s’il est fait au cabinet après un bilan. C’est justement pour cela que nous vérifions d’abord l’état de vos dents et de vos gencives.',
      },
      {
        question: 'Comment payer ?',
        answer: 'En espèces ou par carte CIB et Edahabia. Nous vous remettons une feuille de soins pour votre remboursement.',
      },
    ],
  },
};

export const contactBand = {
  title: 'Une question ? *Appelez-nous.*',
  imageAlt: 'Un père qui porte son enfant sur les épaules, tous les deux souriants',
  text: 'L’équipe vous répond du dimanche au jeudi de 9 h à 18 h, et le samedi matin.',
  call: 'Appeler le cabinet',
  whatsapp: 'Écrire sur WhatsApp',
};

export const carePage = {
  eyebrow: 'Nos soins',
  title: 'Des soins clairs, *expliqués avant d’être faits*.',
  text: 'Les prix sont indicatifs : le vôtre vous est toujours donné par écrit, après le bilan.',
  imageAlt: 'Des instruments dentaires aux manches rouges, alignés sur un plateau',
  index: 'Aller à un soin',
  steps: 'Comment ça se passe',
};

export const practicePage = {
  eyebrow: 'Le cabinet',
  title: 'Un cabinet *lumineux*, au cœur d’Hydra.',
  text: 'Chaque pièce a été pensée pour que vous vous sentiez bien, de la salle d’attente jusqu’au fauteuil.',
  imageAlt: 'Une salle de soins blanche et lumineuse, avec son fauteuil',
  approach: {
    label: 'Notre approche',
    title: 'Trois promesses, *à chaque visite*.',
    items: [
      { title: 'On explique tout', text: 'Chaque soin est expliqué avant d’être fait, avec des mots simples et des images.' },
      { title: 'Aucune surprise', text: 'Le prix est écrit sur un devis que vous signez, ou pas, à tête reposée.' },
      { title: 'La douceur d’abord', text: 'Anesthésie locale, des pauses quand vous le demandez, et personne ne vous presse.' },
    ],
  },
  gallery: {
    label: 'En images',
    title: 'Le cabinet, *pièce par pièce*.',
    photos: {
      waiting: 'La salle d’attente, avec ses grandes fenêtres et ses plantes',
      room: 'Une salle de soins, avec son fauteuil orange',
      chair: 'Un fauteuil de soins, sous la lampe',
      brushes: 'Des brosses à dents en bambou dans un pot',
      tools: 'Des instruments rangés sur un plateau',
    },
  },
  hygiene: {
    label: 'Hygiène',
    title: 'Une stérilisation *contrôlée et tracée*.',
    imageAlt: 'Une main gantée qui prend un instrument stérile sur un plateau',
    steps: [
      { title: 'Nettoyage', text: 'Les instruments sont lavés, puis passés aux ultrasons.' },
      { title: 'Emballage', text: 'Chaque kit est emballé à part et daté.' },
      { title: 'Stérilisation', text: 'Passage à l’autoclave à 134 °C, contrôlé à chaque cycle.' },
      { title: 'Traçabilité', text: 'Le numéro du kit utilisé est noté dans votre dossier.' },
    ],
  },
  equipment: {
    label: 'Équipement',
    title: 'Des outils récents, *pour des soins précis*.',
    imageAlt: 'Une radio panoramique des dents et de la mâchoire',
    items: [
      { title: 'Radio panoramique numérique', text: 'Toute la bouche en une image, visible tout de suite à l’écran, avec très peu de rayons.' },
      { title: 'Caméra d’empreinte 3D', text: 'Une empreinte précise en quelques minutes, sans la pâte qui gêne.' },
      { title: 'Fauteuils récents', text: 'Confortables, réglables, avec un écran pour vous montrer ce que l’on voit.' },
    ],
  },
  practical: {
    label: 'Bon à savoir',
    title: 'Les *informations pratiques*.',
    items: [
      { title: 'Langues', text: 'On vous reçoit en arabe, en tamazight, en français et en anglais.' },
      { title: 'Accès', text: 'Le cabinet est au rez-de-chaussée, accessible en fauteuil roulant.' },
      { title: 'Paiement', text: 'Espèces, cartes CIB et Edahabia. Feuille de soins remise à chaque visite.' },
      { title: 'Enfants', text: 'Un coin jeux en salle d’attente et des rendez-vous adaptés à leur rythme.' },
    ],
  },
};

export const bookingPage = {
  eyebrow: 'Rendez-vous en ligne',
  title: 'Réservez *en une minute*.',
  text: 'Choisissez le soin, puis le jour et l’heure qui vous arrangent. Un SMS vous le rappelle la veille.',
  steps: ['Le soin', 'Le jour et l’heure', 'Vos coordonnées'],
  stepOf: (current: number, total: number) => `Étape ${current} sur ${total}`,
  care: 'Quel soin souhaitez-vous ?',
  day: 'Choisissez un jour',
  time: 'Choisissez une heure',
  morning: 'Matin',
  afternoon: 'Après-midi',
  noSlots: 'Plus aucun créneau libre ce jour-là. Essayez un autre jour.',
  closed: 'Le cabinet est fermé ce jour-là.',
  previous: 'Jours précédents',
  next: 'Jours suivants',
  pickDay: 'Choisissez d’abord un jour.',
  errors: {
    care: 'Choisissez un soin pour continuer.',
    day: 'Choisissez un jour pour continuer.',
    time: 'Choisissez une heure pour continuer.',
  },
  slotTaken: 'déjà pris',
  question: 'Une question ? Appelez-nous au',
  date: 'Date souhaitée',
  hour: 'Heure souhaitée',
  contact: 'Vos coordonnées',
  name: 'Nom et prénom',
  phone: 'Téléphone',
  email: 'E-mail',
  optional: 'facultatif',
  first: 'Est-ce votre première visite chez nous ?',
  yes: 'Oui',
  no: 'Non',
  note: 'Un mot pour le dentiste ? (facultatif)',
  continue: 'Continuer',
  back: 'Retour',
  submit: 'Confirmer le rendez-vous',
  summary: {
    title: 'Votre rendez-vous',
    care: 'Soin',
    day: 'Jour',
    time: 'Heure',
    duration: 'Durée',
    price: 'Prix indicatif',
    empty: 'À choisir',
  },
  success: {
    title: 'Rendez-vous confirmé.',
    text: 'Un SMS vous le rappellera la veille. Pour l’annuler ou le déplacer, appelez-nous au moins 24 h avant.',
    reference: 'Référence',
    at: 'à',
    calendar: 'Ajouter à mon agenda',
    calendarNote: 'Démo : sur le vrai site, ce bouton ajoute le rendez-vous à votre agenda.',
    restart: 'Prendre un autre rendez-vous',
    demoNote: 'Démo : aucune donnée n’a été envoyée.',
  },
};

export const contactPage = {
  eyebrow: 'Contact',
  title: 'Venez nous voir *à Hydra*.',
  text: 'Appelez-nous, écrivez-nous ou passez au cabinet. Pour un rendez-vous, le plus simple reste la réservation en ligne.',
  address: 'Adresse',
  hours: 'Horaires',
  today: 'Aujourd’hui',
  now: 'En ce moment',
  phone: 'Téléphone',
  email: 'E-mail',
  mapLabel: 'Plan simplifié du quartier, avec le cabinet au centre',
  access: {
    title: 'Venir au cabinet',
    items: ['Parking public à deux minutes à pied', 'Taxis et VTC jusqu’à la porte', 'Rez-de-chaussée, accessible en fauteuil roulant'],
  },
  form: {
    title: 'Écrivez-nous',
    name: 'Nom et prénom',
    phone: 'Téléphone',
    subject: 'Votre message concerne',
    subjects: ['Une question sur un soin', 'Une demande de devis', 'Autre chose'],
    message: 'Votre message',
    submit: 'Envoyer',
    successTitle: 'Message envoyé.',
    successText: 'Nous vous répondons dans la journée.',
    demoNote: 'Démo : aucune donnée n’a été envoyée.',
  },
};

export const footer = {
  text: 'Cabinet dentaire fictif, créé pour une démonstration.',
  links: 'Le site',
  hours: 'Horaires',
  contact: 'Contact',
  rights: 'Démo réalisée par Klaa Raéd.',
};

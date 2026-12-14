import type { PluralForms } from '../../shared/format';

/**
 * Every text of the Darb Voyages demo, in French. The English file must have the same keys.
 * In titles, the words between asterisks are set in italics.
 */
export const fr = {
  meta: {
    home: {
      title: 'Darb Voyages · Voyages et Omra au départ d’Alger',
      description: 'Voyages organisés, séjours au soleil, grand Sud algérien et formules Omra, au départ d’Alger et d’Oran. Agence fictive, site de démonstration.',
    },
    omra: {
      title: 'Formules Omra · Darb Voyages',
      description: 'Trois formules Omra, des départs chaque mois depuis Alger et Oran.',
    },
    trips: {
      title: 'Voyages organisés · Darb Voyages',
      description: 'Istanbul, Dubaï, Djanet, les Maldives, Zanzibar, l’Égypte et d’autres : des séjours tout compris.',
    },
    agency: {
      title: 'L’agence · Darb Voyages',
      description: 'Nos coordonnées, nos horaires et un formulaire pour nous écrire.',
    },
  },

  brand: {
    name: 'Darb Voyages',
    tagline: 'Voyages et Omra au départ d’Alger et d’Oran.',
    meaning: 'Darb veut dire « le chemin » en arabe.',
  },

  nav: {
    main: 'Navigation principale',
    home: 'Accueil',
    omra: 'Omra',
    trips: 'Voyages',
    agency: 'L’agence',
    quote: 'Demander un devis',
    menu: 'Menu',
    close: 'Fermer',
    lang: 'EN',
    langLabel: 'English version',
  },

  common: {
    from: 'À partir de',
    perPerson: 'par personne',
    days: (count: number) => `${count} jours`,
    nights: (count: number) => `${count} nuits`,
    seatsLeft: (count: number) => (count === 1 ? '1 place restante' : `${count} places restantes`),
    lastSeats: 'Dernières places',
    nextDeparture: 'Prochain départ',
    featured: 'La plus demandée',
    cities: { alger: 'Alger', oran: 'Oran' },
    pass: { from: 'De', to: 'Vers', date: 'Départ', price: 'Dès' },
    demoAction: 'Démo : sur le vrai site, ce bouton ouvre la conversation.',
  },

  home: {
    eyebrow: 'Agence de voyages · Alger et Oran',
    /** The title ends with a destination that changes on its own: "Et si vous partiez à *Istanbul* ?". */
    title: {
      start: 'Et si vous partiez',
      end: '\u00a0?',
      places: {
        istanbul: 'à *Istanbul*',
        zanzibar: 'à *Zanzibar*',
        confort: 'pour la *Omra*',
        dubai: 'à *Dubaï*',
        djanet: 'à *Djanet*',
        maldives: 'aux *Maldives*',
      },
    },
    text: 'Des îles au soleil, des villes à explorer, le grand Sud algérien ou l’Omra : vols, hôtels et visites sont compris, et un conseiller vous suit du départ au retour.',
    primary: 'Voir les voyages',
    secondary: 'Les formules Omra',
    imageAltSmall: 'Des mouettes au-dessus du Bosphore, à Istanbul',
    next: {
      label: 'Prochain départ',
      link: 'Réserver',
    },
    finder: {
      title: 'Trouver un départ',
      type: 'Je cherche',
      types: { trips: 'Un voyage', omra: 'Une Omra' },
      month: 'Mois de départ',
      anyMonth: 'Tous les mois',
      city: 'Départ de',
      anyCity: 'Alger ou Oran',
      submit: 'Voir les départs',
    },
    ticker: 'Nos prochains départs',
    themes: {
      label: 'Envie de…',
      title: 'À chacun *son voyage*.',
      items: {
        beach: { name: 'Plage', line: 'Lagons, îles et mer chaude' },
        city: { name: 'Villes', line: 'Tours, souks et grandes avenues' },
        culture: { name: 'Culture', line: 'Pyramides, médinas et vieilles pierres' },
        desert: { name: 'Désert', line: 'Dunes, bivouacs et nuits étoilées' },
        omra: { name: 'Omra', line: 'La Mecque et Médine, pas à pas' },
      },
      trips: ['voyage', 'voyages'] as PluralForms,
      packages: ['formule', 'formules'] as PluralForms,
    },
    omra: {
      label: 'Omra',
      title: 'L’Omra, *en toute sérénité*.',
      link: 'Comparer les formules',
    },
    journey: {
      label: 'Le chemin',
      title: 'Votre voyage, *pas à pas*.',
      text: 'Choisissez un voyage : son programme se dessine, du départ au retour. Votre guide reste à vos côtés à chaque étape.',
      tabs: 'Choisir un programme',
      link: 'Voir ce voyage',
    },
    map: {
      label: 'Nos destinations',
      title: 'D’Alger et d’Oran, *vers le monde*.',
      text: 'Chaque ligne est un départ. Choisissez une destination pour ouvrir son voyage.',
      mapLabel: 'Carte des destinations au départ d’Alger et d’Oran',
    },
    included: {
      label: 'Tout est compris',
      title: 'Vous n’avez à vous *occuper de rien*.',
      imageAlt: 'Une ruelle blanche aux volets bleus, en Tunisie',
      items: [
        { title: 'Billet d’avion', text: 'Vols directs ou avec une seule escale, bagages compris.' },
        { title: 'Visa', text: 'Pour l’Omra comme pour les voyages, nous montons votre dossier et suivons la demande.' },
        { title: 'Hôtels', text: 'Choisis pour leur confort et leur emplacement : en ville, sur la plage ou près du Haram.' },
        { title: 'Transferts', text: 'De l’aéroport à l’hôtel et pour chaque excursion, en véhicule climatisé.' },
        { title: 'Guide accompagnateur', text: 'Un guide qui parle arabe et français, à vos côtés sur place.' },
        { title: 'Assistance', text: 'Une équipe joignable jour et nuit pendant votre voyage.' },
      ],
    },
    trips: {
      label: 'Voyages',
      title: 'Partir ailleurs, *en toute simplicité*.',
      link: 'Tous les voyages',
      previous: 'Voyages précédents',
      next: 'Voyages suivants',
    },
    steps: {
      label: 'Réserver',
      title: 'Trois étapes, *sans vous déplacer*.',
      items: [
        { title: 'Choisissez votre départ', text: 'Date, ville de départ et type de chambre, directement sur le site.' },
        { title: 'Recevez votre devis', text: 'Un conseiller vous rappelle sous 24 h pour confirmer chaque détail.' },
        { title: 'Préparez votre dossier', text: 'Passeport et photos, puis un paiement en plusieurs fois si vous le souhaitez.' },
      ],
    },
    faq: {
      label: 'Questions fréquentes',
      title: 'Avant de *partir*.',
      items: [
        {
          question: 'Faut-il un visa ?',
          answer: 'Ça dépend de la destination. Nous vous disons ce qu’il faut dès votre demande et, quand un visa est nécessaire, nous montons le dossier pour vous.',
        },
        {
          question: 'Quels documents faut-il pour la Omra ?',
          answer: 'Un passeport valable au moins six mois après le retour, deux photos d’identité récentes sur fond blanc et un certificat de vaccination contre la méningite. Nous vous envoyons la liste complète dès votre demande.',
        },
        {
          question: 'Peut-on payer en plusieurs fois ?',
          answer: 'Oui. Un acompte à la réservation, puis le reste en deux versements avant le départ.',
        },
        {
          question: 'Les enfants peuvent-ils partir ?',
          answer: 'Oui, avec un tarif réduit pour les moins de 12 ans. Indiquez-les simplement dans votre demande.',
        },
        {
          question: 'Combien de temps à l’avance faut-il réserver ?',
          answer: 'Idéalement un à deux mois avant le départ, le temps d’obtenir les visas. Pendant les vacances scolaires et le Ramadan, les places partent plus vite.',
        },
      ],
    },
  },

  contactBand: {
    title: 'Une question ? *Parlons-en.*',
    text: 'Nos conseillers vous répondent du samedi au jeudi, de 9 h à 18 h.',
    whatsapp: 'Écrire sur WhatsApp',
    call: 'Appeler l’agence',
  },

  omraPage: {
    eyebrow: 'Omra',
    title: 'Des départs chaque mois, *d’Alger et d’Oran*.',
    text: 'Trois formules pour accomplir votre Omra sereinement. Les prix sont indiqués par personne, dans la chambre la moins chère.',
    imageAlt: 'Le dôme vert de la Mosquée du Prophète, vu à travers un moucharabieh en forme d’étoile',
    filters: 'Affiner les départs',
    month: 'Mois',
    city: 'Ville de départ',
    all: 'Tous',
    results: {
      formulas: ['formule', 'formules'] as PluralForms,
      departures: ['départ', 'départs'] as PluralForms,
    },
    empty: 'Aucun départ ne correspond. Essayez un autre mois ou une autre ville.',
    nextMatching: 'Départ correspondant',
    compare: {
      label: 'Comparer',
      title: 'Ce qui change *d’une formule à l’autre*.',
      rows: {
        duration: 'Durée',
        makkah: 'Hôtel à La Mecque',
        madinah: 'Hôtel à Médine',
        meals: 'Repas',
        flight: 'Vol',
        group: 'Taille du groupe',
      },
    },
  },

  tripsPage: {
    eyebrow: 'Voyages organisés',
    title: 'Des séjours tout compris, *au départ d’Alger*.',
    text: 'Vols, hôtels, transferts et excursions. Vous choisissez la destination, on s’occupe du reste.',
    imageAlt: 'L’aile d’un avion au-dessus des nuages',
    themes: { all: 'Tous', city: 'Villes', beach: 'Plage', culture: 'Culture', desert: 'Désert' },
    themeLabel: 'Envie de',
    sort: 'Trier par',
    sorts: { date: 'Prochain départ', price: 'Prix croissant', duration: 'Durée' },
    results: ['voyage', 'voyages'] as PluralForms,
  },

  offer: {
    breadcrumb: 'Fil d’Ariane',
    facts: { duration: 'Durée', hotel: 'Hébergement', meals: 'Repas' },
    highlights: 'Les points forts',
    program: 'Le programme',
    day: (from: number, to?: number) => (to ? `Jours ${from} à ${to}` : `Jour ${from}`),
    included: 'Ce qui est compris',
    excluded: 'Ce qui n’est pas compris',
    board: {
      title: 'Les prochains départs',
      destination: 'Arrivée',
      columns: { date: 'Date', from: 'Départ', seats: 'Places', status: 'Statut' },
      status: { open: 'Disponible', low: 'Dernières places' },
    },
    otherOffers: 'Vous aimerez aussi',
    pick: 'Choisir',
  },

  booking: {
    title: 'Réserver ce départ',
    cta: 'Réserver',
    steps: ['Départ', 'Voyageurs', 'Coordonnées'],
    stepOf: (current: number, total: number) => `Étape ${current} sur ${total}`,
    chooseDeparture: 'Choisissez votre départ',
    travellers: 'Voyageurs',
    adults: 'Adultes',
    adultsHint: '12 ans et plus',
    children: 'Enfants',
    childrenHint: 'Moins de 12 ans, −25 %',
    decrease: 'Retirer',
    increase: 'Ajouter',
    room: 'Type de chambre',
    rooms: {
      quad: 'Quadruple',
      triple: 'Triple',
      double: 'Double',
      single: 'Individuelle',
    },
    included: 'inclus',
    contact: 'Vos coordonnées',
    name: 'Nom et prénom',
    phone: 'Téléphone',
    email: 'E-mail',
    optional: 'facultatif',
    note: 'Une précision ? (facultatif)',
    next: 'Continuer',
    back: 'Retour',
    submit: 'Envoyer ma demande',
    summary: 'Votre estimation',
    total: 'Total estimé',
    travellerForms: ['voyageur', 'voyageurs'] as PluralForms,
    estimateNote: 'Prix indicatif, confirmé par un conseiller avant tout paiement.',
    successTitle: 'Demande envoyée.',
    successText: 'Un conseiller vous rappelle sous 24 h pour confirmer votre départ.',
    ticket: {
      title: 'Demande de réservation',
      passenger: 'Voyageur principal',
      date: 'Départ',
      party: 'Voyageurs',
      room: 'Chambre',
      reference: 'Référence',
    },
    demoNote: 'Démo : aucune donnée n’a été envoyée.',
    restart: 'Faire une autre demande',
  },

  agency: {
    eyebrow: 'L’agence',
    title: 'Parlons de *votre prochain départ*.',
    text: 'Passez nous voir à Alger, appelez-nous ou écrivez-nous. Un conseiller vous répond rapidement.',
    imageAlt: 'Les toits de la Casbah d’Alger, face à la baie',
    details: {
      title: 'Nos coordonnées',
      address: 'Adresse',
      addressValue: 'Alger-Centre, Alger',
      hours: 'Horaires',
      hoursValue: 'Du samedi au jeudi, de 9 h à 18 h',
      phone: 'Téléphone',
      email: 'E-mail',
    },
    form: {
      title: 'Écrivez-nous',
      name: 'Nom et prénom',
      phone: 'Téléphone',
      subject: 'Votre demande concerne',
      subjects: { trip: 'Un voyage', omra: 'Une Omra', group: 'Un groupe', other: 'Autre chose' },
      message: 'Votre message',
      submit: 'Envoyer',
      successTitle: 'Message envoyé.',
      successText: 'Nous vous répondons au plus vite.',
      demoNote: 'Démo : aucune donnée n’a été envoyée.',
    },
  },

  footer: {
    text: 'Agence de voyages fictive, créée pour une démonstration.',
    links: 'Le site',
    contact: 'Contact',
    rights: 'Démo réalisée par Klaa Raéd.',
  },
};

export type Dictionary = typeof fr;

/**
 * The treatments of Itri, a fictional dental practice. Prices are indicative and made up
 * for the demonstration; the real price is always given in a written estimate first.
 */
export type CareIconName = 'checkup' | 'cleaning' | 'filling' | 'whitening' | 'implant' | 'aligner' | 'child' | 'urgent';

export interface Care {
  id: string;
  name: string;
  icon: CareIconName;
  summary: string;
  /** What happens during the treatment, step by step. */
  steps: string[];
  /** Length of one appointment, in minutes. */
  duration: number;
  /** Indicative price in dinars. */
  price: number;
  /** The price is a starting point: the final one depends on the case. */
  priceFrom?: boolean;
  /** When the treatment needs more than one visit. */
  course?: string;
}

export const care: Care[] = [
  {
    id: 'consultation',
    name: 'Consultation et bilan',
    icon: 'checkup',
    summary: 'Un examen complet, des explications claires et un devis écrit avant tout soin.',
    steps: ['Examen des dents et des gencives', 'Radio panoramique si nécessaire', 'Plan de traitement expliqué', 'Devis écrit, sans engagement'],
    duration: 30,
    price: 2000,
  },
  {
    id: 'detartrage',
    name: 'Détartrage et polissage',
    icon: 'cleaning',
    summary: 'Des dents propres et des gencives saines. À faire une à deux fois par an.',
    steps: ['Retrait du tartre par ultrasons', 'Polissage de toutes les dents', 'Conseils de brossage adaptés à vous'],
    duration: 45,
    price: 4000,
  },
  {
    id: 'caries',
    name: 'Soin des caries',
    icon: 'filling',
    summary: 'Une carie soignée tôt, c’est une dent sauvée. Sans douleur, grâce à l’anesthésie locale.',
    steps: ['Anesthésie locale', 'Nettoyage de la carie', 'Obturation de la couleur de la dent'],
    duration: 45,
    price: 5000,
    priceFrom: true,
  },
  {
    id: 'blanchiment',
    name: 'Blanchiment',
    icon: 'whitening',
    summary: 'Un sourire plus lumineux en une séance, après un bilan qui vérifie que vos dents s’y prêtent.',
    steps: ['Bilan préalable obligatoire', 'Protection des gencives', 'Gel éclaircissant activé par lampe'],
    duration: 90,
    price: 35000,
  },
  {
    id: 'implant',
    name: 'Implant dentaire',
    icon: 'implant',
    summary: 'Remplacer une dent manquante par une racine en titane et une couronne faite sur mesure.',
    steps: ['Bilan et radio en 3D', 'Pose de l’implant', 'Couronne après la cicatrisation'],
    duration: 60,
    price: 120000,
    priceFrom: true,
    course: 'Plusieurs séances, sur 3 à 6 mois',
  },
  {
    id: 'aligneurs',
    name: 'Orthodontie invisible',
    icon: 'aligner',
    summary: 'Des gouttières transparentes pour aligner les dents, presque invisibles au quotidien.',
    steps: ['Empreinte numérique, sans pâte', 'Simulation du résultat avant de commencer', 'Suivi toutes les 6 à 8 semaines'],
    duration: 45,
    price: 250000,
    priceFrom: true,
    course: 'Traitement de 6 à 18 mois',
  },
  {
    id: 'enfants',
    name: 'Soins des enfants',
    icon: 'child',
    summary: 'Un premier rendez-vous en douceur, pour que votre enfant aime venir chez le dentiste.',
    steps: ['Visite de découverte du cabinet', 'Vernis qui protège les dents', 'Conseils pour les parents'],
    duration: 30,
    price: 2500,
  },
  {
    id: 'urgence',
    name: 'Urgence dentaire',
    icon: 'urgent',
    summary: 'Une douleur, une dent cassée ? Nous vous recevons le jour même.',
    steps: ['Créneaux gardés libres chaque jour', 'Soulagement de la douleur', 'Plan de soin pour la suite'],
    duration: 30,
    price: 3000,
  },
];

export const findCare = (id: string | null | undefined): Care | undefined => care.find((item) => item.id === id);

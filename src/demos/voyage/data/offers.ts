import type { Locale } from '../../../i18n/routes';
import type { PhotoName } from '../photos';
import { addDays, calendarShift, localToday } from './calendar';

/**
 * The offers of the Darb Voyages demo. Darb Voyages is a fictional agency:
 * prices, dates and seats are made up for the demonstration.
 */
type Localized<T = string> = Record<Locale, T>;

export type City = 'alger' | 'oran';
export type Room = 'quad' | 'triple' | 'double' | 'single';
export type Theme = 'city' | 'beach' | 'culture' | 'desert';

/** Airport codes of the departure cities, printed on the tickets and the departures board. */
export const airports: Record<City, string> = { alger: 'ALG', oran: 'ORN' };

export interface Departure {
  date: string;
  city: City;
  seats: number;
}

export interface ProgramStep {
  from: number;
  to?: number;
  title: string;
  text: string;
}

interface Photo {
  name: PhotoName;
  alt: Localized;
}

interface BaseOffer {
  id: string;
  slug: Localized;
  title: Localized;
  place: Localized;
  summary: Localized;
  /** Where the plane lands: an airport code and the city's name. */
  destination: { code: string; city: Localized };
  photo: Photo;
  /** A second view of the trip, shown on the offer page. */
  scene: Photo;
  days: number;
  nights: number;
  hotel: Localized;
  meals: Localized;
  /** Price per person in the cheapest room, in dinars. */
  price: number;
  /** Extra cost per person for each room type the offer has. */
  rooms: Partial<Record<Room, number>>;
  departures: Departure[];
  highlights: Localized<string[]>;
  program: Localized<ProgramStep[]>;
  included: Localized<string[]>;
  excluded: Localized<string[]>;
}

export interface OmraOffer extends BaseOffer {
  kind: 'omra';
  /** Hotel category, drawn as small stars. */
  stars: number;
  /** The package most clients choose, marked on its card. */
  featured?: boolean;
  makkah: Localized;
  madinah: Localized;
  flight: Localized;
  group: Localized;
}

export interface TripOffer extends BaseOffer {
  kind: 'trip';
  themes: Theme[];
}

export type Offer = OmraOffer | TripOffer;

/* ---------- Omra: the three packages share the same journey ---------- */

/** Day-by-day programme of an Omra, from its length and the days spent in Mecca. */
const omraProgram = (days: number, makkahDays: number): Localized<ProgramStep[]> => {
  const madinahFrom = makkahDays + 2;
  return {
    fr: [
      { from: 1, title: 'Départ et arrivée à La Mecque', text: 'Vol vers Djeddah, accueil par notre guide et transfert à l’hôtel.' },
      { from: 2, title: 'Accomplissement de la Omra', text: 'Le guide vous accompagne pas à pas, en arabe et en français.' },
      { from: 3, to: makkahDays + 1, title: 'Séjour à La Mecque', text: 'Prières au Haram et visite des lieux saints : Arafat, Mina, le mont Nour.' },
      { from: makkahDays + 2, title: 'Route vers Médine', text: 'Transfert en train à grande vitesse ou en bus climatisé.' },
      { from: madinahFrom + 1, to: days - 1, title: 'Séjour à Médine', text: 'Prières à la Mosquée du Prophète, visite de Quba et du mont Uhud.' },
      { from: days, title: 'Retour', text: 'Transfert à l’aéroport et vol vers l’Algérie.' },
    ],
    en: [
      { from: 1, title: 'Departure and arrival in Mecca', text: 'Flight to Jeddah, welcome by our guide and transfer to the hotel.' },
      { from: 2, title: 'Performing the Umrah', text: 'Your guide walks you through every step, in Arabic and French.' },
      { from: 3, to: makkahDays + 1, title: 'Stay in Mecca', text: 'Prayers at the Haram and visits of the holy sites: Arafat, Mina, Mount Nour.' },
      { from: makkahDays + 2, title: 'On to Medina', text: 'Transfer by high-speed train or air-conditioned coach.' },
      { from: madinahFrom + 1, to: days - 1, title: 'Stay in Medina', text: 'Prayers at the Prophet’s Mosque, visits of Quba and Mount Uhud.' },
      { from: days, title: 'Return', text: 'Transfer to the airport and flight back to Algeria.' },
    ],
  };
};

const omraIncluded = (extra: Localized<string[]>): Localized<string[]> => ({
  fr: ['Billet d’avion aller-retour', 'Visa Omra', 'Hôtels à La Mecque et à Médine', 'Transferts en bus climatisé', 'Guide accompagnateur', ...extra.fr],
  en: ['Return flight', 'Umrah visa', 'Hotels in Mecca and Medina', 'Air-conditioned transfers', 'Tour guide', ...extra.en],
});

const omraExcluded: Localized<string[]> = {
  fr: ['Dépenses personnelles', 'Repas non mentionnés', 'Assurance voyage (en option)'],
  en: ['Personal expenses', 'Meals not mentioned', 'Travel insurance (optional)'],
};

/* ---------- Trips ---------- */

const tripExcluded: Localized<string[]> = {
  fr: ['Dépenses personnelles', 'Excursions en option', 'Assurance voyage (en option)'],
  en: ['Personal expenses', 'Optional excursions', 'Travel insurance (optional)'],
};

const writtenOffers: Offer[] = [
  {
    kind: 'omra',
    id: 'essentielle',
    slug: { fr: 'omra-essentielle', en: 'umrah-essential' },
    title: { fr: 'Omra Essentielle', en: 'Essential Umrah' },
    place: { fr: 'La Mecque · Médine', en: 'Mecca · Medina' },
    summary: {
      fr: 'L’essentiel, bien organisé : des hôtels confortables à quelques minutes à pied du Haram.',
      en: 'The essentials, well organised: comfortable hotels a few minutes’ walk from the Haram.',
    },
    destination: { code: 'JED', city: { fr: 'Djeddah', en: 'Jeddah' } },
    photo: {
      name: 'kaaba-pilgrims',
      alt: { fr: 'La Kaaba entourée de pèlerins, au pied de la tour de l’horloge', en: 'The Kaaba surrounded by pilgrims, below the clock tower' },
    },
    scene: {
      name: 'madinah-umbrellas',
      alt: { fr: 'Les grandes ombrelles de la Mosquée du Prophète, à Médine', en: 'The large umbrellas of the Prophet’s Mosque in Medina' },
    },
    stars: 3,
    days: 15,
    nights: 13,
    hotel: { fr: 'Hôtels 3 étoiles', en: '3-star hotels' },
    meals: { fr: 'Petit-déjeuner', en: 'Breakfast' },
    makkah: { fr: '3 étoiles, à 600 m du Haram', en: '3 stars, 600 m from the Haram' },
    madinah: { fr: '3 étoiles, à 500 m de la Mosquée', en: '3 stars, 500 m from the Mosque' },
    flight: { fr: 'Vol direct Air Algérie', en: 'Direct Air Algérie flight' },
    group: { fr: 'Jusqu’à 45 personnes', en: 'Up to 45 people' },
    price: 239000,
    rooms: { quad: 0, triple: 15000, double: 45000 },
    departures: [
      { date: '2026-11-12', city: 'alger', seats: 18 },
      { date: '2026-12-10', city: 'oran', seats: 9 },
      { date: '2027-01-14', city: 'alger', seats: 24 },
      { date: '2027-02-04', city: 'alger', seats: 4 },
    ],
    highlights: {
      fr: ['Le meilleur prix de nos formules', 'Hôtels à 10 minutes à pied du Haram', 'Départs d’Alger et d’Oran'],
      en: ['Our best-priced package', 'Hotels a 10-minute walk from the Haram', 'Departures from Algiers and Oran'],
    },
    program: omraProgram(15, 8),
    included: omraIncluded({ fr: ['Petit-déjeuner chaque jour'], en: ['Breakfast every day'] }),
    excluded: omraExcluded,
  },
  {
    kind: 'omra',
    id: 'confort',
    slug: { fr: 'omra-confort', en: 'umrah-comfort' },
    title: { fr: 'Omra Confort', en: 'Comfort Umrah' },
    place: { fr: 'La Mecque · Médine', en: 'Mecca · Medina' },
    summary: {
      fr: 'Notre formule la plus demandée : hôtels 4 étoiles tout proches du Haram et demi-pension.',
      en: 'Our most popular package: 4-star hotels right next to the Haram, with half board.',
    },
    destination: { code: 'JED', city: { fr: 'Djeddah', en: 'Jeddah' } },
    photo: {
      name: 'makkah-fajr',
      alt: { fr: 'La Kaaba de nuit, sous un ciel étoilé', en: 'The Kaaba at night, under a starry sky' },
    },
    scene: {
      name: 'madinah-sun',
      alt: { fr: 'La Mosquée du Prophète à Médine, dans la lumière du soir', en: 'The Prophet’s Mosque in Medina, in the evening light' },
    },
    stars: 4,
    featured: true,
    days: 15,
    nights: 13,
    hotel: { fr: 'Hôtels 4 étoiles', en: '4-star hotels' },
    meals: { fr: 'Demi-pension', en: 'Half board' },
    makkah: { fr: '4 étoiles, à 250 m du Haram', en: '4 stars, 250 m from the Haram' },
    madinah: { fr: '4 étoiles, à 200 m de la Mosquée', en: '4 stars, 200 m from the Mosque' },
    flight: { fr: 'Vol direct Saudia', en: 'Direct Saudia flight' },
    group: { fr: 'Jusqu’à 30 personnes', en: 'Up to 30 people' },
    price: 289000,
    rooms: { quad: 0, triple: 20000, double: 60000 },
    departures: [
      { date: '2026-11-19', city: 'alger', seats: 5 },
      { date: '2026-12-17', city: 'alger', seats: 20 },
      { date: '2027-01-21', city: 'oran', seats: 14 },
      { date: '2027-02-11', city: 'alger', seats: 3 },
    ],
    highlights: {
      fr: ['Hôtels à 3 minutes à pied du Haram', 'Petit-déjeuner et dîner compris', 'Groupes de 30 personnes au plus'],
      en: ['Hotels a 3-minute walk from the Haram', 'Breakfast and dinner included', 'Groups of 30 people at most'],
    },
    program: omraProgram(15, 8),
    included: omraIncluded({ fr: ['Petit-déjeuner et dîner', 'Ziyara à La Mecque et à Médine'], en: ['Breakfast and dinner', 'Ziyara in Mecca and Medina'] }),
    excluded: omraExcluded,
  },
  {
    kind: 'omra',
    id: 'prestige',
    slug: { fr: 'omra-prestige', en: 'umrah-prestige' },
    title: { fr: 'Omra Prestige', en: 'Prestige Umrah' },
    place: { fr: 'La Mecque · Médine', en: 'Mecca · Medina' },
    summary: {
      fr: 'Des hôtels 5 étoiles face au Haram, la pension complète et un petit groupe.',
      en: '5-star hotels facing the Haram, full board and a small group.',
    },
    destination: { code: 'JED', city: { fr: 'Djeddah', en: 'Jeddah' } },
    photo: {
      name: 'kaaba-door',
      alt: { fr: 'La porte dorée de la Kaaba', en: 'The golden door of the Kaaba' },
    },
    scene: {
      name: 'tower-palm',
      alt: { fr: 'La tour de l’horloge de La Mecque, vue à travers une arche', en: 'The Mecca clock tower, seen through an arch' },
    },
    stars: 5,
    days: 12,
    nights: 11,
    hotel: { fr: 'Hôtels 5 étoiles', en: '5-star hotels' },
    meals: { fr: 'Pension complète', en: 'Full board' },
    makkah: { fr: '5 étoiles, face au Haram', en: '5 stars, facing the Haram' },
    madinah: { fr: '5 étoiles, à 100 m de la Mosquée', en: '5 stars, 100 m from the Mosque' },
    flight: { fr: 'Vol direct Saudia', en: 'Direct Saudia flight' },
    group: { fr: 'Jusqu’à 15 personnes', en: 'Up to 15 people' },
    price: 389000,
    rooms: { triple: 0, double: 40000 },
    departures: [
      { date: '2026-12-03', city: 'alger', seats: 8 },
      { date: '2027-01-07', city: 'alger', seats: 10 },
      { date: '2027-02-18', city: 'alger', seats: 2 },
    ],
    highlights: {
      fr: ['Hôtels face au Haram', 'Pension complète', 'Groupes de 15 personnes au plus'],
      en: ['Hotels facing the Haram', 'Full board', 'Groups of 15 people at most'],
    },
    program: omraProgram(12, 6),
    included: omraIncluded({
      fr: ['Pension complète', 'Ziyara à La Mecque et à Médine', 'Train à grande vitesse vers Médine'],
      en: ['Full board', 'Ziyara in Mecca and Medina', 'High-speed train to Medina'],
    }),
    excluded: omraExcluded,
  },
  {
    kind: 'trip',
    id: 'istanbul',
    slug: { fr: 'istanbul', en: 'istanbul' },
    title: { fr: 'Istanbul, entre deux continents', en: 'Istanbul, between two continents' },
    place: { fr: 'Turquie', en: 'Turkey' },
    summary: {
      fr: 'La vieille ville, le Grand Bazar et une croisière sur le Bosphore.',
      en: 'The old town, the Grand Bazaar and a cruise on the Bosphorus.',
    },
    destination: { code: 'IST', city: { fr: 'Istanbul', en: 'Istanbul' } },
    photo: {
      name: 'istanbul',
      alt: { fr: 'Un ferry sur le Bosphore, devant la vieille ville d’Istanbul', en: 'A ferry on the Bosphorus, in front of Istanbul’s old town' },
    },
    scene: {
      name: 'istanbul-sea',
      alt: { fr: 'Des mouettes au-dessus du Bosphore', en: 'Seagulls above the Bosphorus' },
    },
    themes: ['city', 'culture'],
    days: 8,
    nights: 7,
    hotel: { fr: 'Hôtel 4 étoiles à Sultanahmet', en: '4-star hotel in Sultanahmet' },
    meals: { fr: 'Petit-déjeuner', en: 'Breakfast' },
    price: 159000,
    rooms: { double: 0, single: 35000 },
    departures: [
      { date: '2026-11-05', city: 'alger', seats: 16 },
      { date: '2026-12-22', city: 'alger', seats: 5 },
      { date: '2027-03-18', city: 'oran', seats: 20 },
    ],
    highlights: {
      fr: ['Hôtel au cœur de la vieille ville', 'Croisière sur le Bosphore', 'Visites guidées en français'],
      en: ['Hotel in the heart of the old town', 'Bosphorus cruise', 'Guided visits in French'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée à Istanbul', text: 'Accueil à l’aéroport et transfert à l’hôtel, à Sultanahmet.' },
        { from: 2, title: 'La vieille ville', text: 'Sainte-Sophie, la Mosquée bleue et le Grand Bazar avec un guide.' },
        { from: 3, title: 'Le Bosphore', text: 'Croisière entre l’Europe et l’Asie, puis la colline de Çamlıca.' },
        { from: 4, to: 7, title: 'Journées libres', text: 'À votre rythme, ou en excursion vers les îles des Princes.' },
        { from: 8, title: 'Retour', text: 'Transfert à l’aéroport et vol vers Alger.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Istanbul', text: 'Welcome at the airport and transfer to the hotel, in Sultanahmet.' },
        { from: 2, title: 'The old town', text: 'Hagia Sophia, the Blue Mosque and the Grand Bazaar with a guide.' },
        { from: 3, title: 'The Bosphorus', text: 'A cruise between Europe and Asia, then Çamlıca hill.' },
        { from: 4, to: 7, title: 'Free days', text: 'At your own pace, or on an excursion to the Princes’ Islands.' },
        { from: 8, title: 'Return', text: 'Transfer to the airport and flight to Algiers.' },
      ],
    },
    included: {
      fr: ['Billet d’avion aller-retour', 'Hôtel avec petit-déjeuner', 'Transferts', 'Deux journées guidées', 'Croisière sur le Bosphore'],
      en: ['Return flight', 'Hotel with breakfast', 'Transfers', 'Two guided days', 'Bosphorus cruise'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'kuala-lumpur',
    slug: { fr: 'kuala-lumpur-langkawi', en: 'kuala-lumpur-langkawi' },
    title: { fr: 'Kuala Lumpur et Langkawi', en: 'Kuala Lumpur and Langkawi' },
    place: { fr: 'Malaisie', en: 'Malaysia' },
    summary: {
      fr: 'La ville des tours Petronas, puis les plages de l’île de Langkawi.',
      en: 'The city of the Petronas Towers, then the beaches of Langkawi island.',
    },
    destination: { code: 'KUL', city: { fr: 'Kuala Lumpur', en: 'Kuala Lumpur' } },
    photo: {
      name: 'kuala-lumpur',
      alt: { fr: 'Les tours Petronas au-dessus de Kuala Lumpur', en: 'The Petronas Towers above Kuala Lumpur' },
    },
    scene: {
      name: 'langkawi',
      alt: { fr: 'Une plage bordée de palmiers à Langkawi', en: 'A palm-lined beach in Langkawi' },
    },
    themes: ['city', 'beach'],
    days: 10,
    nights: 9,
    hotel: { fr: 'Hôtels 4 étoiles', en: '4-star hotels' },
    meals: { fr: 'Petit-déjeuner', en: 'Breakfast' },
    price: 329000,
    rooms: { double: 0, single: 60000 },
    departures: [
      { date: '2026-12-20', city: 'alger', seats: 11 },
      { date: '2027-03-15', city: 'alger', seats: 18 },
    ],
    highlights: {
      fr: ['Deux visages de la Malaisie', 'Vol intérieur vers Langkawi compris', 'Hôtel en bord de mer'],
      en: ['Two sides of Malaysia', 'Domestic flight to Langkawi included', 'Beachfront hotel'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée à Kuala Lumpur', text: 'Accueil et transfert à l’hôtel, au centre-ville.' },
        { from: 2, title: 'La ville', text: 'Les tours Petronas, la Mosquée nationale et les grottes de Batu.' },
        { from: 3, to: 5, title: 'Kuala Lumpur à votre rythme', text: 'Shopping, quartiers historiques ou excursion à Putrajaya.' },
        { from: 6, title: 'Vol vers Langkawi', text: 'Transfert à l’hôtel en bord de mer.' },
        { from: 7, to: 9, title: 'Langkawi', text: 'Plages, téléphérique et sorties en bateau entre les îles.' },
        { from: 10, title: 'Retour', text: 'Vol vers Alger via Kuala Lumpur.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Kuala Lumpur', text: 'Welcome and transfer to the hotel, in the city centre.' },
        { from: 2, title: 'The city', text: 'The Petronas Towers, the National Mosque and the Batu Caves.' },
        { from: 3, to: 5, title: 'Kuala Lumpur at your own pace', text: 'Shopping, historic districts or a trip to Putrajaya.' },
        { from: 6, title: 'Flight to Langkawi', text: 'Transfer to the beachfront hotel.' },
        { from: 7, to: 9, title: 'Langkawi', text: 'Beaches, the cable car and boat trips between the islands.' },
        { from: 10, title: 'Return', text: 'Flight to Algiers via Kuala Lumpur.' },
      ],
    },
    included: {
      fr: ['Billets d’avion, vol intérieur compris', 'Hôtels avec petit-déjeuner', 'Transferts', 'Visite guidée de Kuala Lumpur'],
      en: ['Flights, domestic flight included', 'Hotels with breakfast', 'Transfers', 'Guided tour of Kuala Lumpur'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'egypt',
    slug: { fr: 'le-caire-charm-el-cheikh', en: 'cairo-sharm-el-sheikh' },
    title: { fr: 'Le Caire et Charm el-Cheikh', en: 'Cairo and Sharm el-Sheikh' },
    place: { fr: 'Égypte', en: 'Egypt' },
    summary: {
      fr: 'Les pyramides de Gizeh, puis la mer Rouge en tout compris.',
      en: 'The pyramids of Giza, then the Red Sea, all inclusive.',
    },
    destination: { code: 'CAI', city: { fr: 'Le Caire', en: 'Cairo' } },
    photo: {
      name: 'egypt-giza',
      alt: { fr: 'Les pyramides de Gizeh dans le désert', en: 'The pyramids of Giza in the desert' },
    },
    scene: {
      name: 'egypt',
      alt: { fr: 'La pyramide de Khéphren', en: 'The Pyramid of Khafre' },
    },
    themes: ['culture', 'beach'],
    days: 8,
    nights: 7,
    hotel: { fr: 'Hôtels 4 et 5 étoiles', en: '4 and 5-star hotels' },
    meals: { fr: 'Tout compris à Charm el-Cheikh', en: 'All inclusive in Sharm el-Sheikh' },
    price: 199000,
    rooms: { double: 0, single: 40000 },
    departures: [
      { date: '2026-11-26', city: 'alger', seats: 22 },
      { date: '2027-01-28', city: 'oran', seats: 15 },
      { date: '2027-03-25', city: 'alger', seats: 7 },
    ],
    highlights: {
      fr: ['Les pyramides avec un guide', 'Quatre nuits en tout compris', 'Vol intérieur compris'],
      en: ['The pyramids with a guide', 'Four nights all inclusive', 'Domestic flight included'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée au Caire', text: 'Accueil et transfert à l’hôtel.' },
        { from: 2, title: 'Les pyramides de Gizeh', text: 'Les pyramides et le Sphinx, avec un guide francophone.' },
        { from: 3, title: 'Le Caire', text: 'Le Musée égyptien et le souk de Khan el-Khalili.' },
        { from: 4, title: 'Vol vers Charm el-Cheikh', text: 'Transfert à l’hôtel en bord de mer.' },
        { from: 5, to: 7, title: 'La mer Rouge', text: 'Plage, snorkeling et détente en formule tout compris.' },
        { from: 8, title: 'Retour', text: 'Vol vers l’Algérie.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Cairo', text: 'Welcome and transfer to the hotel.' },
        { from: 2, title: 'The pyramids of Giza', text: 'The pyramids and the Sphinx, with a French-speaking guide.' },
        { from: 3, title: 'Cairo', text: 'The Egyptian Museum and the Khan el-Khalili market.' },
        { from: 4, title: 'Flight to Sharm el-Sheikh', text: 'Transfer to the beachfront hotel.' },
        { from: 5, to: 7, title: 'The Red Sea', text: 'Beach, snorkelling and rest, all inclusive.' },
        { from: 8, title: 'Return', text: 'Flight back to Algeria.' },
      ],
    },
    included: {
      fr: ['Billets d’avion, vol intérieur compris', 'Hôtels', 'Tout compris à Charm el-Cheikh', 'Transferts', 'Visites guidées au Caire'],
      en: ['Flights, domestic flight included', 'Hotels', 'All inclusive in Sharm el-Sheikh', 'Transfers', 'Guided visits in Cairo'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'tunisia',
    slug: { fr: 'tunis-hammamet', en: 'tunis-hammamet' },
    title: { fr: 'Tunis et Hammamet', en: 'Tunis and Hammamet' },
    place: { fr: 'Tunisie', en: 'Tunisia' },
    summary: {
      fr: 'Sidi Bou Saïd, la médina de Tunis, puis la plage à Hammamet.',
      en: 'Sidi Bou Said, the medina of Tunis, then the beach in Hammamet.',
    },
    destination: { code: 'TUN', city: { fr: 'Tunis', en: 'Tunis' } },
    photo: {
      name: 'tunisia',
      alt: { fr: 'Un patio blanc et bleu en Tunisie', en: 'A white and blue courtyard in Tunisia' },
    },
    scene: {
      name: 'tunisia-alley',
      alt: { fr: 'Une ruelle blanche aux volets bleus', en: 'A white lane with blue shutters' },
    },
    themes: ['culture', 'beach'],
    days: 7,
    nights: 6,
    hotel: { fr: 'Hôtel 4 étoiles en bord de mer', en: '4-star beachfront hotel' },
    meals: { fr: 'Tout compris à Hammamet', en: 'All inclusive in Hammamet' },
    price: 89000,
    rooms: { double: 0, single: 18000 },
    departures: [
      { date: '2026-10-29', city: 'alger', seats: 4 },
      { date: '2027-03-19', city: 'alger', seats: 25 },
      { date: '2027-04-23', city: 'oran', seats: 19 },
    ],
    highlights: {
      fr: ['Le prix le plus doux', 'Sidi Bou Saïd et Carthage', 'Tout compris en bord de mer'],
      en: ['Our gentlest price', 'Sidi Bou Said and Carthage', 'All inclusive by the sea'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée à Tunis', text: 'Accueil et transfert à l’hôtel.' },
        { from: 2, title: 'Sidi Bou Saïd et Carthage', text: 'Le village bleu et blanc, puis les vestiges de Carthage.' },
        { from: 3, title: 'La médina de Tunis', text: 'Les souks, la mosquée Zitouna et les ruelles de la vieille ville.' },
        { from: 4, title: 'Route vers Hammamet', text: 'Installation à l’hôtel, au bord de la plage.' },
        { from: 5, to: 6, title: 'Hammamet', text: 'Plage, médina et détente en formule tout compris.' },
        { from: 7, title: 'Retour', text: 'Transfert à l’aéroport de Tunis et vol vers l’Algérie.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Tunis', text: 'Welcome and transfer to the hotel.' },
        { from: 2, title: 'Sidi Bou Said and Carthage', text: 'The blue and white village, then the ruins of Carthage.' },
        { from: 3, title: 'The medina of Tunis', text: 'The souks, the Zitouna Mosque and the lanes of the old town.' },
        { from: 4, title: 'On to Hammamet', text: 'Check-in at the hotel, right on the beach.' },
        { from: 5, to: 6, title: 'Hammamet', text: 'Beach, medina and rest, all inclusive.' },
        { from: 7, title: 'Return', text: 'Transfer to Tunis airport and flight back to Algeria.' },
      ],
    },
    included: {
      fr: ['Billet d’avion aller-retour', 'Hôtels', 'Tout compris à Hammamet', 'Transferts', 'Visites guidées à Tunis'],
      en: ['Return flight', 'Hotels', 'All inclusive in Hammamet', 'Transfers', 'Guided visits in Tunis'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'zanzibar',
    slug: { fr: 'zanzibar', en: 'zanzibar' },
    title: { fr: 'Zanzibar, l’île aux épices', en: 'Zanzibar, the spice island' },
    place: { fr: 'Tanzanie', en: 'Tanzania' },
    summary: {
      fr: 'Stone Town, les épices et les plages de sable blanc de Nungwi.',
      en: 'Stone Town, the spices and the white sand beaches of Nungwi.',
    },
    destination: { code: 'ZNZ', city: { fr: 'Zanzibar', en: 'Zanzibar' } },
    photo: {
      name: 'zanzibar',
      alt: { fr: 'Des barques en bois sur l’eau turquoise, au large d’une plage de Zanzibar', en: 'Wooden boats on turquoise water, off a Zanzibar beach' },
    },
    scene: {
      name: 'zanzibar-alley',
      alt: { fr: 'Une ruelle de Stone Town', en: 'A lane in Stone Town' },
    },
    themes: ['beach', 'culture'],
    days: 9,
    nights: 8,
    hotel: { fr: 'Hôtel 4 étoiles sur la plage', en: '4-star hotel on the beach' },
    meals: { fr: 'Demi-pension', en: 'Half board' },
    price: 359000,
    rooms: { double: 0, single: 70000 },
    departures: [
      { date: '2026-12-26', city: 'alger', seats: 9 },
      { date: '2027-02-12', city: 'alger', seats: 14 },
    ],
    highlights: {
      fr: ['Une île encore préservée', 'Sortie en boutre au coucher du soleil', 'Hôtel les pieds dans l’eau'],
      en: ['A still unspoilt island', 'Sunset dhow cruise', 'Hotel right on the water'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée à Zanzibar', text: 'Accueil et transfert à Stone Town.' },
        { from: 2, title: 'Stone Town', text: 'La vieille ville, ses portes sculptées et son marché.' },
        { from: 3, title: 'La route des épices', text: 'Visite d’une plantation, puis route vers Nungwi.' },
        { from: 4, to: 8, title: 'Nungwi', text: 'Plage, snorkeling et sortie en boutre au coucher du soleil.' },
        { from: 9, title: 'Retour', text: 'Vol vers Alger avec escale.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Zanzibar', text: 'Welcome and transfer to Stone Town.' },
        { from: 2, title: 'Stone Town', text: 'The old town, its carved doors and its market.' },
        { from: 3, title: 'The spice route', text: 'Visit of a plantation, then on to Nungwi.' },
        { from: 4, to: 8, title: 'Nungwi', text: 'Beach, snorkelling and a sunset dhow cruise.' },
        { from: 9, title: 'Return', text: 'Flight to Algiers with a stopover.' },
      ],
    },
    included: {
      fr: ['Billets d’avion', 'Hôtels en demi-pension', 'Transferts', 'Visite de Stone Town', 'Sortie en boutre'],
      en: ['Flights', 'Hotels on half board', 'Transfers', 'Stone Town tour', 'Dhow cruise'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'dubai',
    slug: { fr: 'dubai', en: 'dubai' },
    title: { fr: 'Dubaï, la ville des records', en: 'Dubai, the city of records' },
    place: { fr: 'Émirats arabes unis', en: 'United Arab Emirates' },
    summary: {
      fr: 'La tour Burj Khalifa, un safari dans le désert et une journée à Abou Dabi.',
      en: 'The Burj Khalifa, a desert safari and a day in Abu Dhabi.',
    },
    destination: { code: 'DXB', city: { fr: 'Dubaï', en: 'Dubai' } },
    photo: {
      name: 'dubai',
      alt: { fr: 'La tour Burj Khalifa au-dessus de Dubaï, au coucher du soleil', en: 'The Burj Khalifa above Dubai at sunset' },
    },
    scene: {
      name: 'dubai-desert',
      alt: { fr: 'Des dromadaires dans les dunes, près de Dubaï', en: 'Camels in the dunes near Dubai' },
    },
    themes: ['city', 'beach'],
    days: 7,
    nights: 6,
    hotel: { fr: 'Hôtel 4 étoiles à Dubai Marina', en: '4-star hotel in Dubai Marina' },
    meals: { fr: 'Petit-déjeuner', en: 'Breakfast' },
    price: 219000,
    rooms: { double: 0, single: 55000 },
    departures: [
      { date: '2026-11-15', city: 'alger', seats: 12 },
      { date: '2026-12-20', city: 'oran', seats: 4 },
      { date: '2027-02-07', city: 'alger', seats: 21 },
    ],
    highlights: {
      fr: ['Vol direct depuis Alger', 'Safari et dîner dans le désert', 'Une journée à Abou Dabi'],
      en: ['Direct flight from Algiers', 'Desert safari and dinner', 'A day in Abu Dhabi'],
    },
    program: {
      fr: [
        { from: 1, title: 'Arrivée à Dubaï', text: 'Accueil à l’aéroport et transfert à l’hôtel, à Dubai Marina.' },
        { from: 2, title: 'Le Dubaï moderne', text: 'La tour Burj Khalifa, le Dubai Mall et les fontaines le soir.' },
        { from: 3, title: 'Le désert', text: 'Safari en 4x4 dans les dunes, puis dîner sous les étoiles.' },
        { from: 4, title: 'Abou Dabi', text: 'La Grande Mosquée Cheikh Zayed et la corniche.' },
        { from: 5, to: 6, title: 'Plage et souks', text: 'Jumeirah Beach, le vieux Dubaï et les souks de l’or et des épices.' },
        { from: 7, title: 'Retour', text: 'Transfert à l’aéroport et vol vers l’Algérie.' },
      ],
      en: [
        { from: 1, title: 'Arrival in Dubai', text: 'Welcome at the airport and transfer to the hotel, in Dubai Marina.' },
        { from: 2, title: 'Modern Dubai', text: 'The Burj Khalifa, the Dubai Mall and the fountains at night.' },
        { from: 3, title: 'The desert', text: 'A 4x4 safari in the dunes, then dinner under the stars.' },
        { from: 4, title: 'Abu Dhabi', text: 'The Sheikh Zayed Grand Mosque and the corniche.' },
        { from: 5, to: 6, title: 'Beach and souks', text: 'Jumeirah Beach, old Dubai and the gold and spice souks.' },
        { from: 7, title: 'Return', text: 'Transfer to the airport and flight back to Algeria.' },
      ],
    },
    included: {
      fr: ['Billet d’avion aller-retour', 'Visa', 'Hôtel avec petit-déjeuner', 'Transferts', 'Safari dans le désert', 'Excursion à Abou Dabi'],
      en: ['Return flight', 'Visa', 'Hotel with breakfast', 'Transfers', 'Desert safari', 'Abu Dhabi day trip'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'djanet',
    slug: { fr: 'djanet-tassili', en: 'djanet-tassili' },
    title: { fr: 'Djanet et le Tassili n’Ajjer', en: 'Djanet and the Tassili n’Ajjer' },
    place: { fr: 'Algérie', en: 'Algeria' },
    summary: {
      fr: 'Le grand Sud algérien : les gravures du Tassili, les dunes de Tin Merzouga et les nuits sous les étoiles.',
      en: 'Algeria’s deep south: the rock art of the Tassili, the dunes of Tin Merzouga and nights under the stars.',
    },
    destination: { code: 'DJG', city: { fr: 'Djanet', en: 'Djanet' } },
    photo: {
      name: 'djanet',
      alt: { fr: 'Des rochers dans le désert algérien, sous la lune, à l’heure bleue', en: 'Rocks in the Algerian desert under the moon, at blue hour' },
    },
    scene: {
      name: 'djanet-road',
      alt: { fr: 'La route qui traverse le Tassili n’Ajjer, près de Djanet', en: 'The road across the Tassili n’Ajjer, near Djanet' },
    },
    themes: ['desert', 'culture'],
    days: 8,
    nights: 7,
    hotel: { fr: 'Maison d’hôtes et bivouacs', en: 'Guesthouse and desert camps' },
    meals: { fr: 'Pension complète', en: 'Full board' },
    price: 139000,
    rooms: { double: 0, single: 18000 },
    departures: [
      { date: '2026-12-27', city: 'alger', seats: 3 },
      { date: '2027-02-18', city: 'alger', seats: 14 },
      { date: '2027-03-25', city: 'alger', seats: 16 },
    ],
    highlights: {
      fr: ['Le réveillon dans le Sahara', 'Guides touaregs de la région', 'Vol intérieur Alger-Djanet compris'],
      en: ['New Year’s Eve in the Sahara', 'Local Tuareg guides', 'Algiers-Djanet flight included'],
    },
    program: {
      fr: [
        { from: 1, title: 'Vol vers Djanet', text: 'Vol intérieur depuis Alger, accueil par nos guides et thé de bienvenue.' },
        { from: 2, title: 'L’oasis de Djanet', text: 'Le vieux ksar, la palmeraie et le marché.' },
        { from: 3, to: 4, title: 'Le Tassili n’Ajjer', text: 'Marche vers les gravures et peintures rupestres, nuit en bivouac.' },
        { from: 5, to: 6, title: 'La Tadrart rouge', text: 'En 4x4 jusqu’aux dunes de Tin Merzouga, coucher de soleil sur le sable rouge.' },
        { from: 7, title: 'Le canyon d’Essendilène', text: 'Une gorge cachée et sa guelta, puis dernière soirée autour du feu.' },
        { from: 8, title: 'Retour', text: 'Vol de Djanet vers Alger.' },
      ],
      en: [
        { from: 1, title: 'Flight to Djanet', text: 'Domestic flight from Algiers, welcome by our guides and a glass of tea.' },
        { from: 2, title: 'The oasis of Djanet', text: 'The old ksar, the palm grove and the market.' },
        { from: 3, to: 4, title: 'The Tassili n’Ajjer', text: 'A walk to the rock carvings and paintings, night in a desert camp.' },
        { from: 5, to: 6, title: 'The red Tadrart', text: 'By 4x4 to the dunes of Tin Merzouga, sunset on the red sand.' },
        { from: 7, title: 'The Essendilene canyon', text: 'A hidden gorge and its pool, then a last evening by the fire.' },
        { from: 8, title: 'Return', text: 'Flight from Djanet to Algiers.' },
      ],
    },
    included: {
      fr: ['Vol intérieur aller-retour', 'Maison d’hôtes et bivouacs', 'Tous les repas', 'Circuit en 4x4', 'Guides touaregs'],
      en: ['Return domestic flight', 'Guesthouse and desert camps', 'All meals', '4x4 tour', 'Tuareg guides'],
    },
    excluded: tripExcluded,
  },
  {
    kind: 'trip',
    id: 'maldives',
    slug: { fr: 'maldives', en: 'maldives' },
    title: { fr: 'Les Maldives, les pieds dans l’eau', en: 'The Maldives, by the water' },
    place: { fr: 'Maldives', en: 'Maldives' },
    summary: {
      fr: 'Une villa sur pilotis, un lagon turquoise et des journées entre plage et snorkeling.',
      en: 'A villa on stilts, a turquoise lagoon and days between the beach and snorkelling.',
    },
    destination: { code: 'MLE', city: { fr: 'Malé', en: 'Malé' } },
    photo: {
      name: 'maldives',
      alt: { fr: 'Des villas sur pilotis au-dessus d’une eau turquoise, aux Maldives', en: 'Villas on stilts above turquoise water in the Maldives' },
    },
    scene: {
      name: 'maldives-aerial',
      alt: { fr: 'Une île des Maldives vue du ciel', en: 'An island of the Maldives seen from above' },
    },
    themes: ['beach'],
    days: 9,
    nights: 7,
    hotel: { fr: 'Villa sur pilotis, 4 étoiles', en: '4-star villa on stilts' },
    meals: { fr: 'Demi-pension', en: 'Half board' },
    price: 549000,
    rooms: { double: 0, single: 160000 },
    departures: [
      { date: '2026-12-12', city: 'alger', seats: 6 },
      { date: '2027-03-06', city: 'alger', seats: 10 },
    ],
    highlights: {
      fr: ['Villa sur pilotis', 'Bateau rapide jusqu’à l’île', 'Sortie dauphins au coucher du soleil'],
      en: ['Villa on stilts', 'Speedboat to the island', 'Sunset dolphin cruise'],
    },
    program: {
      fr: [
        { from: 1, title: 'Départ d’Alger', text: 'Vol vers Malé avec une escale.' },
        { from: 2, title: 'Arrivée sur l’île', text: 'Bateau rapide jusqu’à l’hôtel et installation dans votre villa.' },
        { from: 3, to: 7, title: 'Le lagon', text: 'Plage, snorkeling au milieu des poissons et sortie dauphins au coucher du soleil.' },
        { from: 8, title: 'Dernière journée', text: 'Matinée libre, puis bateau vers Malé.' },
        { from: 9, title: 'Retour', text: 'Vol vers Alger avec une escale.' },
      ],
      en: [
        { from: 1, title: 'Leaving Algiers', text: 'Flight to Malé with one stopover.' },
        { from: 2, title: 'Arrival on the island', text: 'Speedboat to the hotel and check-in at your villa.' },
        { from: 3, to: 7, title: 'The lagoon', text: 'Beach, snorkelling among the fish and a sunset dolphin cruise.' },
        { from: 8, title: 'Last day', text: 'A free morning, then the boat back to Malé.' },
        { from: 9, title: 'Return', text: 'Flight to Algiers with one stopover.' },
      ],
    },
    included: {
      fr: ['Billets d’avion', 'Villa sur pilotis en demi-pension', 'Bateau rapide aller-retour', 'Sortie dauphins'],
      en: ['Flights', 'Villa on stilts, half board', 'Return speedboat', 'Dolphin cruise'],
    },
    excluded: tripExcluded,
  },
];

/* ---------- Calendar ---------- */

const writtenEarliest = writtenOffers
  .flatMap((offer) => offer.departures.map((departure) => departure.date))
  .sort()[0]!;

/** How far the written departures move, so the earliest one is still ahead on the day of the build. */
const shift = calendarShift(writtenEarliest, localToday());

export const offers: Offer[] = writtenOffers.map((offer) => ({
  ...offer,
  departures: offer.departures.map((departure) => ({ ...departure, date: addDays(departure.date, shift) })),
}));

/** The earliest departure of the whole site: the browser moves the calendar again from it if needed. */
export const earliestDeparture = addDays(writtenEarliest, shift);

export const omraOffers = offers.filter((offer): offer is OmraOffer => offer.kind === 'omra');
export const tripOffers = offers.filter((offer): offer is TripOffer => offer.kind === 'trip');

/** Departures of an offer, by date. */
export const sortedDepartures = (offer: Offer): Departure[] =>
  [...offer.departures].sort((a, b) => a.date.localeCompare(b.date));

/** The first departure of an offer, by date. */
export const nextDeparture = (offer: Offer): Departure => sortedDepartures(offer)[0]!;

/** Every month (YYYY-MM) with at least one departure among the given offers, in order. */
export const departureMonths = (list: Offer[]): string[] =>
  [...new Set(list.flatMap((offer) => offer.departures.map((departure) => departure.date.slice(0, 7))))].sort();

/** Every departure date among the given offers: the browser rebuilds the month lists from them. */
export const departureDates = (list: Offer[]): string[] =>
  list.flatMap((offer) => offer.departures.map((departure) => departure.date)).sort();

/** Few seats left: from this number down, a departure is marked as almost full. */
export const LOW_SEATS = 5;

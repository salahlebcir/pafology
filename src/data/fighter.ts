export type Discipline = "Kickboxing" | "Muay Thaï";
export type FightResult = "WIN" | "LOSS";

export interface ImageCropViewport {
  /** Normalized crop origin X (0..1) relative to natural image width */
  x: number;
  /** Normalized crop origin Y (0..1) relative to natural image height */
  y: number;
  /** Normalized crop width (0..1) relative to natural image width */
  w: number;
  /** Normalized crop height (0..1) relative to natural image height */
  h: number;
}

export interface FightEntry {
  id: string;
  boutOrder: number;
  result: FightResult;
  opponent: string;
  opponentRecordAtBout: string;
  method: string;
  methodType: "Décision unanime" | "Décision partagée";
  rounds: string;
  discipline: Discipline;
  event: string;
  venue: string;
  neighborhood: string;
  postalSector: string;
  venueImage: string;
  venueImageCrop?: ImageCropViewport;
  date: string;
  isoDate: string;
}

export interface FighterDetailField {
  label: string;
  value: string;
  isTabular?: boolean;
}

export interface BreakdownCategory {
  label: string;
  count: number;
  percentage: number;
}

export interface FighterProfile {
  id: string;
  registryCode: string;
  name: string;
  country: string;
  city: string;
  postalCode: string;
  locationLabel: string;
  status: string;
  portraitImage: string;
  portraitCrop: ImageCropViewport;
  record: {
    wins: number;
    losses: number;
    draws: number;
    formatted: string;
    winRate: string;
    finishRate: string;
    decisionRate: string;
    totalRounds: number;
    currentStreak: string;
  };
  disciplines: Discipline[];
  details: FighterDetailField[];
  breakdown: {
    winsTotal: number;
    wins: BreakdownCategory[];
    lossesTotal: number;
    losses: BreakdownCategory[];
  };
  fights: FightEntry[];
}

export const fighterData: FighterProfile = {
  id: "khalil-abdelmoula",
  registryCode: "PAF-FR-69100-041",
  name: "Khalil Abdelmoula",
  country: "France",
  city: "Villeurbanne",
  postalCode: "69100",
  locationLabel: "Villeurbanne, France",
  status: "Actif (Circuit régional Villeurbanne)",
  portraitImage: "/images/khalil.jpg",
  portraitCrop: {
    x: 16 / 421,
    y: 185 / 913,
    w: 405 / 421,
    h: 540 / 913,
  },
  record: {
    wins: 1,
    losses: 3,
    draws: 0,
    formatted: "1-3-0",
    winRate: "25.0%",
    finishRate: "0.0%",
    decisionRate: "100.0%",
    totalRounds: 12,
    currentStreak: "3 défaites consécutives",
  },
  disciplines: ["Kickboxing", "Muay Thaï"],
  details: [
    { label: "Nom complet", value: "Khalil Abdelmoula" },
    {
      label: "Bilan Pro / Amateur",
      value: "1-3-0 (100% décisions)",
      isTabular: true,
    },
    { label: "Taille", value: "1m88", isTabular: true },
    { label: "Poids", value: "75 kg", isTabular: true },
    { label: "Allonge", value: "1m80", isTabular: true },
    { label: "Pied fort", value: "Aucun" },
    { label: "Disciplines", value: "Kickboxing / Muay Thaï" },
    { label: "Palmarès", value: "Année de césure" },
    { label: "Échec notable", value: "Pas d'alternance" },
    { label: "Localisation", value: "Villeurbanne (69100)", isTabular: true },
  ],
  breakdown: {
    winsTotal: 1,
    wins: [
      { label: "KO/TKO", count: 0, percentage: 0 },
      { label: "Soumission", count: 0, percentage: 0 },
      { label: "Décision", count: 1, percentage: 100 },
    ],
    lossesTotal: 3,
    losses: [
      { label: "KO/TKO", count: 0, percentage: 0 },
      { label: "Soumission", count: 0, percentage: 0 },
      { label: "Décisions", count: 3, percentage: 100 },
    ],
  },
  fights: [
    {
      id: "bout-4-gaston-berger",
      boutOrder: 4,
      result: "LOSS",
      opponent: "Firas Abazien",
      opponentRecordAtBout: "4-1-0",
      method: "Décision unanime (3 rounds)",
      methodType: "Décision unanime",
      rounds: "3",
      discipline: "Muay Thaï",
      event: "Villeurbanne Muay Series 4",
      venue: "Gaston Berger, Villeurbanne",
      neighborhood: "Quartier Gaston Berger / La Doua",
      postalSector: "69100 Villeurbanne",
      venueImage: "/images/gastonberger.jpg",
      date: "14 Mars 2026",
      isoDate: "2026-03-14",
    },
    {
      id: "bout-3-tonkin",
      boutOrder: 3,
      result: "LOSS",
      opponent: "Rayane Bouazdia",
      opponentRecordAtBout: "3-2-0",
      method: "Décision unanime (3 rounds)",
      methodType: "Décision unanime",
      rounds: "3",
      discipline: "Kickboxing",
      event: "Tonkin Fight Night 2",
      venue: "Tonkin, Villeurbanne",
      neighborhood: "Quartier du Tonkin / Parc de l'Europe",
      postalSector: "69100 Villeurbanne",
      venueImage: "/images/tonkin.jpg",
      venueImageCrop: {
        x: 606 / 2880,
        y: 1505 / 6136,
        w: 912 / 2880,
        h: 570 / 6136,
      },
      date: "22 Novembre 2025",
      isoDate: "2025-11-22",
    },
    {
      id: "bout-2-gratte-ciel",
      boutOrder: 2,
      result: "LOSS",
      opponent: "Antoine Faure",
      opponentRecordAtBout: "2-1-0",
      method: "Décision partagée (3 rounds)",
      methodType: "Décision partagée",
      rounds: "3",
      discipline: "Muay Thaï",
      event: "Gala des Gratte-Ciel",
      venue: "Gratte-Ciel, Villeurbanne",
      neighborhood: "Quartier Gratte-Ciel / Avenue Henri-Barbusse",
      postalSector: "69100 Villeurbanne",
      venueImage: "/images/gratteciel.jpg",
      venueImageCrop: {
        x: 28 / 2880,
        y: 4615 / 23318,
        w: 2368 / 2880,
        h: 1480 / 23318,
      },
      date: "18 Mai 2025",
      isoDate: "2025-05-18",
    },
    {
      id: "bout-1-charpennes",
      boutOrder: 1,
      result: "WIN",
      opponent: "Fares Ferchiche",
      opponentRecordAtBout: "1-2-0",
      method: "Décision unanime (3 rounds)",
      methodType: "Décision unanime",
      rounds: "3",
      discipline: "Kickboxing",
      event: "Open de Charpennes",
      venue: "Charpennes, Villeurbanne",
      neighborhood: "Quartier Charpennes / Place Charles-Hernu",
      postalSector: "69100 Villeurbanne",
      venueImage: "/images/charpennes.jpg",
      date: "09 Février 2025",
      isoDate: "2025-02-09",
    },
  ],
};

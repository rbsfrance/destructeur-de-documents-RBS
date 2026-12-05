const PexelsImg = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=120&w=120`;

export type ConsumableTab = 'sac' | 'lubrifiant' | 'container' | 'filtres';

export interface ConsumableItem {
  ref: string;
  name: string;
  image: string;
  compatibleWith: string[];
  conditionnement: string;
  priceHT: number;
  detail: string;
}

export const CONSUMABLE_TABS: { id: ConsumableTab; label: string }[] = [
  { id: 'sac', label: 'Sac' },
  { id: 'lubrifiant', label: 'Lubrifiant' },
  { id: 'container', label: 'Container' },
  { id: 'filtres', label: 'Filtres & Fils' },
];

export const CONSUMABLES: Record<ConsumableTab, ConsumableItem[]> = {
  sac: [
    {
      ref: 'SAC-20-P',
      name: 'Sacs de récupération 20L — Plastique',
      image: PexelsImg(6913203),
      compatibleWith: ['Dahle 12 Plus', 'Rexel RUKX60'],
      conditionnement: 'Lot de 100',
      priceHT: 45,
      detail: '20 litres',
    },
    {
      ref: 'SAC-30-P',
      name: 'Sacs de récupération 30L — Plastique',
      image: PexelsImg(6632867),
      compatibleWith: ['Intimus 120 CC3', 'Fellowes 125Ci'],
      conditionnement: 'Lot de 50',
      priceHT: 38,
      detail: '30 litres',
    },
    {
      ref: 'SAC-50-P',
      name: 'Sacs de récupération 50L — Plastique',
      image: PexelsImg(9574509),
      compatibleWith: ['IDEAL 2604', 'HSM 415 CC4'],
      conditionnement: 'Lot de 50',
      priceHT: 55,
      detail: '50 litres',
    },
    {
      ref: 'SAC-30-PAP',
      name: 'Sacs de récupération 30L — Papier',
      image: PexelsImg(6913190),
      compatibleWith: ['Intimus 120 CC3', 'Dahle 505.14'],
      conditionnement: 'Lot de 10',
      priceHT: 22,
      detail: '30 litres',
    },
  ],
  lubrifiant: [
    {
      ref: 'LUB-250',
      name: 'Huile de lubrification 250 mL',
      image: PexelsImg(8371715),
      compatibleWith: ['Dahle 12 Plus', 'Rexel RUKX60', 'Intimus 120 CC3'],
      conditionnement: '1 bouteille',
      priceHT: 12,
      detail: '250 mL',
    },
    {
      ref: 'LUB-400',
      name: 'Huile de lubrification 400 mL',
      image: PexelsImg(30885763),
      compatibleWith: ['Fellowes 125Ci', 'IDEAL 2604', 'HSM 415 CC4'],
      conditionnement: '1 flacon',
      priceHT: 18,
      detail: '400 mL',
    },
    {
      ref: 'LUB-FEUILLES',
      name: "Feuilles d'entretien auto-lubrifiantes",
      image: PexelsImg(11951233),
      compatibleWith: ['Tous destructeurs coupe croisée'],
      conditionnement: '12 feuilles',
      priceHT: 9,
      detail: '12 feuilles',
    },
  ],
  container: [
    {
      ref: 'CONT-145',
      name: 'Container de récupération 145L',
      image: PexelsImg(8371715),
      compatibleWith: ['HSM 415 CC4', 'IDEAL 834.34'],
      conditionnement: '1 unité',
      priceHT: 89,
      detail: '145 litres',
    },
    {
      ref: 'CONT-200',
      name: 'Container de récupération 200L',
      image: PexelsImg(11951233),
      compatibleWith: ['HSM DuoShred 705.2', 'IDEAL 834.34'],
      conditionnement: '1 unité',
      priceHT: 120,
      detail: '200 litres',
    },
    {
      ref: 'CONT-50',
      name: 'Container de récupération 50L',
      image: PexelsImg(6913190),
      compatibleWith: ['IDEAL 2604', 'Fellowes 125Ci'],
      conditionnement: 'Lot de 5',
      priceHT: 65,
      detail: '50 litres',
    },
  ],
  filtres: [
    {
      ref: 'FIL-LIG-1000',
      name: '1000 fils de ligaturage',
      image: PexelsImg(633850),
      compatibleWith: ['Leitz PB-50', 'HSM V-Press 150', 'IDEAL PB-200'],
      conditionnement: '1',
      priceHT: 35,
      detail: '1000 fils de ligaturage',
    },
    {
      ref: 'FIL-RECH',
      name: 'Filtre de rechange',
      image: PexelsImg(27689676),
      compatibleWith: ['HSM V-Press 150', 'IDEAL PB-200'],
      conditionnement: 'Lot de 2',
      priceHT: 28,
      detail: 'Filtre de rechange',
    },
    {
      ref: 'FIL-BOB',
      name: 'Bobines de liens plastiques',
      image: PexelsImg(8990448),
      compatibleWith: ['Leitz PB-50', 'Presse à balles universelles'],
      conditionnement: '1',
      priceHT: 42,
      detail: 'Bobines de liens',
    },
  ],
};

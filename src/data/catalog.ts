export type DinLevel = 'P-1' | 'P-2' | 'P-3' | 'P-4' | 'P-5' | 'P-6' | 'P-7';

export type CategoryId =
  | 'destructeurs'
  | 'demagnetiseur'
  | 'presse-balles'
  | 'matelasseur'
  | 'consommables';

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
}

export type CutType = 'Coupe croisée / particules' | 'Coupe droite / fibres' | 'Micro-coupe';

export type StockStatus = 'En stock' | 'Sur commande' | 'Rupture';

export interface Product {
  id: string;
  sku?: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  dinLevel: DinLevel;
  capacitySheets: number;
  cutType: string;
  binLiters: number;
  priceHT: number;
  originalPriceHT?: number;
  promotion: boolean;
  noiseLevelDb: number;
  options: string[];
  canDestroy: string[];
  description: string;
  detailedDescription: string;
  features: string[];
  optionalFeatures: string[];
  particleSizeMm: string;
  dimensionsCm: string;
  weightKg: number;
  warranty: string;
  stockStatus: StockStatus;
  inStock: boolean;
  stockCount: number;
  imageQuery: string;
  image: string;
  images: string[];
  badge?: string;
}

export const DIN_LEVELS: DinLevel[] = ['P-1', 'P-2', 'P-3', 'P-4', 'P-5', 'P-6', 'P-7'];

export const DIN_DESCRIPTIONS: Record<DinLevel, string> = {
  'P-1': 'Coupe 12 mm — générique',
  'P-2': 'Coupe 6 mm — normale',
  'P-3': 'Coupe 2 mm — confidentielle',
  'P-4': 'Coupe 4 × 40 mm — confidentielle',
  'P-5': 'Coupe 2 × 15 mm — très confidentielle',
  'P-6': 'Coupe 1 × 12 mm — très haute sécurité',
  'P-7': 'Coupe 0,8 × 5 mm — niveau secret',
};

export const CATEGORIES: Category[] = [
  { id: 'destructeurs', label: 'Destructeur de documents', icon: 'FileX' },
  { id: 'demagnetiseur', label: 'Démagnétiseur', icon: 'Magnet' },
  { id: 'presse-balles', label: 'Presse à balles', icon: 'Package' },
  { id: 'matelasseur', label: 'Matelasseur', icon: 'Layers' },
  { id: 'consommables', label: 'Consommables', icon: 'Box' },
];

export const BRANDS: string[] = [
  'Dahle',
  // 'Rexel',
  'Intimus',
  'Fellowes',
  'IDEAL',
  'HSM',
  // 'Leitz',
];

export const CUT_TYPES: string[] = [
  'Coupe croisée / particules',
  'Coupe droite / fibres',
  'Micro-coupe',
];

export const BIN_RANGES: { label: string; min: number; max: number }[] = [
  { label: '< 20 L', min: 0, max: 19 },
  { label: '20 L à 39 L', min: 20, max: 39 },
  { label: '40 L à 79 L', min: 40, max: 79 },
  { label: '80 L à 149 L', min: 80, max: 149 },
  { label: '150 L et plus', min: 150, max: Infinity },
];

export const NOISE_RANGES: { label: string; min: number; max: number }[] = [
  { label: '< 55 dB', min: 0, max: 54 },
  { label: '55-60 dB', min: 55, max: 60 },
  { label: '> 60 dB', min: 61, max: Infinity },
];

export const OPTIONS: string[] = [
  'Roulettes',
  'Huileur automatique',
  'Marche/Arrêt automatique',
  'Anti-bourrage',
  'Veille éco',
];

export const CAN_DESTROY: string[] = [
  'Papier',
  'Agrafes',
  'Trombones',
  'Cartes bancaires',
  'CD / DVD',
];

const PexelsImg = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;

export const PRODUCTS: Product[] = [
  {
    id: 'dahle-12-plus',
    name: 'Destructeur Dahle 12 Plus',
    brand: 'Dahle',
    categoryId: 'destructeurs',
    dinLevel: 'P-2',
    capacitySheets: 12,
    cutType: 'Coupe droite / fibres',
    binLiters: 20,
    priceHT: 129,
    promotion: false,
    noiseLevelDb: 62,
    options: ['Marche/Arrêt automatique'],
    canDestroy: ['Papier', 'Agrafes'],
    description: 'Destructeur personnel compact pour destruction occasionnelle de documents sensibles à domicile ou au bureau.',
    detailedDescription:
      'Le Dahle 12 Plus est un destructeur de documents personnel conçu pour un usage occasionnel. ' +
      'Idéal pour protéger votre vie privée à domicile ou au bureau, il détruit jusqu\'à 12 feuilles en une seule passe. ' +
      'Sa coupe droite (niveau P-2) est parfaite pour la destruction de documents internes non critiques. ' +
      'Le destructeur est équipé d\'un démarrage automatique, d\'une fonction inverse en cas de bourrage, ' +
      'et d\'une fente dédiée pour les agrafes. Son capot amovible facilite la vidange de la corbeille de 20 litres. ' +
      'Compact et léger, il se glisse facilement sous un bureau ou dans un placard.',
    features: ['Capot amovible', 'Fente pour agrafes', 'Fonction inverse', 'Démarrage automatique'],
    particleSizeMm: '6 mm',
    dimensionsCm: '37 × 26 × 57',
    weightKg: 7,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 15,
    imageQuery: 'office paper shredder machine',
    image: PexelsImg(6913203),
    images: [PexelsImg(6913203), PexelsImg(6632867), PexelsImg(6913190), PexelsImg(9574509)],
    badge: 'Nouveau',
  },
  {
    id: 'rexel-rukx60',
    name: 'Destructeur Rexel RUKX60',
    brand: 'Rexel',
    categoryId: 'destructeurs',
    dinLevel: 'P-3',
    capacitySheets: 8,
    cutType: 'Coupe croisée / particules',
    binLiters: 15,
    priceHT: 189,
    originalPriceHT: 229,
    promotion: true,
    noiseLevelDb: 58,
    options: ['Marche/Arrêt automatique', 'Anti-bourrage'],
    canDestroy: ['Papier', 'Agrafes', 'Cartes bancaires', 'CD / DVD'],
    description: 'Destructeur coupe croisée pour petit bureau, idéal pour la destruction quotidienne de documents confidentiels.',
    detailedDescription:
      'Le Rexel RUKX60 est un destructeur coupe croisée de niveau P-3, spécialement conçu pour les petits bureaux ' +
      'souhaitant détruire quotidiennement des documents confidentiels. Avec une capacité de 8 feuilles en continu, ' +
      'il transforme vos documents en particules de 2 × 15 mm, conformes à la norme DIN 66399 P-3. ' +
      'Il accepte également les agrafes, les cartes bancaires et les CD/DVD grâce à des fentes dédiées. ' +
      'Le système anti-bourrage détecte les surcharges et arrête automatiquement le moteur pour éviter les incidents. ' +
      'La corbeille de 15 litres avec fenêtre de visualisation permet de savoir quand la vider.',
    features: ['Démarrage auto', 'Arrêt en cas de surcharge', 'Fente pour CDs et cartes', 'Fenêtre de visualisation'],
    particleSizeMm: '2 × 15 mm',
    dimensionsCm: '38 × 24 × 52',
    weightKg: 9,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 8,
    imageQuery: 'paper shredder cross cut office',
    image: PexelsImg(6632867),
    images: [PexelsImg(6632867), PexelsImg(17235421), PexelsImg(6913203), PexelsImg(6913190)],
    badge: 'Promo',
  },
  {
    id: 'intimus-120cc3',
    name: 'Destructeur Intimus 120 CC3',
    brand: 'Intimus',
    categoryId: 'destructeurs',
    dinLevel: 'P-3',
    capacitySheets: 12,
    cutType: 'Coupe croisée / particules',
    binLiters: 29,
    priceHT: 239,
    promotion: false,
    noiseLevelDb: 55,
    options: ['Marche/Arrêt automatique', 'Anti-bourrage', 'Veille éco'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones'],
    description: 'Destructeur compact et silencieux pour la destruction régulière en environnement de bureau.',
    detailedDescription:
      'L\'Intimus 120 CC3 est un destructeur de documents compact et silencieux, parfaitement adapté à un usage régulier ' +
      'en environnement de bureau. Son moteur silencieux (55 dB seulement) permet de travailler sans déranger les collègues. ' +
      'Il détruit 12 feuilles par passe en coupe croisée niveau P-3, produisant des particules de 2 × 15 mm. ' +
      'Les couteaux en acier trempé garantissent une coupe nette et durable, même après des milliers de passages. ' +
      'Le système de sécurité anti-bourrage électronique protège le moteur en cas de surcharge. ' +
      'La corbeille de 29 litres se vidange facilement par l\'avant. ' +
      'La fonction veille éco réduit la consommation électrique en cas de non-utilisation prolongée.',
    features: ['Moteur silencieux', 'Couteaux en acier trempé', 'Sécurité anti-bourrage', 'Corbeille de 29 L'],
    particleSizeMm: '2 × 15 mm',
    dimensionsCm: '40 × 28 × 60',
    weightKg: 12,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 12,
    imageQuery: 'shredder machine office equipment',
    image: PexelsImg(17235421),
    images: [PexelsImg(17235421), PexelsImg(6632867), PexelsImg(9574509), PexelsImg(6913190)],
    badge: 'Coup de cœur',
  },
  {
    id: 'fellowes-125ci',
    name: 'Destructeur Fellowes 125Ci',
    brand: 'Fellowes',
    categoryId: 'destructeurs',
    dinLevel: 'P-4',
    capacitySheets: 18,
    cutType: 'Coupe croisée / particules',
    binLiters: 53,
    priceHT: 449,
    originalPriceHT: 499,
    promotion: true,
    noiseLevelDb: 60,
    options: ['Marche/Arrêt automatique', 'Anti-bourrage', 'Veille éco'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires', 'CD / DVD'],
    description: 'Destructeur de bureau 100% continu avec blocage de sécurité pour protéger les doigts.',
    detailedDescription:
      'Le Fellowes 125Ci est un destructeur de bureau haut de gamme conçu pour un fonctionnement 100% continu. ' +
      'Son moteur thermique protégé ne surchauffe jamais, permettant une destruction sans interruption tout au long de la journée. ' +
      'Avec une capacité de 18 feuilles en coupe croisée P-4, il produit des particules de 4 × 40 mm. ' +
      'La technologie SafeSense® détecte le contact des doigts près de la fente d\'alimentation et arrête instantanément le destructeur, ' +
      'garantissant une sécurité maximale. Il accepte le papier, les agrafes, les trombones, les cartes bancaires et les CD/DVD. ' +
      'La corbeille de 53 litres se vidange par l\'avant. Le mode veille éco réduit la consommation à seulement 0,1 W en standby.',
    features: ['Moteur 100% continu', 'SafeSense® technologie', 'Capacité 18 feuilles', 'Corbeille 53 L'],
    particleSizeMm: '4 × 40 mm',
    dimensionsCm: '49 × 33 × 74',
    weightKg: 24,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 6,
    imageQuery: 'office shredder machine equipment',
    image: PexelsImg(9574509),
    images: [PexelsImg(9574509), PexelsImg(6913190), PexelsImg(6632867), PexelsImg(17235421)],
  },
  {
    id: 'ideal-2604',
    name: 'Destructeur IDEAL 2604',
    brand: 'IDEAL',
    categoryId: 'destructeurs',
    dinLevel: 'P-4',
    capacitySheets: 22,
    cutType: 'Coupe croisée / particules',
    binLiters: 50,
    priceHT: 519,
    originalPriceHT: 579,
    promotion: true,
    noiseLevelDb: 58,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires'],
    description: 'Destructeur performant pour usage intensif en bureau, avec technologie anti-bourrage intelligente.',
    detailedDescription:
      'L\'IDEAL 2604 est un destructeur performant conçu pour un usage intensif en bureau. ' +
      'Il détruit jusqu\'à 22 feuilles par passe en coupe croisée P-4, produisant des particules de 4 × 40 mm. ' +
      'La technologie anti-bourrage intelligente détecte automatiquement les surcharges et inverse le sens de rotation ' +
      'pour éviter les blocages. L\'affichage LED fournit en temps réel des informations sur le statut de l\'appareil : ' +
      'marche, bourrage, corbeille pleine, surchauffe. ' +
      'Le destructeur est équipé de roulettes pivotantes permettant un déplacement facile dans le bureau. ' +
      'Il accepte le papier, les agrafes, les trombones et les cartes bancaires. ' +
      'La corbeille de 50 litres se vidange facilement par l\'avant.',
    features: ['Technologie anti-bourrage', 'Affichage LED', 'Fonction automatique', 'Roulettes pivotantes'],
    particleSizeMm: '4 × 40 mm',
    dimensionsCm: '47 × 32 × 76',
    weightKg: 22,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 4,
    imageQuery: 'paper shredder office machine',
    image: PexelsImg(6913190),
    images: [PexelsImg(6913190), PexelsImg(9574509), PexelsImg(6913203), PexelsImg(8371715)],
  },
  {
    id: 'hsm-415c',
    name: 'Destructeur HSM 415 CC4',
    brand: 'HSM',
    categoryId: 'destructeurs',
    dinLevel: 'P-4',
    capacitySheets: 25,
    cutType: 'Coupe croisée / particules',
    binLiters: 145,
    priceHT: 1290,
    promotion: false,
    noiseLevelDb: 60,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Huileur automatique'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires', 'CD / DVD'],
    description: 'Destructeur centralisé pour plusieurs postes de travail, grande capacité et haut niveau de sécurité.',
    detailedDescription:
      'Le HSM 415 CC4 est un destructeur centralisé conçu pour servir plusieurs postes de travail dans un bureau. ' +
      'Avec sa grande corbeille de 145 litres et sa capacité de 25 feuilles par passe, il est idéal pour un usage partagé intensif. ' +
      'Il produit des particules de 4 × 40 mm en niveau P-4, garantissant la confidentialité des documents détruits. ' +
      'Les couteaux en acier massif assurent une coupe parfaite et une longue durée de vie. ' +
      'Un huileur automatique lubrifie les couteaux en continu pour maintenir des performances optimales. ' +
      'Le destructeur accepte le papier, les agrafes, les trombones, les cartes bancaires et les CD/DVD. ' +
      'La fonction inverse automatique prévient les bourrages. Équipé de roulettes robustes pour un déplacement facile.',
    features: ['Grande corbeille 145 L', 'Couteaux en acier massif', 'Fente pour CDs/DVDs', 'Fonction inverse auto'],
    particleSizeMm: '4 × 40 mm',
    dimensionsCm: '65 × 45 × 98',
    weightKg: 48,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 3,
    imageQuery: 'heavy duty paper shredder',
    image: PexelsImg(8371715),
    images: [PexelsImg(8371715), PexelsImg(11951233), PexelsImg(6913190), PexelsImg(30885763)],
  },
  {
    id: 'dahle-50514',
    name: 'Destructeur Dahle 505.14',
    brand: 'Dahle',
    categoryId: 'destructeurs',
    dinLevel: 'P-5',
    capacitySheets: 14,
    cutType: 'Micro-coupe',
    binLiters: 100,
    priceHT: 1850,
    promotion: false,
    noiseLevelDb: 55,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Veille éco'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires'],
    description: 'Destructeur de très haute sécurité pour documents confidentiels, conforme à la norme DIN P-5.',
    detailedDescription:
      'Le Dahle 505.14 est un destructeur de très haute sécurité conforme à la norme DIN 66399 P-5. ' +
      'Il est conçu pour la destruction de documents très confidentiels tels que les dossiers médicaux, ' +
      'les données bancaires, les contrats sensibles et les documents juridiques. ' +
      'En micro-coupe, il produit des particules extrêmement fines de 2 × 15 mm, rendant la reconstitution impossible. ' +
      'Les couteaux en acier trempé V11 garantissent une précision de coupe exceptionnelle et une longévité maximale. ' +
      'Le système anti-bourrage électronique surveille en permanence la charge et protège le moteur. ' +
      'La corbeille de 100 litres se vidange par l\'avant. ' +
      'La fonction veille éco réduit la consommation électrique en cas de non-utilisation.',
    features: ['Niveau P-5', 'Couteaux en acier trempé V11', 'Corbeille 100 L', 'Système anti-bourrage électronique'],
    particleSizeMm: '2 × 15 mm',
    dimensionsCm: '58 × 40 × 92',
    weightKg: 38,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 2,
    imageQuery: 'high security shredder machine',
    image: PexelsImg(30885763),
    images: [PexelsImg(30885763), PexelsImg(8371715), PexelsImg(29940222), PexelsImg(6913190)],
    badge: 'Haute sécurité',
  },
  {
    id: 'intimus-130cc6',
    name: 'Destructeur Intimus 130 CC6',
    brand: 'Intimus',
    categoryId: 'destructeurs',
    dinLevel: 'P-6',
    capacitySheets: 10,
    cutType: 'Micro-coupe',
    binLiters: 120,
    priceHT: 2490,
    promotion: false,
    noiseLevelDb: 52,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Huileur automatique', 'Veille éco'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires', 'CD / DVD'],
    description: 'Destructeur de très haute sécurité niveau P-6 pour la destruction de documents top secret.',
    detailedDescription:
      'L\'Intimus 130 CC6 est un destructeur de très haute sécurité de niveau P-6, conçu pour la destruction ' +
      'de documents top secret et classifiés. Il produit des micro-particules de 1 × 12 mm, ' +
      'rendant toute tentative de reconstitution absolument impossible. ' +
      'La technologie I-Control offre une traçabilité complète : chaque destruction est horodatée et enregistrée. ' +
      'L\'écran tactile LCD affiche toutes les informations de fonctionnement et permet une navigation intuitive. ' +
      'Les couteaux en acier trempé assurent une coupe de précision remarquable. ' +
      'Un huileur automatique maintient les couteaux lubrifiés en continu. ' +
      'Le destructeur est extrêmement silencieux (52 dB seulement) malgré ses performances. ' +
      'La corbeille de 120 litres se vidange par l\'avant. ' +
      'Il accepte le papier, les agrafes, les trombones, les cartes bancaires et les CD/DVD.',
    features: ['Niveau P-6 secret', 'I-Control technologie', 'Couteaux en acier trempé', 'Écran tactile LCD'],
    particleSizeMm: '1 × 12 mm',
    dimensionsCm: '60 × 42 × 95',
    weightKg: 42,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 2,
    imageQuery: 'secure document shredder',
    image: PexelsImg(29940222),
    images: [PexelsImg(29940222), PexelsImg(30885763), PexelsImg(39584), PexelsImg(8371715)],
  },
  {
    id: 'hsm-duosec',
    name: 'Destructeur HSM DuoShred 705.2',
    brand: 'HSM',
    categoryId: 'destructeurs',
    dinLevel: 'P-7',
    capacitySheets: 8,
    cutType: 'Micro-coupe',
    binLiters: 200,
    priceHT: 3890,
    promotion: false,
    noiseLevelDb: 54,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Huileur automatique', 'Veille éco'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires', 'CD / DVD'],
    description: 'Destructeur niveau P-7 pour la destruction de documents classifiés secret-défense.',
    detailedDescription:
      'Le HSM DuoShred 705.2 est le plus haut niveau de sécurité disponible sur le marché, conforme à la norme DIN 66399 P-7. ' +
      'Il est conçu pour la destruction de documents classifiés secret-défense, de données gouvernementales ' +
      'et de toutes informations dont la fuite serait catastrophique. ' +
      'En micro-coupe, il produit des particules infimes de 0,8 × 5 mm, le plus haut niveau de destruction possible. ' +
      'Le système à double entraînement garantit une coupe parfaite et une fiabilité maximale. ' +
      'Validé par le BSI (Bundesamt für Sicherheit in der Informationstechnik), l\'agence allemande de sécurité de l\'information. ' +
      'La grande corbeille de 200 litres minimise la fréquence de vidange. ' +
      'Un huileur automatique lubrifie les couteaux en continu. ' +
      'Le destructeur est équipé d\'un écran de contrôle tactile et de la fonction veille éco. ' +
      'Il accepte le papier, les agrafes, les trombones, les cartes bancaires et les CD/DVD.',
    features: ['Niveau P-7', 'Double entraînement', 'Corbeille 200 L', 'Validé par le BSI'],
    particleSizeMm: '0,8 × 5 mm',
    dimensionsCm: '68 × 48 × 102',
    weightKg: 55,
    warranty: '5 ans',
    inStock: false,
    stockStatus: 'Sur commande',
    stockCount: 0,
    imageQuery: 'industrial paper shredder',
    image: PexelsImg(39584),
    images: [PexelsImg(39584), PexelsImg(29940222), PexelsImg(30885763), PexelsImg(11951233)],
    badge: 'Top sécurité',
  },
  {
    id: 'ideal-83434',
    name: 'Destructeur IDEAL 834.34',
    brand: 'IDEAL',
    categoryId: 'destructeurs',
    dinLevel: 'P-3',
    capacitySheets: 350,
    cutType: 'Coupe croisée / particules',
    binLiters: 500,
    priceHT: 8900,
    promotion: false,
    noiseLevelDb: 65,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Huileur automatique'],
    canDestroy: ['Papier', 'Agrafes', 'Trombones', 'Cartes bancaires', 'CD / DVD'],
    description: "Destructeur d'atelier à grande capacité pour destruction massive de documents en continu.",
    detailedDescription:
      'L\'IDEAL 834.34 est un destructeur d\'atelier à grande capacité, conçu pour la destruction massive ' +
      'de documents en continu. Avec une capacité exceptionnelle de 350 feuilles par passe, ' +
      'il est idéal pour les centres d\'archives, les sociétés de destruction de documents et les grandes entreprises. ' +
      'Le moteur triphasé garantit une puissance constante et un fonctionnement continu sans interruption. ' +
      'Le convoyeur intégré facilite l\'alimentation en papier et automatise le processus de destruction. ' +
      'Le bac de 500 litres permet une autonomie prolongée entre deux vidanges. ' +
      'Le destructeur est équipé d\'un système anti-bourrage puissant et d\'un huileur automatique. ' +
      'Il accepte le papier, les agrafes, les trombones, les cartes bancaires et les CD/DVD. ' +
      'Construit sur un châssis robuste avec roulettes industrielles, il est conçu pour un usage intensif en environnement d\'atelier.',
    features: ['Capacité 350 feuilles', 'Bac de 500 L', 'Moteur triphasé', 'Convoyeur intégré'],
    particleSizeMm: '2 × 15 mm',
    dimensionsCm: '120 × 85 × 140',
    weightKg: 320,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 1,
    imageQuery: 'industrial shredder machine factory',
    image: PexelsImg(11951233),
    images: [PexelsImg(11951233), PexelsImg(8371715), PexelsImg(39584), PexelsImg(633850)],
  },
  {
    id: 'fellowes-rotex-100',
    name: 'Démagnétiseur Fellowes Rotex 100',
    brand: 'Fellowes',
    categoryId: 'demagnetiseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Démagnétisation',
    binLiters: 0,
    priceHT: 350,
    promotion: false,
    noiseLevelDb: 70,
    options: [],
    canDestroy: [],
    description: 'Démagnétiseur pour effacement sécurisé de bandes magnétiques, disquettes et supports magnétiques.',
    detailedDescription:
      'Le Fellowes Rotex 100 est un démagnétiseur professionnel pour l\'effacement sécurisé de supports magnétiques. ' +
      'Il génère un champ magnétique puissant qui efface à 100% les données présentes sur les bandes magnétiques, ' +
      'les disquettes, les cassettes audio et vidéo, et autres supports magnétiques. ' +
      'Simple d\'utilisation : il suffit de placer le support dans la chambre d\'effacement et d\'appuyer sur le bouton. ' +
      'L\'effacement est complet et irréversible, garantissant la confidentialité des données. ' +
      'Compatible avec tous les formats de supports magnétiques standards.',
    features: ['Effacement 100%', 'Champ magnétique puissant', 'Compatible bandes et disquettes', 'Usage simple'],
    particleSizeMm: 'N/A',
    dimensionsCm: '35 × 28 × 22',
    weightKg: 6,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 7,
    imageQuery: 'demagnetizer device electronic',
    image: PexelsImg(17536002),
    images: [PexelsImg(17536002), PexelsImg(6913203), PexelsImg(6632867), PexelsImg(6913190)],
  },
  {
    id: 'leitz-press-50',
    name: 'Presse à balles Leitz PB-50',
    brand: 'Leitz',
    categoryId: 'presse-balles',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Compactage',
    binLiters: 0,
    priceHT: 670,
    promotion: false,
    noiseLevelDb: 75,
    options: ['Roulettes'],
    canDestroy: ['Papier'],
    description: "Presse à balles pour compacter les déchets de destruction et réduire le volume jusqu'à 80%.",
    detailedDescription:
      'La presse à balles Leitz PB-50 est un équipement de compactage conçu pour réduire le volume ' +
      'des déchets de destruction de documents jusqu\'à 80%. ' +
      'Elle permet de transformer les déchets de papier en balles compactes et uniformes, ' +
      'faciles à évacuer et à recycler. La pression hydraulique assure un compactage optimal et régulier. ' +
      'La réduction de volume considérable diminue les coûts de transport et d\'évacuation des déchets. ' +
      'Équipée de roulettes pour un déplacement facile dans l\'atelier ou le local de stockage.',
    features: ["Compactage jusqu'à 80%", 'Pression hydraulique', 'Volume réduit', 'Balles faciles à évacuer'],
    particleSizeMm: 'N/A',
    dimensionsCm: '80 × 55 × 130',
    weightKg: 85,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 3,
    imageQuery: 'baling press machine industrial',
    image: PexelsImg(633850),
    images: [PexelsImg(633850), PexelsImg(11951233), PexelsImg(8371715), PexelsImg(17536002)],
    badge: 'Éco',
  },
  {
    id: 'hsm-degauss-90',
    name: 'Démagnétiseur HSM Degauss-90',
    brand: 'HSM',
    categoryId: 'demagnetiseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Démagnétisation',
    binLiters: 0,
    priceHT: 890,
    originalPriceHT: 1090,
    promotion: true,
    noiseLevelDb: 72,
    options: ['Marche/Arrêt automatique'],
    canDestroy: [],
    description: 'Démagnétiseur professionnel pour disques durs et bandes magnétiques, effacement irréversible garanti.',
    detailedDescription:
      "Le HSM Degauss-90 est un démagnététiseur professionnel de haute puissance conçu pour l'effacement sécurisé " +
      "des disques durs, bandes magnétiques, cassettes et autres supports magnétiques. " +
      "Il génère un champ magnétique de 10 000 gauss qui efface à 100% toutes les données, " +
      "rendant la récupération impossible. Convient aux disques durs 3,5\" et 2,5\", aux bandes LTO, DLT et aux cassettes. " +
      "Le cycle d'effacement est de 45 secondes seulement. " +
      "Écran de contrôle LCD avec compte-rendu d'effacement. " +
      "Conforme aux normes de destruction de données sensibles (GDPR, BSI).",
    features: ['Champ 10 000 gauss', 'Disques durs et bandes', 'Cycle 45 secondes', 'Écran LCD'],
    particleSizeMm: 'N/A',
    dimensionsCm: '40 × 35 × 30',
    weightKg: 14,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 4,
    imageQuery: 'hard drive degausser device',
    image: PexelsImg(4565),
    images: [PexelsImg(4565), PexelsImg(17536002), PexelsImg(6913203), PexelsImg(6632867)],
    badge: 'Promo',
  },
  {
    id: 'intimus-degauss-pro',
    name: 'Démagnétiseur Intimus 9000 Pro',
    brand: 'Intimus',
    categoryId: 'demagnetiseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Démagnétisation',
    binLiters: 0,
    priceHT: 1450,
    promotion: false,
    noiseLevelDb: 68,
    options: ['Marche/Arrêt automatique'],
    canDestroy: [],
    description: "Démagnétiseur haute sécurité pour disques durs et bandes, certifié pour la destruction de données top secret.",
    detailedDescription:
      "L'Intimus 9000 Pro est un démagnétiseur haute sécurité certifié pour la destruction de données classifiées. " +
      "Avec un champ magnétique de 15 000 gauss, il efface irréversiblement les disques durs, SSD, bandes magnétiques " +
      "et tous supports magnétiques, y compris ceux protégés par chiffrement matériel. " +
      "Le cycle d'effacement automatique de 30 secondes garantit une productivité élevée. " +
      "L'appareil est équipé d'un système de refroidissement pour un usage continu. " +
      "Certifié selon les normes BSI et NSA pour la destruction de données top secret. " +
      "Idéal pour les administrations, le secteur de la défense et les grandes entreprises.",
    features: ['Champ 15 000 gauss', 'Certifié BSI/NSA', 'Usage continu', 'Disques durs et SSD'],
    particleSizeMm: 'N/A',
    dimensionsCm: '45 × 40 × 35',
    weightKg: 22,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 2,
    imageQuery: 'professional degausser hard drive',
    image: PexelsImg(30027),
    images: [PexelsImg(30027), PexelsImg(17536002), PexelsImg(4565), PexelsImg(6913190)],
    badge: 'Haute sécurité',
  },
  {
    id: 'hsm-presse-150',
    name: 'Presse à balles HSM V-Press 150',
    brand: 'HSM',
    categoryId: 'presse-balles',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Compactage',
    binLiters: 0,
    priceHT: 1250,
    promotion: false,
    noiseLevelDb: 78,
    options: ['Roulettes'],
    canDestroy: ['Papier'],
    description: "Presse à balles verticale pour compactage de cartons et déchets de destruction, réduction de volume jusqu'à 90%.",
    detailedDescription:
      "La HSM V-Press 150 est une presse à balles verticale conçue pour le compactage de cartons, " +
      "déchets de destruction de documents et emballages. Elle réduit le volume des déchets jusqu'à 90%, " +
      "diminuant ainsi les coûts de transport et d'évacuation. " +
      "La pression hydraulique de 15 tonnes assure un compactage optimal et régulier. " +
      "Les balles produites sont compactes et uniformes, faciles à stocker et à évacuer. " +
      "La chambre de chargement spacieuse accepte les grands cartons sans pré-découpage. " +
      "Opération simple par bouton-poussoir avec sécurité à deux mains. " +
      "Construite sur un châssis robuste avec roulettes pour déplacement aisé.",
    features: ['Pression 15 tonnes', 'Réduction 90%', 'Chambre spacieuse', 'Sécurité deux mains'],
    particleSizeMm: 'N/A',
    dimensionsCm: '90 × 70 × 150',
    weightKg: 120,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 2,
    imageQuery: 'vertical baling press cardboard',
    image: PexelsImg(27689676),
    images: [PexelsImg(27689676), PexelsImg(633850), PexelsImg(11951233), PexelsImg(8371715)],
  },
  {
    id: 'ideal-presse-200',
    name: 'Presse à balles IDEAL PB-200',
    brand: 'IDEAL',
    categoryId: 'presse-balles',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Compactage',
    binLiters: 0,
    priceHT: 2100,
    originalPriceHT: 2400,
    promotion: true,
    noiseLevelDb: 76,
    options: ['Roulettes', 'Marche/Arrêt automatique'],
    canDestroy: ['Papier'],
    description: "Presse à balles semi-automatique pour volumes importants de cartons et déchets de destruction.",
    detailedDescription:
      "L'IDEAL PB-200 est une presse à balles semi-automatique conçue pour les volumes importants de cartons " +
      "et déchets de destruction. Avec une pression hydraulique de 20 tonnes, elle produit des balles denses " +
      "et uniformes de 200 kg environ. La chambre de chargement extra-large accepte les cartons de grande dimension " +
      "sans préparation. Le cycle de compactage automatique se déclenche par une simple pression sur le bouton. " +
      "Le système de liage automatique utilise du fil métallique pour une fixation solide des balles. " +
      "Équipée de roulettes industrielles et d'un système de freinage. " +
      "Idéale pour les centres de traitement, grandes entreprises et collectivités.",
    features: ['Pression 20 tonnes', 'Liage automatique', 'Balles de 200 kg', 'Cycle automatique'],
    particleSizeMm: 'N/A',
    dimensionsCm: '110 × 80 × 165',
    weightKg: 180,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 1,
    imageQuery: 'industrial baling press machine',
    image: PexelsImg(8990448),
    images: [PexelsImg(8990448), PexelsImg(633850), PexelsImg(27689676), PexelsImg(11951233)],
    badge: 'Promo',
  },
  {
    id: 'hsm-matelasseur-150',
    name: 'Matelasseur HSM ProfiPack 400',
    brand: 'HSM',
    categoryId: 'matelasseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Perforation',
    binLiters: 0,
    priceHT: 540,
    promotion: false,
    noiseLevelDb: 65,
    options: ['Roulettes', 'Marche/Arrêt automatique'],
    canDestroy: ['Papier'],
    description: "Matelasseur de cartons pour transformer les emballages en rembourrage de protection réutilisable.",
    detailedDescription:
      "Le HSM ProfiPack 400 est un matelasseur de cartons qui transforme vos emballages usagés en rembourrage " +
      "de protection réutilisable. Écologique et économique, il réduit les coûts d'emballage tout en valorisant " +
      "les déchets cartonnés. Les cartons sont perforés et étirés pour produire un matelas de protection souple " +
      "et résistant, idéal pour le calage de produits fragiles. " +
      "Capacité de traitement jusqu'à 2,5 m de carton par minute. " +
      "Les couteaux en acier trempé acceptent les cartons jusqu'à 12 mm d'épaisseur. " +
      "Compact et silencieux, il s'intègre facilement dans un atelier de préparation de commandes. " +
      "Équipé de roulettes pour un déplacement aisé.",
    features: ['Recyclage cartons', '2,5 m/min', 'Cartons jusqu\'à 12 mm', 'Couteaux acier trempé'],
    particleSizeMm: 'N/A',
    dimensionsCm: '60 × 45 × 100',
    weightKg: 48,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 5,
    imageQuery: 'cardboard shredder padding machine',
    image: PexelsImg(8969207),
    images: [PexelsImg(8969207), PexelsImg(6913190), PexelsImg(9574509), PexelsImg(6913203)],
    badge: 'Éco',
  },
  {
    id: 'intimus-matelasseur-eco',
    name: 'Matelasseur Intimus PacMaster',
    brand: 'Intimus',
    categoryId: 'matelasseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Perforation',
    binLiters: 0,
    priceHT: 720,
    originalPriceHT: 850,
    promotion: true,
    noiseLevelDb: 62,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Veille éco'],
    canDestroy: ['Papier'],
    description: "Matelasseur de cartons compact pour produire du rembourrage de protection écologique à partir d'emballages.",
    detailedDescription:
      "L'Intimus PacMaster est un matelasseur de cartons compact et performant qui transforme vos emballages " +
      "usagés en rembourrage de protection de qualité. Écologique et économique, il réduit les coûts d'emballage " +
      "de 60% en moyenne tout en valorisant les déchets cartonnés. " +
      "Les cartons sont perforés et étirés pour produire un matelas de protection souple, résistant et léger. " +
      "Capacité de traitement de 3 m de carton par minute, avec épaisseur maximale de 15 mm. " +
      "Le mode veille éco réduit la consommation électrique en cas de non-utilisation. " +
      "Compact et silencieux (62 dB seulement), il s'intègre parfaitement dans un atelier de logistique. " +
      "Équipé de roulettes pivotantes pour un déplacement aisé.",
    features: ['3 m/min', 'Cartons 15 mm', 'Économie 60%', 'Mode veille éco'],
    particleSizeMm: 'N/A',
    dimensionsCm: '55 × 42 × 95',
    weightKg: 42,
    warranty: '2 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 3,
    imageQuery: 'cardboard packaging shredder machine',
    image: PexelsImg(4224075),
    images: [PexelsImg(4224075), PexelsImg(8969207), PexelsImg(6913190), PexelsImg(9574509)],
    badge: 'Promo',
  },
  {
    id: 'fellowes-matelasseur-pro',
    name: 'Matelasseur Fellowes AcelaShred 425Ci',
    brand: 'Fellowes',
    categoryId: 'matelasseur',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'Perforation',
    binLiters: 0,
    priceHT: 980,
    promotion: false,
    noiseLevelDb: 60,
    options: ['Roulettes', 'Marche/Arrêt automatique', 'Anti-bourrage', 'Veille éco'],
    canDestroy: ['Papier'],
    description: "Matelasseur de cartons haut de gamme avec technologie anti-bourrage pour production continue de rembourrage.",
    detailedDescription:
      "Le Fellowes AcelaShred 425Ci est un matelasseur de cartons haut de gamme conçu pour une production continue " +
      "de rembourrage de protection. La technologie anti-bourrage intelligente détecte les surcharges et inverse " +
      "le sens de rotation pour éviter les blocages, garantissant un fonctionnement sans interruption. " +
      "Les couteaux en acier trempé acceptent les cartons jusqu'à 16 mm d'épaisseur, " +
      "produisant 3,5 m de rembourrage par minute. " +
      "Le mode veille éco réduit la consommation à 0,1 W en standby. " +
      "Ultra-silencieux (60 dB), il est idéal pour un environnement de travail ouvert. " +
      "Équipé de roulettes pivotantes robustes et d'un bac de récupération intégré.",
    features: ['Anti-bourrage intelligent', '3,5 m/min', 'Cartons 16 mm', 'Ultra-silencieux 60 dB'],
    particleSizeMm: 'N/A',
    dimensionsCm: '58 × 48 × 105',
    weightKg: 55,
    warranty: '3 ans',
    inStock: true,
    stockStatus: 'En stock',
    stockCount: 2,
    imageQuery: 'industrial cardboard shredder packaging',
    image: PexelsImg(5653030),
    images: [PexelsImg(5653030), PexelsImg(4224075), PexelsImg(8969207), PexelsImg(6913203)],
  },
];

export const FREE_SHIPPING_THRESHOLD_HT = 225;
export const TVA_RATE = 0.20;
export const CONTACT_PHONE = '03 84 78 30 30';
export const CONTACT_EMAIL = 'contact@destructeur-de-documents.fr';
export const SLOGAN = 'Tout pour la sécurité de vos données';

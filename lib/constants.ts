import { SiteSettings, NeighborhoodItem } from '@/types/site';

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  agencyName: 'Oasis Ville Verte Immo',
  tagline: {
    fr: "Votre agence immobilière à Bouskoura, Casablanca et partout au Maroc : vente et location d'appartements, villas et terrains",
    en: "Your real estate agency in Bouskoura, Casablanca and across Morocco: apartments, villas and land for sale and rent",
  },
  phones: {
    mobile1: '+212 6 61 30 72 00',
    mobile2: '+212 6 61 44 23 47',
    fixed: '+212 5 21 31 66 29',
  },
  whatsapp: '+212 6 61 30 72 00',
  address: {
    street: 'Bureau N° B5, Crystal Office 3, Quartier Al Andalous',
    district: 'Quartier Al Andalous',
    city: 'Casablanca',
    postalCode: '27182',
    country: 'Maroc',
    fullFormatted: 'Bureau N° B5, Crystal Office 3, Quartier Al Andalous, Casablanca 27182, Maroc',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Crystal+Office+3+Casablanca+Al+Andalous&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://maps.google.com/?q=Crystal+Office+3+Casablanca+Al+Andalous',
  },
  email: 'contact@oasisvilleverteimmo.ma', // Editable placeholder
  openingHours: {
    fr: 'Lundi – Vendredi : 9h00 – 19h00 | Samedi : 9h30 – 14h00',
    en: 'Monday – Friday: 9:00 AM – 7:00 PM | Saturday: 9:30 AM – 2:00 PM',
  },
  socials: {
    facebook: 'https://www.facebook.com/people/Oasis-Ville-Verte-Immo/61596283349233/',
    instagram: 'https://www.instagram.com/oasis_ville_verte/',
    linkedin: 'https://www.linkedin.com/company/oasis-ville-verte-immo',
  },
  stats: {
    portfolioValueMAD: '380M+ MAD', // Clearly labelled editable placeholder
    exclusiveListingsCount: 45,
    yearsLocalExperience: 14,
    clientSatisfactionRate: 98,
  },
};

export interface MoroccoCityInfo {
  name: string;
  region: string;
  quartiers: string[];
}

export const MOROCCO_CITIES_DATA: MoroccoCityInfo[] = [
  {
    name: 'Bouskoura',
    region: 'Casablanca-Settat',
    quartiers: [
      'Bouskoura Ville Verte',
      'Bouskoura Golf City',
      'Victoria City',
      'Palmeraie Bouskoura',
      'Bouskoura Forêt',
      'Bouskoura Centre',
    ],
  },
  {
    name: 'Casablanca',
    region: 'Casablanca-Settat',
    quartiers: [
      'Bouskoura Ville Verte',
      'Bouskoura Golf City',
      'Dar Bouazza / Tamaris',
      'Californie',
      'Casablanca Finance City (CFC)',
      'Anfa & Anfa Supérieur',
      'Racine / Triangle d\'Or',
      'Gauthier',
      'Ain Diab & Corniche',
      'Oasis',
      'Maârif',
      'CIL',
      'Bourgogne',
      'Sidi Maârouf',
      'Palmiers / 2 Mars',
    ],
  },
  {
    name: 'Rabat',
    region: 'Rabat-Salé-Kénitra',
    quartiers: [
      'Souissi',
      'Hay Riad',
      'Agdal',
      'Hassan',
      'Les Orangers',
      'Aviation',
      'Harhoura',
      'Plage des Nations',
    ],
  },
  {
    name: 'Marrakech',
    region: 'Marrakech-Safi',
    quartiers: [
      'Palmeraie',
      'Hivernage',
      'Guéliz',
      'Amelkis Golf',
      'Al Maaden',
      'Targa',
      'Route de l\'Ourika',
      'Route de Fès',
      'Chrifia',
    ],
  },
  {
    name: 'Tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    quartiers: [
      'Malabata',
      'Vieille Montagne',
      'Marshan',
      'Centre-Ville',
      'Iberia',
      'Gzenaya',
      'Achakkar / Cap Spartel',
      'Boubana Golf',
    ],
  },
  {
    name: 'Agadir',
    region: 'Souss-Massa',
    quartiers: [
      'Baie des Palmiers',
      'Founty / Sonaba',
      'Marina d\'Agadir',
      'Taghazout Bay',
      'Charaf',
      'Haut Founty',
    ],
  },
  {
    name: 'Mohammedia',
    region: 'Casablanca-Settat',
    quartiers: [
      'Miramar',
      'Les Crêtes',
      'Monica Beach',
      'Kasbah',
      'Parc',
    ],
  },
  {
    name: 'El Jadida',
    region: 'Casablanca-Settat',
    quartiers: [
      'Mazagan',
      'Sidi Bouzid',
      'Centre-Ville',
      'Haouzia',
    ],
  },
  {
    name: 'Fès',
    region: 'Fès-Meknès',
    quartiers: [
      'Champ de Course',
      'Route d\'Immouzzer',
      'Narjiss',
      'Ville Nouvelle',
    ],
  },
  {
    name: 'Meknès',
    region: 'Fès-Meknès',
    quartiers: [
      'Hamria',
      'Bassatine',
      'Belle Vue',
      'Plaisance',
    ],
  },
];

export const MOROCCO_CITIES = MOROCCO_CITIES_DATA.map((c) => c.name);

export function getAllMoroccoQuartiers(): string[] {
  const set = new Set<string>();
  MOROCCO_CITIES_DATA.forEach((city) => {
    city.quartiers.forEach((q) => set.add(q));
  });
  return Array.from(set);
}

export function getQuartiersForCity(cityName?: string): string[] {
  if (!cityName || cityName === 'all') {
    return getAllMoroccoQuartiers();
  }
  const city = MOROCCO_CITIES_DATA.find(
    (c) => c.name.toLowerCase() === cityName.toLowerCase()
  );
  return city ? city.quartiers : getAllMoroccoQuartiers();
}

export const NEIGHBORHOODS_DATA: NeighborhoodItem[] = [
  {
    id: 'bouskoura-ville-verte',
    slug: 'bouskoura-ville-verte',
    name: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    description: {
      fr: "Havre de paix résidentiel niché autour de la forêt et des parcours de golf, offrant un cadre de vie éco-responsable et des résidences sécurisées de très grand standing.",
      en: "A peaceful residential sanctuary nestled around the forest and golf courses, offering an eco-friendly living environment and premier gated communities.",
    },
    highlights: [
      { fr: 'Forêt de Bouskoura & golfs 18 trous', en: 'Bouskoura forest & 18-hole golf courses' },
      { fr: 'Écoles internationales & universités', en: 'International schools & universities' },
      { fr: 'Résidences fermées & sécurisées 24/7', en: '24/7 gated private communities' },
    ],
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: true,
    averagePriceM2MAD: 16500,
    featuredPropertyCount: 8,
  },
  {
    id: 'dar-bouazza',
    slug: 'dar-bouazza',
    name: 'Dar Bouazza',
    city: 'Grand Casablanca',
    description: {
      fr: "Bord de mer atlantique, villas modernes pieds dans l'eau, plages privées et atmosphère balnéaire prisée par les familles.",
      en: "Atlantic coastline with seaside contemporary villas, private beaches, and a coveted coastal lifestyle for families.",
    },
    highlights: [
      { fr: 'Plages & surf clubs', en: 'Beaches & surf clubs' },
      { fr: 'Villas modernes avec piscines', en: 'Modern villas with swimming pools' },
      { fr: 'Cadre aéré à 20 min du centre', en: 'Airy atmosphere 20 mins from city center' },
    ],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 15000,
    featuredPropertyCount: 4,
  },
  {
    id: 'californie',
    slug: 'californie',
    name: 'Californie',
    city: 'Casablanca',
    description: {
      fr: "Quartier résidentiel historique de villas prestigieuses sur de vastes parcelles arborées, symbole de discrétion et d'élégance.",
      en: "Historic prestigious villa district featuring vast lush gardens, representing discretion and timeless elegance.",
    },
    highlights: [
      { fr: 'Grandes parcelles arborées', en: 'Expansive lush landscaped plots' },
      { fr: 'Calme absolu et sécurité', en: 'Absolute serenity and top security' },
      { fr: 'Accès rapide aux axes autoroutiers', en: 'Fast access to highway junctions' },
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 22000,
    featuredPropertyCount: 3,
  },
  {
    id: 'casablanca-finance-city',
    slug: 'casablanca-finance-city',
    name: 'Casablanca Finance City (CFC)',
    city: 'Casablanca',
    description: {
      fr: "Le nouveau hub d'affaires panafricain doté d'une architecture contemporaine spectaculaire et d'un parc central de 50 hectares.",
      en: "The cutting-edge Pan-African business hub boasting striking contemporary architecture and a 50-hectare central park.",
    },
    highlights: [
      { fr: 'Immeubles HQE et vue parc central', en: 'Green-certified towers with park views' },
      { fr: 'Excellente rentabilité locative', en: 'Exceptional rental yield' },
      { fr: 'Quartier piétonnier et tramway', en: 'Pedestrian avenues and tramway' },
    ],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 24500,
    featuredPropertyCount: 5,
  },
  {
    id: 'anfa-superieur',
    slug: 'anfa-superieur',
    name: 'Anfa',
    city: 'Casablanca',
    description: {
      fr: "Colline d'Anfa, adresse mythique de la haute bourgeoisie casablancaise offrant un panorama exceptionnel sur l'océan Atlantique.",
      en: "Anfa Hill, a storied address of Casablanca heritage boasting breathtaking panoramic views of the Atlantic Ocean.",
    },
    highlights: [
      { fr: 'Adresses d\'exception et demeures d\'architecte', en: 'Architectural estates & prime addresses' },
      { fr: 'Vue dominante sur l\'océan', en: 'Dominant ocean vistas' },
      { fr: 'Proximité de la corniche', en: 'Proximity to the scenic corniche' },
    ],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 30000,
    featuredPropertyCount: 3,
  },
  {
    id: 'racine-triangle-dor',
    slug: 'racine-triangle-dor',
    name: 'Racine / Triangle d\'Or',
    city: 'Casablanca',
    description: {
      fr: "Le cœur vibrant du shopping de luxe, des galeries d'art et de la gastronomie casablancaise avec appartements de haut standing.",
      en: "The vibrant heart of luxury boutiques, art galleries, and fine dining with high-standing apartments.",
    },
    highlights: [
      { fr: 'Boutiques de luxe & restaurants raffinés', en: 'Designer fashion & culinary hotspots' },
      { fr: 'Appartements rénovés d\'architecte', en: 'Designer-renovated apartments' },
      { fr: 'Vie de quartier dynamique', en: 'Dynamic cosmopolitan lifestyle' },
    ],
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 23000,
    featuredPropertyCount: 4,
  },
  {
    id: 'gauthier',
    slug: 'gauthier',
    name: 'Gauthier',
    city: 'Casablanca',
    description: {
      fr: "Quartier branché et cosmopolite bordant le parc de la Ligue Arabe, idéal pour un investissement locatif ou un pied-à-terre central.",
      en: "Cosmopolitan district bordering the Arab League Park, ideal for rental investments or prime city pied-à-terre.",
    },
    highlights: [
      { fr: 'Parc de la Ligue Arabe', en: 'Arab League Park adjacency' },
      { fr: 'Cafés d\'auteurs et bistros', en: 'Artisan cafes and bistros' },
      { fr: 'Proche du centre-ville', en: 'Immediate city center access' },
    ],
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 20000,
    featuredPropertyCount: 3,
  },
  {
    id: 'oasis-casablanca',
    slug: 'oasis-casablanca',
    name: 'Oasis',
    city: 'Casablanca',
    description: {
      fr: "Quartier résidentiel verdoyant et familial avec gare ferroviaire Al Bidaoui et connexion rapide vers Rabat, l'aéroport et Bouskoura.",
      en: "Lush residential neighborhood with fast train connectivity towards Rabat, airport and Bouskoura.",
    },
    highlights: [
      { fr: 'Gare Oasis & tramway', en: 'Oasis Train Station & tramway' },
      { fr: 'Écoles et clubs de tennis', en: 'Renowned schools & sports clubs' },
      { fr: 'Ambiance village au cœur de la ville', en: 'Garden ambiance within the metropolis' },
    ],
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 19000,
    featuredPropertyCount: 2,
  },
  {
    id: 'marrakech-palmeraie',
    slug: 'marrakech-palmeraie',
    name: 'Palmeraie',
    city: 'Marrakech',
    region: 'Marrakech-Safi',
    description: {
      fr: "L'écrin mythique de Marrakech, réputé mondialement pour ses palais et villas d'exception nichés au milieu des palmiers centenaires.",
      en: "The legendary oasis of Marrakech, renowned worldwide for stately palace estates set amidst ancient palm groves.",
    },
    highlights: [
      { fr: 'Parcs arborés de plusieurs hectares', en: 'Multi-hectare private landscaped parks' },
      { fr: 'Palais d\'exception & piscines miroirs', en: 'Exclusive private palaces & mirror pools' },
      { fr: 'Haut standing et conciergerie privée', en: 'High luxury and bespoke private services' },
    ],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 25000,
    featuredPropertyCount: 3,
  },
  {
    id: 'rabat-souissi',
    slug: 'rabat-souissi',
    name: 'Souissi',
    city: 'Rabat',
    region: 'Rabat-Salé-Kénitra',
    description: {
      fr: "L'adresse diplomatique et résidentielle par excellence de la capitale, alliant quiétude absolue, résidences d'ambassadeurs et parcs luxuriants.",
      en: "The premier diplomatic and residential quarter of the Kingdom's capital, offering absolute serenity, ambassadorial estates, and lush grounds.",
    },
    highlights: [
      { fr: 'Quartier des ambassades & résidences sécurisées', en: 'Embassy district & premier security' },
      { fr: 'Villas d\'architecte avec parcs', en: 'Architectural estates with gardens' },
      { fr: 'Proche du Royal Golf Dar Es Salam', en: 'Minutes from Royal Golf Dar Es Salam' },
    ],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 24000,
    featuredPropertyCount: 2,
  },
  {
    id: 'tanger-malabata',
    slug: 'tanger-malabata',
    name: 'Malabata',
    city: 'Tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    description: {
      fr: "Face au détroit de Gibraltar, front de mer spectaculaire offrant des appartements et penthouses panoramiques avec vue imprenable sur l'Espagne.",
      en: "Overlooking the Strait of Gibraltar, spectacular coastline offering panoramic penthouses and sea-view residences looking towards Spain.",
    },
    highlights: [
      { fr: 'Vue panoramique sur le Détroit', en: 'Panoramic Strait of Gibraltar views' },
      { fr: 'Corniche piétonne & Marina Bay', en: 'Waterfront promenade & Marina Bay' },
      { fr: 'Ligne TGV Al Boraq directe', en: 'Direct Al Boraq High Speed Rail link' },
    ],
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 18500,
    featuredPropertyCount: 2,
  },
  {
    id: 'agadir-baie-palmiers',
    slug: 'agadir-baie-palmiers',
    name: 'Baie des Palmiers & Founty',
    city: 'Agadir',
    region: 'Souss-Massa',
    description: {
      fr: "Microclimat ensoleillé 300 jours par an, villas contemporaines et résidences balnéaires haut de gamme à deux pas de la marina.",
      en: "Sunny microclimate 300 days a year, contemporary seaside villas and prime luxury residences near the marina.",
    },
    highlights: [
      { fr: 'Ensoleillement exceptionnel toute l\'année', en: 'Year-round exceptional sunshine' },
      { fr: 'Accès direct aux plages et golfs', en: 'Direct access to beaches & golf courses' },
      { fr: 'Atmosphère calme et sécurisée', en: 'Peaceful and secure coastal lifestyle' },
    ],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 17000,
    featuredPropertyCount: 2,
  },
];

export const AGENCY_STRENGTHS = [
  {
    id: 'local-expertise',
    icon: 'Compass',
    title: {
      fr: 'Double Ancrage : Siège Bouskoura & Réseau National',
      en: 'Bouskoura Roots & Nationwide Network',
    },
    description: {
      fr: 'Une maîtrise absolue du marché résidentiel fermé de la Ville Verte, conjuguée à un réseau de mandats exclusifs et d’opportunités off-market sur les grandes villes du Royaume.',
      en: 'Mastery of Bouskoura’s prestigious gated communities paired with an exclusive portfolio of off-market private estates across Morocco’s prime economic hubs.',
    },
  },
  {
    id: 'personal-support',
    icon: 'UserCheck',
    title: {
      fr: 'Accompagnement Sur-Mesure Dédié',
      en: 'Bespoke Advisory & Support',
    },
    description: {
      fr: 'Un interlocuteur unique et attentif pour chaque client, de la première visite confidentielle jusqu\'à la remise définitive des clés.',
      en: 'A dedicated, responsive senior consultant assisting you from confidential private viewings through final key handover.',
    },
  },
  {
    id: 'verified-listings',
    icon: 'ShieldCheck',
    title: {
      fr: 'Audit Légal & Titres Fonciers ANCFCC Nets',
      en: 'Rigorous ANCFCC Title & Zoning Diligence',
    },
    description: {
      fr: 'Chaque bien fait l’objet d’une vérification exhaustive : réquisition foncière, purge des hypothèques, conformité du plan cadastral, certificat de propriété récent et note d’urbanisme.',
      en: 'Every property undergoes strict due diligence: encumbrance verification, boundary surveys, updated ownership certificates, and certified zoning conformity.',
    },
  },
  {
    id: 'price-transparency',
    icon: 'Coins',
    title: {
      fr: 'Transparence & Justesse des Prix',
      en: 'Price Transparency & Accurate Valuations',
    },
    description: {
      fr: 'Évaluation objective basée sur les transactions effectives du marché de Bouskoura, garantissant un juste prix d\'achat ou de vente.',
      en: 'Objective valuation based on authentic transaction comparables in Bouskoura, ensuring fair negotiations for buyers and sellers.',
    },
  },
  {
    id: 'legal-admin',
    icon: 'Scale',
    title: {
      fr: 'Conciergerie Notariale, Bancaire & Spéciale MRE',
      en: 'Notary Escrow, Private Banking & Expat Support',
    },
    description: {
      fr: 'Accompagnement intégral pour résidents, MRE et investisseurs étrangers : séquestre sécurisé via la Caisse de Dépôt et de Gestion (CDG), fiscalité immobilière et déblocage de crédits.',
      en: 'Comprehensive support for residents, overseas Moroccans (MRE), and international buyers: secure CDG escrow closings, tax optimization, and private banking assistance.',
    },
  },
  {
    id: 'after-sales',
    icon: 'KeyRound',
    title: {
      fr: 'Service Après-Vente & Gestion Locative',
      en: 'After-Sales & Concierge Management',
    },
    description: {
      fr: 'Accompagnement post-acquisition : mise en relation avec architectes d\'intérieur paysagistes, gestion locative sécurisée et intendance.',
      en: 'Post-purchase concierge: introductions to top architects and landscapers, secure property management, and tenant leasing.',
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: { fr: 'Écoute & Analyse du Projet', en: 'Listen & Understand Your Goals' },
    description: {
      fr: 'Définition précise de vos critères (superficie, budget, quartier, commodités) et validation des impératifs patrimoniaux.',
      en: 'In-depth review of your criteria (surface, budget, neighborhood, amenities) and wealth structuring objectives.',
    },
  },
  {
    step: '02',
    title: { fr: 'Sélection Ciblée & Privée', en: 'Curated & Private Selection' },
    description: {
      fr: 'Accès exclusif à notre portefeuille de biens vérifiés ainsi qu\'à nos opportunités "off-market" confidentielles.',
      en: 'Exclusive access to our vetted portfolio alongside confidential off-market villa and land opportunities.',
    },
  },
  {
    step: '03',
    title: { fr: 'Visites Accompagnées', en: 'Guided Private Viewings' },
    description: {
      fr: 'Organisation de visites flexibles et détaillées, avec analyse technique des finitions et de l\'exposition solaire.',
      en: 'Flexible, detailed on-site viewings with technical inspection of build quality, orientation, and surroundings.',
    },
  },
  {
    step: '04',
    title: { fr: 'Négociation & Signature Notariée', en: 'Negotiation & Notarized Closing' },
    description: {
      fr: 'Négociation au meilleur prix, sécurisation de l\'avant-contrat et suivi juridique jusqu\'à la signature de l\'acte authentique.',
      en: 'Skilled negotiation, preliminary contract drafting, and notary diligence through to the final authentic deed.',
    },
  },
];

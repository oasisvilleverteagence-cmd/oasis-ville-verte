import { Property } from '@/types/property';
import { BlogPost, Testimonial } from '@/types/site';

export const SEEDED_PROPERTIES: Property[] = [
  {
    id: 'ovvi-v101',
    reference: 'OVVI-V101',
    title: {
      fr: '[DEMO] Villa d\'Exception avec Piscine Privative & Vue Forêt',
      en: '[DEMO] Exceptional Villa with Private Pool & Forest Views',
    },
    description: {
      fr: "Splendide villa contemporaine située au cœur de Bouskoura Golf City. Édifiée sur un terrain paysager de 850 m², elle offre une triple réception baignée de lumière avec baies vitrées toute hauteur donnant sur une piscine à débordement et le parcours de golf. Finitions en marbre de Carrare, suite parentale magistrale avec dressing et terrasse panoramique, cuisine équipée Poggenpohl et domotique intégrale. Résidence sécurisée 24/7.",
      en: "Magnificent contemporary villa nestled in Bouskoura Golf City. Built on an 850 m² landscaped plot, it offers a triple reception flooded with natural light with floor-to-ceiling windows opening onto an infinity pool and the golf course. Carrara marble finishes, master suite with walk-in dressing and panoramic terrace, gourmet Poggenpohl kitchen, and full home automation. 24/7 secured domain.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 7900000,
    surface: 520,
    landArea: 850,
    bedrooms: 5,
    bathrooms: 5,
    floors: 2,
    yearBuilt: 2024,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Bouskoura Golf City, Ville Verte',
    coordinates: { lat: 33.4532, lng: -7.6321 },
    features: ['Piscine', 'Jardin paysager', 'Garage fermé 3 places', 'Suite parentale', 'Cheminée au bioéthanol', 'Climatisation gainable', 'Domotique', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-bouskoura-v101',
    isDemo: true,
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'ovvi-v102',
    reference: 'OVVI-V102',
    title: {
      fr: '[DEMO] Villa Moderne d\'Architecte dans Domaine Privé',
      en: '[DEMO] Modern Architect-Designed Villa in Private Gated Domain',
    },
    description: {
      fr: "Élégante villa neuve aux lignes épurées située à Bouskoura Ville Verte. Conçue par un cabinet d'architectes renommé, elle intègre un patio andalou contemporain, un salon cheminée ouvert sur le jardin arboré et une piscine miroir sans vis-à-vis. 4 suites junior, sous-sol aménagé avec salle de sport et home cinéma.",
      en: "Elegant newly built villa with clean lines located in Bouskoura Ville Verte. Designed by renowned architects, it features a contemporary patio, a fireplace living room overlooking a private landscaped garden, and a secluded mirror pool. 4 junior suites, fully finished basement with fitness room and private cinema.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 5450000,
    surface: 420,
    landArea: 600,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Résidence Les Jardins de Bouskoura',
    coordinates: { lat: 33.4611, lng: -7.6215 },
    features: ['Piscine miroir', 'Jardin', 'Patio central', 'Salle de sport', 'Home cinéma', 'Double vitrage thermique', 'Panneaux solaires', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-10T12:00:00Z',
  },
  {
    id: 'ovvi-a201',
    reference: 'OVVI-A201',
    title: {
      fr: '[DEMO] Appartement Haut Standing Vue Parc CFC',
      en: '[DEMO] High-Standing Apartment with CFC Central Park Views',
    },
    description: {
      fr: "Au sein d'une des tours résidentielles les plus emblématiques de Casablanca Finance City, cet appartement d'angle de 145 m² bénéficie d'une terrasse filante de 25 m² avec vue panoramique sur le parc Anfa. Salon spacieux avec parquet en chêne massif, cuisine italienne intégrée, 3 chambres dont une suite avec dressing. 2 places de parking titrées et box en sous-sol.",
      en: "Inside one of the most prestigious towers in Casablanca Finance City, this 145 m² corner residence offers a 25 m² terrace with panoramic vistas over Anfa Park. Open-plan salon with solid oak parquet, integrated Italian kitchen, 3 bedrooms including an ensuite master with dressing. 2 titled basement parking spaces and storage room.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 3200000,
    surface: 145,
    bedrooms: 3,
    bathrooms: 2,
    floors: 8,
    yearBuilt: 2024,
    neighborhood: 'Casablanca Finance City',
    city: 'Casablanca',
    address: 'Tour Anfa Sky, CFC',
    coordinates: { lat: 33.5684, lng: -7.6612 },
    features: ['Terrasse 25m²', 'Vue dégagée parc', 'Ascenseur direct', '2 parkings titrés', 'Box de rangement', 'Conciergerie', 'Salle de fitness résidents', 'Climatisation centrale'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-05T09:30:00Z',
  },
  {
    id: 'ovvi-t301',
    reference: 'OVVI-T301',
    title: {
      fr: '[DEMO] Terrain Titré Constructible Zone Villa Bouskoura',
      en: '[DEMO] Titled Buildable Land Plot in Bouskoura Villa Zone',
    },
    description: {
      fr: "Rare opportunité d'investissement foncier à Bouskoura, en lisière de la forêt. Parcelle rectangulaire de 720 m² titrée, totalement viabilisée (eau, électricité, assainissement, fibre optique). Zone villa R+1 autorisée avec coefficient d'emprise au sol avantageux. Environnement résidentiel exclusif et calme absolu.",
      en: "Rare land investment opportunity in Bouskoura, on the edge of the forest. Rectangular titled parcel of 720 m², fully serviced (water, electricity, sewage, optical fiber). Authorized for R+1 luxury villas with advantageous footprint ratio. Exclusive residential neighborhood and utter quietude.",
    },
    transaction: 'sale',
    type: 'land',
    price: 2850000,
    surface: 720,
    landArea: 720,
    bedrooms: 0,
    bathrooms: 0,
    neighborhood: 'Bouskoura',
    city: 'Bouskoura',
    address: 'Lisière Forêt de Bouskoura',
    coordinates: { lat: 33.4489, lng: -7.6402 },
    features: ['Titre foncier individuel net', 'Viabilisé eau & électricité', 'Raccordement tout-à-l\'égout', 'Zone villa R+1', 'Proximité axes autoroutiers', 'Exposition Sud-Ouest'],
    photos: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-14T08:00:00Z',
  },
  {
    id: 'ovvi-v103',
    reference: 'OVVI-V103',
    title: {
      fr: '[DEMO] Villa Bord de Mer avec Piscine Privée - Dar Bouazza',
      en: '[DEMO] Oceanfront Contemporary Villa with Pool - Dar Bouazza',
    },
    description: {
      fr: "Superbe villa balnéaire contemporaine à 3 minutes à pied de la plage de Dar Bouazza. Édifiée sur 550 m² de terrain avec piscine plein sud et jardin arboré de palmiers. Grand séjour traversant avec baies coulissantes, cuisine ouverte avec îlot central, 4 suites avec placards intégrés et rooftop aménagé avec jacuzzi face au coucher de soleil.",
      en: "Superb contemporary coastal villa located 3 minutes on foot from Dar Bouazza beach. Built on 550 m² of land with a south-facing pool and palm garden. Sunlit open living room with sliding glass panels, open kitchen with island, 4 suites with fitted wardrobes, and private landscaped rooftop with sunset jacuzzi.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 6200000,
    surface: 460,
    landArea: 550,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Dar Bouazza',
    city: 'Grand Casablanca',
    address: 'Tamaris, Dar Bouazza',
    coordinates: { lat: 33.5218, lng: -7.8214 },
    features: ['Piscine plein Sud', 'Rooftop vue mer', 'Jacuzzi extérieur', 'Garage 2 voitures', 'Cheminée contemporaine', 'Climatisation réversible', 'Accès plage à pied'],
    photos: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-20T14:15:00Z',
  },
  {
    id: 'ovvi-v104',
    reference: 'OVVI-V104',
    title: {
      fr: '[DEMO] Location Villa de Prestige Meublée - Ville Verte',
      en: '[DEMO] Luxury Furnished Villa for Rent - Ville Verte Bouskoura',
    },
    description: {
      fr: "À louer pour longue durée : magnifique villa entièrement meublée avec raffinement par un décorateur parisien dans un domaine fermé ultra-sécurisé de Bouskoura Ville Verte. Salon double hauteur, salle à manger de réception, cuisine professionnelle, 4 suites avec literie haut de gamme, piscine chauffée et jardin paysager sans vis-à-vis. Loyer charges comprises.",
      en: "Long-term rental: magnificent villa fully and elegantly furnished by an interior designer in a gated, prestigious Bouskoura Ville Verte compound. Double-height reception, formal dining, professional kitchen, 4 suites with luxury bedding, heated pool, and private landscaped garden. Rent inclusive of community fees.",
    },
    transaction: 'rent',
    type: 'villa',
    price: 32000,
    pricePeriod: 'month',
    surface: 440,
    landArea: 650,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Domaine Forestier, Ville Verte',
    coordinates: { lat: 33.4566, lng: -7.6288 },
    features: ['Meublé de luxe', 'Piscine chauffée', 'Jardinier & pisciniste inclus', 'Garage 2 places', 'Sécurité 24/7', 'Climatisation réversible', 'Fibre optique'],
    photos: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-12T11:00:00Z',
  },
  {
    id: 'ovvi-a202',
    reference: 'OVVI-A202',
    title: {
      fr: '[DEMO] Location Appartement Meublé Design - Racine Triangle d\'Or',
      en: '[DEMO] High-End Furnished Apartment for Rent - Racine Triangle d\'Or',
    },
    description: {
      fr: "Idéalement situé au cœur du Triangle d'Or dans une rue calme à proximité des enseignes de luxe et des restaurants de renom. Appartement de 115 m² traversant comprenant un séjour lumineux, cuisine américaine tout équipée, 2 chambres dont une suite avec salle d'eau italienne. Finitions irréprochables, climatisation silencieuse, place de garage.",
      en: "Ideally situated in the core of the Golden Triangle on a quiet street moments from fine boutiques and restaurants. 115 m² sun-drenched residence featuring a contemporary living room, open-plan gourmet kitchen, 2 bedrooms including a primary ensuite with rainfall shower. Garage space included.",
    },
    transaction: 'rent',
    type: 'apartment',
    price: 17500,
    pricePeriod: 'month',
    surface: 115,
    bedrooms: 2,
    bathrooms: 2,
    floors: 3,
    yearBuilt: 2022,
    neighborhood: 'Racine',
    city: 'Casablanca',
    address: 'Rue Ahmed Charci, Racine',
    coordinates: { lat: 33.5872, lng: -7.6433 },
    features: ['Meublé contemporain', 'Ascenseur', 'Garage titré', 'Cuisine équipée Bosch', 'Fibre optique', 'Climatisation réversible', 'Balcon filant'],
    photos: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-08T15:20:00Z',
  },
  {
    id: 'ovvi-v105',
    reference: 'OVVI-V105',
    title: {
      fr: '[DEMO] Somptueuse Demeure de Maître - Californie Casablanca',
      en: '[DEMO] Stately Master Estate - Californie Casablanca',
    },
    description: {
      fr: "Résidence prestigieuse édifiée sur un parc arboré de 1 400 m² à Californie. Architecture classique réinterprétée avec des volumes spectaculaires, salons marocains et européens, 6 suites d'invités, pavillon indépendant pour le personnel, piscine semi-olympique et pool house équipé. Une adresse confidentielle pour famille exigeante.",
      en: "Prestigious estate constructed on a 1,400 m² private park in Californie. Timeless classical architecture featuring grand salons, Moroccan and European reception halls, 6 guest suites, private staff quarters, semi-Olympic swimming pool, and fully outfitted pool house.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 14500000,
    surface: 780,
    landArea: 1400,
    bedrooms: 6,
    bathrooms: 7,
    floors: 2,
    yearBuilt: 2021,
    neighborhood: 'Californie',
    city: 'Casablanca',
    address: 'Avenue de la Mecque, Californie',
    coordinates: { lat: 33.5422, lng: -7.6255 },
    features: ['Parc arboré 1400m²', 'Piscine semi-olympique', 'Pool house avec cuisine d\'été', 'Pavillon gardien & personnel', 'Hammam traditionnel', 'Cave à vin', 'Garage 4 voitures'],
    photos: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-10T16:00:00Z',
  },
  {
    id: 'ovvi-t302',
    reference: 'OVVI-T302',
    title: {
      fr: '[DEMO] Grand Terrain Titré Zone Villas - Palmeraie Bouskoura',
      en: '[DEMO] Prime Titled Land Parcel - Palmeraie Bouskoura',
    },
    description: {
      fr: "Magnifique parcelle plate de 1 100 m² située dans le secteur le plus coté de la Palmeraie de Bouskoura. Titre foncier net et sans servitude. Façade de 30 mètres permettant la conception d'une villa de prestige avec piscine et vaste jardin. Raccordements eau, électricité et assainissement opérationnels en bordure de parcelle.",
      en: "Magnificent level land parcel of 1,100 m² situated in the premier sector of Bouskoura Palmeraie. Clean individual title deed free of encumbrances. 30-meter frontage allowing for the design of a master villa with swimming pool and private grounds.",
    },
    transaction: 'sale',
    type: 'land',
    price: 3950000,
    surface: 1100,
    landArea: 1100,
    bedrooms: 0,
    bathrooms: 0,
    neighborhood: 'Bouskoura',
    city: 'Bouskoura',
    address: 'Palmeraie de Bouskoura',
    coordinates: { lat: 33.4412, lng: -7.6355 },
    features: ['1100m² plat', 'Façade 30m', 'Titre foncier individuel', 'Viabilisé complet', 'Environnement résidentiel de grand luxe', 'Orientation Sud'],
    photos: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-16T14:00:00Z',
  },
  {
    id: 'ovvi-o401',
    reference: 'OVVI-O401',
    title: {
      fr: '[DEMO] Plateau de Bureaux Aménagés - Crystal Office Al Andalous',
      en: '[DEMO] Fully Fitted Office Suite - Crystal Office Al Andalous',
    },
    description: {
      fr: "Plateau de bureaux contemporain de 180 m² prêt à l'emploi situé dans le complexe d'affaires réputé Crystal Office 3 à Casablanca. Agencement optimal : open-space spacieux, 3 bureaux de direction vitrés, salle de conférence câblée, kitchenette et sanitaires privés. Climatisation réversible et 3 places de parking en sous-sol.",
      en: "Contemporary turn-key office suite of 180 m² located in prestigious Crystal Office 3 in Casablanca. Thoughtful layout: spacious open floor, 3 glass executive offices, wired boardroom, kitchenette, and private restrooms. High-speed fiber and 3 dedicated basement parking bays.",
    },
    transaction: 'rent',
    type: 'office',
    price: 24000,
    pricePeriod: 'month',
    surface: 180,
    bedrooms: 0,
    bathrooms: 2,
    floors: 2,
    yearBuilt: 2022,
    neighborhood: 'Casablanca',
    city: 'Casablanca',
    address: 'Crystal Office 3, Quartier Al Andalous',
    coordinates: { lat: 33.5732, lng: -7.6389 },
    features: ['Bureaux cloisonnés & open-space', 'Salle de réunion câblée', 'Fibre optique entreprise', '3 parkings réservés', 'Contrôle d\'accès par badge', 'Sécurité 24/7', 'Climatisation VRV'],
    photos: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: false,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-25T17:00:00Z',
  },
  {
    id: 'ovvi-a203',
    reference: 'OVVI-A203',
    title: {
      fr: '[DEMO] Appartement Lumineux avec Jardin Privatif - Bouskoura',
      en: '[DEMO] Sunlit Ground Floor Residence with Private Garden - Bouskoura',
    },
    description: {
      fr: "Superbe rez-de-jardin de 165 m² avec 120 m² de jardin privatif verdoyant dans une résidence arborée avec piscine commune à Bouskoura. Double salon avec baies ouvrant sur la terrasse et le gazon, 3 chambres dont suite parentale avec dressing, cuisine indépendante rénovée et finitions haut de gamme.",
      en: "Superb 165 m² garden residence with 120 m² of private manicured lawn in a lush secured domain with communal pool in Bouskoura. Dual living room with sliding glass to terrace and lawn, 3 bedrooms including primary suite with dressing, renovated kitchen, and top-tier materials.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 2650000,
    surface: 165,
    landArea: 120,
    bedrooms: 3,
    bathrooms: 2,
    floors: 0,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Résidence Palmeraie Green',
    coordinates: { lat: 33.4578, lng: -7.6312 },
    features: ['Jardin privatif 120m²', 'Terrasse couverte', 'Piscine de résidence', 'Parking sous-sol', 'Double orientation', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-11T13:40:00Z',
  },
  {
    id: 'ovvi-a204',
    reference: 'OVVI-A204',
    title: {
      fr: '[DEMO] Penthouse d\'Exception avec Terrasse Mer - Ain Diab',
      en: '[DEMO] Exceptional Ocean-View Penthouse - Ain Diab Casablanca',
    },
    description: {
      fr: "Perché au dernier étage d'une résidence exclusive sur la corniche d'Ain Diab, ce penthouse unique de 260 m² habitables dispose d'une immense terrasse de 90 m² offrant une vue panoramique à 180° sur l'océan Atlantique. Matériaux nobles, triple réception, 3 suites avec salles de bains en marbre, ascenseur privatif codé.",
      en: "Perched on the top floor of a boutique residence on Ain Diab Corniche, this unique 260 m² penthouse boasts an extraordinary 90 m² terrace with 180° unobstructed Atlantic ocean views. Premium imported stone, grand triple salon, 3 ensuite bedrooms, and private coded elevator access.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 8500000,
    surface: 260,
    bedrooms: 3,
    bathrooms: 4,
    floors: 5,
    yearBuilt: 2024,
    neighborhood: 'Ain Diab',
    city: 'Casablanca',
    address: 'Corniche d\'Ain Diab',
    coordinates: { lat: 33.5955, lng: -7.6782 },
    features: ['Terrasse panoramique 90m²', 'Vue mer 180°', 'Ascenseur privatif', '3 places de garage', 'Hammam privé', 'Concierge 24/7', 'Domotique'],
    photos: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-13T10:15:00Z',
  },
  {
    id: 'ovvi-v106',
    reference: 'OVVI-V106',
    title: {
      fr: '[DEMO] Somptueuse Villa Palais Arabe & Piscine Miroir - Palmeraie Marrakech',
      en: '[DEMO] Stately Moorish Palace Villa & Mirror Pool - Palmeraie Marrakech',
    },
    description: {
      fr: "Propriété d'exception située au calme absolu dans la Palmeraie de Marrakech. Érigée au milieu d'un parc paysager de 1 500 m² avec oliviers centenaires et palmiers, cette demeure allie raffinement arabo-andalou et confort contemporain ultra-luxe. Triple réception avec plafonds sculptés en cèdre, 5 suites d'hôtes avec salles de bain privatives en tadelakt, hammam marocain traditionnel, piscine miroir chauffée et logement de gardien.",
      en: "Exceptional estate nestled in absolute serenity in the Palmeraie of Marrakech. Set amidst a 1,500 m² landscaped park with centuries-old olive trees and towering palms, this villa seamlessly marries Moorish architectural heritage with ultra-luxury contemporary comforts. Triple reception with carved cedar ceilings, 5 master suites with private tadelakt baths, authentic Moroccan hammam, heated mirror pool, and staff quarters.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 12800000,
    surface: 680,
    landArea: 1500,
    bedrooms: 5,
    bathrooms: 6,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Palmeraie',
    city: 'Marrakech',
    address: 'Circuit de la Palmeraie, Marrakech',
    coordinates: { lat: 31.6625, lng: -7.9712 },
    features: ['Piscine', 'Jardin paysager', 'Hammam', 'Garage fermé 3 places', 'Suite parentale', 'Climatisation gainable', 'Cheminée au bioéthanol', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-marrakech-v106',
    isDemo: true,
    createdAt: '2026-02-16T11:00:00Z',
  },
  {
    id: 'ovvi-a205',
    reference: 'OVVI-A205',
    title: {
      fr: '[DEMO] Penthouse Panoramique Face au Détroit de Gibraltar - Malabata Tanger',
      en: '[DEMO] Panoramic Penthouse Facing the Strait of Gibraltar - Malabata Tangier',
    },
    description: {
      fr: "Face au bleu infini de la Méditerranée et au Détroit de Gibraltar, ce penthouse d'exception de 220 m² offre une terrasse plein ciel de 90 m² sans aucun vis-à-vis. Salon traversant baigné de lumière naturelle, cuisine Poggenpohl avec îlot central en granit, 3 suites avec vue mer spectaculaire, 2 places de parking en sous-sol et gardiennage 24/7. Proximité immédiate de la Marina de Tanger et de la gare TGV.",
      en: "Facing the boundless Mediterranean and the Strait of Gibraltar, this 220 m² penthouse boasts a private 90 m² rooftop terrace with open views. Light-filled dual-aspect living salon, gourmet Poggenpohl kitchen with granite island, 3 suites with front-line ocean vistas, 2 underground parking bays, and 24/7 concierge security. Steps away from Tangier Marina Bay and high-speed rail.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 4800000,
    surface: 220,
    bedrooms: 3,
    bathrooms: 3,
    floors: 8,
    yearBuilt: 2024,
    neighborhood: 'Malabata',
    city: 'Tanger',
    address: 'Boulevard Mohammed VI, Baie de Malabata, Tanger',
    coordinates: { lat: 35.7767, lng: -5.7922 },
    features: ['Terrasse plein ciel', 'Vue mer panoramique', 'Ascenseur direct', 'Garage fermé 2 places', 'Climatisation réversible', 'Suite parentale', 'Domotique', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-tanger-a205',
    isDemo: true,
    createdAt: '2026-02-17T09:30:00Z',
  },
  {
    id: 'ovvi-v107',
    reference: 'OVVI-V107',
    title: {
      fr: '[DEMO] Location Villa de Maître avec Piscine & Jardin Arboré - Souissi Rabat',
      en: '[DEMO] Luxury Master Villa with Pool & Landscaped Garden for Rent - Souissi Rabat',
    },
    description: {
      fr: "Prestigieuse villa contemporaine disponible à la location longue durée dans le quartier très recherché de Souissi à Rabat. Érigée sur 900 m² de terrain paysager, elle propose de superbes réceptions avec cheminée, 4 suites avec dressings et salles de bains privatives, une cuisine professionnelle, un espace bien-être et des hébergements pour le personnel. Idéale pour diplomates, cadres de multinationales et résidences consulaires.",
      en: "Prestigious contemporary villa available for long-term luxury lease in Rabat's elite Souissi quarter. Set on 900 m² of landscaped grounds, it features magnificent reception salons with fireplace, 4 suites with private walk-in wardrobes and baths, professional kitchen, wellness area, and independent staff quarters. Ideal for diplomatic missions, international executives, and ambassadorial residences.",
    },
    transaction: 'rent',
    type: 'villa',
    price: 45000,
    pricePeriod: 'month',
    surface: 550,
    landArea: 900,
    bedrooms: 4,
    bathrooms: 5,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Souissi',
    city: 'Rabat',
    address: 'Avenue Mohammed VI, Souissi, Rabat',
    coordinates: { lat: 33.9716, lng: -6.8498 },
    features: ['Piscine', 'Jardin arboré', 'Cheminée au bioéthanol', 'Garage fermé 3 places', 'Suite parentale', 'Climatisation gainable', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-rabat-v107',
    isDemo: true,
    createdAt: '2026-02-18T14:00:00Z',
  },
];

export const STARTER_BLOG_POSTS: BlogPost[] = [
  {
    id: 'guide-bouskoura-2026',
    slug: 'sinstaller-a-bouskoura-ville-verte-2026',
    title: {
      fr: "S'installer à Bouskoura Ville Verte en 2026 : guide complet du cadre de vie et de l'immobilier",
      en: "Settling in Bouskoura Ville Verte in 2026: Complete Guide to Living and Real Estate",
    },
    excerpt: {
      fr: "Forêt protégée, parcours de golf, écoles internationales et résidences sécurisées : découvrez pourquoi Bouskoura est devenue l'adresse de référence des familles et cadres de Casablanca.",
      en: "Protected forest, golf courses, top international schools, and gated communities: discover why Bouskoura has become the premier address for families and executives in Casablanca.",
    },
    content: {
      fr: `Située à seulement 15 minutes des centres d'affaires de Casablanca et de Casablanca Finance City (CFC), **Bouskoura Ville Verte** incarne la nouvelle génération des pôles résidentiels éco-conçus au Maroc.

### 1. Un cadre naturel d'exception au cœur de la forêt
La forêt de Bouskoura, véritable poumon vert de plus de 1 000 hectares, offre aux résidents un microclimat privilégié, plusieurs degrés plus frais en été que le centre urbain, ainsi qu'un réseau de sentiers de running et de vélo.

### 2. Des infrastructures éducatives et sportives de premier plan
Le quartier regroupe des établissements scolaires réputés :
* L'École Française internationale de Casablanca (EFI)
* Le Collège et Lycée Louis Massignon
* L'Université Mohammed VI des Sciences de la Santé (UM6SS)
* Des académies de tennis, centres équestres et parcours de golf 18 trous (Tony Jacklin & Bouskoura Golf City).

### 3. Pourquoi investir à Bouskoura en 2026 ?
Le marché immobilier y est solide, soutenu par une demande constante des familles en quête d'espace et de sécurité. Avec l'extension continue des axes routiers et la proximité de l'Aéroport International Mohammed V, la valorisation patrimoniale demeure l'une des plus prometteuses du Grand Casablanca.`,
      en: `Located just 15 minutes from Casablanca's business hubs and Casablanca Finance City (CFC), **Bouskoura Ville Verte** embodies the new generation of eco-planned residential havens in Morocco.

### 1. An exceptional natural environment in the heart of the forest
The Bouskoura forest, an ecological sanctuary of over 1,000 hectares, provides residents with a cooler microclimate in summer, clean air, and miles of cycling and walking trails.

### 2. World-class educational and sports facilities
The district hosts renowned international educational campuses:
* École Française Internationale de Casablanca (EFI)
* Lycée Français International Louis Massignon
* Mohammed VI University of Health Sciences (UM6SS)
* Equestrian clubs, tennis academies, and 18-hole championship golf links.

### 3. Why invest in Bouskoura in 2026?
The real estate market shows steady resilience, bolstered by families seeking privacy, garden spaces, and 24/7 security. Proximity to Casablanca Mohammed V International Airport makes it prime for expats and local leaders alike.`,
    },
    author: 'Oasis Ville Verte Immo Advisory',
    readTime: '6 min',
    category: { fr: 'Guide Immobilier', en: 'Real Estate Guide' },
    publishedAt: '2026-02-10',
    coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    tags: ['Bouskoura', 'Ville Verte', 'Golf', 'Écoles'],
  },
  {
    id: 'guide-achat-terrain-maroc',
    slug: 'etapes-cles-acheter-terrain-titre-maroc',
    title: {
      fr: "Les étapes clés pour acheter un terrain titré au Maroc en toute sécurité",
      en: "Key Steps to Safely Buying Titled Land in Morocco",
    },
    excerpt: {
      fr: "Titre foncier, certificat de propriété, note de renseignements urbanistiques et signature notariée : les conseils indispensables de nos experts pour sécuriser votre investissement foncier.",
      en: "Land title certificate, zoning requirements, registry verification, and notary closing: indispensable advice from our experts to safeguard your land purchase in Morocco.",
    },
    content: {
      fr: `L'acquisition d'un terrain constructible pour y bâtir la villa de ses rêves est l'un des projets patrimoniaux les plus valorisants à Bouskoura. Voici les étapes juridiques et techniques à suivre rigoureusement.

### Étape 1 : Vérifier le Titre Foncier (Conservation Foncière)
Ne jamais s'engager sur un terrain non immatriculé. Exigez un **certificat de propriété récent** délivré par l'Agence Nationale de la Conservation Foncière (ANCFCC) pour confirmer le nom du propriétaire réel et l'absence d'hypothèque ou de saisie.

### Étape 2 : Obtenir la Note de Renseignements Urbanistiques
Délivrée par l'Agence Urbaine de Casablanca, cette note précise le zonage exact :
* Zone villa (généralement R+1)
* Coefficient d'emprise au sol (CES)
* Reculs obligatoires par rapport aux voies et mitoyens.

### Étape 3 : Contrôler la viabilisation effective
Assurez-vous que la parcelle dispose des accès légaux aux réseaux d'eau potable (Lydec), d'électricité moyenne/basse tension et d'assainissement.

### Étape 4 : Passer impérativement par un Notaire
Toute transaction immobilière sérieuse au Maroc se conclut par acte notarié officiel, avec séquestre des fonds sur le compte de la Caisse de Dépôt et de Gestion (CDG).`,
      en: `Acquiring buildable land to construct your dream villa is one of the most rewarding real estate projects in Bouskoura. Here are the rigorous legal and technical steps to follow.

### Step 1: Verify the Official Land Registry Title
Never commit to unregistered land. Request a recent **certificate of ownership** issued by Morocco's Land Registry (ANCFCC) to verify ownership and ensure absence of mortgages or liens.

### Step 2: Obtain the Urban Planning Information Sheet
Issued by the Casablanca Urban Agency, this document specifies exact zoning rules:
* Villa zoning (typically R+1 floor limit)
* Ground coverage ratio (CES)
* Setback distances from roads and neighboring boundaries.

### Step 3: Check Utility Connections
Ensure the parcel has granted easements and direct connections to drinking water, electricity networks, and sewage.

### Step 4: Complete the Purchase Through an Official Notary
In Morocco, authentic title deed transfers must be executed before a licensed Notary, with funds held in escrow through the CDG (Caisse de Dépôt et de Gestion).`,
    },
    author: 'Oasis Ville Verte Immo Juridique',
    readTime: '5 min',
    category: { fr: 'Conseils Juridiques', en: 'Legal Advisory' },
    publishedAt: '2026-02-01',
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    tags: ['Terrain', 'Titre Foncier', 'Notaire', 'Urbanisme'],
  },
  {
    id: 'louer-ou-acheter-casablanca',
    slug: 'louer-ou-acheter-a-casablanca-conseils-investir',
    title: {
      fr: "Louer ou acheter à Casablanca : analyse du marché et conseils pour investir",
      en: "Renting vs Buying in Casablanca: Market Analysis and Investment Advice",
    },
    excerpt: {
      fr: "Rentabilité locative, taux de crédit bancaire, perspectives de plus-value à l'horizon 2030 : notre étude comparative pour faire le meilleur choix selon votre profil.",
      en: "Rental yields, mortgage borrowing rates, and capital appreciation horizons toward 2030: our comparative analysis to make the right financial decision.",
    },
    content: {
      fr: `Faut-il acquérir sa résidence principale ou privilégier la flexibilité de la location tout en investissant dans l'immobilier locatif à Casablanca ?

### 1. La dynamique des prix par quartier
À Casablanca, les quartiers d'affaires tels que **Casablanca Finance City (CFC)**, **Racine** et **Gauthier** affichent des rendements locatifs bruts de 6% à 8% pour les appartements de type 2 ou 3 pièces, prisés des cadres et consultants multinationaux.

À **Bouskoura Ville Verte** et **Dar Bouazza**, l'achat de villas attire des familles recherchant un cadre de vie pérenne avec jardins et piscines, bénéficiant d'une appréciation constante du capital.

### 2. Le contexte des taux d'intérêt au Maroc
Avec des taux de crédit immobilier bancaire compétitifs et des dispositifs attractifs pour les résidents et Marocains Résidant à l'Étranger (MRE), l'effet de levier du crédit reste un outil patrimonial puissant.

### 3. L'impact de la Coupe du Monde 2030
L'accélération des infrastructures (lignes de tramway, busway, modernisation des gares et liaisons aéroportuaires) confère à la région de Casablanca-Bouskoura un potentiel de valorisation de long terme exceptionnel.`,
      en: `Should you purchase your primary residence or prefer the agility of renting while investing in rental properties in Casablanca?

### 1. Pricing and Yield Dynamics by District
In Casablanca, prime corporate hubs such as **Casablanca Finance City (CFC)**, **Racine**, and **Gauthier** generate gross rental yields between 6% and 8% on 1-to-2-bedroom apartments favored by multinational executives.

In **Bouskoura Ville Verte** and **Dar Bouazza**, villa acquisitions appeal to long-term families prioritizing green spaces, private pools, and solid capital gains.

### 2. Mortgage and Financing Environment
With stable mortgage interest rates and favorable financing for both local buyers and Moroccan expatriates (MRE), bank leverage remains a proven wealth-building tool.

### 3. The 2030 World Cup Horizon
The massive influx of transport infrastructure investments (tramways, regional train upgrades, highway bypasses) provides Casablanca and Bouskoura with durable real estate appreciation momentum.`,
    },
    author: 'Oasis Ville Verte Immo Études',
    readTime: '7 min',
    category: { fr: 'Investissement', en: 'Investment' },
    publishedAt: '2026-01-22',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    tags: ['Casablanca', 'Investissement', 'Location', 'CFC'],
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    authorName: 'Karim B. & Salma M.',
    authorRole: { fr: 'Propriétaires de villa à Bouskoura Ville Verte', en: 'Villa Owners in Bouskoura Ville Verte' },
    quote: {
      fr: "Un accompagnement d'une rare élégance. Grâce à l'agence Oasis Ville Verte Immo, nous avons trouvé notre villa dans le domaine du golf en moins de trois semaines. Tout l'audit juridique avec le notaire a été géré avec une transparence absolue.",
      en: "An experience of exceptional professionalism. Thanks to Oasis Ville Verte Immo, we found our dream golf estate within three weeks. The entire legal closing with the notary was handled with absolute transparency.",
    },
    rating: 5,
    neighborhood: 'Bouskoura Ville Verte',
    transactionType: { fr: 'Achat de Villa', en: 'Villa Purchase' },
    date: '2026-01-18',
    isVerified: true,
  },
  {
    id: 'test-2',
    authorName: 'M. Jean-Philippe R.',
    authorRole: { fr: 'Cadre Dirigeant Expatrié - CFC', en: 'Expat Executive - CFC' },
    quote: {
      fr: "En mutation professionnelle à Casablanca, j'avais besoin d'un appartement meublé de haut standing avec vue dégagée. L'équipe m'a sélectionné trois biens d'exception 'off-market' parfaits. Réactivité et disponibilité impeccables.",
      en: "Relocating to Casablanca for business, I needed an exceptional furnished apartment with open vistas. The team curated three perfect off-market options. Remarkable speed and dedication.",
    },
    rating: 5,
    neighborhood: 'Casablanca Finance City',
    transactionType: { fr: 'Location Meublée', en: 'Luxury Rental' },
    date: '2026-02-02',
    isVerified: true,
  },
  {
    id: 'test-3',
    authorName: 'Dr. Tariq E.',
    authorRole: { fr: 'Investisseur Foncier', en: 'Land Investor' },
    quote: {
      fr: "Acheter un terrain titré exige une vigilance technique absolue. L'agence a vérifié le certificat de propriété, le cahier des charges du lotissement et les autorisations d'urbanisme. Une sérénité inestimable.",
      en: "Purchasing titled land demands strict technical diligence. The agency verified registry deeds, subdivision specifications, and zoning permits. Truly priceless peace of mind.",
    },
    rating: 5,
    neighborhood: 'Bouskoura Forêt',
    transactionType: { fr: 'Achat Terrain Titré', en: 'Titled Land Acquisition' },
    date: '2026-01-08',
    isVerified: true,
  },
];

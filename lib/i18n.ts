import { Language } from '@/types/site';

export interface Translations {
  nav: {
    home: string;
    buy: string;
    rent: string;
    land: string;
    neighborhoods: string;
    estimate: string;
    blog: string;
    about: string;
    contact: string;
    admin: string;
    compare: string;
    favourites: string;
    callUs: string;
  };
  hero: {
    tagline: string;
    headline: string;
    subheadline: string;
    searchTabAll: string;
    searchTabBuy: string;
    searchTabRent: string;
    searchTabLand: string;
    typeLabel: string;
    allTypes: string;
    villas: string;
    apartments: string;
    land: string;
    offices: string;
    cityLabel: string;
    allCities: string;
    neighborhoodLabel: string;
    allNeighborhoods: string;
    budgetMaxLabel: string;
    noBudgetLimit: string;
    surfaceMinLabel: string;
    noSurfaceMin: string;
    searchButton: string;
    callNow: string;
    whatsappUs: string;
  };
  stats: {
    portfolioValue: string;
    portfolioValueSub: string;
    exclusiveListings: string;
    exclusiveListingsSub: string;
    yearsExperience: string;
    yearsExperienceSub: string;
    clientSatisfaction: string;
    clientSatisfactionSub: string;
    disclaimer: string;
  };
  sections: {
    latestListingsTitle: string;
    latestListingsSubtitle: string;
    saleExclusivesTitle: string;
    saleExclusivesSubtitle: string;
    rentExclusivesTitle: string;
    rentExclusivesSubtitle: string;
    landBouskouraTitle: string;
    landBouskouraSubtitle: string;
    viewAllListings: string;
    whyChooseTitle: string;
    whyChooseSubtitle: string;
    processTitle: string;
    processSubtitle: string;
    neighborhoodsTitle: string;
    neighborhoodsSubtitle: string;
    discoverNeighborhood: string;
    viewListingsInArea: string;
    mortgageCalcTitle: string;
    mortgageCalcSubtitle: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    readArticle: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  card: {
    forSale: string;
    forRent: string;
    exclusive: string;
    new: string;
    demoTag: string;
    ref: string;
    bedrooms: string;
    bathrooms: string;
    surface: string;
    land: string;
    detailsBtn: string;
    contactBtn: string;
    addToCompare: string;
    removeFromCompare: string;
    saveToFavorites: string;
    saved: string;
  };
  filters: {
    filtersTitle: string;
    resetFilters: string;
    transaction: string;
    allTransactions: string;
    propertyType: string;
    city: string;
    allCities: string;
    neighborhood: string;
    allNeighborhoods: string;
    cityAndArea: string;
    priceRange: string;
    surfaceRange: string;
    bedroomsMin: string;
    bathroomsMin: string;
    amenities: string;
    sort: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortSurfaceDesc: string;
    viewGrid: string;
    viewList: string;
    viewMap: string;
    resultsFound: string;
    noResults: string;
    clearFilters: string;
  };
  detail: {
    backToListings: string;
    reference: string;
    characteristics: string;
    description: string;
    featuresAndAmenities: string;
    locationAndNeighborhood: string;
    virtualTour: string;
    startVirtualTour: string;
    contactAgent: string;
    agentName: string;
    agentRole: string;
    scheduleVisit: string;
    sendWhatsapp: string;
    callDirect: string;
    shareListing: string;
    copiedLink: string;
    printSheet: string;
    similarProperties: string;
    monthlyMortgageEstimate: string;
  };
  mortgage: {
    title: string;
    propertyPrice: string;
    downPayment: string;
    downPaymentPct: string;
    loanDuration: string;
    years: string;
    interestRate: string;
    monthlyPayment: string;
    totalInterest: string;
    totalAmount: string;
    disclaimer: string;
  };
  estimation: {
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    stepPropertyType: string;
    stepSurface: string;
    stepCity: string;
    stepNeighborhood: string;
    stepBedrooms: string;
    stepBathrooms: string;
    stepCondition: string;
    conditionNew: string;
    conditionExcellent: string;
    conditionGood: string;
    conditionRefresh: string;
    stepOwnerName: string;
    stepOwnerPhone: string;
    stepOwnerEmail: string;
    stepComments: string;
    submitEstimation: string;
    successMessage: string;
    previous: string;
    next: string;
  };
  comparator: {
    title: string;
    subtitle: string;
    emptyMessage: string;
    browseProperties: string;
    clearAll: string;
    criteria: string;
    price: string;
    surface: string;
    pricePerM2: string;
    bedrooms: string;
    bathrooms: string;
    neighborhood: string;
    features: string;
    status: string;
  };
  favourites: {
    title: string;
    subtitle: string;
    emptyMessage: string;
    browseProperties: string;
    count: string;
  };
  forms: {
    fullName: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    projectType: string;
    projectBuy: string;
    projectRent: string;
    projectSell: string;
    projectEstimate: string;
    projectOther: string;
    message: string;
    messagePlaceholder: string;
    rgpdConsent: string;
    submit: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
  };
  footer: {
    aboutText: string;
    colNeighborhoods: string;
    colForSale: string;
    colForRent: string;
    colAgency: string;
    colGuide: string;
    colContact: string;
    colHours: string;
    colFollow: string;
    copyright: string;
    legalNotice: string;
    privacyPolicy: string;
    allRightsReserved: string;
    sitemap: string;
  };
  cookie: {
    message: string;
    accept: string;
    decline: string;
    learnMore: string;
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      buy: 'Acheter',
      rent: 'Louer',
      land: 'Terrains',
      neighborhoods: 'Quartiers',
      estimate: 'Estimation',
      blog: 'Guide & Blog',
      about: 'À propos',
      contact: 'Contact',
      admin: 'Espace Agence',
      compare: 'Comparer',
      favourites: 'Favoris',
      callUs: 'Nous appeler',
    },
    hero: {
      tagline: "Siège à Bouskoura · Rayonnement National · Portefeuille Confidentiel",
      headline: "L'Excellence Immobilière au Cœur du Royaume",
      subheadline: "Ancrée à Bouskoura Ville Verte, notre agence orchestre la vente et la location de villas d'architecte, penthouses et parcelles titrées à Casablanca, Bouskoura, Marrakech, Rabat et sur les terroirs les plus prisés du Maroc.",
      searchTabAll: 'Tous les biens',
      searchTabBuy: 'Acheter',
      searchTabRent: 'Louer',
      searchTabLand: 'Terrains',
      typeLabel: 'Type de bien',
      allTypes: 'Tous les types',
      villas: 'Villas',
      apartments: 'Appartements',
      land: 'Terrains',
      offices: 'Bureaux & Commerces',
      cityLabel: 'Ville',
      allCities: 'Toutes les villes (Maroc)',
      neighborhoodLabel: 'Quartier / Secteur',
      allNeighborhoods: 'Tous les quartiers',
      budgetMaxLabel: 'Budget max',
      noBudgetLimit: 'Budget illimité',
      surfaceMinLabel: 'Surface min',
      noSurfaceMin: 'Surface libre',
      searchButton: 'Rechercher',
      callNow: 'Appeler l\'agence',
      whatsappUs: 'WhatsApp Direct',
    },
    stats: {
      portfolioValue: '380M+ MAD',
      portfolioValueSub: 'Valeur du portefeuille en gestion',
      exclusiveListings: '45+',
      exclusiveListingsSub: "Biens en exclusivité & off-market",
      yearsExperience: '14 Ans',
      yearsExperienceSub: "D'expertise immobilière locale",
      clientSatisfaction: '98%',
      clientSatisfactionSub: 'Clients satisfaits et recommandés',
      disclaimer: 'Données indicatives représentatives de l\'activité locale.',
    },
    sections: {
      latestListingsTitle: 'Dernières Opportunités Immobilières',
      latestListingsSubtitle: 'Découvrez notre sélection récente de biens disponibles à la vente et à la location.',
      saleExclusivesTitle: 'Nos Exclusivités à la Vente',
      saleExclusivesSubtitle: 'Des propriétés d\'exception rigoureusement sélectionnées pour leur emplacement et leur raffinement.',
      rentExclusivesTitle: 'Nos Exclusivités à la Location',
      rentExclusivesSubtitle: 'Appartements de prestige et villas meublées pour une installation en toute sérénité.',
      landBouskouraTitle: 'Terrains Titrés à Bouskoura',
      landBouskouraSubtitle: 'Parcelles constructibles vérifiées, viabilisées et prêtes pour votre future villa d\'architecte.',
      viewAllListings: 'Consulter tous les biens',
      whyChooseTitle: 'Pourquoi Choisir Oasis Ville Verte Immo ?',
      whyChooseSubtitle: 'L\'alliance d\'un savoir-faire foncier pointu, d\'une déontologie stricte et d\'une discrétion absolue.',
      processTitle: 'Notre Accompagnement en 4 Étapes',
      processSubtitle: 'Un parcours d\'acquisition fluide, transparent et sécurisé de bout en bout.',
      neighborhoodsTitle: 'Nos Quartiers d\'Expertise',
      neighborhoodsSubtitle: 'De la quiétude de Bouskoura Ville Verte aux quartiers d\'affaires de Casablanca.',
      discoverNeighborhood: 'Explorer le quartier',
      viewListingsInArea: 'Voir les biens disponibles',
      mortgageCalcTitle: 'Simulateur de Crédit Immobilier',
      mortgageCalcSubtitle: 'Calculez instantanément vos mensualités et préparez votre financement en dirhams marocains.',
      testimonialsTitle: 'Témoignages & Avis Clients',
      testimonialsSubtitle: 'Ils ont concrétisé leur projet de vie ou leur investissement avec notre agence.',
      blogTitle: 'Actualités & Guide de l\'Immobilier',
      blogSubtitle: 'Conseils juridiques, urbanisme et tendances du marché immobilier à Bouskoura et Casablanca.',
      readArticle: 'Lire l\'article',
      contactTitle: 'Échangeons sur Votre Projet',
      contactSubtitle: 'Nos conseillers vous accueillent à Crystal Office ou vous répondent en moins de 2 heures.',
    },
    card: {
      forSale: 'À VENDRE',
      forRent: 'À LOUER',
      exclusive: 'EXCLUSIVITÉ',
      new: 'NOUVEAU',
      demoTag: 'DÉMO',
      ref: 'Réf.',
      bedrooms: 'Chambres',
      bathrooms: 'Salles de bain',
      surface: 'Habitable',
      land: 'Terrain',
      detailsBtn: 'Voir le bien',
      contactBtn: 'Prendre contact',
      addToCompare: 'Comparer',
      removeFromCompare: 'Retirer',
      saveToFavorites: 'Favoris',
      saved: 'Enregistré',
    },
    filters: {
      filtersTitle: 'Filtres de Recherche',
      resetFilters: 'Réinitialiser',
      transaction: 'Transaction',
      allTransactions: 'Toutes (Vente & Location)',
      propertyType: 'Type de propriété',
      city: 'Ville',
      allCities: 'Toutes les villes',
      neighborhood: 'Quartier / Secteur',
      allNeighborhoods: 'Tous les quartiers',
      cityAndArea: 'Quartier / Ville',
      priceRange: 'Budget (MAD)',
      surfaceRange: 'Superficie (m²)',
      bedroomsMin: 'Chambres minimum',
      bathroomsMin: 'Salles de bain minimum',
      amenities: 'Équipements & Prestations',
      sort: 'Trier par',
      sortNewest: 'Nouveautés d\'abord',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      sortSurfaceDesc: 'Surface décroissante',
      viewGrid: 'Grille',
      viewList: 'Liste',
      viewMap: 'Carte',
      resultsFound: 'biens trouvés',
      noResults: 'Aucun bien ne correspond à ces critères.',
      clearFilters: 'Effacer les filtres',
    },
    detail: {
      backToListings: 'Retour aux biens',
      reference: 'Référence du bien',
      characteristics: 'Caractéristiques Clés',
      description: 'Description Détaillée',
      featuresAndAmenities: 'Prestations & Équipements',
      locationAndNeighborhood: 'Emplacement & Quartier',
      virtualTour: 'Visite Virtuelle 360°',
      startVirtualTour: 'Lancer la visite immersive',
      contactAgent: 'Contacter notre conseiller dédié',
      agentName: 'Conseiller Oasis Immo',
      agentRole: 'Spécialiste Bouskoura & Grand Casablanca',
      scheduleVisit: 'Demander une visite privée',
      sendWhatsapp: 'Échanger sur WhatsApp',
      callDirect: 'Appeler directement',
      shareListing: 'Partager cette opportunité',
      copiedLink: 'Lien copié dans le presse-papiers !',
      printSheet: 'Imprimer la fiche PDF',
      similarProperties: 'Biens Similaires dans ce Quartier',
      monthlyMortgageEstimate: 'Mensualité estimée',
    },
    mortgage: {
      title: 'Calculatrice de Crédit Immobilier (MAD)',
      propertyPrice: 'Prix d\'acquisition du bien',
      downPayment: 'Apport personnel',
      downPaymentPct: 'Part d\'apport',
      loanDuration: 'Durée de remboursement',
      years: 'ans',
      interestRate: 'Taux d\'intérêt annuel estimé',
      monthlyPayment: 'Mensualité estimée',
      totalInterest: 'Total des intérêts bancaires',
      totalAmount: 'Coût global du crédit',
      disclaimer: 'Simulation à titre indicatif hors assurance emprunteur et frais de notaire.',
    },
    estimation: {
      title: 'Faire Estimer Votre Propriété',
      subtitle: 'Obtenez une évaluation confidentielle et objective de votre appartement, villa ou terrain à Bouskoura.',
      step1Title: '1. Informations sur le bien',
      step2Title: '2. Prestations & État',
      step3Title: '3. Vos coordonnées',
      stepPropertyType: 'Type de propriété',
      stepSurface: 'Superficie habitable (m²)',
      stepCity: 'Ville (Maroc)',
      stepNeighborhood: 'Quartier / Emplacement',
      stepBedrooms: 'Nombre de chambres',
      stepBathrooms: 'Nombre de salles de bain',
      stepCondition: 'État général',
      conditionNew: 'Neuf / Jamais habité',
      conditionExcellent: 'Excellent état',
      conditionGood: 'Bon état général',
      conditionRefresh: 'À rafraîchir',
      stepOwnerName: 'Votre nom complet',
      stepOwnerPhone: 'Numéro de téléphone (+212 ...)',
      stepOwnerEmail: 'Adresse email',
      stepComments: 'Précisions supplémentaires (travaux, vue, etc.)',
      submitEstimation: 'Demander mon estimation confidentielle',
      successMessage: 'Votre demande d\'estimation a été enregistrée avec succès. Notre directeur d\'agence vous contactera sous 24h ouvrées.',
      previous: 'Précédent',
      next: 'Suivant',
    },
    comparator: {
      title: 'Comparateur de Biens',
      subtitle: 'Comparez jusqu\'à 3 propriétés côte à côte pour faire le choix le plus éclairé.',
      emptyMessage: 'Vous n\'avez sélectionné aucun bien à comparer. Cochez "Comparer" sur les fiches de propriétés.',
      browseProperties: 'Découvrir nos biens',
      clearAll: 'Vider le comparateur',
      criteria: 'Critères',
      price: 'Prix',
      surface: 'Surface habitable',
      pricePerM2: 'Prix au m²',
      bedrooms: 'Chambres',
      bathrooms: 'Salles de bain',
      neighborhood: 'Quartier',
      features: 'Prestations',
      status: 'Disponibilité',
    },
    favourites: {
      title: 'Vos Propriétés Favorites',
      subtitle: 'Retrouvez votre sélection personnelle sauvegardée dans votre navigateur.',
      emptyMessage: 'Aucune propriété enregistrée pour le moment. Cliquez sur le cœur pour mémoriser vos coups de cœur.',
      browseProperties: 'Explorer le catalogue',
      count: 'biens enregistrés',
    },
    forms: {
      fullName: 'Nom & Prénom',
      phone: 'Téléphone marocain ou international',
      phonePlaceholder: '+212 6 XX XX XX XX',
      email: 'Adresse Email',
      projectType: 'Nature de votre projet',
      projectBuy: 'Acheter un bien',
      projectRent: 'Louer un bien',
      projectSell: 'Vendre une propriété',
      projectEstimate: 'Faire estimer un bien',
      projectOther: 'Autre demande',
      message: 'Votre message / Vos critères',
      messagePlaceholder: 'Indiquez-nous vos préférences, disponibilités pour visiter ou toute question...',
      rgpdConsent: "J'accepte que l'agence Oasis Ville Verte Immo traite mes coordonnées afin de me recontacter concernant ma recherche immobilière.",
      submit: 'Envoyer ma demande',
      sending: 'Transmission en cours...',
      successTitle: 'Message envoyé avec succès !',
      successMessage: 'Merci pour votre confiance. Notre équipe vous répondra dans les plus brefs délais.',
      errorMessage: 'Veuillez vérifier les informations saisies (numéro de téléphone ou email invalide).',
    },
    footer: {
      aboutText: "Oasis Ville Verte Immo est votre agence de référence à Bouskoura et dans le Grand Casablanca. Nous accompagnons acheteurs, vendeurs, locataires et investisseurs avec rigueur, discrétion et excellence.",
      colNeighborhoods: 'Quartiers Clés',
      colForSale: 'À la Vente',
      colForRent: 'À la Location',
      colAgency: 'L\'Agence',
      colGuide: 'Guide & Conseils',
      colContact: 'Coordonnées',
      colHours: 'Horaires d\'Ouverture',
      colFollow: 'Suivez-Nous',
      copyright: '© 2026 Oasis Ville Verte Immo. Tous droits réservés.',
      legalNotice: 'Mentions Légales',
      privacyPolicy: 'Politique de Confidentialité',
      allRightsReserved: 'Marque déposée. Site d\'agence immobilière de prestige.',
      sitemap: 'Plan du site',
    },
    cookie: {
      message: 'Ce site utilise des cookies techniques nécessaires au bon fonctionnement de vos favoris et de votre navigation.',
      accept: 'Accepter',
      decline: 'Refuser',
      learnMore: 'En savoir plus',
    },
  },
  en: {
    nav: {
      home: 'Home',
      buy: 'Buy',
      rent: 'Rent',
      land: 'Land',
      neighborhoods: 'Areas',
      estimate: 'Valuation',
      blog: 'Guide & Blog',
      about: 'About Us',
      contact: 'Contact',
      admin: 'Agency Portal',
      compare: 'Compare',
      favourites: 'Favorites',
      callUs: 'Call Us',
    },
    hero: {
      tagline: "Bouskoura Headquarters · Nationwide Reach · Private Off-Market Portfolio",
      headline: "Curating Morocco’s Most Prestigious Real Estate",
      subheadline: "Headquartered in Bouskoura Ville Verte, our advisory guides discerning acquisitions across Casablanca, Marrakech, Rabat, Tangier, and the Kingdom’s most coveted destinations.",
      searchTabAll: 'All Listings',
      searchTabBuy: 'Buy',
      searchTabRent: 'Rent',
      searchTabLand: 'Land',
      typeLabel: 'Property Type',
      allTypes: 'All Types',
      villas: 'Villas',
      apartments: 'Apartments',
      land: 'Land Plots',
      offices: 'Offices & Commercial',
      cityLabel: 'City',
      allCities: 'All Cities (Morocco)',
      neighborhoodLabel: 'District / Sector',
      allNeighborhoods: 'All Districts',
      budgetMaxLabel: 'Max Budget',
      noBudgetLimit: 'No Limit',
      surfaceMinLabel: 'Min Surface',
      noSurfaceMin: 'Any Surface',
      searchButton: 'Search Properties',
      callNow: 'Call the Agency',
      whatsappUs: 'Direct WhatsApp',
    },
    stats: {
      portfolioValue: '380M+ MAD',
      portfolioValueSub: 'Managed portfolio valuation',
      exclusiveListings: '45+',
      exclusiveListingsSub: 'Exclusive & off-market listings',
      yearsExperience: '14 Years',
      yearsExperienceSub: 'Of local market authority',
      clientSatisfaction: '98%',
      clientSatisfactionSub: 'Satisfied and returning clients',
      disclaimer: 'Indicative figures representative of local transactions.',
    },
    sections: {
      latestListingsTitle: 'Latest Property Opportunities',
      latestListingsSubtitle: 'Explore our latest selection of verified properties available for sale and rent.',
      saleExclusivesTitle: 'Exclusive Sales Collection',
      saleExclusivesSubtitle: 'Exceptional properties rigorously vetted for prime location and architectural distinction.',
      rentExclusivesTitle: 'Exclusive Rentals Collection',
      rentExclusivesSubtitle: 'High-standing apartments and fully furnished villas for effortless relocation.',
      landBouskouraTitle: 'Titled Land in Bouskoura',
      landBouskouraSubtitle: 'Vetted, serviced land plots ready for your future architect-designed custom villa.',
      viewAllListings: 'View all listings',
      whyChooseTitle: 'Why Choose Oasis Ville Verte Immo?',
      whyChooseSubtitle: 'A rare fusion of deep land tenure knowledge, strict ethics, and absolute discretion.',
      processTitle: 'Our 4-Step Client Journey',
      processSubtitle: 'A smooth, transparent, and completely legally secured acquisition process.',
      neighborhoodsTitle: 'Our Areas of Expertise',
      neighborhoodsSubtitle: 'From the green calm of Bouskoura Ville Verte to the financial hubs of Casablanca.',
      discoverNeighborhood: 'Explore area',
      viewListingsInArea: 'View available listings',
      mortgageCalcTitle: 'Mortgage Calculator',
      mortgageCalcSubtitle: 'Instantly compute your monthly installments and simulate loan financing in MAD.',
      testimonialsTitle: 'Client Testimonials',
      testimonialsSubtitle: 'Discover how we helped homeowners and investors realize their projects.',
      blogTitle: 'Real Estate Insights & News',
      blogSubtitle: 'Legal guidance, urban planning updates, and investment trends across Casablanca and Bouskoura.',
      readArticle: 'Read article',
      contactTitle: 'Let’s Discuss Your Real Estate Goals',
      contactSubtitle: 'Our advisors welcome you at Crystal Office or respond within two business hours.',
    },
    card: {
      forSale: 'FOR SALE',
      forRent: 'FOR RENT',
      exclusive: 'EXCLUSIVE',
      new: 'NEW',
      demoTag: 'DEMO',
      ref: 'Ref.',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      surface: 'Living Area',
      land: 'Land Area',
      detailsBtn: 'View Property',
      contactBtn: 'Inquire Now',
      addToCompare: 'Compare',
      removeFromCompare: 'Remove',
      saveToFavorites: 'Favorite',
      saved: 'Saved',
    },
    filters: {
      filtersTitle: 'Search Filters',
      resetFilters: 'Reset',
      transaction: 'Transaction',
      allTransactions: 'All (Sale & Rent)',
      propertyType: 'Property Type',
      city: 'City',
      allCities: 'All Moroccan Cities',
      neighborhood: 'District / Sector',
      allNeighborhoods: 'All Districts',
      cityAndArea: 'Area / City',
      priceRange: 'Budget (MAD)',
      surfaceRange: 'Surface (m²)',
      bedroomsMin: 'Min Bedrooms',
      bathroomsMin: 'Min Bathrooms',
      amenities: 'Amenities & Features',
      sort: 'Sort by',
      sortNewest: 'Newest First',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortSurfaceDesc: 'Surface: High to Low',
      viewGrid: 'Grid',
      viewList: 'List',
      viewMap: 'Map',
      resultsFound: 'properties found',
      noResults: 'No properties matched your criteria.',
      clearFilters: 'Clear filters',
    },
    detail: {
      backToListings: 'Back to listings',
      reference: 'Property Reference',
      characteristics: 'Key Specifications',
      description: 'Detailed Description',
      featuresAndAmenities: 'Features & Amenities',
      locationAndNeighborhood: 'Location & Area',
      virtualTour: '360° Virtual Tour',
      startVirtualTour: 'Launch virtual walkthrough',
      contactAgent: 'Contact Dedicated Advisor',
      agentName: 'Oasis Immo Consultant',
      agentRole: 'Bouskoura & Casablanca Specialist',
      scheduleVisit: 'Schedule Private Viewing',
      sendWhatsapp: 'Chat on WhatsApp',
      callDirect: 'Direct Phone Call',
      shareListing: 'Share this Opportunity',
      copiedLink: 'Link copied to clipboard!',
      printSheet: 'Print PDF Brochure',
      similarProperties: 'Similar Properties in this Area',
      monthlyMortgageEstimate: 'Estimated monthly loan',
    },
    mortgage: {
      title: 'Mortgage Loan Calculator (MAD)',
      propertyPrice: 'Property Purchase Price',
      downPayment: 'Cash Down Payment',
      downPaymentPct: 'Down payment ratio',
      loanDuration: 'Repayment Duration',
      years: 'years',
      interestRate: 'Estimated Annual Interest Rate',
      monthlyPayment: 'Estimated Monthly Payment',
      totalInterest: 'Total Bank Interest',
      totalAmount: 'Total Loan Cost',
      disclaimer: 'Illustrative simulation excluding borrower insurance and notary duties.',
    },
    estimation: {
      title: 'Request a Property Valuation',
      subtitle: 'Obtain an objective, confidential valuation of your apartment, villa, or land in Bouskoura.',
      step1Title: '1. Property Details',
      step2Title: '2. Condition & Features',
      step3Title: '3. Contact Information',
      stepPropertyType: 'Property Type',
      stepSurface: 'Living Area (m²)',
      stepCity: 'City (Morocco)',
      stepNeighborhood: 'Area / Location',
      stepBedrooms: 'Number of Bedrooms',
      stepBathrooms: 'Number of Bathrooms',
      stepCondition: 'Overall Condition',
      conditionNew: 'Brand New / Never Inhabited',
      conditionExcellent: 'Excellent Condition',
      conditionGood: 'Good Condition',
      conditionRefresh: 'Needs Cosmetic Refresh',
      stepOwnerName: 'Your Full Name',
      stepOwnerPhone: 'Phone Number (+212 ...)',
      stepOwnerEmail: 'Email Address',
      stepComments: 'Additional Details (renovations, orientation, etc.)',
      submitEstimation: 'Request Confidential Valuation',
      successMessage: 'Your valuation request has been submitted successfully. Our managing director will reach out within 24 business hours.',
      previous: 'Previous',
      next: 'Next',
    },
    comparator: {
      title: 'Property Comparator',
      subtitle: 'Compare up to 3 listings side-by-side to make the most confident decision.',
      emptyMessage: 'You have not added any properties to compare. Check "Compare" on listing cards.',
      browseProperties: 'Browse Properties',
      clearAll: 'Clear Comparator',
      criteria: 'Criteria',
      price: 'Price',
      surface: 'Living Area',
      pricePerM2: 'Price per m²',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      neighborhood: 'Neighborhood',
      features: 'Features',
      status: 'Status',
    },
    favourites: {
      title: 'Your Saved Properties',
      subtitle: 'Review your personalized bookmark collection saved in your browser.',
      emptyMessage: 'No properties saved yet. Click the heart icon on any listing to save it.',
      browseProperties: 'Explore All Listings',
      count: 'saved properties',
    },
    forms: {
      fullName: 'Full Name',
      phone: 'Moroccan or International Phone',
      phonePlaceholder: '+212 6 XX XX XX XX',
      email: 'Email Address',
      projectType: 'Project Nature',
      projectBuy: 'Buy a property',
      projectRent: 'Rent a property',
      projectSell: 'Sell my property',
      projectEstimate: 'Request property valuation',
      projectOther: 'Other inquiry',
      message: 'Your Message / Requirements',
      messagePlaceholder: 'Tell us about your budget, preferred areas, viewing availability...',
      rgpdConsent: 'I agree that Oasis Ville Verte Immo may process my contact details to follow up regarding my real estate inquiry.',
      submit: 'Send My Inquiry',
      sending: 'Submitting...',
      successTitle: 'Inquiry Successfully Sent!',
      successMessage: 'Thank you for contacting us. Our senior advisory team will reach out promptly.',
      errorMessage: 'Please verify the form inputs (invalid phone format or email address).',
    },
    footer: {
      aboutText: 'Oasis Ville Verte Immo is your trusted real estate authority in Bouskoura and Greater Casablanca. We advise buyers, sellers, tenants, and investors with integrity, discretion, and market excellence.',
      colNeighborhoods: 'Key Areas',
      colForSale: 'Properties for Sale',
      colForRent: 'Properties for Rent',
      colAgency: 'The Agency',
      colGuide: 'Guides & Insights',
      colContact: 'Contact Info',
      colHours: 'Office Hours',
      colFollow: 'Follow Us',
      copyright: '© 2026 Oasis Ville Verte Immo. All rights reserved.',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      allRightsReserved: 'Registered trademark. Luxury real estate agency.',
      sitemap: 'Sitemap',
    },
    cookie: {
      message: 'This site uses functional technical cookies required for your saved favorites and browsing preferences.',
      accept: 'Accept',
      decline: 'Decline',
      learnMore: 'Learn More',
    },
  },
};

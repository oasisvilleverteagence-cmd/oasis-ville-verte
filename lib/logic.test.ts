import test from 'node:test';
import assert from 'node:assert/strict';
import { validateMoroccanPhone, validateEmail } from './validation';
import { formatMAD, formatSurface } from './formatters';
import { calculateMortgage } from './mortgage';
import { filterProperties } from './filterLogic';
import { Property } from '@/types/property';

test('Moroccan phone validation tests', () => {
  // Mobile with +212
  const mobile1 = validateMoroccanPhone('+212 6 61 30 72 00');
  assert.equal(mobile1.isValid, true);
  assert.equal(mobile1.normalized, '+212661307200');

  // Mobile with local 06
  const mobile2 = validateMoroccanPhone('06 61 44 23 47');
  assert.equal(mobile2.isValid, true);
  assert.equal(mobile2.normalized, '+212661442347');

  // Fixed line Casablanca/Bouskoura (+212 5...)
  const fixed = validateMoroccanPhone('+212 5 21 31 66 29');
  assert.equal(fixed.isValid, true);
  assert.equal(fixed.normalized, '+212521316629');

  // Local fixed line (05...)
  const fixedLocal = validateMoroccanPhone('0521316629');
  assert.equal(fixedLocal.isValid, true);
  assert.equal(fixedLocal.normalized, '+212521316629');

  // Invalid numbers
  assert.equal(validateMoroccanPhone('12345').isValid, false);
  assert.equal(validateMoroccanPhone('+33 6 12 34 56 78').isValid, false);
  assert.equal(validateMoroccanPhone('').isValid, false);
});

test('Email validation tests', () => {
  assert.equal(validateEmail('contact@oasisvilleverteimmo.ma'), true);
  assert.equal(validateEmail('client.bouskoura@gmail.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail(''), false);
});

test('MAD currency formatting tests', () => {
  // French locale (spaces)
  assert.equal(formatMAD(2450000, 'fr'), '2 450 000 MAD');
  assert.equal(formatMAD(18000, 'fr', { isRent: true }), '18 000 MAD / mois');

  // English locale (commas)
  assert.equal(formatMAD(2450000, 'en'), '2,450,000 MAD');
  assert.equal(formatMAD(18000, 'en', { isRent: true }), '18,000 MAD / month');

  // Surface formatting
  assert.equal(formatSurface(250, 'fr'), '250 m²');
});

test('Mortgage calculation tests', () => {
  const result = calculateMortgage({
    propertyPrice: 3000000, // 3M MAD
    downPayment: 600000,    // 20% down
    durationYears: 20,
    annualInterestRate: 4.5,
  });

  assert.equal(result.principalAmount, 2400000);
  assert.equal(result.downPaymentPercent, 20);
  assert.ok(result.monthlyPayment > 14000 && result.monthlyPayment < 16000);
  assert.ok(result.totalPaid > result.principalAmount);
  assert.ok(result.totalInterest > 0);
});

test('Property filtering tests', () => {
  const sampleProperties: Property[] = [
    {
      id: '1',
      reference: 'OVVI-V101',
      title: { fr: 'Villa Contemporaine Bouskoura', en: 'Contemporary Villa Bouskoura' },
      description: { fr: 'Superbe villa avec piscine', en: 'Stunning villa with pool' },
      transaction: 'sale',
      type: 'villa',
      price: 5500000,
      surface: 420,
      bedrooms: 4,
      bathrooms: 4,
      neighborhood: 'Bouskoura Ville Verte',
      city: 'Bouskoura',
      features: ['piscine', 'jardin', 'garage'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-01T10:00:00Z',
    },
    {
      id: '2',
      reference: 'OVVI-A202',
      title: { fr: 'Appartement Haut Standing CFC', en: 'High Standing Apartment CFC' },
      description: { fr: 'Vue dégagée et terrasse', en: 'Open view and terrace' },
      transaction: 'rent',
      type: 'apartment',
      price: 16000,
      surface: 110,
      bedrooms: 2,
      bathrooms: 2,
      neighborhood: 'Casablanca Finance City',
      city: 'Casablanca',
      features: ['ascenseur', 'parking', 'terrasse'],
      photos: [],
      isExclusive: false,
      isFeatured: false,
      isNew: false,
      status: 'available',
      createdAt: '2026-01-15T10:00:00Z',
    },
    {
      id: '3',
      reference: 'OVVI-T303',
      title: { fr: 'Terrain Titré Bouskoura', en: 'Titled Land Bouskoura' },
      description: { fr: 'Terrain constructible viabilisé', en: 'Serviced buildable land' },
      transaction: 'sale',
      type: 'land',
      price: 2800000,
      surface: 600,
      bedrooms: 0,
      bathrooms: 0,
      neighborhood: 'Bouskoura',
      city: 'Bouskoura',
      features: ['titré', 'viabilisé'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-10T10:00:00Z',
    },
  ];

  // Filter by transaction
  const sales = filterProperties(sampleProperties, { transaction: 'sale' });
  assert.equal(sales.length, 2);

  // Filter by type
  const villas = filterProperties(sampleProperties, { type: 'villa' });
  assert.equal(villas.length, 1);
  assert.equal(villas[0].reference, 'OVVI-V101');

  // Filter by neighborhood
  const bouskouraProps = filterProperties(sampleProperties, { neighborhood: 'Bouskoura' });
  assert.equal(bouskouraProps.length, 2);

  // Filter by features
  const withPool = filterProperties(sampleProperties, { features: ['piscine'] });
  assert.equal(withPool.length, 1);
  assert.equal(withPool[0].reference, 'OVVI-V101');

  // Search by reference or keyword
  const searchRef = filterProperties(sampleProperties, { searchQuery: 'CFC' });
  assert.equal(searchRef.length, 1);
  assert.equal(searchRef[0].reference, 'OVVI-A202');

  // Filter by City across Morocco
  const sampleMoroccoProperties: Property[] = [
    ...sampleProperties,
    {
      id: '4',
      reference: 'OVVI-V106',
      title: { fr: 'Palais Arabe Marrakech', en: 'Arab Palace Marrakech' },
      description: { fr: 'Palmeraie', en: 'Palmgrove' },
      transaction: 'sale',
      type: 'villa',
      price: 12800000,
      surface: 680,
      bedrooms: 6,
      bathrooms: 6,
      neighborhood: 'Palmeraie',
      city: 'Marrakech',
      features: ['piscine'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-15T10:00:00Z',
    },
    {
      id: '5',
      reference: 'OVVI-A205',
      title: { fr: 'Penthouse Vue Mer Tanger', en: 'Sea View Penthouse Tangier' },
      description: { fr: 'Malabata', en: 'Malabata' },
      transaction: 'sale',
      type: 'apartment',
      price: 4800000,
      surface: 220,
      bedrooms: 3,
      bathrooms: 3,
      neighborhood: 'Malabata',
      city: 'Tanger',
      features: ['terrasse'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-16T10:00:00Z',
    },
  ];

  const marrakechProps = filterProperties(sampleMoroccoProperties, { city: 'Marrakech' });
  assert.equal(marrakechProps.length, 1);
  assert.equal(marrakechProps[0].reference, 'OVVI-V106');

  const tangerProps = filterProperties(sampleMoroccoProperties, { city: 'Tanger', neighborhood: 'Malabata' });
  assert.equal(tangerProps.length, 1);
  assert.equal(tangerProps[0].reference, 'OVVI-A205');

  const casaProps = filterProperties(sampleMoroccoProperties, { city: 'Casablanca' });
  assert.equal(casaProps.length, 1);
  assert.equal(casaProps[0].city, 'Casablanca');
});

test('Modular Auth Service tests', async () => {
  const { authService, LOCAL_DEV_AUTH_KEY } = await import('./auth/authService');

  // Successful login with the non-secret local dev key
  const successResult = await authService.login(LOCAL_DEV_AUTH_KEY);
  assert.equal(successResult.success, true);
  assert.ok(successResult.user);
  assert.equal(successResult.user?.role, 'superadmin');

  // Failed login with invalid key
  const failResult = await authService.login('wrong-pass-1234');
  assert.equal(failResult.success, false);
  assert.ok(failResult.error);
});

test('Decoupled Data Repository tests', async () => {
  const { dataRepository } = await import('./services/dataRepository');

  // Fetch all initial properties
  const properties = await dataRepository.getAll();
  assert.ok(Array.isArray(properties));
  assert.ok(properties.length >= 10);

  // Lookup by reference
  const prop = await dataRepository.getByReference('OVVI-V101');
  assert.ok(prop);
  assert.equal(prop?.reference, 'OVVI-V101');

  // Lookup non-existent reference
  const nonExistent = await dataRepository.getByReference('NON-EXISTENT-999');
  assert.equal(nonExistent, null);
});

test('Smart Property Reference Logic tests', async () => {
  const {
    parseReference,
    generateSmartReference,
    adaptReferenceToType,
    isReferenceDuplicate,
    isValidReference,
  } = await import('./references');

  // 1. Parsing references
  const parsedVilla = parseReference('OVVI-V117');
  assert.deepEqual(parsedVilla, { prefix: 'OVVI', typeCode: 'V', number: 117 });

  const parsedApt = parseReference('OVVI-A201');
  assert.deepEqual(parsedApt, { prefix: 'OVVI', typeCode: 'A', number: 201 });

  const parsedLand = parseReference('OVVI-T305');
  assert.deepEqual(parsedLand, { prefix: 'OVVI', typeCode: 'T', number: 305 });

  const parsedOffice = parseReference('OVVI-B410');
  assert.deepEqual(parsedOffice, { prefix: 'OVVI', typeCode: 'B', number: 410 });

  assert.equal(parseReference('INVALID-REF'), null);

  // 2. Default starting references when no properties exist
  assert.equal(generateSmartReference('villa', []), 'OVVI-V101');
  assert.equal(generateSmartReference('apartment', []), 'OVVI-A201');
  assert.equal(generateSmartReference('land', []), 'OVVI-T301');
  assert.equal(generateSmartReference('office', []), 'OVVI-B401');
  assert.equal(generateSmartReference('commercial', []), 'OVVI-C501');

  // 3. Smart incrementation based on existing highest number
  const existingPool = [
    { id: '1', reference: 'OVVI-V101', type: 'villa' },
    { id: '2', reference: 'OVVI-V117', type: 'villa' }, // Highest is 117
    { id: '3', reference: 'OVVI-V105', type: 'villa' },
    { id: '4', reference: 'OVVI-A201', type: 'apartment' },
  ];

  // Next villa must be OVVI-V118
  assert.equal(generateSmartReference('villa', existingPool), 'OVVI-V118');

  // Next apartment must be OVVI-A202
  assert.equal(generateSmartReference('apartment', existingPool), 'OVVI-A202');

  // Next land starts at OVVI-T301
  assert.equal(generateSmartReference('land', existingPool), 'OVVI-T301');

  // 4. Adapt reference when switching type
  const adapted = adaptReferenceToType('OVVI-V117', 'apartment', existingPool);
  assert.equal(adapted, 'OVVI-A117');

  // 5. Duplicate detection
  assert.equal(isReferenceDuplicate('OVVI-V117', 'different-id', existingPool), true);
  assert.equal(isReferenceDuplicate('OVVI-V117', '2', existingPool), false); // Same property editing itself
  assert.equal(isReferenceDuplicate('OVVI-V999', undefined, existingPool), false);

  // 6. Validation
  assert.equal(isValidReference('OVVI-V117'), true);
  assert.equal(isValidReference('OVVI-A201'), true);
  assert.equal(isValidReference('RANDOM-123'), false);
});


test('ImageKit CDN URL transformation tests', async () => {
  const { getImageThumbUrl, getImageFullUrl, isImageKitCdnUrl } = await import('./imageUtils');

  const ikUrl = 'https://ik.imagekit.io/oasisdemo/oasis-ville-verte/properties/OVVI-V101/photo.webp';
  assert.equal(isImageKitCdnUrl(ikUrl), true);
  assert.equal(
    getImageThumbUrl(ikUrl, 600),
    'https://ik.imagekit.io/oasisdemo/oasis-ville-verte/properties/OVVI-V101/photo.webp?tr=w-600,f-auto,q-80'
  );
  assert.equal(
    getImageFullUrl(ikUrl, 1600),
    'https://ik.imagekit.io/oasisdemo/oasis-ville-verte/properties/OVVI-V101/photo.webp?tr=w-1600,f-auto,q-85'
  );

  // External / Unsplash / data URLs remain untouched
  const unsplash = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80';
  assert.equal(isImageKitCdnUrl(unsplash), false);
  assert.equal(getImageThumbUrl(unsplash, 600), unsplash);

  const dataUrl = 'data:image/webp;base64,UklGRh4AAABXRUJQ';
  assert.equal(getImageThumbUrl(dataUrl, 600), dataUrl);
});

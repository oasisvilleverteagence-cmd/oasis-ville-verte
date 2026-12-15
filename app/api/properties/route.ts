import { NextRequest, NextResponse } from 'next/server';
import { and, asc, desc, eq, gte, ilike, lte, or, sql, SQL } from 'drizzle-orm';
import { db } from '@/lib/db';
import { propertiesTable } from '@/lib/db/schema';
import { mapRowToProperty } from '@/lib/db/mappers';
import { requireAdminSession } from '@/lib/auth/session';
import type { Property } from '@/types/property';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city');
    const transaction = searchParams.get('transaction');
    const type = searchParams.get('type');
    const neighborhood = searchParams.get('neighborhood');
    const maxPrice = searchParams.get('maxPrice');
    const minPrice = searchParams.get('minPrice');
    const minSurface = searchParams.get('minSurface');
    const bedrooms = searchParams.get('bedrooms');
    const search = searchParams.get('search') || searchParams.get('q');
    const sortBy = searchParams.get('sort') || 'newest';
    const limitParam = Number(searchParams.get('limit') || '0');
    const pageParam = Math.max(1, Number(searchParams.get('page') || '1'));

    const conditions: SQL[] = [];

    if (city && city !== 'all') {
      conditions.push(ilike(propertiesTable.city, city.trim()));
    }
    if (transaction && transaction !== 'all') {
      conditions.push(eq(propertiesTable.transaction, transaction as Property['transaction']));
    }
    if (type && type !== 'all') {
      conditions.push(eq(propertiesTable.type, type as Property['type']));
    }
    if (neighborhood && neighborhood !== 'all') {
      conditions.push(ilike(propertiesTable.neighborhood, `%${neighborhood.trim()}%`));
    }
    if (minPrice && Number(minPrice) > 0) {
      conditions.push(gte(propertiesTable.price, Number(minPrice)));
    }
    if (maxPrice && Number(maxPrice) > 0) {
      conditions.push(lte(propertiesTable.price, Number(maxPrice)));
    }
    if (minSurface && Number(minSurface) > 0) {
      conditions.push(gte(propertiesTable.surface, Number(minSurface)));
    }
    if (bedrooms && bedrooms !== 'all' && Number(bedrooms) > 0) {
      conditions.push(gte(propertiesTable.bedrooms, Number(bedrooms)));
    }
    if (search && search.trim().length > 0) {
      const pattern = `%${search.trim()}%`;
      const searchCond = or(
        ilike(propertiesTable.reference, pattern),
        ilike(propertiesTable.neighborhood, pattern),
        ilike(propertiesTable.city, pattern),
        sql`${propertiesTable.title}->>'fr' ILIKE ${pattern}`,
        sql`${propertiesTable.title}->>'en' ILIKE ${pattern}`
      );
      if (searchCond) conditions.push(searchCond);
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const orderClause =
      sortBy === 'price_asc'
        ? asc(propertiesTable.price)
        : sortBy === 'price_desc'
          ? desc(propertiesTable.price)
          : sortBy === 'surface_desc'
            ? desc(propertiesTable.surface)
            : desc(propertiesTable.createdAt);

    let query = db
      .select()
      .from(propertiesTable)
      .where(whereClause)
      .orderBy(orderClause)
      .$dynamic();

    if (limitParam > 0 && !Number.isNaN(limitParam)) {
      const safeLimit = Math.min(100, limitParam);
      const offset = (pageParam - 1) * safeLimit;
      query = query.limit(safeLimit).offset(offset);
    }

    const rows = await query;
    const properties = rows.map(mapRowToProperty);

    return NextResponse.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error('GET /api/properties error:', error);
    return NextResponse.json(
      { success: false, error: 'Impossible de récupérer les biens depuis la base de données.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminSession();
  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const body = (await req.json()) as Partial<Property>;

    if (!body.reference || !body.title?.fr || !body.city || !body.neighborhood) {
      return NextResponse.json(
        {
          success: false,
          error: 'Champs obligatoires manquants (référence, titre FR, ville, quartier).',
        },
        { status: 400 }
      );
    }

    const normalizedRef = body.reference.trim().toUpperCase();

    // Check duplicate reference
    const existingRef = await db
      .select({ id: propertiesTable.id })
      .from(propertiesTable)
      .where(eq(propertiesTable.reference, normalizedRef))
      .limit(1);

    if (existingRef.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `La référence ${normalizedRef} existe déjà pour un autre bien.`,
        },
        { status: 409 }
      );
    }

    const newId = body.id || `ovvi-${Date.now()}`;
    const [inserted] = await db
      .insert(propertiesTable)
      .values({
        id: newId,
        reference: normalizedRef,
        title: {
          fr: body.title.fr.trim(),
          en: (body.title.en || body.title.fr).trim(),
        },
        description: {
          fr: body.description?.fr || '',
          en: body.description?.en || body.description?.fr || '',
        },
        transaction: body.transaction || 'sale',
        type: body.type || 'villa',
        price: Number(body.price) || 0,
        pricePeriod:
          body.transaction === 'rent' ? body.pricePeriod || 'month' : body.pricePeriod ?? null,
        surface: Number(body.surface) || 0,
        landArea: body.landArea ? Number(body.landArea) : null,
        bedrooms: Number(body.bedrooms) || 0,
        bathrooms: Number(body.bathrooms) || 0,
        floors: body.floors ? Number(body.floors) : null,
        yearBuilt: body.yearBuilt ? Number(body.yearBuilt) : null,
        neighborhood: body.neighborhood.trim(),
        city: body.city.trim(),
        address: body.address || null,
        coordinates: body.coordinates ?? null,
        features: Array.isArray(body.features) ? body.features : [],
        photos: Array.isArray(body.photos) ? body.photos : [],
        isExclusive: Boolean(body.isExclusive),
        isFeatured: Boolean(body.isFeatured),
        isNew: Boolean(body.isNew),
        status: body.status || 'available',
        virtualTourUrl: body.virtualTourUrl || null,
        isDemo: Boolean(body.isDemo),
        createdAt: body.createdAt ? new Date(body.createdAt) : new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        property: mapRowToProperty(inserted),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/properties error:', error);
    return NextResponse.json(
      { success: false, error: "Erreur lors de l'enregistrement de la propriété." },
      { status: 500 }
    );
  }
}
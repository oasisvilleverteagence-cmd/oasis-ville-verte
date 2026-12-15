import { NextRequest, NextResponse } from 'next/server';
import { desc } from 'drizzle-orm';
import { db } from '@/lib/db';
import {
  contactMessagesTable,
  estimationRequestsTable,
  propertyInquiriesTable,
} from '@/lib/db/schema';
import {
  mapRowToContactMessage,
  mapRowToEstimationRequest,
  mapRowToPropertyInquiry,
} from '@/lib/db/mappers';
import { requireAdminSession } from '@/lib/auth/session';
import { sanitizeText, validateEmail } from '@/lib/validation';

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const [contactRows, estimationRows, inquiryRows] = await Promise.all([
      db
        .select()
        .from(contactMessagesTable)
        .orderBy(desc(contactMessagesTable.createdAt)),
      db
        .select()
        .from(estimationRequestsTable)
        .orderBy(desc(estimationRequestsTable.createdAt)),
      db
        .select()
        .from(propertyInquiriesTable)
        .orderBy(desc(propertyInquiriesTable.createdAt)),
    ]);

    return NextResponse.json({
      success: true,
      contactMessages: contactRows.map(mapRowToContactMessage),
      estimationRequests: estimationRows.map(mapRowToEstimationRequest),
      propertyInquiries: inquiryRows.map(mapRowToPropertyInquiry),
    });
  } catch (error) {
    console.error('GET /api/leads error:', error);
    return NextResponse.json(
      { success: false, error: 'Impossible de charger les prospects.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const inferredType: 'contact' | 'estimation' | 'inquiry' =
      body.leadType ||
      (body.ownerName
        ? 'estimation'
        : body.propertyId && body.propertyReference
          ? 'inquiry'
          : 'contact');

    if (inferredType === 'estimation') {
      if (!body.ownerName || !body.ownerPhone || !validateEmail(body.ownerEmail)) {
        return NextResponse.json(
          { success: false, error: 'Nom, téléphone et email valide requis.' },
          { status: 400 }
        );
      }

      const [inserted] = await db
        .insert(estimationRequestsTable)
        .values({
          id: `est-${Date.now()}`,
          propertyType: body.propertyType || 'villa',
          transaction: body.transaction || 'sale',
          surface: Number(body.surface) || 0,
          landArea: body.landArea ? Number(body.landArea) : null,
          city: sanitizeText(body.city || 'Bouskoura'),
          neighborhood: sanitizeText(body.neighborhood || 'Bouskoura Ville Verte'),
          bedrooms: Number(body.bedrooms) || 0,
          bathrooms: Number(body.bathrooms) || 0,
          condition: body.condition || 'excellent',
          features: Array.isArray(body.features) ? body.features : [],
          ownerName: sanitizeText(body.ownerName),
          ownerPhone: sanitizeText(body.ownerPhone),
          ownerEmail: sanitizeText(body.ownerEmail),
          preferredContactTime: body.preferredContactTime
            ? sanitizeText(body.preferredContactTime)
            : null,
          comments: body.comments ? sanitizeText(body.comments) : null,
          status: 'pending',
        })
        .returning();

      return NextResponse.json(
        {
          success: true,
          leadType: 'estimation',
          lead: mapRowToEstimationRequest(inserted),
        },
        { status: 201 }
      );
    }

    if (inferredType === 'inquiry') {
      if (!body.name || !body.phone || !validateEmail(body.email)) {
        return NextResponse.json(
          { success: false, error: 'Nom, téléphone et email valide requis.' },
          { status: 400 }
        );
      }

      const [inserted] = await db
        .insert(propertyInquiriesTable)
        .values({
          id: `inq-${Date.now()}`,
          propertyId: sanitizeText(body.propertyId || ''),
          propertyReference: sanitizeText(body.propertyReference || ''),
          propertyTitle: sanitizeText(body.propertyTitle || ''),
          name: sanitizeText(body.name),
          phone: sanitizeText(body.phone),
          email: sanitizeText(body.email),
          message: sanitizeText(body.message || ''),
          visitRequested: body.visitRequested !== false,
          preferredDate: body.preferredDate ? sanitizeText(body.preferredDate) : null,
          status: 'new',
        })
        .returning();

      return NextResponse.json(
        {
          success: true,
          leadType: 'inquiry',
          lead: mapRowToPropertyInquiry(inserted),
        },
        { status: 201 }
      );
    }

    // Default: general contact message
    if (!body.name || !body.phone || !validateEmail(body.email)) {
      return NextResponse.json(
        { success: false, error: 'Nom, téléphone et email valide requis.' },
        { status: 400 }
      );
    }

    const [inserted] = await db
      .insert(contactMessagesTable)
      .values({
        id: `msg-${Date.now()}`,
        name: sanitizeText(body.name),
        phone: sanitizeText(body.phone),
        email: sanitizeText(body.email),
        projectType: body.projectType || 'buy',
        message: sanitizeText(body.message || ''),
        propertyReference: body.propertyReference
          ? sanitizeText(body.propertyReference)
          : null,
        consent: body.consent !== false,
        status: 'new',
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        leadType: 'contact',
        lead: mapRowToContactMessage(inserted),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/leads error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors du traitement de votre demande.' },
      { status: 500 }
    );
  }
}
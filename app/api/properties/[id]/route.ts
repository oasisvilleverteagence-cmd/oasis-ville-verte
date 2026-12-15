import { NextRequest, NextResponse } from 'next/server';
import { eq, or } from 'drizzle-orm';
import { db } from '@/lib/db';
import { propertiesTable } from '@/lib/db/schema';
import { mapRowToProperty } from '@/lib/db/mappers';
import { requireAdminSession } from '@/lib/auth/session';
import { deleteImageKitFilesByUrls } from '@/lib/imagekit/server';
import type { Property } from '@/types/property';

export async function GET(
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        const rows = await db
            .select()
            .from(propertiesTable)
            .where(
                or(
                    eq(propertiesTable.id, id),
                    eq(propertiesTable.reference, id.toUpperCase())
                )
            )
            .limit(1);

        if (!rows[0]) {
            return NextResponse.json(
                { success: false, error: 'Propriété introuvable.' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            property: mapRowToProperty(rows[0]),
        });
    } catch (error) {
        console.error('GET /api/properties/[id] error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la récupération du bien.' },
            { status: 500 }
        );
    }
}

export async function PATCH(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const auth = await requireAdminSession();
    if (!auth.authorized) {
        return auth.response;
    }

    try {
        const { id } = await context.params;
        const body = (await req.json()) as Partial<Property>;

        const existingRows = await db
            .select()
            .from(propertiesTable)
            .where(eq(propertiesTable.id, id))
            .limit(1);

        const existing = existingRows[0];
        if (!existing) {
            return NextResponse.json(
                { success: false, error: 'Propriété introuvable.' },
                { status: 404 }
            );
        }

        const nextRef = body.reference
            ? body.reference.trim().toUpperCase()
            : existing.reference;

        // Ensure new reference isn't already taken by another property
        if (nextRef !== existing.reference) {
            const dup = await db
                .select({ id: propertiesTable.id })
                .from(propertiesTable)
                .where(eq(propertiesTable.reference, nextRef))
                .limit(1);

            if (dup[0] && dup[0].id !== id) {
                return NextResponse.json(
                    {
                        success: false,
                        error: `La référence ${nextRef} est déjà utilisée par un autre bien.`,
                    },
                    { status: 409 }
                );
            }
        }

        const nextPhotos = Array.isArray(body.photos) ? body.photos : existing.photos;
        const removedPhotos = (existing.photos || []).filter(
            (oldUrl) => !nextPhotos.includes(oldUrl)
        );

        const [updated] = await db
            .update(propertiesTable)
            .set({
                reference: nextRef,
                title: body.title
                    ? {
                        fr: body.title.fr || existing.title.fr,
                        en: body.title.en || body.title.fr || existing.title.en,
                    }
                    : existing.title,
                description: body.description
                    ? {
                        fr: body.description.fr ?? existing.description.fr,
                        en:
                            body.description.en ||
                            body.description.fr ||
                            existing.description.en,
                    }
                    : existing.description,
                transaction: body.transaction ?? existing.transaction,
                type: body.type ?? existing.type,
                price: body.price !== undefined ? Number(body.price) : existing.price,
                pricePeriod:
                    body.pricePeriod !== undefined ? body.pricePeriod : existing.pricePeriod,
                surface:
                    body.surface !== undefined ? Number(body.surface) : existing.surface,
                landArea:
                    body.landArea !== undefined
                        ? body.landArea
                            ? Number(body.landArea)
                            : null
                        : existing.landArea,
                bedrooms:
                    body.bedrooms !== undefined ? Number(body.bedrooms) : existing.bedrooms,
                bathrooms:
                    body.bathrooms !== undefined
                        ? Number(body.bathrooms)
                        : existing.bathrooms,
                floors:
                    body.floors !== undefined
                        ? body.floors
                            ? Number(body.floors)
                            : null
                        : existing.floors,
                yearBuilt:
                    body.yearBuilt !== undefined
                        ? body.yearBuilt
                            ? Number(body.yearBuilt)
                            : null
                        : existing.yearBuilt,
                neighborhood: body.neighborhood ?? existing.neighborhood,
                city: body.city ?? existing.city,
                address: body.address !== undefined ? body.address || null : existing.address,
                coordinates:
                    body.coordinates !== undefined ? body.coordinates : existing.coordinates,
                features: Array.isArray(body.features) ? body.features : existing.features,
                photos: nextPhotos,
                isExclusive:
                    body.isExclusive !== undefined
                        ? Boolean(body.isExclusive)
                        : existing.isExclusive,
                isFeatured:
                    body.isFeatured !== undefined
                        ? Boolean(body.isFeatured)
                        : existing.isFeatured,
                isNew: body.isNew !== undefined ? Boolean(body.isNew) : existing.isNew,
                status: body.status ?? existing.status,
                virtualTourUrl:
                    body.virtualTourUrl !== undefined
                        ? body.virtualTourUrl || null
                        : existing.virtualTourUrl,
                isDemo: body.isDemo !== undefined ? Boolean(body.isDemo) : existing.isDemo,
                updatedAt: new Date(),
            })
            .where(eq(propertiesTable.id, id))
            .returning();

        // Clean up any removed ImageKit photos in background safely
        if (removedPhotos.length > 0) {
            try {
                await deleteImageKitFilesByUrls(removedPhotos);
            } catch (cleanupErr) {
                console.warn('Non-blocking ImageKit cleanup warning:', cleanupErr);
            }
        }

        return NextResponse.json({
            success: true,
            property: mapRowToProperty(updated),
        });
    } catch (error) {
        console.error('PATCH /api/properties/[id] error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la mise à jour du bien.' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const auth = await requireAdminSession();
    if (!auth.authorized) {
        return auth.response;
    }

    try {
        const { id } = await context.params;
        const existingRows = await db
            .select()
            .from(propertiesTable)
            .where(eq(propertiesTable.id, id))
            .limit(1);

        const existing = existingRows[0];
        if (!existing) {
            return NextResponse.json(
                { success: false, error: 'Propriété introuvable.' },
                { status: 404 }
            );
        }

        await db.delete(propertiesTable).where(eq(propertiesTable.id, id));

        if (Array.isArray(existing.photos) && existing.photos.length > 0) {
            try {
                await deleteImageKitFilesByUrls(existing.photos);
            } catch (cleanupErr) {
                console.warn('Non-blocking ImageKit cleanup warning on delete:', cleanupErr);
            }
        }

        return NextResponse.json({ success: true, deletedId: id });
    } catch (error) {
        console.error('DELETE /api/properties/[id] error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la suppression du bien.' },
            { status: 500 }
        );
    }
}
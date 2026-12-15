import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { siteSettingsTable } from '@/lib/db/schema';
import { INITIAL_SITE_SETTINGS } from '@/lib/constants';
import { requireAdminSession } from '@/lib/auth/session';
import type { SiteSettings } from '@/types/site';

export async function GET() {
    try {
        const rows = await db
            .select()
            .from(siteSettingsTable)
            .where(eq(siteSettingsTable.id, 'default'))
            .limit(1);

        const settings = rows[0]?.settings || INITIAL_SITE_SETTINGS;
        return NextResponse.json({ success: true, settings });
    } catch (error) {
        console.error('GET /api/settings error:', error);
        return NextResponse.json(
            { success: false, error: 'Impossible de récupérer les paramètres.' },
            { status: 500 }
        );
    }
}

export async function PUT(req: NextRequest) {
    const auth = await requireAdminSession();
    if (!auth.authorized) {
        return auth.response;
    }

    try {
        const settings = (await req.json()) as SiteSettings;
        if (!settings || !settings.agencyName || !settings.email) {
            return NextResponse.json(
                { success: false, error: "Paramètres d'agence incomplets." },
                { status: 400 }
            );
        }

        const [saved] = await db
            .insert(siteSettingsTable)
            .values({
                id: 'default',
                settings,
                updatedAt: new Date(),
            })
            .onConflictDoUpdate({
                target: siteSettingsTable.id,
                set: {
                    settings,
                    updatedAt: new Date(),
                },
            })
            .returning();

        return NextResponse.json({
            success: true,
            settings: saved.settings,
        });
    } catch (error) {
        console.error('PUT /api/settings error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la sauvegarde des paramètres.' },
            { status: 500 }
        );
    }
}
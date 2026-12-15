import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import { createClientUploadAuth } from '@/lib/imagekit/server';

export async function GET() {
    const auth = await requireAdminSession();
    if (!auth.authorized) {
        return auth.response;
    }

    try {
        const uploadAuth = createClientUploadAuth();
        return NextResponse.json({
            success: true,
            ...uploadAuth,
        });
    } catch (error) {
        console.error('ImageKit upload auth error:', error);
        return NextResponse.json(
            {
                success: false,
                error:
                    error instanceof Error
                        ? error.message
                        : 'Configuration ImageKit manquante côté serveur.',
            },
            { status: 500 }
        );
    }
}
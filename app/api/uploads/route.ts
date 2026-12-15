import { NextRequest, NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import { deleteImageKitFilesByUrls } from '@/lib/imagekit/server';

export async function DELETE(req: NextRequest) {
    const auth = await requireAdminSession();
    if (!auth.authorized) {
        return auth.response;
    }

    try {
        const body = await req.json();
        const urls: string[] = Array.isArray(body?.urls)
            ? body.urls
            : typeof body?.url === 'string'
                ? [body.url]
                : [];

        if (urls.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Aucune URL fournie.' },
                { status: 400 }
            );
        }

        const result = await deleteImageKitFilesByUrls(urls);
        return NextResponse.json({
            success: true,
            ...result,
        });
    } catch (error) {
        console.error('ImageKit delete error:', error);
        return NextResponse.json(
            { success: false, error: 'Erreur lors de la suppression du média.' },
            { status: 500 }
        );
    }
}
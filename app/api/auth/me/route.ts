import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth/session';

export async function GET() {
    const session = await getAdminSession();
    if (!session) {
        return NextResponse.json({ authenticated: false, user: null });
    }

    return NextResponse.json({
        authenticated: true,
        user: {
            id: session.id,
            username: session.username,
            role: session.role,
            name: session.name,
        },
    });
}
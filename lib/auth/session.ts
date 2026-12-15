import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import type { AdminUser } from './authService';

export const SESSION_COOKIE_NAME = 'ovvi_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload extends AdminUser {
    exp: number;
}

function getAuthSecret(): string {
    const secret = process.env.AUTH_SECRET;
    if (secret && secret.length >= 16) {
        return secret;
    }
    if (process.env.NODE_ENV === 'production') {
        throw new Error('AUTH_SECRET environment variable must be set (min 16 chars) in production.');
    }
    // Local dev fallback only
    return 'ovvi_local_dev_fallback_secret_change_me';
}

function signPayload(payloadB64: string): string {
    return crypto
        .createHmac('sha256', getAuthSecret())
        .update(payloadB64)
        .digest('base64url');
}

export function createSessionToken(user: AdminUser): string {
    const payload: AdminSessionPayload = {
        ...user,
        exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const signature = signPayload(payloadB64);
    return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined | null): AdminSessionPayload | null {
    if (!token || typeof token !== 'string') return null;

    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [payloadB64, receivedSig] = parts;
    if (!payloadB64 || !receivedSig) return null;

    try {
        const expectedSig = signPayload(payloadB64);
        const receivedBuf = Buffer.from(receivedSig, 'utf8');
        const expectedBuf = Buffer.from(expectedSig, 'utf8');

        if (receivedBuf.length !== expectedBuf.length) {
            return null;
        }
        if (!crypto.timingSafeEqual(receivedBuf, expectedBuf)) {
            return null;
        }

        const decoded = JSON.parse(
            Buffer.from(payloadB64, 'base64url').toString('utf8')
        ) as AdminSessionPayload;

        if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
            return null;
        }

        return decoded;
    } catch {
        return null;
    }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<
    { authorized: true; session: AdminSessionPayload } | { authorized: false; response: NextResponse }
> {
    const session = await getAdminSession();
    if (!session) {
        return {
            authorized: false,
            response: NextResponse.json(
                { success: false, error: 'Authentification administrateur requise.' },
                { status: 401 }
            ),
        };
    }
    return { authorized: true, session };
}

export function setSessionCookie(response: NextResponse, token: string): void {
    response.cookies.set({
        name: SESSION_COOKIE_NAME,
        value: token,
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: SESSION_TTL_SECONDS,
    });
}

export function clearSessionCookie(response: NextResponse): void {
    response.cookies.set({
        name: SESSION_COOKIE_NAME,
        value: '',
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 0,
    });
}
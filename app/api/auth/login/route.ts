import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { adminUsersTable } from '@/lib/db/schema';
import { createSessionToken, setSessionCookie } from '@/lib/auth/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawUsername = typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!password) {
      return NextResponse.json(
        { success: false, error: 'Mot de passe requis.' },
        { status: 400 }
      );
    }

    const targetUsername =
      rawUsername || (process.env.ADMIN_EMAIL || 'admin@oasisvilleverteimmo.ma').toLowerCase();

    const rows = await db
      .select()
      .from(adminUsersTable)
      .where(eq(adminUsersTable.username, targetUsername))
      .limit(1);

    const dbUser = rows[0];
    if (!dbUser) {
      return NextResponse.json(
        { success: false, error: 'Identifiants administrateur incorrects.' },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, dbUser.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'Identifiants administrateur incorrects.' },
        { status: 401 }
      );
    }

    const user = {
      id: dbUser.id,
      username: dbUser.username,
      role: dbUser.role,
      name: dbUser.name,
    };

    const token = createSessionToken(user);
    const response = NextResponse.json({ success: true, user });
    setSessionCookie(response, token);

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { success: false, error: "Erreur interne lors de l'authentification." },
      { status: 500 }
    );
  }
}
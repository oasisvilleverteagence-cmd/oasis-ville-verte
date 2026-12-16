import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import { db, getPool } from './index';
import {
    propertiesTable,
    siteSettingsTable,
    adminUsersTable,
} from './schema';
import { SEEDED_PROPERTIES } from '@/lib/data';
import { INITIAL_SITE_SETTINGS } from '@/lib/constants';

function loadEnvLocal() {
    const envLocalPath = path.resolve(process.cwd(), '.env.local');
    if (!fs.existsSync(envLocalPath)) return;
    const content = fs.readFileSync(envLocalPath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        const rawVal = trimmed.slice(eqIdx + 1).trim();
        const val = rawVal.replace(/^["']|["']$/g, '');
        if (!process.env[key]) {
            process.env[key] = val;
        }
    }
}

async function seed() {
    loadEnvLocal();
    console.log('Seeding Oasis Ville Verte Immo PostgreSQL database...');

    // 1. Seed initial properties
    for (const prop of SEEDED_PROPERTIES) {
        await db
            .insert(propertiesTable)
            .values({
                id: prop.id,
                reference: prop.reference,
                title: prop.title,
                description: prop.description,
                transaction: prop.transaction,
                type: prop.type,
                price: prop.price,
                pricePeriod: prop.pricePeriod ?? null,
                surface: prop.surface,
                landArea: prop.landArea ?? null,
                bedrooms: prop.bedrooms,
                bathrooms: prop.bathrooms,
                floors: prop.floors ?? null,
                yearBuilt: prop.yearBuilt ?? null,
                neighborhood: prop.neighborhood,
                city: prop.city,
                address: prop.address ?? null,
                coordinates: prop.coordinates ?? null,
                features: prop.features,
                photos: prop.photos,
                isExclusive: prop.isExclusive,
                isFeatured: prop.isFeatured,
                isNew: prop.isNew,
                status: prop.status,
                virtualTourUrl: prop.virtualTourUrl ?? null,
                isDemo: prop.isDemo ?? false,
                createdAt: new Date(prop.createdAt),
            })
            .onConflictDoNothing({ target: propertiesTable.id });
    }
    console.log(`Seeded ${SEEDED_PROPERTIES.length} properties.`);

    // 2. Seed default site settings
    await db
        .insert(siteSettingsTable)
        .values({
            id: 'default',
            settings: INITIAL_SITE_SETTINGS,
        })
        .onConflictDoNothing({ target: siteSettingsTable.id });
    console.log('Seeded default site settings.');

    // 3. Seed or update admin user password from .env.local
    const adminEmail = (
        process.env.ADMIN_EMAIL || 'admin@oasisvilleverteimmo.ma'
    )
        .trim()
        .toLowerCase();
    const adminPassword = (process.env.ADMIN_PASSWORD || '').trim();
    if (adminPassword.length < 8) {
        throw new Error('ADMIN_PASSWORD must be set (min 8 chars) before seeding the admin user.');
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await db
        .insert(adminUsersTable)
        .values({
            id: 'usr_ovvi_001',
            username: adminEmail,
            passwordHash,
            role: 'superadmin',
            name: "Directeur d'Agence Oasis",
        })
        .onConflictDoUpdate({
            target: adminUsersTable.username,
            set: { passwordHash },
        });

    console.log(`Synced admin user: ${adminEmail}`);
    await getPool().end();
}

seed().catch(async (err) => {
    console.error('Seed failed:', err);
    await getPool().end();
    process.exit(1);
});
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const globalForDb = globalThis as unknown as {
    pgPool?: Pool;
};

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

function createPool(): Pool {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error('DATABASE_URL environment variable is not set.');
    }

    const isLocal =
        connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

    return new Pool({
        connectionString,
        max: 10,
        ssl: isLocal ? false : { rejectUnauthorized: false },
    });
}

export function getPool(): Pool {
    if (!globalForDb.pgPool) {
        globalForDb.pgPool = createPool();
    }
    return globalForDb.pgPool;
}

export function getDb() {
    if (!dbInstance) {
        dbInstance = drizzle(getPool(), { schema });
    }
    return dbInstance;
}

export const db = new Proxy({} as ReturnType<typeof drizzle<typeof schema>>, {
    get(_target, prop) {
        const instance = getDb();
        const value = Reflect.get(instance, prop, instance);
        return typeof value === 'function' ? value.bind(instance) : value;
    },
});
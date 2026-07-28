import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

let _pool: Pool | null = null;
let _db: ReturnType<typeof drizzle> | null = null;

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is required. Configure it in your environment or .env file.\n" +
      "Example: DATABASE_URL=postgresql://user:pass@host:5432/dbname",
    );
  }
  return url;
}

export function getPool(): Pool {
  if (!_pool) {
    _pool = new Pool({ connectionString: getDatabaseUrl() });
  }
  return _pool;
}

export function getDb() {
  if (!_db) {
    _db = drizzle(getPool());
  }
  return _db;
}

// Export 'db' as a lazy getter proxy so importing the module never throws
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    const actual = getDb();
    return (actual as any)[prop];
  },
});

// Keep 'pool' as lazy getter too
export const pool = new Proxy({} as Pool, {
  get(_target, prop) {
    const actual = getPool();
    return (actual as any)[prop];
  },
});

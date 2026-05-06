import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

let dbInstance: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    return null;
  }

  if (!dbInstance) {
    dbInstance = drizzle(neon(databaseUrl));
  }

  return dbInstance;
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

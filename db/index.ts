import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

const dbFile = new Database(process.env.DB_URL);
export const db = drizzle(dbFile, { schema });
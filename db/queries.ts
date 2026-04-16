import { db } from './index';
import { items } from './schema';
import { eq } from 'drizzle-orm';

export async function getItems() {
  return await db.select().from(items).orderBy(items.created);
}

export async function addItem(name: string, note?: string) {
  return await db.insert(items).values({ name, note }).returning();
}

export async function delItem(id: number) {
  return await db.delete(items).where(eq(items.id, id)).returning();
}
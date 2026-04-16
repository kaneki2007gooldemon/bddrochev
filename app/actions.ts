'use server';

import { revalidatePath } from 'next/cache';
import { addItem, delItem } from '@/db/queries';

export async function createItem(form: FormData) {
  const name = form.get('name')?.toString();
  if (!name || name.trim() === '') return;
  await addItem(name.trim(), form.get('note')?.toString());
  revalidatePath('/');
}

export async function removeItem(form: FormData) {
  const id = Number(form.get('id'));
  if (isNaN(id)) return;
  await delItem(id);
  revalidatePath('/');
}
import { getCollection, type CollectionEntry } from 'astro:content';

export type Painting = CollectionEntry<'paintings'>;

/** All published paintings, newest first. */
export async function getPaintings(): Promise<Painting[]> {
  const all = await getCollection('paintings', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.added.getTime() - a.data.added.getTime());
}

export const statusLabel: Record<Painting['data']['status'], string> = {
  available: 'Available',
  sold: 'Sold',
  'not-for-sale': 'Not for sale',
};

/** A view-transition name that's safe to use in CSS. */
export const vtName = (id: string) => `work-${id.replace(/[^a-zA-Z0-9-]/g, '-')}`;

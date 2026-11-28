import { getCollection, type CollectionEntry } from 'astro:content';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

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

/** "40 × 50 in", trimming needless decimals. Falls back to the free-text field. */
export function sizeLabel(p: Painting['data']): string | undefined {
  if (p.width && p.height) {
    const n = (v: number) => String(Number(v.toFixed(2)));
    return `${n(p.width)} × ${n(p.height)} in`;
  }
  return p.dimensions;
}

/**
 * The painting's dominant color, mixed very lightly into the gallery wall.
 * Runs at build time only. Returns undefined if the file can't be read.
 */
export async function wallTint(image: ImageMetadata, strength = 0.12): Promise<string | undefined> {
  const fsPath = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!fsPath) return undefined;
  try {
    const path = fsPath.startsWith('file:') ? fileURLToPath(fsPath) : fsPath;
    const { dominant } = await sharp(path).stats();
    const wall = { r: 0xe1, g: 0xe3, b: 0xde };
    const mix = (a: number, b: number) => Math.round(a * (1 - strength) + b * strength);
    return `rgb(${mix(wall.r, dominant.r)} ${mix(wall.g, dominant.g)} ${mix(wall.b, dominant.b)})`;
  } catch {
    return undefined;
  }
}

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pages CMS writes image paths based on its media settings. To make sure a
// slightly different path (e.g. "/images/x.jpg" vs "./images/x.jpg") never
// breaks the build, keep only the file name and point at the folder we use.
const inFolder = (folder: string) => (value: unknown) =>
  typeof value === 'string' && value.length > 0
    ? `${folder}/${value.split('/').pop()}`
    : value;

// One Markdown file per painting in src/content/paintings/.
// The artist adds these through Pages CMS (see .pages.yml), so keep the
// field names here in sync with that file.
const paintings = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paintings' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: z.preprocess(inFolder('./images'), image()),
      year: z.coerce.number().int(),
      medium: z.string().optional(),
      // Size in inches. Used for the label and for the "on a wall" view.
      width: z.coerce.number().positive().optional(),
      height: z.coerce.number().positive().optional(),
      // Optional free-text size, only if width/height don't cover it.
      dimensions: z.string().optional(),
      // Close-ups: texture, details, in-progress shots.
      details: z.preprocess(
        (v) => (v == null || v === '' ? [] : Array.isArray(v) ? v : [v]),
        z.array(z.preprocess(inFolder('./images'), image())),
      ).default([]),
      status: z.enum(['available', 'sold', 'not-for-sale']).default('available'),
      featured: z.boolean().default(false),
      added: z.coerce.date(),
      draft: z.boolean().default(false),
    }),
});

const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: ({ image }) =>
    z.object({
      // Always present so the CMS never writes an empty frontmatter block.
      title: z.string().default('About'),
      portrait: z.preprocess(inFolder('.'), image()).optional(),
      portraitAlt: z.string().default(''),
    }),
});

export const collections = { paintings, about };

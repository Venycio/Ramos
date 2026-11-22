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
      dimensions: z.string().optional(),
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
      portrait: z.preprocess(inFolder('.'), image()).optional(),
      portraitAlt: z.string().default(''),
    }),
});

export const collections = { paintings, about };

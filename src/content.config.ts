import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const portfolio = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(99),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      // Doodle used until there is a cover image.
      doodle: z.enum(['cells', 'pages', 'window', 'graph', 'chip']).default('cells'),
      coverAlt: z.string().default(''),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { portfolio };

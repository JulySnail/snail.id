import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each project is a markdown file in src/content/projects/.
// `order` sets the position on the homepage; the lowest one is featured.
// Set `draft: false` when a write-up is ready and the card links to its page.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string().optional(),
      parts: z.string().optional(),
      status: z.string().optional(), // e.g. "Working", "In progress"
      specs: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
      drawing: z.enum(['bird-feeder', 'instant-camera', 'e-reader', 'mp3-player']),
      draft: z.boolean().default(true),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { projects };

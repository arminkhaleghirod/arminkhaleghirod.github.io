import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per project: facts between the dashes, the write-up below them.
// `ask` holds questions to show in place of a write-up that isn't written yet.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    part: z.number().int().min(1).max(7),
    kind: z.string(),
    status: z.string(),
    highlight: z.string().optional(),
    made: z.string(),
    started: z.string(),
    links: z.array(z.object({ text: z.string(), href: z.string().url() })).default([]),
    images: z.array(z.object({ src: z.string(), size: z.tuple([z.number(), z.number()]), alt: z.string(), round: z.boolean().default(false) })).default([]),
    ask: z.array(z.string()).default([]),
    // Unpublished projects show while working on the site, but are left out of the built one.
    published: z.boolean().default(true),
  }),
});

export const collections = { projects };

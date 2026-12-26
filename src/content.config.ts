import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per project. Everything above the second --- is plain facts.
// Everything below it is Armin's own writing. While that is empty, the site shows a blank with the `ask` questions.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    part: z.number().int().min(1).max(7),
    kind: z.string(),
    status: z.string(),
    made: z.string(),
    started: z.string(),
    links: z.array(z.object({ text: z.string(), href: z.string().url() })).default([]),
    images: z.array(z.object({ src: z.string(), alt: z.string(), round: z.boolean().default(false) })).default([]),
    ask: z.array(z.string()).min(1),
    // Unpublished projects show while working on the site, but are left out of the built one.
    published: z.boolean().default(true),
  }),
});

export const collections = { projects };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    category: z.string(),
    language: z.string(),
    status: z.string(),
    repo: z.url(),
    docs: z.url().optional(),
    // Architectural illustration, derived from source. Rendered as an ordered flow.
    flow: z.array(z.string()).min(2),
    flowCaption: z.string(),
  }),
});

export const collections = { projects };

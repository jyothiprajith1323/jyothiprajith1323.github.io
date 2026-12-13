import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      // Listed on the one-page resume.
      onResume: z.boolean().default(true),
      summary: z.string(),
      problem: z.string(),
      category: z.string(),
      language: z.string(),
      maturity: z.enum(['Released', 'Active development', 'Prototype', 'Early-stage exploration']),
      statusNote: z.string().optional(),
      version: z.string().optional(),
      stack: z.array(z.string()).min(1),
      features: z.array(z.string()).default([]),
      repo: z.url(),
      docs: z.url().optional(),
      release: z.url().optional(),
      // Authentic captures only. The first one is the lead image.
      shots: z
        .array(z.object({ src: image(), alt: z.string().min(20), caption: z.string() }))
        .default([]),
      // Illustration derived from source: ordered stages, optionally inside a named boundary.
      diagram: z
        .array(
          z.object({
            boundary: z.string(),
            trust: z.boolean().default(false),
            steps: z.array(z.string()).min(1),
          }),
        )
        .min(2),
      diagramCaption: z.string(),
    }),
});

export const collections = { projects };

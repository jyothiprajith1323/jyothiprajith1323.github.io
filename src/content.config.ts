import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './data/journal';

// Illustration derived from source: ordered stages, optionally inside a named boundary.
const stages = z
  .array(
    z.object({
      boundary: z.string(),
      trust: z.boolean().default(false),
      steps: z.array(z.string()).min(1),
    }),
  )
  .min(2);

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
      diagram: stages,
      diagramCaption: z.string(),
    }),
});

// Drafts are the default: an article is public only when it says `draft: false`.
const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(200),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        category: z.enum(categories),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(true),
        featured: z.boolean().default(false),
        relatedProjects: z.array(reference('projects')).default([]),
        coverImage: image().optional(),
        coverImageAlt: z.string().min(20).optional(),
        diagram: stages.optional(),
        diagramCaption: z.string().optional(),
        // Statements the owner must confirm before this can be published.
        toConfirm: z.array(z.string()).default([]),
      })
      .refine((a) => a.draft || a.toConfirm.length === 0, {
        message: 'Clear toConfirm before publishing.',
      })
      .refine((a) => !a.coverImage || a.coverImageAlt, { message: 'Cover image needs alt text.' })
      .refine((a) => !a.diagram || a.diagramCaption, { message: 'Diagram needs a caption.' }),
});

export const collections = { projects, journal };

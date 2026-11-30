import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(), // EN
    descriptionPt: z.string(), // PT
    highlights: z.array(z.string()).default([]), // EN
    highlightsPt: z.array(z.string()).default([]), // PT
    status: z.enum(['active', 'planning']).optional(),
    url: z.url().optional(),
    repo: z.url().optional(),
    year: z.number(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().optional(), // ordem manual na lista
  }),
});

export const collections = { projects };

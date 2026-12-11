import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleAm: z.string().optional(),
      category: z.enum(['residential', 'commercial', 'renovation', 'furniture']),
      location: z.string().optional(),
      year: z.string().optional(),
      summary: z.string(),
      summaryAm: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      coverAltAm: z.string().optional(),
      gallery: z
        .array(z.object({ image: image(), alt: z.string(), altAm: z.string().optional() }))
        .default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

const beforeAfter = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/before-after' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleAm: z.string().optional(),
      before: image(),
      beforeAlt: z.string(),
      beforeAltAm: z.string().optional(),
      after: image(),
      afterAlt: z.string(),
      afterAltAm: z.string().optional(),
      order: z.number().default(100),
    }),
});

export const collections = { projects, beforeAfter };
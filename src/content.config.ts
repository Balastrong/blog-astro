import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const post = defineCollection({
  loader: glob({
    base: './src/content/post',
    pattern: '**/*.{md,mdx}',
    // Keep the relative path for translations, cover images, and %id% permalinks.
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string().optional(),
    series: z.string().optional(),
    image: z.string().optional(),

    canonical: z.url().optional(),

    publishDate: z.date().or(z.string()).optional(),
    draft: z.boolean().optional(),

    excerpt: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),
  }),
});

const newsletter = defineCollection({
  loader: glob({ base: './src/content/newsletter', pattern: '*.mdx' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publishDate: z.date().or(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = {
  post,
  newsletter,
};

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    /** Meta description, also used on cards. Keep it under about 155 characters. */
    description: z.string(),
    /** One of the keys in src/data/categories.ts. */
    category: z.enum(['pregnancy', 'delivery', 'gynecology', 'planning', 'winter']),
    /** Slug of the related service page. */
    service: z.string(),
    /** Ids from src/data/faq.ts to show under the article. */
    faq: z.array(z.string()).default([]),
    /** Shown on the home page. */
    featured: z.boolean().default(false),
    /** Drafts are never built. Use for content the doctor has not reviewed yet. */
    draft: z.boolean().default(false),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { articles };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    category: z.enum(['knowledge','science','history','lifestyle','education','guides']),
    author: z.string().min(1),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    sources: z.array(z.object({ title: z.string().min(1), url: z.string().url().refine(v => v.startsWith('https://')) })).default([]),
  }),
});
export const collections = { articles };

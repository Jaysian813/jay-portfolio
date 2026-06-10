import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    status: z.enum(['active', 'completed']),
    tags: z.array(z.string()),
    summary: z.string(),
    date: z.string(),
  }),
});

export const collections = { projects };

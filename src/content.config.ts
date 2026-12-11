import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.preprocess((value) => value === '' ? undefined : value, z.iso.date().optional()),
    order: z.number().int().positive().optional(),
    tags: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
    draft: z.boolean().default(false),
  }).refine((post) => post.draft || post.date !== undefined, {
    message: 'A published post needs a date.',
    path: ['date'],
  }),
});

const optionalText = z.preprocess(
  (value) => value === '' ? undefined : value,
  z.string().optional(),
);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    summary: optionalText,
    status: optionalText,
    technologies: z.array(z.string()).default([]),
    article: z.preprocess(
      (value) => value === '' ? undefined : value,
      z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    ),
    repository: z.preprocess(
      (value) => value === '' ? undefined : value,
      z.url().optional(),
    ),
    website: z.preprocess(
      (value) => value === '' ? undefined : value,
      z.url().optional(),
    ),
    featured: z.boolean().default(false),
    order: z.number().int(),
  }),
});

export const collections = { blog, projects };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reports' }),
  schema: z.object({
    lang: z.enum(['en', 'vi']),
    slugKey: z.string(),
    title: z.string(),
    summary: z.string(),
    date: z.string(),
    category: z.enum(['detection', 'security-research', 'home-lab', 'incident-analysis']),
    tools: z.array(z.string()),
    mitre: z.array(z.string()).default([]),
    readingTime: z.string(),
    repoUrl: z.string().url().optional(),
    metrics: z.string().optional(),
    isSample: z.boolean().default(false),
    featured: z.boolean().default(true),
  }),
});

export const collections = { reports };

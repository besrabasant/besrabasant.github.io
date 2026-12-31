import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		// Only needed when heroImage is an SVG, which social apps don't show
		shareImage: z.string().optional(),
		heroImageAlt: z.string().optional(),
		tags: z.array(z.string()).default([]),
		showToc: z.boolean().optional(),
	}),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date().optional(),
		year: z.string().optional(),
		techStack: z.array(z.string()).default([]),
		url: z.string().optional(),
		repo: z.string().optional(),
		image: z.string().optional(),
		imageAlt: z.string().default(''),
		featured: z.boolean().default(false),
		showToc: z.boolean().optional(),
	}),
});

export const collections = { blog, projects };

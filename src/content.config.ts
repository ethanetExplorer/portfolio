import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Portfolio projects.
 *
 * Every `.md` file in src/content/projects/ becomes a project page at
 * /projects/<file-name>/. Files starting with an underscore (like
 * `_template.md`) are ignored, so you can keep templates next to real projects.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			/** Project name shown on cards and as the page heading. */
			title: z.string(),
			/** When the project finished (or its latest milestone). Sorts the homepage, newest first. */
			date: z.coerce.date(),
			/** One or two sentences for the card and the page intro. */
			summary: z.string().max(240, 'Keep the summary under 240 characters so cards stay tidy.'),
			/** Topics used by the homepage filter. Keep them short and lowercase. */
			tags: z.array(z.string()).default([]),
			/** Path to the cover image, relative to the Markdown file, e.g. ./covers/my-project.jpg */
			cover: image(),
			/** Describe the cover for screen readers. Leave out if the image is purely decorative. */
			coverAlt: z.string().default(''),
			/** Optional links. Leave out any you don't have. */
			links: z
				.object({
					github: z.url().optional(),
					video: z.url().optional(),
					/** A full URL, or a file in public/reports/ written as /reports/name.pdf */
					report: z.string().optional(),
				})
				.default({}),
			/** Set to true to hide a project without deleting it. */
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects };

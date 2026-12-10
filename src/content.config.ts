import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { yamlList } from './lib/yaml-list-loader';

/**
 * Projects: one Markdown file each in src/content/projects/.
 *
 * - Every project appears on the homepage timeline.
 * - If the file has text below the frontmatter, it also gets its own page at
 *   /projects/<file-name>/ and shows in the Projects grid at the top.
 * - Files starting with an underscore (like `_template.md`) are ignored.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** When the project finished (or its latest milestone). */
			date: z.coerce.date(),
			/** Shown on cards (clipped to three lines) and at the top of the project page. */
			summary: z.string().max(320, 'Keep the summary under 320 characters; cards show three lines.'),
			/** One broad category, e.g. Engineering, Software, Research, Design. Drives the filter buttons. */
			category: z.string().optional(),
			/** Cover image, relative to the Markdown file, e.g. ./covers/my-project.jpg. Recommended for projects with a page. */
			cover: image().optional(),
			coverAlt: z.string().default(''),
			links: z
				.object({
					github: z.url().optional(),
					video: z.url().optional(),
					/** A full URL, or a file in public/reports/ written as /reports/name.pdf */
					report: z.string().optional(),
				})
				.default({}),
			/** true hides the project on the live site (it still shows in `npm run dev`). */
			draft: z.boolean().default(false),
		}),
});

/** Roles (jobs, internships, positions): one Markdown file each in src/content/experience/. */
const experience = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/experience' }),
	schema: z.object({
		role: z.string(),
		organisation: z.string(),
		/** YYYY-MM or YYYY-MM-DD */
		start: z.coerce.date(),
		/** Leave out while the role is ongoing; it then shows as "Present". */
		end: z.coerce.date().optional(),
		summary: z.string().max(320, 'Keep the summary under 320 characters; cards show three lines.'),
		location: z.string().optional(),
		/** Optional link to the organisation's website. */
		link: z.url().optional(),
		draft: z.boolean().default(false),
	}),
});

/** Education: a list in src/data/education.yaml */
const education = defineCollection({
	loader: yamlList('src/data/education.yaml'),
	schema: z.object({
		qualification: z.string(),
		institution: z.string(),
		start: z.coerce.date(),
		/** A future date shows as "(expected)". Leave out if ongoing with no expected date. */
		end: z.coerce.date().optional(),
		location: z.string().optional(),
		/** Grade, honours, focus areas: anything short. */
		details: z.string().optional(),
	}),
});

/** Certifications: a list in src/data/certifications.yaml */
const certifications = defineCollection({
	loader: yamlList('src/data/certifications.yaml'),
	schema: z.object({
		name: z.string(),
		issuer: z.string(),
		date: z.coerce.date(),
		/** Optional link to verify the credential. */
		url: z.url().optional(),
	}),
});

export const collections = { projects, experience, education, certifications };

import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All published projects, newest first. Drafts show in `npm run dev` only. */
export async function getProjects(): Promise<Project[]> {
	const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Turn a tag into a URL-safe value: "Machine Learning" -> "machine-learning". */
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9+#]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Every tag with how many projects use it, most used first. */
export function tagCounts(projects: Project[]): { tag: string; slug: string; count: number }[] {
	const map = new Map<string, { tag: string; slug: string; count: number }>();
	for (const p of projects) {
		for (const tag of p.data.tags) {
			const slug = tagSlug(tag);
			const entry = map.get(slug) ?? { tag, slug, count: 0 };
			entry.count += 1;
			map.set(slug, entry);
		}
	}
	return [...map.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function formatDate(date: Date, style: 'month' | 'full' = 'month'): string {
	return date.toLocaleDateString('en-GB', {
		year: 'numeric',
		month: 'long',
		...(style === 'full' ? { day: 'numeric' } : {}),
		timeZone: 'UTC',
	});
}

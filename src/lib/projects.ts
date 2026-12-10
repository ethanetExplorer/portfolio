import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Role = CollectionEntry<'experience'>;

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: Date, b: Date) => b.valueOf() - a.valueOf();

/** All published projects, newest first. Drafts show in `npm run dev` only. */
export async function getProjects(): Promise<Project[]> {
	const all = await getCollection('projects', visible);
	return all.sort((a, b) => newestFirst(a.data.date, b.data.date));
}

/** A project gets its own page when its Markdown file has text below the frontmatter. */
export function hasPage(project: Project): boolean {
	return Boolean(project.body?.trim());
}

export function projectUrl(project: Project): string {
	return `/projects/${project.id}/`;
}

/** Turn a category into a URL-safe value: "Machine Learning" -> "machine-learning". */
export function slugify(value: string): string {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9+#]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Every category with how many of the given projects use it, most used first. */
export function categoryCounts(projects: Project[]): { label: string; slug: string; count: number }[] {
	const map = new Map<string, { label: string; slug: string; count: number }>();
	for (const p of projects) {
		if (!p.data.category) continue;
		const slug = slugify(p.data.category);
		const entry = map.get(slug) ?? { label: p.data.category, slug, count: 0 };
		entry.count += 1;
		map.set(slug, entry);
	}
	return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/* ---------- Timeline ---------- */

export type TimelineItem =
	| { kind: 'project'; key: string; sortDate: Date; ongoing: false; project: Project; href?: string }
	| { kind: 'role'; key: string; sortDate: Date; ongoing: boolean; role: Role };

export type TimelineGroup = { label: string; items: TimelineItem[] };

/**
 * Projects and roles merged, newest first. Roles sort by their end date,
 * so ongoing roles sit at the top under "Now".
 */
export async function getTimeline(): Promise<TimelineGroup[]> {
	const projects = await getProjects();
	const roles = await getCollection('experience', visible);

	const items: TimelineItem[] = [
		...projects.map(
			(project): TimelineItem => ({
				kind: 'project',
				key: `p-${project.id}`,
				sortDate: project.data.date,
				ongoing: false,
				project,
				href: hasPage(project) ? projectUrl(project) : undefined,
			}),
		),
		...roles.map(
			(role): TimelineItem => ({
				kind: 'role',
				key: `r-${role.id}`,
				sortDate: role.data.end ?? role.data.start,
				ongoing: !role.data.end,
				role,
			}),
		),
	];

	items.sort((a, b) => {
		if (a.ongoing !== b.ongoing) return a.ongoing ? -1 : 1;
		return newestFirst(a.sortDate, b.sortDate);
	});

	const groups: TimelineGroup[] = [];
	for (const item of items) {
		const label = item.ongoing ? 'Now' : String(item.sortDate.getUTCFullYear());
		const last = groups.at(-1);
		if (last?.label === label) last.items.push(item);
		else groups.push({ label, items: [item] });
	}
	return groups;
}

/* ---------- Education and certifications ---------- */

export async function getEducation() {
	const all = await getCollection('education');
	return all.sort((a, b) => newestFirst(a.data.end ?? a.data.start, b.data.end ?? b.data.start));
}

export async function getCertifications() {
	const all = await getCollection('certifications');
	return all.sort((a, b) => newestFirst(a.data.date, b.data.date));
}

/* ---------- Dates ---------- */

export function formatDate(date: Date, style: 'long' | 'short' | 'year' = 'long'): string {
	if (style === 'year') return String(date.getUTCFullYear());
	return date.toLocaleDateString('en-GB', { year: 'numeric', month: style, timeZone: 'UTC' });
}

/** "Jun 2025 – Present", "Sep 2023 – Jun 2027 (expected)" */
export function formatRange(start: Date, end?: Date, style: 'short' | 'year' = 'short'): string {
	const from = formatDate(start, style);
	if (!end) return `${from} – Present`;
	const to = formatDate(end, style);
	const expected = end.valueOf() > Date.now() ? ' (expected)' : '';
	return from === to ? `${from}${expected}` : `${from} – ${to}${expected}`;
}

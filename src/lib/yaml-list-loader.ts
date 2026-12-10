import { readFile } from 'node:fs/promises';
import { normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { parse } from 'yaml';

/**
 * Loads a YAML file containing a plain list (each entry starting with "- ")
 * into a content collection. Entries don't need an `id`.
 *
 * Astro's built-in `file()` loader does the same, but on Windows it misses
 * edits in `npm run dev` because it compares file paths with mismatched
 * slashes. This loader normalises the paths, so edits show up straight away.
 */
export function yamlList(fileName: string): Loader {
	return {
		name: 'yaml-list',
		async load(context: LoaderContext) {
			const { config, store, parseData, generateDigest, watcher, logger } = context;
			const path = fileURLToPath(new URL(fileName, config.root));

			async function sync() {
				const raw = parse(await readFile(path, 'utf-8')) ?? [];
				if (!Array.isArray(raw)) {
					throw new Error(`${fileName} should be a list, with each entry starting with "- ".`);
				}
				store.clear();
				for (const [i, entry] of raw.entries()) {
					const id = String(i);
					const data = await parseData({ id, data: entry, filePath: fileName });
					store.set({ id, data, digest: generateDigest(entry), filePath: fileName });
				}
			}

			await sync();

			watcher?.add(path);
			watcher?.on('change', async (changed) => {
				if (normalize(changed) !== normalize(path)) return;
				try {
					await sync();
					logger.info(`Reloaded ${fileName}`);
				} catch (error) {
					logger.error(`Could not reload ${fileName}: ${(error as Error).message}`);
				}
			});
		},
	};
}

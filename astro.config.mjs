// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Change this to your real domain once it's connected (used for canonical URLs and social previews).
	site: 'https://example.com',
	output: 'static',
	trailingSlash: 'ignore',
});

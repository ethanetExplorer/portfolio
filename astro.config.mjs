// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The live domain (used for canonical URLs and social previews).
	site: 'https://lyfetha.net',
	output: 'static',
	trailingSlash: 'ignore',
});

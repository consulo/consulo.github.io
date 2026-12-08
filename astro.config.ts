import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://consulo.io',
	// Keep /download.html as a real file, the way GitHub Pages serves it
	build: { format: 'file' },
	devToolbar: { enabled: false },
});

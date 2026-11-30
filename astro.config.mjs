import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://nuzenio.com', output: 'static', build: { inlineStylesheets: 'always' }, trailingSlash: 'always' });

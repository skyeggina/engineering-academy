import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';
const sidebar = JSON.parse(readFileSync(new URL('./src/generated/sidebar.json', import.meta.url), 'utf8'));
export default defineConfig({
  scopedStyleStrategy: 'where',
  site: 'https://skyeggina.github.io',
  base: '/engineering-academy/',
  integrations: [starlight({
    title: 'Engineering Academy',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/skyeggina/engineering-academy' }],
    sidebar,
    customCss: ['./src/styles/academy.css'],
    components: { Search: './src/components/Search.astro', ThemeSelect: './src/components/ThemeSelect.astro', ThemeProvider: './src/components/ThemeProvider.astro', Footer: './src/components/Footer.astro' }
  })]
});

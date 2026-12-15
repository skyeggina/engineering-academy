import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { readFileSync } from 'node:fs';
const sidebar = JSON.parse(readFileSync(new URL('./src/generated/sidebar.json', import.meta.url), 'utf8'));
export default defineConfig({
  site: 'https://skyeggina.github.io',
  base: '/engineering-academy/',
  integrations: [starlight({
    title: 'Engineering Academy',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/skyeggina/engineering-academy' }],
    sidebar,
    customCss: ['./src/styles/academy.css'],
    components: { ThemeSelect: './src/components/ThemeSelect.astro', ThemeProvider: './src/components/ThemeProvider.astro', Footer: './src/components/Footer.astro' },
    expressiveCode: { themes: ['github-dark'], useStarlightTheme: false, plugins: [pluginLineNumbers()], defaultProps: { showLineNumbers: true }, styleOverrides: { codeFontFamily: '"JetBrains Mono", monospace', codeFontSize: '0.875rem' } }
  })]
});

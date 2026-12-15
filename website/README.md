# Engineering Academy website
Astro + Starlight static site. Source Markdown remains in the repository's course and documentation directories. The build synchronizes content, links, diagrams and navigation into generated files (not committed).

## Local development
Use Node.js 22 and npm.
```bash
cd website
npm install
npm run dev
npm run build
npm run preview
```
Visit the local URL printed by Astro, with the /engineering-academy/ base path. The /ui-demo/ page demonstrates the operating system tabs and branded SVG. To run browser checks: `npx playwright install chromium`, then `npm test`.

## Design
Responsive mobile-first layouts; Inter and JetBrains Mono; light, grey (default), dark and system reading themes; permanently dark GitHub-style Expressive Code; line numbers and copy; reusable OS tabs with saved preference; SVG/GIF support and expandable images; Mermaid rendering with source fallback; reduced-motion CSS. Course outlines remain visibly marked planned. SEO is deferred. Advanced SVG playback controls and a comprehensive icon library remain follow-up work.

## GitHub Pages
Repository Settings → Pages → Source: GitHub Actions. Merge the website PR after the build succeeds. The workflow builds pull requests without deploying and deploys main after a merge. Target: https://skyeggina.github.io/engineering-academy/.

## Verification
First CI build and actual cross-device browser tests are required before declaring the site production-ready. Commit a verified npm lockfile and migrate to npm ci after successful dependency resolution.

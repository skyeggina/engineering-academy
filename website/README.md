# Engineering Academy website
Astro + Starlight static site. Source Markdown remains in the repository's course and documentation directories. The build synchronizes content, links, diagrams and navigation into generated files (not committed).

## Local development
Use Node.js 22.23.4 or newer compatible Node.js 22 and npm. Astro 7 and Starlight 0.43 are the migration targets; verify all build and browser gates before merging.
```bash
cd website
npm ci # when package-lock.json is committed; otherwise npm install
npm run dev
npm run build
npm run preview
```
Visit the local URL printed by Astro, with the /engineering-academy/ base path. The /ui-demo/ page demonstrates the operating system tabs and branded SVG. To run browser checks: `npm run build`, `npx playwright install chromium`, then `npm test`. Run `python3 scripts/check-links.py` against the build and `npm audit --audit-level=high` for security validation.

## Design
Responsive mobile-first layouts; Inter and JetBrains Mono; one GitHub-inspired dark reading theme with emerald accents; no theme picker or system-theme switching; permanently dark GitHub-style Expressive Code; line numbers and copy; reusable OS tabs with saved preference; SVG/GIF support and expandable images; responsive Mermaid SVG panels with collapsed source, expand/zoom controls, and visible source fallback on rendering failure; reduced-motion CSS. Course outlines remain visibly marked planned. SEO is deferred. Advanced SVG playback controls and a comprehensive icon library remain follow-up work.

Homepage: a split hero with a lightweight animated SVG pathway illustration, published lessons before grouped course outlines, and the existing role planner. Use the shared dark tokens: #0d1117 background, #161b22 panels, #e6edf3 text, #b1bac4 secondary text, #7ee787 accent and #3fb950 supporting green. Maintain strong selected/unselected tab contrast, visible focus, accessible links and reduced motion. Do not introduce decorative dependencies or change lesson routes.

## GitHub Pages
Repository Settings → Pages → Source: GitHub Actions. Merge the website PR after the build succeeds. The workflow builds pull requests without deploying and deploys main after a merge. Target: https://skyeggina.github.io/engineering-academy/.

## Verification
CI runs the production build, internal route/asset/fragment checks, Chromium UI tests, axe WCAG 2.0/2.1 A/AA checks and an npm high/critical vulnerability gate. Until a reviewed lockfile is committed, CI generates a lockfile artifact and uses npm install; automatic patch merging remains blocked. See [dependency policy](../.github/dependency-policy.md).

Mermaid diagrams use a dedicated dark canvas, so diagram colors stay consistent with code blocks. Authored legacy lessons now link compact paired SVG and editable Draw.io files. Mermaid remains supported for future diagrams; successful rendering collapses the source. Inline diagrams fit both the reading width and a 460px/60vh height budget; expanded viewing is available for detail.

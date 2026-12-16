# Browser tests

Read website/README.md and root AGENTS.md. Use Playwright to validate representative viewport widths, navigation, single dark theme, tab contrast and accessibility. Run npm test after installing Chromium. Report actual results.

Run `npm run build` before `npm test`; browser tests use the production preview. Include axe accessibility scans; investigate violations rather than disabling checks.

Diagram regression tests cover all four authored theory/roadmap pages at four viewport widths, width and height bounds, SVG loading, editable source links, zoom/close/focus behavior and Mermaid fallback. Keep ordinary code visible and never suppress render failures.

# Browser tests

Read website/README.md and root AGENTS.md. Use Playwright to validate representative viewport widths, navigation, themes and accessibility. Run npm test after installing Chromium. Report actual results.

Run `npm run build` before `npm test`; browser tests use the production preview. Include axe accessibility scans; investigate violations rather than disabling checks.

Diagram regression tests cover the existing foundations lesson at four viewport widths, source disclosure and zoom/close/focus behavior. Keep ordinary code visible and never suppress render failures.

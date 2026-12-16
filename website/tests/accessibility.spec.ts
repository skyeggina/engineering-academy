import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const [route, name] of [['./', 'homepage'], ['./ui-demo/', 'UI demo'], ['./courses/01-foundations/', 'course outline']]) {
  test('WCAG A/AA: ' + name, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('body')).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations, JSON.stringify(result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), null, 2)).toEqual([]);
  });
}

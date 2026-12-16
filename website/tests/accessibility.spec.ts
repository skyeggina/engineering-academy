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

test('desktop search has a matching accessible name and opens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./courses/01-foundations/');
  const button = page.getByRole('button', { name: 'Search', exact: true });
  await expect(button).toBeEnabled();
  await button.click();
  await expect(page.locator('site-search dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('site-search dialog')).not.toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(page.locator('site-search dialog')).toBeVisible();
  await page.keyboard.press('Escape');
});

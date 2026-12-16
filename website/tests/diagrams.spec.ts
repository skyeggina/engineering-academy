import { test, expect } from '@playwright/test';

const lesson = './docs/foundations/data-center-hardware-and-networking/';
for (const width of [375, 768, 1440, 2560]) {
  test('Mermaid diagrams fit the lesson at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(lesson);
    const figures = page.locator('.academy-mermaid');
    await expect(figures).toHaveCount(3);
    for (const figure of await figures.all()) {
      const diagram = figure.locator('.academy-diagram-stage > svg');
      await expect(diagram).toBeVisible();
      await expect(figure.locator('.academy-mermaid-source')).not.toHaveAttribute('open', '');
      const fits = await figure.evaluate(el => {
        const svg = el.querySelector('svg')!.getBoundingClientRect();
        const card = el.getBoundingClientRect();
        return svg.width > 0 && svg.height > 0 && svg.left >= card.left - 1 && svg.right <= card.right + 1;
      });
      expect(fits).toBe(true);
    }
    // Normal non-Mermaid code should not be hidden by the renderer.
    await expect(page.locator('.sl-markdown-content .expressive-code').filter({hasText:'Site: DC-01'}).first()).toBeVisible();
  });
}

test('Mermaid source and expanded viewer work', async ({ page }) => {
  await page.goto(lesson);
  const figure = page.locator('.academy-mermaid').first();
  const source = figure.locator('.academy-mermaid-source');
  await expect(figure.locator('svg').first()).toBeVisible();
  await expect(source.locator('pre')).toBeHidden();
  await source.getByText('View Mermaid source', { exact: true }).click();
  await expect(source.locator('pre')).toBeVisible();
  await source.getByText('View Mermaid source', { exact: true }).click();
  await expect(source.locator('pre')).toBeHidden();

  const button = figure.getByRole('button', { name: 'Expand diagram' });
  await button.click();
  const dialog = page.getByRole('dialog', { name: 'Expanded diagram' });
  await expect(dialog).toBeVisible();
  const stage = dialog.locator('.academy-diagram-stage');
  const initial = await stage.evaluate(el => el.getBoundingClientRect().width);
  await dialog.getByRole('slider', { name: 'Diagram zoom' }).focus();
  await page.keyboard.press('End');
  await expect(dialog.getByRole('slider')).toHaveValue('300');
  expect(await stage.evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThan(initial * 2);
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(figure.locator('.academy-diagram-stage > svg')).toBeVisible();
  await expect(button).toBeFocused();
});

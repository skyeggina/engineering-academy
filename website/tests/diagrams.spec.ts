import { test, expect } from '@playwright/test';
const lessons = [
  ['./docs/foundations/data-center-hardware-and-networking/', 5],
  ['./docs/linux/01-linux-architecture/', 4],
  ['./docs/linux/02-linux-boot-lifecycle/', 2],
  ['./docs/ai-engineering/', 1],
] as const;
for (const width of [375, 768, 1440, 2560]) {
  test('All authored lesson diagrams fit width and height at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({width, height:900});
    for (const [route, count] of lessons) {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      const images = page.locator('.sl-markdown-content img[src*="/diagrams/"][src$=".svg"]');
      await expect(images).toHaveCount(count);
      await expect(page.getByRole('link', {name:'Editable Draw.io source'})).toHaveCount(count);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((el:HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
        const fits = await image.evaluate(el => {
          const bounds = el.getBoundingClientRect();
          const content = el.closest('.sl-markdown-content')!.getBoundingClientRect();
          return bounds.width > 0 && bounds.height > 0 && bounds.height <= 461 && bounds.left >= content.left - 1 && bounds.right <= content.right + 1;
        });
        expect(fits).toBe(true);
      }
    }
  });
}
test('Draw.io SVG expanded viewer and zoom work', async ({page}) => {
  await page.goto(lessons[0][0]);
  const image = page.locator('.sl-markdown-content img[src*="/diagrams/"]').first();
  await image.scrollIntoViewIfNeeded();
  const button = image.locator('xpath=following-sibling::button[1]');
  await button.click();
  const dialog = page.getByRole('dialog', {name:'Expanded diagram'});
  await expect(dialog).toBeVisible();
  const stage = dialog.locator('.academy-image-stage');
  const initial = await stage.evaluate(el=>el.getBoundingClientRect().width);
  await dialog.getByRole('slider',{name:'Diagram zoom'}).focus();
  await page.keyboard.press('End');
  await expect(dialog.getByRole('slider')).toHaveValue('300');
  expect(await stage.evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThan(initial*2);
  await dialog.getByRole('button',{name:'Close'}).click();
  await expect(dialog).not.toBeVisible();
  await expect(button).toBeFocused();
});
test('Mermaid fallback remains bounded and source can be opened', async ({page}) => {
  await page.goto('./ui-demo/');
  const figure = page.locator('.academy-mermaid').first();
  const svg = figure.locator('.academy-diagram-stage > svg');
  await expect(svg).toBeVisible();
  expect(await svg.evaluate(el=>el.getBoundingClientRect().height)).toBeLessThanOrEqual(461);
  await expect(figure.locator('pre')).toBeHidden();
  await figure.getByText('View Mermaid source',{exact:true}).click();
  await expect(figure.locator('pre')).toBeVisible();
});
test('Non-diagram code remains visible',async({page})=>{
  await page.goto(lessons[0][0]);
  await expect(page.locator('.sl-markdown-content .expressive-code').filter({hasText:'Site: DC-01'}).first()).toBeVisible();
});

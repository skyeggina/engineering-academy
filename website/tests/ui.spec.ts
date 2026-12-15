import {test,expect} from '@playwright/test';
for(const width of [375,768,1440,2560]){
 test('landing fits '+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto('./');await expect(page.getByRole('heading',{name:'Learn. Design. Build. Share.'})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);});
}
test('reading themes and OS tabs',async({page})=>{await page.goto('./ui-demo/');await page.getByRole('tab',{name:'Windows'}).click();await expect(page.getByRole('tabpanel').filter({hasText:'winget install'})).toBeVisible();await page.reload();await expect(page.getByRole('tab',{name:'Windows'})).toHaveAttribute('aria-selected','true');await page.getByLabel('Reading theme').first().selectOption('grey');await expect(page.locator('html')).toHaveAttribute('data-academy-theme','grey');});

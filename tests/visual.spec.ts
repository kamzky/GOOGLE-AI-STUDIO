import { test, expect } from '@playwright/test';

test('homepage screenshot', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'homepage.png', fullPage: true });
  await expect(page).toHaveTitle(/VELMORA/);
});

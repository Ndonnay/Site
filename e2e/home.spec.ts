import { test, expect } from '@playwright/test';

test('has title and sections', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/PARC/);
  await expect(page.getByRole('heading', { name: "Le PARC, c'est quoi ?" })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Nos missions' })).toBeVisible();
});

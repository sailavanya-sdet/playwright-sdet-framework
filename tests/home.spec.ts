import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test.describe('Playwright site (POM sample)', () => {
  test('home page loads and Get Started navigates to docs', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto(); await home.expectLoaded();
    await home.getStarted.click();
    await expect(page).toHaveURL(/.*intro/);
  });
});

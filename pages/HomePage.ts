import { Page, Locator, expect } from '@playwright/test';
export class HomePage {
  readonly page: Page; readonly getStarted: Locator; readonly heading: Locator;
  constructor(page: Page) { this.page = page; this.getStarted = page.getByRole('link', { name: 'Get started' }); this.heading = page.getByRole('heading', { level: 1 }); }
  async goto() { await this.page.goto('/'); }
  async expectLoaded() { await expect(this.heading).toBeVisible(); await expect(this.getStarted).toBeVisible(); }
}

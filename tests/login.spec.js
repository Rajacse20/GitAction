import { test, expect } from '@playwright/test';

test('Login to OrangeHRM', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Fill in username
  await page.fill('input[name="username"]', 'Admin');

  // Fill in password
  await page.fill('input[name="password"]', 'admin123');

  // Click the login button
  await page.click('button[type="submit"]');

  // Wait for navigation to dashboard
  await page.waitForURL('**/dashboard/**');

  // Assert that we are on the dashboard page
  await expect(page).toHaveURL(/dashboard/);

  // Verify dashboard content is visible
  await expect(page.locator('h6').filter({ hasText: 'Dashboard' })).toBeVisible();
});
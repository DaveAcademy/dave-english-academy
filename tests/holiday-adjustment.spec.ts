import { test, expect } from '@playwright/test';

// Staging-only E2E. Override the target with PLAYWRIGHT_BASE_URL when the
// immutable staging preview URL changes between deployments.
const BASE_URL =
  process.env.PLAYWRIGHT_BASE_URL ||
  'https://dave-english-academy-h16mzgfu2-student-management-system2.vercel.app';

test.describe('Holiday Billing Adjustment - Staging E2E', () => {
  test.use({ baseURL: BASE_URL });

  test('preview, apply, history, reverse', async ({ page }) => {
    const reason = `E2E holiday QA ${Date.now()}`;

    await page.goto('/login');
    await page.locator('input[type="email"]').first().fill('phase4.admin@example.com');
    await page.locator('input[type="password"]').first().fill('TestPassword123!');
    await page.locator('button[type="submit"]').first().click();
    await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 20000 });

    await page.goto('/payments');
    await expect(page.locator('body')).toContainText('Payments', { timeout: 20000 });
    await page.waitForTimeout(5000);

    await page.getByRole('button', { name: 'Holiday Billing Adjustment' }).first().click();
    await expect(page.getByRole('heading', { name: 'Holiday Billing Adjustment' }).first()).toBeVisible();

    await page.getByLabel('Holiday start date').fill('2026-12-20');
    await page.getByLabel('Holiday end date').fill('2026-12-29');
    await page.getByLabel('Adjustment days').fill('10');
    await page.getByLabel('Reason').fill(reason);

    await page.getByRole('button', { name: 'Preview', exact: true }).click();
    await expect(page.getByText(/Showing \d+ student\(s\):/)).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'Apply Holiday Adjustment' })).toBeVisible();

    await page.getByRole('button', { name: 'Apply Holiday Adjustment' }).click();
    await expect(page.getByRole('status')).toContainText(/Adjustment applied to \d+ student\(s\)\./, { timeout: 15000 });

    await page.getByRole('button', { name: 'View history' }).click();
    const row = page.locator('tr', { hasText: reason });
    await expect(row).toBeVisible({ timeout: 15000 });
    await expect(row).toContainText('Active');

    page.once('dialog', (dialog) => dialog.accept());
    await row.getByRole('button', { name: 'Reverse' }).click();
    await expect(page.getByRole('status')).toContainText('Adjustment reversed.', { timeout: 15000 });
    await expect(row).toContainText('Reversed');
  });
});

import { test, expect } from '@playwright/test';

const PROD_URL = 'https://dave-english-academy.vercel.app';

test.describe('Production URL Check', () => {
  test('check actual production website colors and design', async ({ page }) => {
    await page.goto(PROD_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'actual-prod-login.png', fullPage: true });
    
    const colors = await page.evaluate(() => {
      return {
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
      };
    });
    console.log('Actual Production colors:', colors);
    
    // Check for blue brand colors
    const hasBlueBrand = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      // Check for brand color CSS variables or inline styles
      return document.body.innerHTML.includes('brand') || 
             document.documentElement.innerHTML.includes('1F5E6B') ||
             document.documentElement.innerHTML.includes('3E8E8C');
    });
    console.log('Has blue brand indicators:', hasBlueBrand);
    
    // Check page title
    const title = await page.title();
    console.log('Page title:', title);
    
    // Check for login form
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });
});
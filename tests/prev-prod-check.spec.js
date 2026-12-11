import { test, expect } from '@playwright/test';

const PREV_PROD_URL = 'https://dave-english-academy-7d5g1y6md-student-management-system2.vercel.app';

test.describe('Previous Production Check (main@7a334a3)', () => {
  test('check previous production website colors and design', async ({ page }) => {
    await page.goto(PREV_PROD_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'prev-prod-login.png', fullPage: true });
    
    const colors = await page.evaluate(() => {
      return {
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
      };
    });
    console.log('Previous Production colors:', colors);
    
    // Check for blue brand colors
    const hasBlueBrand = await page.evaluate(() => {
      return document.body.innerHTML.includes('brand') || 
             document.documentElement.innerHTML.includes('1F5E6B') ||
             document.documentElement.innerHTML.includes('3E8E8C');
    });
    console.log('Has blue brand indicators:', hasBlueBrand);
    
    // Check page title
    const title = await page.title();
    console.log('Page title:', title);
  });
});
import { test, expect } from '@playwright/test';

const PRODUCTION_URL = 'https://dave-english-academy.vercel.app';
const REDESIGN_PREVIEW_URL = 'https://dave-english-academy-7d5g1y6md-student-management-system2.vercel.app'; // main@7a334a3

test.describe('Design Comparison: Production vs Redesign', () => {
  
  test('Current Production - visual audit', async ({ page }) => {
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'audit-current-prod.png', fullPage: true });
    
    const tokens = await page.evaluate(() => {
      const root = document.documentElement;
      const styles = getComputedStyle(root);
      return {
        bg: getComputedStyle(document.body).backgroundColor,
        color: getComputedStyle(document.body).color,
        fontFamily: styles.fontFamily,
        // Check for brand color usage in actual elements
        buttonBg: document.querySelector('button, a[href]') ? getComputedStyle(document.querySelector('button, a[href]')).backgroundColor : 'none',
        hasSeasonalOverlay: !!document.querySelector('.seasonal-overlay'),
      };
    });
    console.log('Production tokens:', tokens);
  });

  test('Main branch deployment (7a334a3) - visual audit', async ({ page }) => {
    await page.goto(REDESIGN_PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'audit-main-7a334a3.png', fullPage: true });
    
    const tokens = await page.evaluate(() => ({
      bg: getComputedStyle(document.body).backgroundColor,
      color: getComputedStyle(document.body).color,
      fontFamily: getComputedStyle(document.body).fontFamily,
      buttonBg: document.querySelector('button, a[href]') ? getComputedStyle(document.querySelector('button, a[href]')).backgroundColor : 'none',
      hasSeasonalOverlay: !!document.querySelector('.seasonal-overlay'),
    }));
    console.log('Main@7a334a3 tokens:', tokens);
  });

  test('Redesign branch - check if deployed', async ({ page }) => {
    // Check if redesign/dashboard-progress has a preview deployment
    // We'll try to access the GitHub Pages or Vercel preview
    const redesignUrls = [
      'https://dave-english-academy-6561f9e-student-management-system2.vercel.app',
      'https://dave-english-academy-redesign-dashboard-progress.vercel.app',
    ];
    
    for (const url of redesignUrls) {
      try {
        await page.goto(url, { timeout: 10000 });
        await page.waitForLoadState('networkidle', { timeout: 5000 });
        await page.screenshot({ path: `audit-redesign-${url.split('.')[0].split('-').pop()}.png`, fullPage: true });
        const tokens = await page.evaluate(() => ({
          bg: getComputedStyle(document.body).backgroundColor,
          color: getComputedStyle(document.body).color,
          fontFamily: getComputedStyle(document.body).fontFamily,
          buttonBg: document.querySelector('button, a[href]') ? getComputedStyle(document.querySelector('button, a[href]')).backgroundColor : 'none',
        }));
        console.log(`Redesign (${url}) tokens:`, tokens);
        break;
      } catch (e) {
        console.log(`Failed to load ${url}:`, e.message);
      }
    }
  });

  test('Color palette comparison - computed styles', async ({ page }) => {
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    
    const prodColors = await page.evaluate(() => {
      const btn = document.querySelector('button, a[href*="/"]');
      const card = document.querySelector('[class*="card"], [class*="Card"]');
      return {
        prodBtnBg: btn ? getComputedStyle(btn).backgroundColor : 'none',
        prodCardBg: card ? getComputedStyle(card).backgroundColor : 'none',
        prodBodyBg: getComputedStyle(document.body).backgroundColor,
        prodFont: getComputedStyle(document.body).fontFamily,
      };
    });
    console.log('Production colors:', prodColors);
  });
});
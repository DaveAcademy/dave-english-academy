import { test, expect } from '@playwright/test';

const REDESIGN_URL = 'https://dave-english-academy-6561f9e-student-management-system2.vercel.app';
const PRODUCTION_URL = 'https://dave-english-academy.vercel.app';
const MAIN_URL = 'https://dave-english-academy-7d5g1y6md-student-management-system2.vercel.app';

test.describe('Capture redesign branch screenshots', () => {
  
  test('Redesign branch - full page screenshot', async ({ page }) => {
    await page.goto(REDESIGN_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'redesign-full.png', fullPage: true });
    await page.screenshot({ path: 'redesign-viewport.png' });
    
    // Check computed styles on key elements
    const styles = await page.evaluate(() => {
      const root = document.documentElement;
      const body = document.body;
      return {
        rootBg: getComputedStyle(root).backgroundColor,
        bodyBg: getComputedStyle(body).backgroundColor,
        bodyColor: getComputedStyle(body).color,
        fontFamily: getComputedStyle(body).fontFamily,
        // Check for brand colors in CSS variables
        cssVars: Array.from(document.styleSheets).flatMap(s => {
          try { return Array.from(s.cssRules).map(r => r.cssText); } catch { return []; }
        }).filter(c => c.includes('brand') || c.includes('2948D2') || c.includes('4F6EF7') || c.includes('Plus Jakarta')).slice(0, 10),
      };
    });
    console.log('Redesign styles:', JSON.stringify(styles, null, 2));
  });

  test('Production - full page screenshot', async ({ page }) => {
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'prod-current-full.png', fullPage: true });
    
    const styles = await page.evaluate(() => {
      const root = document.documentElement;
      const body = document.body;
      return {
        rootBg: getComputedStyle(root).backgroundColor,
        bodyBg: getComputedStyle(body).backgroundColor,
        bodyColor: getComputedStyle(body).color,
        fontFamily: getComputedStyle(body).fontFamily,
      };
    });
    console.log('Production styles:', JSON.stringify(styles, null, 2));
  });

  test('Main@7a334a3 - full page screenshot', async ({ page }) => {
    await page.goto(MAIN_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'main-7a334a3-full.png', fullPage: true });
    
    const styles = await page.evaluate(() => {
      const root = document.documentElement;
      const body = document.body;
      return {
        rootBg: getComputedStyle(root).backgroundColor,
        bodyBg: getComputedStyle(body).backgroundColor,
        bodyColor: getComputedStyle(body).color,
        fontFamily: getComputedStyle(body).fontFamily,
      };
    });
    console.log('Main@7a334a3 styles:', JSON.stringify(styles, null, 2));
  });

  test('Mobile comparison', async ({ page }) => {
    for (const vp of [
      { name: 'prod', url: PRODUCTION_URL },
      { name: 'main', url: MAIN_URL },
      { name: 'redesign', url: REDESIGN_URL },
    ]) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(vp.url);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `mobile-${vp.name}-390.png`, fullPage: true });
    }
  });

  test('Dark mode comparison', async ({ page }) => {
    for (const vp of [
      { name: 'prod', url: PRODUCTION_URL },
      { name: 'main', url: MAIN_URL },
      { name: 'redesign', url: REDESIGN_URL },
    ]) {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.goto(vp.url);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      await page.screenshot({ path: `dark-${vp.name}.png`, fullPage: true });
    }
  });
});
import { test, expect } from '@playwright/test';

const BASELINE_URL = 'https://dave-english-academy-7d5g1y6md-student-management-system2.vercel.app';

test.describe('Baseline Design Inspection', () => {
  test('capture login page screenshot', async ({ page }) => {
    await page.goto(BASELINE_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'baseline-login-desktop.png', fullPage: true });
    await page.screenshot({ path: 'baseline-login-viewport.png' });
  });

  test('capture login page mobile screenshots', async ({ page }) => {
    const viewports = [
      { width: 320, height: 568, name: 'iphone-se' },
      { width: 360, height: 640, name: 'galaxy-s5' },
      { width: 390, height: 844, name: 'iphone-12' },
      { width: 430, height: 932, name: 'iphone-14-pro-max' },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(BASELINE_URL);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(500);
      await page.screenshot({ path: `baseline-login-${vp.name}.png`, fullPage: true });
    }
  });

  test('inspect color palette and design tokens', async ({ page }) => {
    await page.goto(BASELINE_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const colors = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      const rootStyles = {};
      for (let i = 0; i < styles.length; i++) {
        const prop = styles[i];
        if (prop.startsWith('--') || prop.includes('color')) {
          rootStyles[prop] = styles.getPropertyValue(prop);
        }
      }
      // Also check body background
      return {
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
        htmlBg: getComputedStyle(document.documentElement).backgroundColor,
      };
    });
    console.log('Baseline colors:', colors);
  });

  test('dark mode inspection', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(BASELINE_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'baseline-login-dark.png', fullPage: true });
    
    const darkColors = await page.evaluate(() => {
      return {
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
      };
    });
    console.log('Dark mode colors:', darkColors);
  });
});
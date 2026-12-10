import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-1stxiys8t-student-management-system2.vercel.app';

test('debug wait for app load', async ({ page }) => {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  
  // Wait for the app to fully load - look for a known element
  // The app should show either login or dashboard
  await page.waitForTimeout(5000);
  
  // Check what's on the page
  const bodyText = await page.locator('body').innerText();
  console.log('Body text preview:', bodyText.substring(0, 200));
  
  // Check for seasonal overlay
  const overlay = await page.locator('.seasonal-overlay').first();
  const count = await overlay.count();
  console.log('Seasonal overlay count:', count);
  
  // Check documentElement classes
  const docClasses = await page.evaluate(() => document.documentElement.className);
  console.log('documentElement classes:', docClasses);
  
  // Check if SeasonalThemeProvider context is available
  const contextValue = await page.evaluate(() => {
    // Try to find the context value through React DevTools or internal
    const root = document.querySelector('#root');
    if (root) {
      // Check for any seasonal-related elements
      const allElements = root.querySelectorAll('*');
      for (const el of allElements) {
        if (el.className && el.className.includes && el.className.includes('seasonal')) {
          return { found: true, className: el.className };
        }
      }
    }
    return { found: false };
  });
  console.log('Seasonal elements in React tree:', contextValue);
  
  // Check localStorage again
  const ls = await page.evaluate(() => ({
    themeMode: localStorage.getItem('dave-seasonal-theme-mode'),
    manualTheme: localStorage.getItem('dave-seasonal-manual-theme')
  }));
  console.log('localStorage:', ls);
});
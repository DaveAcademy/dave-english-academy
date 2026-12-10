import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-3yu7ih8cx-student-management-system2.vercel.app';

test('debug seasonal overlay', async ({ page }) => {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Check for seasonal overlay
  const overlay = await page.locator('.seasonal-overlay').first();
  const count = await overlay.count();
  console.log('Seasonal overlay count:', count);
  
  if (count > 0) {
    const hasReducedMotion = await overlay.getAttribute('data-reduced-motion');
    console.log('data-reduced-motion:', hasReducedMotion);
    
    const pointerEvents = await overlay.evaluate(el => getComputedStyle(el).pointerEvents);
    console.log('pointer-events:', pointerEvents);
    
    const html = await overlay.innerHTML();
    console.log('innerHTML length:', html.length);
    console.log('innerHTML preview:', html.substring(0, 500));
  } else {
    // Check what's in the body
    const bodyHtml = await page.locator('body').innerHTML();
    console.log('Body contains seasonal:', bodyHtml.includes('seasonal'));
    console.log('Body contains season-:', bodyHtml.includes('season-'));
    
    // Check document element classes
    const docClasses = await page.evaluate(() => document.documentElement.className);
    console.log('documentElement classes:', docClasses);
  }
  
  // Check localStorage for theme settings
  const themeMode = await page.evaluate(() => localStorage.getItem('dave-seasonal-theme-mode'));
  const manualTheme = await page.evaluate(() => localStorage.getItem('dave-seasonal-manual-theme'));
  console.log('themeMode:', themeMode);
  console.log('manualTheme:', manualTheme);
});
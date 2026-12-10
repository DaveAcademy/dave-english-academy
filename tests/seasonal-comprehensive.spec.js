import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-1stxiys8t-student-management-system2.vercel.app';

test.describe('Seasonal Theme - Comprehensive Behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
  });

  test('Winter theme active (December)', async ({ page }) => {
    const docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).toContain('season-winter');
    
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // Check for snowflakes
    const snowflakes = await page.locator('.snowflake').count();
    expect(snowflakes).toBeGreaterThan(0);
    
    // Check for festive lights
    const lights = await page.locator('.festive-lights .light-bulb').count();
    expect(lights).toBeGreaterThan(0);
  });

  test('Seasonal overlay has pointer-events: none', async ({ page }) => {
    const overlay = await page.locator('.seasonal-overlay').first();
    const pointerEvents = await overlay.evaluate(el => getComputedStyle(el).pointerEvents);
    expect(pointerEvents).toBe('none');
  });

  test('Reduced motion preference respected', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const overlay = await page.locator('.seasonal-overlay').first();
    const hasReducedMotion = await overlay.getAttribute('data-reduced-motion');
    expect(hasReducedMotion).toBe('true');
  });

  test('No horizontal overflow on desktop', async ({ page }) => {
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const bodyClientWidth = await page.evaluate(() => document.body.clientWidth);
    expect(bodyScrollWidth).toBeLessThanOrEqual(bodyClientWidth + 1);
  });

  test('Dark mode works', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.message));
    
    await page.waitForTimeout(1000);
    
    const criticalErrors = errors.filter(e => 
      !e.includes('favicon') && 
      !e.includes('manifest') &&
      !e.includes('sw.js')
    );
    
    expect(criticalErrors.length).toBe(0);
    const docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).toContain('season-winter');
  });
});

test.describe('Seasonal Theme - Mobile Viewports', () => {
  const viewports = [
    { width: 320, height: 568, name: 'iPhone SE' },
    { width: 360, height: 640, name: 'Galaxy S5' },
    { width: 390, height: 844, name: 'iPhone 12/13/14' },
    { width: 430, height: 932, name: 'iPhone 14 Pro Max' },
  ];

  for (const viewport of viewports) {
    test(`works on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(PREVIEW_URL);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
      const bodyClientWidth = await page.evaluate(() => document.body.clientWidth);
      expect(bodyScrollWidth).toBeLessThanOrEqual(bodyClientWidth + 1);
      
      const docClasses = await page.evaluate(() => document.documentElement.className);
      expect(docClasses).toContain('season-winter');
    });
  }
});

test.describe('Seasonal Theme - Admin Controls (simulated)', () => {
  test('Manual theme selection works', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Simulate admin setting manual theme to spring
    await page.evaluate(() => {
      localStorage.setItem('dave-seasonal-theme-mode', 'manual');
      localStorage.setItem('dave-seasonal-manual-theme', 'spring');
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'dave-seasonal-theme-mode',
        newValue: 'manual',
        storageArea: localStorage
      }));
    });
    
    await page.waitForTimeout(1000);
    
    const docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).toContain('season-spring');
    expect(docClasses).not.toContain('season-winter');
  });

  test('Disabled mode removes all decorations', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Simulate admin disabling seasonal theme
    await page.evaluate(() => {
      localStorage.setItem('dave-seasonal-theme-mode', 'disabled');
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'dave-seasonal-theme-mode',
        newValue: 'disabled',
        storageArea: localStorage
      }));
    });
    
    await page.waitForTimeout(1000);
    
    const docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).not.toContain('season-winter');
    expect(docClasses).not.toContain('season-spring');
    expect(docClasses).not.toContain('season-summer');
    expect(docClasses).not.toContain('season-autumn');
    expect(docClasses).not.toContain('season-new-year');
    
    const overlay = await page.locator('.seasonal-overlay').first();
    const count = await overlay.count();
    expect(count).toBe(0);
  });

  test('Returning to auto mode selects correct season', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // First set to manual spring
    await page.evaluate(() => {
      localStorage.setItem('dave-seasonal-theme-mode', 'manual');
      localStorage.setItem('dave-seasonal-manual-theme', 'spring');
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'dave-seasonal-theme-mode',
        newValue: 'manual',
        storageArea: localStorage
      }));
    });
    
    await page.waitForTimeout(1000);
    let docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).toContain('season-spring');
    
    // Then return to auto
    await page.evaluate(() => {
      localStorage.setItem('dave-seasonal-theme-mode', 'auto');
      localStorage.removeItem('dave-seasonal-manual-theme');
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'dave-seasonal-theme-mode',
        newValue: 'auto',
        storageArea: localStorage
      }));
    });
    
    await page.waitForTimeout(1000);
    
    docClasses = await page.evaluate(() => document.documentElement.className);
    expect(docClasses).toContain('season-winter'); // Should be winter in December
  });
});
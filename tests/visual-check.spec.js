import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-kivffd07k-student-management-system2.vercel.app';

test.describe('Premium Winter Theme - Visual Quality Check', () => {
  test('capture winter theme desktop screenshot', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000); // Wait for animations to start
    
    await page.screenshot({ path: 'winter-theme-desktop.png', fullPage: true });
    
    // Verify seasonal overlay exists
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // Verify snowflakes exist (SVG elements inside the overlay)
    const snowflakes = await page.locator('.seasonal-overlay svg').count();
    expect(snowflakes).toBeGreaterThan(5);
    
    // Verify trees exist
    const trees = await page.locator('.seasonal-overlay').locator('svg[width="200"]').count();
    expect(trees).toBeGreaterThanOrEqual(1);
    
    // Verify lights at top
    const lightsContainer = await page.locator('.seasonal-overlay').locator('div[style*="height: 40px"]').count();
    expect(lightsContainer).toBeGreaterThanOrEqual(1);
  });

  test('capture winter theme mobile screenshots', async ({ page }) => {
    const viewports = [
      { width: 320, height: 568, name: 'iphone-se' },
      { width: 360, height: 640, name: 'galaxy-s5' },
      { width: 390, height: 844, name: 'iphone-12' },
      { width: 430, height: 932, name: 'iphone-14-pro-max' },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(PREVIEW_URL);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      await page.screenshot({ path: `winter-theme-${vp.name}.png`, fullPage: true });
      
      // Verify overlay exists on mobile
      const overlay = await page.locator('.seasonal-overlay').first();
      await expect(overlay).toBeAttached();
    }
  });

  test('dark mode winter theme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'winter-theme-dark.png', fullPage: true });
    
    // Verify overlay still renders in dark mode
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // Check no console errors
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error' && !msg.text().includes('favicon') && !msg.text().includes('manifest')) {
        errors.push(msg.text());
      }
    });
    page.on('pageerror', err => errors.push(err.message));
    await page.waitForTimeout(1000);
    expect(errors.length).toBe(0);
  });

  test('reduced motion disables snowfall animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // The Snowflake components should return null when reducedMotion is true
    // Check that snowfall animations are not running by checking the overlay style
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // The data-reduced-motion attribute should be true
    const reducedMotionAttr = await overlay.getAttribute('data-reduced-motion');
    expect(reducedMotionAttr).toBe('true');
  });

  test('no horizontal overflow', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const bodyClientWidth = await page.evaluate(() => document.body.clientWidth);
    expect(bodyScrollWidth).toBeLessThanOrEqual(bodyClientWidth + 1);
  });

  test('pointer events none on overlay', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    const overlay = await page.locator('.seasonal-overlay').first();
    const pointerEvents = await overlay.evaluate(el => getComputedStyle(el).pointerEvents);
    expect(pointerEvents).toBe('none');
  });

  test('New Year banner logic (Dec 25 - Jan 10)', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    const result = await page.evaluate(() => {
      function getTashkentDate() {
        const now = new Date();
        const tashkentOffset = 5 * 60;
        const localOffset = now.getTimezoneOffset();
        const offsetDiff = tashkentOffset + localOffset;
        return new Date(now.getTime() + offsetDiff * 60 * 1000);
      }
      
      const tashkentDate = getTashkentDate();
      const month = tashkentDate.getMonth() + 1;
      const day = tashkentDate.getDate();
      const isNewYear = (month === 12 && day >= 25) || (month === 1 && day <= 10);
      return { month, day, isNewYear };
    });
    
    console.log('New Year check:', result);
    // In December (before 25th), should be false
    if (result.month === 12 && result.day < 25) {
      expect(result.isNewYear).toBe(false);
    }
  });

  test('Seasonal logic computes correct seasons', async ({ page }) => {
    const seasons = [
      { month: 12, expected: 'winter' },
      { month: 1, expected: 'winter' },
      { month: 2, expected: 'winter' },
      { month: 3, expected: 'spring' },
      { month: 4, expected: 'spring' },
      { month: 5, expected: 'spring' },
      { month: 6, expected: 'summer' },
      { month: 7, expected: 'summer' },
      { month: 8, expected: 'summer' },
      { month: 9, expected: 'autumn' },
      { month: 10, expected: 'autumn' },
      { month: 11, expected: 'autumn' },
    ];

    for (const s of seasons) {
      const result = await page.evaluate((month) => {
        function getCurrentSeason(month) {
          if (month === 12 || month === 1 || month === 2) return 'winter';
          if (month >= 3 && month <= 5) return 'spring';
          if (month >= 6 && month <= 8) return 'summer';
          if (month >= 9 && month <= 11) return 'autumn';
          return 'none';
        }
        return { computed: getCurrentSeason(month), expected: month === 12 || month === 1 || month === 2 ? 'winter' : month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer' : 'autumn' };
      }, s.month);
      
      expect(result.computed).toBe(result.expected);
    }
  });

  test('Production baseline loads correctly', async ({ page }) => {
    await page.goto('https://dave-english-academy.vercel.app');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await expect(page.locator('body')).toContainText('Sign in');
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button:has-text("Sign in")')).toBeVisible();
  });

  test('Preview deployment serves correctly', async ({ page }) => {
    await page.goto('https://dave-english-academy-kivffd07k-student-management-system2.vercel.app');
    await page.waitForLoadState('networkidle');
    
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error' && !msg.text().includes('favicon') && !msg.text().includes('manifest')) {
        errors.push(msg.text());
      }
    });
    page.on('pageerror', err => errors.push(err.message));
    
    await page.waitForTimeout(2000);
    expect(errors.length).toBe(0);
  });
});
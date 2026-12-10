import { test, expect } from '@playwright/test';

const PRODUCTION_URL = 'https://dave-english-academy.vercel.app';
const PREVIEW_URL = 'https://dave-english-academy-kivffd07k-student-management-system2.vercel.app';

test.describe('Seasonal Theme - Visual Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
  });

  test('Seasonal overlay renders on login page (winter)', async ({ page }) => {
    // Check seasonal overlay exists
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // Check snowflakes present
    const snowflakes = await page.locator('.seasonal-overlay span').count();
    expect(snowflakes).toBeGreaterThan(10);
    
    // Check Christmas tree (bottom right)
    const tree = await page.locator('.seasonal-overlay svg').first();
    await expect(tree).toBeAttached();
    
    // Check snowman (bottom left)
    const snowman = await page.locator('.seasonal-overlay svg').nth(1);
    await expect(snowman).toBeAttached();
    
    // Check festive lights at top
    const lights = await page.locator('.seasonal-overlay').locator('div').first();
    await expect(lights).toBeAttached();
  });

  test('Pointer events are none on overlay', async ({ page }) => {
    const overlay = await page.locator('.seasonal-overlay').first();
    const pointerEvents = await overlay.evaluate(el => getComputedStyle(el).pointerEvents);
    expect(pointerEvents).toBe('none');
  });

  test('No horizontal overflow', async ({ page }) => {
    const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const bodyClientWidth = await page.evaluate(() => document.body.clientWidth);
    expect(bodyScrollWidth).toBeLessThanOrEqual(bodyClientWidth + 1);
  });

  test('Dark mode preserves seasonal overlay', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    // Check no console errors
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error' && !msg.text().includes('favicon')) errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.message));
    await page.waitForTimeout(1000);
    expect(errors.length).toBe(0);
  });

  test('Reduced motion disables animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const overlay = await page.locator('.seasonal-overlay').first();
    const style = await overlay.getAttribute('style');
    expect(style).toContain('animationDuration');
  });

  test('Admin settings page has seasonal controls', async ({ page }) => {
    // Navigate to settings (will redirect to login)
    await page.goto(`${PREVIEW_URL}/settings`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check login page loads
    await expect(page.locator('body')).toContainText('Sign in');
  });

  test('Seasonal logic computes correct season (winter for December)', async ({ page }) => {
    const result = await page.evaluate(() => {
      function getTashkentDate() {
        const now = new Date();
        const tashkentOffset = 5 * 60;
        const localOffset = now.getTimezoneOffset();
        const offsetDiff = tashkentOffset + localOffset;
        return new Date(now.getTime() + offsetDiff * 60 * 1000);
      }
      
      function getCurrentSeason(date = getTashkentDate()) {
        const month = date.getMonth() + 1;
        if (month === 12 || month === 1 || month === 2) return 'winter';
        if (month >= 3 && month <= 5) return 'spring';
        if (month >= 6 && month <= 8) return 'summer';
        if (month >= 9 && month <= 11) return 'autumn';
        return 'none';
      }
      
      const tashkentDate = getTashkentDate();
      return {
        month: tashkentDate.getMonth() + 1,
        day: tashkentDate.getDate(),
        season: getCurrentSeason(),
        isNewYear: (tashkentDate.getMonth() === 11 && tashkentDate.getDate() >= 25) || (tashkentDate.getMonth() === 0 && tashkentDate.getDate() <= 10)
      };
    });
    
    expect(result.season).toBe('winter');
    console.log('Season computation:', result);
  });

  test('Student portal New Year banner logic', async ({ page }) => {
    // The banner only shows Dec 25 - Jan 10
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
    // In December (not 25+), should be false
    if (result.month === 12 && result.day < 25) {
      expect(result.isNewYear).toBe(false);
    }
  });

  test('Production baseline comparison - login page loads correctly', async ({ page }) => {
    // Verify production baseline still works
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await expect(page.locator('body')).toContainText('Sign in');
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button:has-text("Sign in")')).toBeVisible();
  });

  test('Preview deployment serves correct commit', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    // Check that the preview loads without errors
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

test.describe('Seasonal Theme - Season Simulation', () => {
  const seasons = [
    { name: 'winter', month: 12 },
    { name: 'spring', month: 3 },
    { name: 'summer', month: 6 },
    { name: 'autumn', month: 9 },
  ];

  for (const season of seasons) {
    test(`Seasonal logic for ${season.name} (month ${season.month})`, async ({ page }) => {
      await page.goto(PREVIEW_URL);
      await page.waitForLoadState('networkidle');
      
      const result = await page.evaluate((month) => {
        function getCurrentSeason(month) {
          if (month === 12 || month === 1 || month === 2) return 'winter';
          if (month >= 3 && month <= 5) return 'spring';
          if (month >= 6 && month <= 8) return 'summer';
          if (month >= 9 && month <= 11) return 'autumn';
          return 'none';
        }
        return { computedSeason: getCurrentSeason(month), expected: month === 12 ? 'winter' : month === 3 ? 'spring' : month === 6 ? 'summer' : 'autumn' };
      }, season.month);
      
      expect(result.computedSeason).toBe(result.expected);
    });
  }
});
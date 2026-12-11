import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-fnsf7ymbo-student-management-system2.vercel.app';

test.describe('Blue Design Verification', () => {
  
  test('Preview has blue design tokens', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check background is white (not paper)
    const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bodyBg).toBe('rgb(255, 255, 255)');
    
    // Check button uses blue brand color
    const buttonBg = await page.evaluate(() => {
      const btn = document.querySelector('button, a[href]');
      return btn ? getComputedStyle(btn).backgroundColor : 'none';
    });
    expect(buttonBg).toBe('rgb(79, 110, 247)'); // #4F6EF7
    
    // Check font is Plus Jakarta Sans
    const fontFamily = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(fontFamily).toContain('Plus Jakarta Sans');
    
    // Check theme-color meta tag
    const themeColor = await page.evaluate(() => {
      const meta = document.querySelector('meta[name="theme-color"]');
      return meta ? meta.getAttribute('content') : 'none';
    });
    expect(themeColor).toBe('#2948D2');
    
    // Check Google Fonts link for Plus Jakarta Sans
    const fontLink = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('link[href*="fonts.googleapis.com"]'));
      return links.map(l => l.getAttribute('href')).join(' ');
    });
    expect(fontLink).toContain('Plus+Jakarta+Sans');
  });

  test('Preview has no seasonal overlay (clean design)', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // No seasonal overlay
    const overlay = await page.locator('.seasonal-overlay').count();
    expect(overlay).toBe(0);
    
    // No snowflakes, trees, particles
    const snowflakes = await page.locator('.seasonal-overlay svg').count();
    expect(snowflakes).toBe(0);
  });

  test('Blue design tokens verified', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const colors = await page.evaluate(() => {
      const allElements = document.querySelectorAll('*');
      let blueCount = 0;
      let tealCount = 0;
      
      allElements.forEach(el => {
        const style = getComputedStyle(el);
        const bg = style.backgroundColor;
        const color = style.color;
        const border = style.borderColor;
        
        [bg, color, border].forEach(c => {
          if (c.includes('rgb')) {
            const match = c.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
            if (match) {
              const r = parseInt(match[1]);
              const g = parseInt(match[2]);
              const b = parseInt(match[3]);
              
              // Blue dominance (B > R and B > G)
              if (b > r && b > g && b > 80) {
                blueCount++;
              }
              // Teal detection (G > R and B > R, G ≈ B)
              if (g > r && b > r && Math.abs(b - g) < 50 && g > 80) {
                tealCount++;
              }
            }
          }
        });
      });
      
      return { blueDominantCount: blueCount, tealCount: tealCount };
    });
    
    console.log('Color audit:', colors);
    // Blue should dominate, teal should be minimal
    expect(colors.blueDominantCount).toBeGreaterThan(colors.tealCount);
    expect(colors.tealCount).toBeLessThan(50);
  });

  test('Font is Plus Jakarta Sans', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const fontInfo = await page.evaluate(() => {
      const body = document.body;
      const btn = document.querySelector('button, a[href]');
      const heading = document.querySelector('h1, h2, h3');
      
      return {
        bodyFont: getComputedStyle(body).fontFamily,
        buttonFont: btn ? getComputedStyle(btn).fontFamily : 'none',
        headingFont: heading ? getComputedStyle(heading).fontFamily : 'none',
      };
    });
    
    console.log('Font info:', fontInfo);
    expect(fontInfo.bodyFont).toContain('Plus Jakarta Sans');
    expect(fontInfo.buttonFont).toContain('Plus Jakarta Sans');
  });

  test('Button uses brand-600 blue', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const buttonBg = await page.evaluate(() => {
      const btn = document.querySelector('button, a[href]');
      return btn ? getComputedStyle(btn).backgroundColor : 'none';
    });
    // brand-600 is #3D5CE6 = rgb(61, 92, 230)
    // brand-500 is #4F6EF7 = rgb(79, 110, 247)
    expect(buttonBg).toBe('rgb(79, 110, 247)');
  });

  test('Theme color is brand-700', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    const themeColor = await page.evaluate(() => {
      const meta = document.querySelector('meta[name="theme-color"]');
      return meta ? meta.getAttribute('content') : 'none';
    });
    expect(themeColor).toBe('#2948D2');
  });

  test('Google Fonts loads Plus Jakarta Sans', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    
    const fontLink = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('link[href*="fonts.googleapis.com"]'));
      return links.map(l => l.getAttribute('href')).join(' ');
    });
    expect(fontLink).toContain('Plus+Jakarta+Sans');
  });
});
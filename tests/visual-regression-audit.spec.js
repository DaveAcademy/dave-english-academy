import { test, expect } from '@playwright/test';

const PRODUCTION_URL = 'https://dave-english-academy.vercel.app';
const PREVIEW_URL = 'https://dave-english-academy-fnsf7ymbo-student-management-system2.vercel.app';

test.describe('Visual Regression Audit: Production vs Preview', () => {
  
  test('Production - Login page screenshot & color audit', async ({ page }) => {
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'audit-prod-login.png', fullPage: true });
    
    const styles = await page.evaluate(() => {
      const body = document.body;
      const html = document.documentElement;
      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        bodyColor: getComputedStyle(body).color,
        htmlBg: getComputedStyle(html).backgroundColor,
        // Check for brand colors in computed styles
        hasTeal: getComputedStyle(body).backgroundColor.includes('rgb(31, 94, 107)') ||
                 getComputedStyle(body).backgroundColor.includes('rgb(62, 142, 140)'),
        allStyles: Array.from(document.styleSheets).flatMap(s => {
          try { return Array.from(s.cssRules).map(r => r.cssText); } catch { return []; }
        }).join(' ').slice(0, 5000)
      };
    });
    console.log('Production styles:', styles);
  });

  test('Preview - Login page screenshot & color audit', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000); // Wait for seasonal animations
    
    await page.screenshot({ path: 'audit-preview-login.png', fullPage: true });
    
    const styles = await page.evaluate(() => {
      const body = document.body;
      const html = document.documentElement;
      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        bodyColor: getComputedStyle(body).color,
        htmlBg: getComputedStyle(html).backgroundColor,
      };
    });
    console.log('Preview styles:', styles);
    
    // Check seasonal overlay
    const overlay = await page.locator('.seasonal-overlay').first();
    await expect(overlay).toBeAttached();
    
    const snowflakes = await page.locator('.seasonal-overlay svg').count();
    console.log('Snowflakes in preview:', snowflakes);
  });

  test('Production - Dark mode login', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'audit-prod-login-dark.png', fullPage: true });
    
    const styles = await page.evaluate(() => ({
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
    }));
    console.log('Production dark:', styles);
  });

  test('Preview - Dark mode login with seasonal', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'audit-preview-login-dark.png', fullPage: true });
    
    const styles = await page.evaluate(() => ({
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
    }));
    console.log('Preview dark:', styles);
  });

  test('Production - Mobile login (390px)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'audit-prod-login-mobile.png', fullPage: true });
  });

  test('Preview - Mobile login with seasonal (390px)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'audit-preview-login-mobile.png', fullPage: true });
  });

  test('Color token verification - computed styles match tokens', async ({ page }) => {
    await page.goto(PRODUCTION_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const tokens = await page.evaluate(() => {
      // Check for brand color usage in actual rendered elements
      const buttons = document.querySelectorAll('button, a[class*="bg-brand"], [class*="bg-brand-500"], [class*="bg-brand-600"], [class*="bg-brand-700"]');
      const cards = document.querySelectorAll('[class*="shadow-card"], [class*="bg-white"]');
      
      return {
        buttonCount: buttons.length,
        cardCount: cards.length,
        // Sample first button's computed background
        firstButtonBg: buttons.length > 0 ? getComputedStyle(buttons[0]).backgroundColor : 'none',
        firstCardBg: cards.length > 0 ? getComputedStyle(cards[0]).backgroundColor : 'none',
      };
    });
    console.log('Production token usage:', tokens);
  });

  test('Preview - Color token verification with seasonal', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const tokens = await page.evaluate(() => {
      const buttons = document.querySelectorAll('button, a[class*="bg-brand"], [class*="bg-brand-500"], [class*="bg-brand-600"], [class*="bg-brand-700"]');
      const cards = document.querySelectorAll('[class*="shadow-card"], [class*="bg-white"]');
      const overlay = document.querySelector('.seasonal-overlay');
      
      return {
        buttonCount: buttons.length,
        cardCount: cards.length,
        firstButtonBg: buttons.length > 0 ? getComputedStyle(buttons[0]).backgroundColor : 'none',
        firstCardBg: cards.length > 0 ? getComputedStyle(cards[0]).backgroundColor : 'none',
        hasOverlay: !!overlay,
        overlayBg: overlay ? getComputedStyle(overlay).backgroundColor : 'none',
      };
    });
    console.log('Preview token usage:', tokens);
  });

  test('Winter theme visual quality - snowflakes, trees, lights', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    await page.screenshot({ path: 'audit-winter-full.png', fullPage: true });
    
    const quality = await page.evaluate(() => {
      const overlay = document.querySelector('.seasonal-overlay');
      if (!overlay) return { hasOverlay: false };
      
      const snowflakes = overlay.querySelectorAll('span > svg, svg[width]');
      const trees = overlay.querySelectorAll('svg[width="200"]');
      const lightsContainer = overlay.querySelector('div[style*="height: 40px"]');
      const lights = lightsContainer ? lightsContainer.querySelectorAll('span') : [];
      const particles = overlay.querySelectorAll('div[style*="background: rgba(200, 220, 255"]');
      
      return {
        hasOverlay: true,
        snowflakeCount: snowflakes.length,
        treeCount: trees.length,
        lightCount: lights.length,
        particleCount: particles.length,
        overlayStyles: getComputedStyle(overlay).cssText.slice(0, 200),
      };
    });
    console.log('Winter quality:', quality);
    
    // Assertions for premium quality
    expect(quality.snowflakeCount).toBeGreaterThan(10);
    expect(quality.treeCount).toBeGreaterThanOrEqual(1);
    expect(quality.lightCount).toBeGreaterThanOrEqual(4);
  });

  test('No green contamination - verify teal usage', async ({ page }) => {
    await page.goto(PREVIEW_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const colorAudit = await page.evaluate(() => {
      // Scan all computed styles for unexpected green
      const allElements = document.querySelectorAll('*');
      let greenFound = 0;
      let tealFound = 0;
      const greenSamples = [];
      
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
              
              // Green dominance (G > R and G > B)
              if (g > r && g > b && g > 100) {
                greenFound++;
                if (greenSamples.length < 5) greenSamples.push({ el: el.tagName, color: c });
              }
              // Teal detection (B ≈ G > R)
              if (b > r && g > r && Math.abs(b - g) < 50 && b > 80) {
                tealFound++;
              }
            }
          }
        });
      });
      
      return { greenDominantCount: greenFound, tealCount: tealFound, greenSamples };
    });
    console.log('Color audit:', colorAudit);
    
    // Allow some green from seasonal particles but not dominant
    expect(colorAudit.greenDominantCount).toBeLessThan(20);
    expect(colorAudit.tealCount).toBeGreaterThan(colorAudit.greenDominantCount);
  });
});
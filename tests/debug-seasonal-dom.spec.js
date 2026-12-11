import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-kivffd07k-student-management-system2.vercel.app';

test('Debug seasonal DOM structure', async ({ page }) => {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Check full DOM structure of seasonal overlay
  const domInfo = await page.evaluate(() => {
    const overlay = document.querySelector('.seasonal-overlay');
    if (!overlay) return { error: 'No overlay found' };
    
    const children = Array.from(overlay.children).map((child, i) => ({
      index: i,
      tag: child.tagName,
      className: child.className,
      style: child.style.cssText.slice(0, 100),
      childrenCount: child.children.length,
      innerHTML: child.innerHTML.slice(0, 200),
    }));
    
    // Also check for fixed position elements (lights container)
    const fixedElements = Array.from(document.querySelectorAll('[style*="position: fixed"]')).map(el => ({
      tag: el.tagName,
      style: el.style.cssText.slice(0, 200),
      childrenCount: el.children.length,
    }));
    
    // Check for any console errors
    return {
      overlayExists: !!overlay,
      overlayStyle: overlay.style.cssText,
      overlayChildren: children,
      fixedElementsCount: fixedElements.length,
      fixedElements: fixedElements.slice(0, 5),
    };
  });
  
  console.log('DOM Info:', JSON.stringify(domInfo, null, 2));
  
  // Check console for errors
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push({ type: msg.type(), text: msg.text() }));
  page.on('pageerror', err => consoleLogs.push({ type: 'error', text: err.message }));
  
  await page.waitForTimeout(1000);
  console.log('Console logs:', consoleLogs);
});
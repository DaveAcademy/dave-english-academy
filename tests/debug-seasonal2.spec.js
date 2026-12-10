import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-3yu7ih8cx-student-management-system2.vercel.app';

test('debug seasonal theme computation', async ({ page }) => {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Run the seasonal theme logic in browser context
  const result = await page.evaluate(() => {
    // Replicate the seasonal theme logic
    function getTashkentDate() {
      const now = new Date();
      const tashkentOffset = 5 * 60;
      const localOffset = now.getTimezoneOffset();
      const offsetDiff = tashkentOffset + localOffset;
      return new Date(now.getTime() + offsetDiff * 60 * 1000);
    }
    
    function isNewYearPeriod(date = getTashkentDate()) {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      if (month === 12 && day >= 25) return true;
      if (month === 1 && day <= 10) return true;
      return false;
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
    const season = getCurrentSeason();
    const isNY = isNewYearPeriod();
    
    return {
      now: new Date().toISOString(),
      tashkentDate: tashkentDate.toISOString(),
      tashkentMonth: tashkentDate.getMonth() + 1,
      tashkentDay: tashkentDate.getDate(),
      season,
      isNewYear: isNY,
      localStorage: {
        themeMode: localStorage.getItem('dave-seasonal-theme-mode'),
        manualTheme: localStorage.getItem('dave-seasonal-manual-theme')
      }
    };
  });
  
  console.log('Seasonal computation result:', JSON.stringify(result, null, 2));
  
  // Also check React context
  const reactContext = await page.evaluate(() => {
    // Try to find the SeasonalThemeProvider context
    const root = document.querySelector('#root');
    if (root && root._reactRootContainer) {
      return 'React root found';
    }
    return 'No React root found';
  });
  console.log('React context:', reactContext);
});
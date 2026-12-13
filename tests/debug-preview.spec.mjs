import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-english-academy-release-9obk39m5a.vercel.app';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

test('Debug preview Supabase URL', async ({ page }) => {
  const requests = [];
  page.on('request', request => {
    if (request.url().includes('supabase')) {
      requests.push({ url: request.url(), method: request.method() });
    }
  });

  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);

  console.log('=== SUPABASE REQUESTS ===');
  requests.forEach(r => {
    console.log(`${r.method} ${r.url}`);
  });

  // Check page content
  const bodyText = await page.locator('body').textContent();
  console.log('=== PAGE TITLE ===');
  console.log(await page.title());
});

test.use({
  launchOptions: {
    executablePath: 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe',
    headless: true,
  },
});
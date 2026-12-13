import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-my-achievements-test-6l2l6hrmy-student-management-system2.vercel.app';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

test('Debug new preview without password protection', async ({ page }) => {
  page.setDefaultTimeout(120000);
  
  await page.goto(PREVIEW_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(3000);

  const bodyText = await page.locator('body').textContent();
  console.log('=== PAGE TITLE ===');
  console.log(await page.title());
  console.log('Body contains "My Achievements":', bodyText.includes('My Achievements'));
  console.log('Body contains "Mening yutuqlarim":', bodyText.includes('Mening yutuqlarim'));
  console.log('Body contains "Login – Vercel":', bodyText.includes('Login – Vercel'));
  
  // Check for Supabase requests
  const requests = [];
  page.on('request', request => {
    if (request.url().includes('supabase')) {
      requests.push({ url: request.url(), method: request.method() });
    }
  });
  
  await page.waitForTimeout(5000);
  console.log('=== SUPABASE REQUESTS ===');
  requests.forEach(r => console.log(`${r.method} ${r.url}`));
});

test.use({
  launchOptions: {
    executablePath: 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe',
    headless: true,
  },
});
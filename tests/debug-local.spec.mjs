import { test, expect } from '@playwright/test';
import fs from 'fs';

const LOCAL_URL = 'http://localhost:5173';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

const levelCreds = JSON.parse(fs.readFileSync('C:\\Users\\miste\\dave-english-academy-github\\level-test-credentials.local.json', 'utf8'));
const testStudents = levelCreds.users.filter(u => u.exists);

async function login(page, email, password) {
  await page.goto(LOCAL_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const emailInput = page.locator('input[type="email"], input[name="email"]');
  const passwordInput = page.locator('input[type="password"], input[name="password"]');
  const submitButton = page.locator('button:has-text("Sign in")');

  if (await emailInput.isVisible().catch(() => false)) {
    await emailInput.fill(email);
    await passwordInput.fill(password);
    await submitButton.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
  }
  return page;
}

test('Debug local dev server', async ({ page }) => {
  page.setDefaultTimeout(120000);
  
  const student = { email: 'exp200.level-b@example.com', password: 'Stg-_SfDw_Iz3Zj3ytLt!7' };
  
  await login(page, student.email, student.password);
  
  // Check current URL after login
  console.log('URL after login:', page.url());
  
  await page.goto('http://localhost:5173/my-certificates', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(3000);
  
  // Check URL after navigation
  console.log('URL after navigation:', page.url());
  
  // Take screenshot
  await page.screenshot({ path: 'debug-my-certificates.png', fullPage: true });
  
  const bodyText = await page.locator('body').textContent();
  console.log('=== PAGE TITLE ===');
  console.log(await page.title());
  console.log('Body contains "My Achievements":', bodyText.includes('My Achievements'));
  console.log('Body contains "Mening yutuqlarim":', bodyText.includes('Mening yutuqlarim'));
  console.log('Body contains "Achievement Overview":', bodyText.includes('Achievement Overview'));
  console.log('Body contains "Yutuqlar xulosasi":', bodyText.includes('Yutuqlar xulosasi'));
  console.log('Body contains "Monthly Performance History":', bodyText.includes('Monthly Performance History'));
  console.log('Body contains "Oylik natija tarixi":', bodyText.includes('Oylik natija tarixi'));
  console.log('Body contains "table":', bodyText.includes('table'));
  console.log('Body contains "thead":', bodyText.includes('thead'));
  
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
  
  // Check for MyAchievements elements
  const myAchievements = await page.locator('text=My Achievements').count();
  console.log('My Achievements elements:', myAchievements);
  const myAchievementsUz = await page.locator('text=Mening yutuqlarim').count();
  console.log('Mening yutuqlarim elements:', myAchievementsUz);
  
  // Check for any React error boundaries
  const errorBoundary = await page.locator('text=Something went wrong').count();
  console.log('Error boundary elements:', errorBoundary);
  
  // Check the actual HTML
  const html = await page.content();
  console.log('=== HTML SNIPPET ===');
  console.log(html.substring(0, 5000));
});

test.use({
  launchOptions: {
    executablePath: 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe',
    headless: true,
  },
});
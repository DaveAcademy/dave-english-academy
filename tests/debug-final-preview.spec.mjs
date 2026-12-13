import { test, expect } from '@playwright/test';

const PREVIEW_URL = 'https://dave-my-achievements-test-2dmnip2xy-student-management-system2.vercel.app';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

const levelCreds = {
  users: [
    {
      "level": "A1",
      "email": "exp200.level-a1@example.com",
      "name": "Exp200 LevelA1 Test",
      "exists": true,
      "password": "Stg-kT2dm5MO5J56ymoA!7"
    },
    {
      "level": "B",
      "email": "exp200.level-b@example.com",
      "name": "Exp200 LevelB Test",
      "exists": true,
      "password": "Stg-_SfDw_Iz3Zj3ytLt!7"
    },
    {
      "level": "C",
      "email": "exp200.level-c@example.com",
      "name": "Exp200 LevelC Test",
      "exists": true,
      "password": "Stg-97g_ODWisHAo2FcG!7"
    }
  ]
};

async function login(page, email, password) {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const emailInput = page.locator('input[type="email"], input[name="email"]');
  const passwordInput = page.locator('input[type="password"], input[name="password"]');
  const submitButton = page.locator('button:has-text("Kirish")');

  if (await emailInput.isVisible().catch(() => false)) {
    await emailInput.fill(email);
    await passwordInput.fill(password);
    await submitButton.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
  }
  return page;
}

test('Debug final preview with login and network monitoring', async ({ page }) => {
  page.setDefaultTimeout(120000);
  
  const student = { email: 'exp200.level-b@example.com', password: 'Stg-_SfDw_Iz3Zj3ytLt!7' };
  
  await login(page, student.email, student.password);
  
  // Check current URL after login
  console.log('URL after login:', page.url());
  
  // Monitor all network requests
  const requests = [];
  page.on('request', request => {
    requests.push({ url: request.url(), method: request.method(), resourceType: request.resourceType() });
  });
  
  const responses = [];
  page.on('response', response => {
    responses.push({ url: response.url(), status: response.status() });
  });
  
  await page.goto('https://dave-my-achievements-test-2dmnip2xy-student-management-system2.vercel.app/my-certificates', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  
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
  
  // Check for console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));
  
  await page.waitForTimeout(5000);
  console.log('Console errors:', errors);
  
  // Check for all network requests
  console.log('=== ALL NETWORK REQUESTS ===');
  requests.forEach(r => console.log(`${r.method} ${r.url} (${r.resourceType})`));
  
  // Check for Supabase requests
  const supabaseRequests = requests.filter(r => r.url.includes('supabase'));
  console.log('=== SUPABASE REQUESTS ===');
  supabaseRequests.forEach(r => console.log(`${r.method} ${r.url}`));
  
  // Check for chunk loading
  const chunkRequests = requests.filter(r => r.url.includes('.js') || r.url.includes('.css'));
  console.log('=== CHUNK REQUESTS ===');
  chunkRequests.forEach(r => console.log(`${r.method} ${r.url} (${r.resourceType})`));
  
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
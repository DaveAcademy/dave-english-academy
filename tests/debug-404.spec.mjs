import { test, expect } from '@playwright/test';
import fs from 'fs';

const PREVIEW_URL = 'http://localhost:5173';
const levelCreds = JSON.parse(fs.readFileSync('C:\\Users\\miste\\dave-english-academy-github\\level-test-credentials.local.json', 'utf8'));
const testStudents = levelCreds.users.filter(u => u.exists);

async function login(page, email, password) {
  await page.goto(PREVIEW_URL);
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

test('Debug 404 errors', async ({ page }) => {
  const student = testStudents.find(s => s.level === 'B');
  if (!student) { test.skip(); return; }

  const failedRequests = [];
  page.on('response', response => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  });

  await login(page, student.email, student.password);
  await page.goto(`${PREVIEW_URL}/my-certificates`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);

  console.log('=== ALL FAILED REQUESTS ===');
  failedRequests.forEach(r => console.log(r));
  
  const relevantFailures = failedRequests.filter(r => 
    !r.includes('/auth/') && 
    !r.includes('/api/auth/')
  );
  
  console.log('=== RELEVANT FAILURES ===');
  relevantFailures.forEach(r => console.log(r));
});
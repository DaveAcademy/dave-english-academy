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

test('Debug console errors', async ({ page }) => {
  const student = testStudents.find(s => s.level === 'B');
  if (!student) { test.skip(); return; }

  const errors = [];
  page.on('console', msg => { 
    if (msg.type() === 'error') { 
      errors.push(`[CONSOLE] ${msg.text()}`);
      console.log(`[CONSOLE ERROR] ${msg.text()}`);
    }
  });
  page.on('pageerror', err => { 
    errors.push(`[PAGEERROR] ${err.message}`);
    console.log(`[PAGE ERROR] ${err.message}`);
  });

  await login(page, student.email, student.password);
  await page.goto(`${PREVIEW_URL}/my-certificates`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);

  console.log('=== ALL ERRORS CAPTURED ===');
  errors.forEach(e => console.log(e));
  
  const relevantErrors = errors.filter(e => 
    !e.includes('favicon') && 
    !e.includes('manifest') && 
    !e.includes('sw.js') &&
    !e.includes('Extension')
  );
  
  console.log('=== RELEVANT ERRORS ===');
  relevantErrors.forEach(e => console.log(e));
  
  // Also check what page content we have
  const bodyText = await page.locator('body').textContent();
  console.log('=== BODY TEXT (first 2000 chars) ===');
  console.log(bodyText.substring(0, 2000));
  
  expect(relevantErrors.length).toBe(0);
});
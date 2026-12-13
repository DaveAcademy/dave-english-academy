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

test('Debug full flow for Level B student', async ({ page }) => {
  const student = testStudents.find(s => s.level === 'B');
  if (!student) { test.skip(); return; }

  const errors = [];
  page.on('console', msg => { 
    if (msg.type() === 'error') { 
      errors.push(`[CONSOLE] ${msg.text()}`);
    }
  });
  page.on('pageerror', err => { 
    errors.push(`[PAGEERROR] ${err.message}`);
  });

  await login(page, student.email, student.password);
  await page.goto(`${PREVIEW_URL}/my-certificates`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);

  // Check for relevant errors (same filter as main test)
  const relevantErrors = errors.filter(e => 
    !e.includes('favicon') && 
    !e.includes('manifest') && 
    !e.includes('sw.js') &&
    !e.includes('Extension')
  );
  
  console.log('=== ALL ERRORS ===');
  errors.forEach(e => console.log(e));
  
  console.log('=== RELEVANT ERRORS ===');
  relevantErrors.forEach(e => console.log(e));
  
  // Check page content
  const bodyText = await page.locator('body').textContent();
  console.log('=== BODY TEXT (first 3000 chars) ===');
  console.log(bodyText.substring(0, 3000));
  
  // Check for specific elements
  const h1 = await page.locator('h1').textContent().catch(() => 'NOT FOUND');
  console.log('=== H1 ===');
  console.log(h1);
  
  const tableCount = await page.locator('table').count();
  console.log('=== TABLE COUNT ===');
  console.log(tableCount);
  
  const statCardsCount = await page.locator('.rounded-xl.border.border-ink\\/\\[0\\.06\\]').count();
  console.log('=== STAT CARDS COUNT ===');
  console.log(statCardsCount);
  
  // Check for My Achievements text
  const myAchievementsText = await page.locator('text=My Achievements').count();
  const uzText = await page.locator('text=Mening yutuqlarim').count();
  console.log('=== My Achievements count ===');
  console.log(myAchievementsText);
  console.log('=== Mening yutuqlarim count ===');
  console.log(uzText);
  
  // Check for Monthly Performance History
  const monthlyText = await page.locator('text=Monthly Performance History').count();
  const monthlyUzText = await page.locator('text=Oylik Ishlab Chiqarish Tarixi').count();
  console.log('=== Monthly Performance History count ===');
  console.log(monthlyText);
  console.log('=== Oylik Ishlab Chiqarish Tarixi count ===');
  console.log(monthlyUzText);
  
  // Check for Official Certificates
  const certText = await page.locator('text=Official Certificates').count();
  const certUzText = await page.locator('text=Rasmiy sertifikatlar').count();
  console.log('=== Official Certificates count ===');
  console.log(certText);
  console.log('=== Rasmiy sertifikatlar count ===');
  console.log(certUzText);
});
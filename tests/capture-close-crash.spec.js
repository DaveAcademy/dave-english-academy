import { test, expect } from '@playwright/test';

const PREVIEW = 'https://dave-english-academy-j339zm9ku-student-management-system2.vercel.app';
const STUDENT = 'C:/Users/miste/OneDrive/Documents/Default Project/dave-english-academy/staging-student-credentials.local.json';

test.use({ serviceWorkers: 'block' });

test('capture exact error on viewer close (student)', async ({ page }) => {
  const fs = await import('fs');
  const creds = JSON.parse(fs.readFileSync(STUDENT, 'utf8').replace(/^\uFEFF/, ''));

  const events = [];
  page.on('console', (m) => events.push(`console.${m.type()}: ${m.text().slice(0, 300)}`));
  page.on('pageerror', (e) => events.push(`PAGEERROR: ${e.message}\n${(e.stack || '').split('\n').slice(0, 6).join('\n')}`));

  await page.goto(PREVIEW);
  await page.waitForLoadState('networkidle');
  await page.fill('input[type="email"]', creds.email);
  await page.fill('input[type="password"]', creds.password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000);

  await page.goto(`${PREVIEW}/my-lessons/58`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(4000);

  await page.locator('button:visible:has-text("PDF")').first().click();
  let rendered = false;
  for (let i = 0; i < 45; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { rendered = true; break; }
  }
  console.log('rendered:', rendered);
  events.length = 0; // keep only post-render events

  await page.locator('div.fixed.inset-0.z-40').first().click({ position: { x: 2, y: 2 } });
  await page.waitForTimeout(3000);

  const boundary = await page.locator('text=Try again').count();
  const destroys = events.filter((e) => e.includes('destroy is not a function'));
  console.log('error boundary shown after close:', boundary > 0, '(expect false with the fix)');
  console.log('destroy TypeError events:', destroys.length, '(expect 0 with the fix)');
  expect(boundary).toBe(0);
  expect(destroys.length).toBe(0);
  // Reopen must still work after the fixed close.
  await page.locator('button:visible:has-text("PDF")').first().click();
  let reopened = false;
  for (let i = 0; i < 45; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { reopened = true; break; }
  }
  console.log('reopen after fixed close rendered:', reopened);
  expect(reopened).toBe(true);
});

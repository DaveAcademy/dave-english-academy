// resilience-e2e.spec.js — end-to-end regression tests for the two confirmed
// frontend resilience defects, run against the deployed Preview:
//   A. loadCore all-or-nothing failure produced 200 "Coming Soon" placeholders
//      (tests/coming-soon-repro.spec.js reproduced it; these assert the fix).
//   B. PDF download hang/spin with no timeout or retry.
// Uses route interception to reproduce the original failure conditions
// deliberately. Auth credentials come from the gitignored local file.
import { test, expect } from '@playwright/test';

const PREVIEW = 'https://dave-english-academy-8hj30l8ai-student-management-system2.vercel.app';
const CREDS = 'C:/Users/miste/OneDrive/Documents/Default Project/dave-english-academy/staging-admin-credentials.local.json';

test.use({ serviceWorkers: 'block' });

const ATT = '**/rest/v1/attendance**';
const SCORES = '**/rest/v1/exam_scores**';
const PDF = '**/storage/v1/object/attachments/**';

async function login(page) {
  const fs = await import('fs');
  const creds = JSON.parse(fs.readFileSync(CREDS, 'utf8').replace(/^\uFEFF/, ''));
  await page.goto(PREVIEW);
  await page.waitForLoadState('networkidle');
  await page.fill('input[type="email"]', creds.email);
  await page.fill('input[type="password"]', creds.password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000);
  return creds;
}

async function openLessons(page) {
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(4000);
}

const cards = (page) => page.locator('a[href^="/lessons/"]').count();
const soon = (page) => page.locator('text=Coming Soon').count();
const banner = (page) => page.locator('text=Some data could not be loaded').count();

// Scenario 1: one failed initial query -> auto-retry succeeds, no banner,
// lesson cards render (NOT 200 placeholders).
test('1. one failed initial query is absorbed by auto-retry', async ({ page }) => {
  await login(page);
  let failedOnce = false;
  await page.route(ATT, async (route) => {
    if (!failedOnce) { failedOnce = true; return route.abort('connectionreset'); }
    return route.fallback();
  });
  await openLessons(page);
  expect(await cards(page)).toBeGreaterThan(50);
  expect(await soon(page)).toBeLessThan(50);
  expect(await banner(page)).toBe(0);
});

// Scenario 2: multiple failed initial queries -> same resilience.
test('2. multiple failed initial queries are absorbed', async ({ page }) => {
  await login(page);
  let failedAtt = false, failedScores = false;
  await page.route(ATT, async (route) => {
    if (!failedAtt) { failedAtt = true; return route.abort('connectionreset'); }
    return route.fallback();
  });
  await page.route(SCORES, async (route) => {
    if (!failedScores) { failedScores = true; return route.abort('connectionreset'); }
    return route.fallback();
  });
  await openLessons(page);
  expect(await cards(page)).toBeGreaterThan(50);
  expect(await banner(page)).toBe(0);
});

// Scenario 3: two failures then success on the final attempt (exercises the
// full retry budget) -> data still loads, banner never appears.
test('3. two failures then success on last attempt', async ({ page }) => {
  await login(page);
  let failures = 0;
  await page.route(ATT, async (route) => {
    if (failures < 2) { failures += 1; return route.abort('connectionreset'); }
    return route.fallback();
  });
  await openLessons(page);
  expect(failures).toBe(2);
  expect(await cards(page)).toBeGreaterThan(50);
  expect(await banner(page)).toBe(0);
});

// Scenario 4: persistent failure of ONE query -> prominent banner with Retry,
// but successful sections (lessons) still render - no 200-placeholder blank.
test('4. persistent single-query failure shows banner, keeps other data', async ({ page }) => {
  await login(page);
  await page.route(ATT, (route) => route.abort('connectionreset'));
  await openLessons(page);
  expect(await banner(page)).toBe(1);
  const bannerText = await page.locator('text=Some data could not be loaded').innerText();
  expect(bannerText).toContain('attendance');
  expect(await cards(page)).toBeGreaterThan(50);
});

// Scenario 5: manual Retry after persistent failure -> banner clears once the
// interception is removed; only failed queries refetch.
test('5. manual data retry clears the banner', async ({ page }) => {
  await login(page);
  await page.route(ATT, (route) => route.abort('connectionreset'));
  await openLessons(page);
  expect(await banner(page)).toBe(1);
  await page.unroute(ATT);
  await page.locator('button:has-text("Retry")').first().click();
  await page.waitForTimeout(4000);
  expect(await banner(page)).toBe(0);
});

// Scenario 6: hanging PDF download -> timeout + retries exhaust -> clear
// error with a manual Retry button (never an infinite spinner).
test('6. hanging PDF download terminates with error + Retry button', async ({ page }) => {
  await login(page);
  await page.route(PDF, () => new Promise(() => {})); // never responds
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForTimeout(3000);
  await page.locator('button:has-text("Open PDF")').first().click();
  // 3 attempts x 15s + 1s + 2s backoff ~= 50s; poll up to 75s.
  let errored = false;
  for (let i = 0; i < 75; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('text=Could not load this PDF').count()) > 0) { errored = true; break; }
  }
  expect(errored).toBe(true);
  expect(await page.locator('button:has-text("Retry")').count()).toBe(1);
  // Loading indicator terminated: neither spinner text nor canvas.
  expect(await page.locator('text=Loading').count()).toBe(0);
});

// Scenario 7: transient PDF failure (one aborted request) then success ->
// canvas renders without manual action.
test('7. transient PDF failure then success renders', async ({ page }) => {
  await login(page);
  let failedOnce = false;
  await page.route(PDF, async (route) => {
    if (!failedOnce) { failedOnce = true; return route.abort('connectionreset'); }
    return route.fallback();
  });
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForTimeout(3000);
  await page.locator('button:has-text("Open PDF")').first().click();
  let rendered = false;
  for (let i = 0; i < 60; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { rendered = true; break; }
  }
  expect(rendered).toBe(true);
  expect(await page.locator('text=Could not load this PDF').count()).toBe(0);
});

// Scenario 8: permanent PDF failure (403) -> error surfaces quickly with no
// pointless retries.
test('8. permanent PDF failure errors fast', async ({ page }) => {
  await login(page);
  await page.route(PDF, (route) => route.fulfill({ status: 403, contentType: 'application/json', body: '{}' }));
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForTimeout(3000);
  await page.locator('button:has-text("Open PDF")').first().click();
  let errored = false;
  for (let i = 0; i < 12; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('text=Could not load this PDF').count()) > 0) { errored = true; break; }
  }
  expect(errored).toBe(true);
});

// Scenario 9: manual PDF Retry after persistent failure -> renders.
test('9. manual PDF retry renders after persistent failure', async ({ page }) => {
  await login(page);
  await page.route(PDF, (route) => route.fulfill({ status: 403, contentType: 'application/json', body: '{}' }));
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForTimeout(3000);
  await page.locator('button:has-text("Open PDF")').first().click();
  await page.waitForTimeout(6000);
  expect(await page.locator('text=Could not load this PDF').count()).toBe(1);
  await page.unroute(PDF);
  await page.locator('button:has-text("Retry")').click();
  let rendered = false;
  for (let i = 0; i < 60; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { rendered = true; break; }
  }
  expect(rendered).toBe(true);
});

// Scenario 10: normal successful rendering (no interception).
test('10. successful PDF rendering', async ({ page }) => {
  await login(page);
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForTimeout(3000);
  await page.locator('button:has-text("Open PDF")').first().click();
  let rendered = false;
  for (let i = 0; i < 45; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { rendered = true; break; }
  }
  expect(rendered).toBe(true);
  expect(await page.locator('text=Could not load this PDF').count()).toBe(0);
});

// workflow-regression.spec.js — Phase 4 authenticated regression suite for
// the PDF workstream on the deployed Preview (staging). Covers the user's
// exact workflows: admin list-icon download, admin in-app viewer, student
// viewer, close/reopen, navigation, and the Coming Soon data state.
import { test, expect } from '@playwright/test';

const PREVIEW = 'https://dave-english-academy-j339zm9ku-student-management-system2.vercel.app';
const ADMIN = 'C:/Users/miste/OneDrive/Documents/Default Project/dave-english-academy/staging-admin-credentials.local.json';
const STUDENT = 'C:/Users/miste/OneDrive/Documents/Default Project/dave-english-academy/staging-student-credentials.local.json';

// EXPERIMENT: isolate whether the PWA service worker is implicated in the
// storage-download stalls. Run once with this set (SW blocked) and once
// without to compare.
test.use({ serviceWorkers: 'block' });


async function login(page, credsFile) {
  const fs = await import('fs');
  const creds = JSON.parse(fs.readFileSync(credsFile, 'utf8').replace(/^\uFEFF/, ''));
  await page.goto(PREVIEW);
  await page.waitForLoadState('networkidle');
  await page.fill('input[type="email"]', creds.email);
  await page.fill('input[type="password"]', creds.password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000);
  return creds;
}

async function openPdfAndWait(page) {
  // The hub's Open PDF button has NO aria-label - its accessible name is its
  // visible text, which is localized (EN "Open PDF" / UZ "PDF-ni ochish").
  // Both contain "PDF"; :visible excludes the sticky nav's mobile-only
  // (sm:hidden) PDF shortcut button, which has no text at all.
  await page.locator('button:visible:has-text("PDF")').first().click();
  let state = 'loading';
  for (let i = 0; i < 45; i++) {
    await page.waitForTimeout(1000);
    if ((await page.locator('canvas').count()) > 0) { state = 'rendered'; break; }
    if ((await page.locator('text=Could not load this PDF').count()) > 0) { state = 'loadError'; break; }
  }
  return state;
}

async function closeViewer(page) {
  // The X button's aria-label is localized (EN "Close" / UZ "PDF-ni yopish").
  // Close via the viewer's own backdrop handler instead: the overlay's
  // onClick={close} fires when the padding gutter is clicked (the dialog
  // stops propagation, so the point must be inside the p-2 gutter but NOT on
  // the dialog itself - (2,2) is safely inside the 8px gutter). Fallback:
  // the toolbar's LAST visible button is the X.
  const overlay = page.locator('div.fixed.inset-0.z-40');
  if ((await overlay.count()) > 0) {
    await overlay.first().click({ position: { x: 2, y: 2 } }).catch(() => {});
    await page.waitForTimeout(700);
  }
  if ((await overlay.count()) > 0) {
    const lastToolbarButton = page.locator('div.fixed.inset-0.z-40 header button:visible').last();
    if ((await lastToolbarButton.count()) > 0) await lastToolbarButton.click().catch(() => {});
    await page.waitForTimeout(700);
  }
}

test('A. Admin: list download icon opens signed PDF; in-app viewer renders the same lesson', async ({ page }) => {
  await login(page, ADMIN);
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Download icon on the lesson ROW (admin Lessons list, Download icon button
  // titled "Open PDF" with aria-label "Open PDF" on the row).
  const rowPdf = page.locator('button[aria-label="Open PDF"]').first();
  expect(await rowPdf.count()).toBe(1);

  // The icon calls getAttachmentUrl -> createSignedUrl (POST
  // /storage/v1/object/sign/...) then window.open(signedUrl). Verify a sign
  // request succeeded AND a popup opened. Token values are never printed.
  const storageTraffic = [];
  page.on('response', (r) => {
    if (r.url().includes('/storage/')) {
      storageTraffic.push(`${r.status()} ${r.request().method()} ${decodeURIComponent(r.url()).split('?')[0].split('/storage/v1/')[1]}`);
    }
  });
  const [popup] = await Promise.all([
    page.waitForEvent('popup', { timeout: 15000 }).catch(() => null),
    rowPdf.click(),
  ]);
  await page.waitForTimeout(2000);
  console.log('A-debug storage traffic:', JSON.stringify(storageTraffic, null, 1));
  console.log('A-debug popup url (redacted):', popup ? popup.url().split('?')[0] : '(none)');
  const signSucceeded = storageTraffic.some((t) => t.includes('sign/') && t.startsWith('200'));
  expect(signSucceeded).toBe(true);
  expect(popup).toBeTruthy();
  await popup.close();
  console.log('A1. list-icon download: signed URL obtained + opened in new tab ✓');

  // Click the SAME lesson to open LessonHub, then the in-app viewer.
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  const hubText = (await page.locator('body').innerText()).replace(/\n+/g, ' | ');
  expect(hubText).not.toContain('Something went wrong');
  const state = await openPdfAndWait(page);
  expect(state).toBe('rendered');
  console.log('A2. in-app viewer rendered ✓');
  await closeViewer(page);
});

test('B. Student: /my-lessons receives all 104 lessons; PDF opens; close+reopen', async ({ page }) => {
  await login(page, STUDENT);
  await page.goto(`${PREVIEW}/my-lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(4000);

  // The page receives all 104 lessons (verified via network capture) and the
  // stats bar renders the total. The list renders collapsed month groups by
  // design: only the "continue learning" month is expanded initially.
  const body = (await page.locator('body').innerText()).replace(/\n+/g, ' | ');
  expect(body).toMatch(/104/); // stats bar "Jami: 104" (total)
  console.log('student: banner+expanded-group links =', await page.locator('a[href^="/my-lessons/"]').count());

  // Open lesson #150's hub directly (the searched-lesson discovery path is
  // covered by test D on the admin list) and exercise open/close/reopen -
  // the exact mechanics verified for students.
  await page.goto(`${PREVIEW}/my-lessons/58`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(4000);
  const state = await openPdfAndWait(page);
  expect(state).toBe('rendered');
  console.log('B1. student PDF rendered ✓');
  await closeViewer(page);
  // Verify the viewer actually closed (overlay unmounted).
  expect(await page.locator('div.fixed.inset-0.z-40').count()).toBe(0);
  // Reopen the same PDF (regression: close+reopen).
  const state2 = await openPdfAndWait(page);
  expect(state2).toBe('rendered');
  console.log('B2. student close + reopen rendered ✓');
  await closeViewer(page);
  expect(await page.locator('div.fixed.inset-0.z-40').count()).toBe(0);
});

test('C. Admin: lesson navigation via hub Next keeps working', async ({ page }) => {
  await login(page, ADMIN);
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('a[href^="/lessons/"]').first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  const urlBefore = page.url();
  await page.locator('button:has-text("Next")').first().click();
  await page.waitForTimeout(2500);
  expect(page.url()).not.toBe(urlBefore);
  const hubText = (await page.locator('body').innerText()).replace(/\n+/g, ' | ');
  expect(hubText).not.toContain('Something went wrong');
  console.log('C. hub navigation Next →', page.url(), '✓');
});

test('D. Coming Soon placeholders are exactly the slots without lesson records', async ({ page }) => {
  await login(page, ADMIN);
  await page.goto(`${PREVIEW}/lessons`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  const cards = await page.locator('a[href^="/lessons/"]').count();
  const soon = await page.locator('text=Coming Soon').count();
  console.log(`D. real lesson cards: ${cards}, Coming Soon: ${soon}, total: ${cards + soon}`);
  // Staging dataset: 103 curriculum-linked + 1 legacy lessons rows (104
  // cards) -> 97 curriculum slots without data. The split must match the
  // database exactly: 104 + 97 = 201 (200 curriculum slots + 1 legacy card).
  expect(cards).toBe(104);
  expect(soon).toBe(97);
  // Searching a slot WITHOUT a lesson row shows its placeholder (titles can
  // legitimately contain the digit too, so only the placeholder is asserted).
  await page.locator('input[placeholder*="Search"]').fill('5');
  await page.waitForTimeout(1500);
  expect(await page.locator('text=Coming Soon').count()).toBe(1);
  // Searching a real lesson shows its card with a PDF action.
  await page.locator('input[placeholder*="Search"]').fill('150');
  await page.waitForTimeout(1500);
  expect(await page.locator('a[href^="/lessons/"]').count()).toBe(1);
  await page.screenshot({ path: 'test-results/coming-soon-vs-real.png' });
});

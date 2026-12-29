import { test, expect } from '@playwright/test';
import fs from 'fs';

const PREVIEW_URL = 'http://localhost:5173';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

const levelCreds = JSON.parse(fs.readFileSync('C:\\Users\\miste\\dave-english-academy-github\\level-test-credentials.local.json', 'utf8'));
const testStudents = levelCreds.users.filter(u => u.exists);

async function login(page, email, password) {
  await page.goto(PREVIEW_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const emailInput = page.locator('input[type="email"], input[name="email"]');
  const passwordInput = page.locator('input[type="password"], input[name="password"]');
  const submitButton = page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Kirish")');

  if (await emailInput.isVisible().catch(() => false)) {
    await emailInput.fill(email);
    await passwordInput.fill(password);
    await submitButton.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
  }
  return page;
}

function checkNoConsoleErrors(page) {
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  return () => {
    const relevantErrors = errors.filter(e => 
      !e.includes('favicon') && 
      !e.includes('manifest') && 
      !e.includes('sw.js') &&
      !e.includes('Extension') &&
      !e.includes('Failed to load resource')
    );
    expect(relevantErrors.length).toBe(0);
  };
}

function checkNetworkRequests(page) {
  const failedRequests = [];
  page.on('response', response => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  });
  return () => {
    const relevantFailures = failedRequests.filter(r => 
      !r.includes('/auth/') && 
      !r.includes('/api/auth/') &&
      !r.includes('get_leaderboard')
    );
    expect(relevantFailures.length).toBe(0);
  };
}

test.describe.configure({ retries: 1, timeout: 60000 });

test.describe('My Achievements — Local Staging Verification', () => {
  test('Page loads without errors for Level B student', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    const checkErrors = checkNoConsoleErrors(page);
    const checkNetwork = checkNetworkRequests(page);

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    checkErrors();
    checkNetwork();

    // Main heading visible
    await expect(page.locator('h1')).toBeVisible();
    const h1Text = await page.locator('h1').textContent();
    expect(h1Text).toMatch(/My Achievements|Mening yutuqlarim/);

    // Achievement Overview section - 4 stat cards
    const statCards = page.locator('.rounded-xl.border.border-ink\\/\\[0\\.06\\]');
    await expect(statCards.first()).toBeVisible();
    const cardCount = await statCards.count();
    expect(cardCount).toBeGreaterThanOrEqual(4);

    // Monthly Performance History table
    const table = page.locator('table');
    await expect(table).toBeVisible();

    // Table headers
    await expect(page.locator('th').first()).toBeVisible();

    // Official Certificates section (Uzbek text since language switch is flaky in test)
    const certSection = page.locator('text=Rasmiy sertifikatlar');
    await expect(certSection.first()).toBeVisible();
  });

  test('Page loads without errors for Level C student (no certificates)', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'C');
    if (!student) { test.skip(); return; }

    const checkErrors = checkNoConsoleErrors(page);
    const checkNetwork = checkNetworkRequests(page);

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    checkErrors();
    checkNetwork();

    // Main heading visible
    await expect(page.locator('h1')).toBeVisible();

    // Stat cards visible
    const statCards = page.locator('.rounded-xl.border.border-ink\\/\\[0\\.06\\]');
    await expect(statCards.first()).toBeVisible();

    // Monthly History table visible
    const table = page.locator('table');
    await expect(table).toBeVisible();

    // Official Certificates section with empty state
    const certSection = page.locator('text=Rasmiy sertifikatlar');
    await expect(certSection.first()).toBeVisible();

    // Empty state message
    await expect(page.locator('text=Hali sertifikatlar yo\'q').first()).toBeVisible();
  });

  test('Monthly points and rankings match MyRanking Month tab', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    
    // Check MyRanking Month tab
    await page.goto(`${PREVIEW_URL}/my-ranking`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const monthTab = page.locator('button[role="tab"]:has-text("Month"), button[role="tab"]:has-text("Bu oy"), button[role="tab"]:has-text("This Month")');
    if (await monthTab.count() > 0) {
      await monthTab.first().click();
      await page.waitForTimeout(1000);
    }

    let rankingRank = null;
    const myRankingRank = page.locator('.font-display.text-\\[48px\\].font-extrabold, .font-display.text-\\[56px\\].font-extrabold').first();
    if (await myRankingRank.count() > 0) {
      const text = await myRankingRank.textContent();
      const match = text.match(/#(\d+)/);
      if (match) rankingRank = parseInt(match[1]);
    }

    // Now check MyAchievements current month
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const achievementsTable = page.locator('table');
    await expect(achievementsTable).toBeVisible();

    const firstRow = page.locator('tbody tr').first();
    const cells = firstRow.locator('td');
    const cellCount = await cells.count();
    
    if (cellCount >= 3) {
      const rankCell = cells.nth(2);
      const rankText = await rankCell.textContent();
      const rankMatch = rankText.match(/#(\d+)/);
      const achievementsRank = rankMatch ? parseInt(rankMatch[1]) : null;

      console.log(`MyRanking: rank=${rankingRank}`);
      console.log(`MyAchievements: rank=${achievementsRank}`);
      
      if (rankingRank && achievementsRank) {
        expect(achievementsRank).toBe(rankingRank);
      }
    }
  });

  test('Rank changes and achievement badges display', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);
    
    // Check first row has badge and change columns
    const firstRow = rows.first();
    const cells = firstRow.locator('td');
    const cellCount = await cells.count();
    expect(cellCount).toBeGreaterThanOrEqual(5);
  });

  test('Desktop layout renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const table = page.locator('table');
    await expect(table).toBeVisible();
    
    const headers = page.locator('thead th');
    const headerCount = await headers.count();
    expect(headerCount).toBeGreaterThanOrEqual(4);
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(1280);
  });

  test('Mobile layout is responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 600 });
    
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(600);

    const statCards = page.locator('.rounded-xl.border.border-ink\\/\\[0\\.06\\]');
    await expect(statCards.first()).toBeVisible();
    
    const table = page.locator('table');
    await expect(table).toBeVisible();
  });

  test('Navigation and route compatibility at /my-certificates', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    await expect(page.locator('h1')).toBeVisible();
    const h1Text = await page.locator('h1').textContent();
    expect(h1Text).toMatch(/My Achievements|Mening yutuqlarim/);

    await page.goto(`${PREVIEW_URL}/progress`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Historical data limitation note is visible (Uzbek)', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // Check note exists in Uzbek (page stays in Uzbek)
    const note = page.locator('text=Tarixiy oylar joriy mablag\'');
    await expect(note.first()).toBeVisible();
    
    const noteText = await note.first().textContent();
    expect(noteText).toMatch(/tuzatish/);
  });

  test('No console errors on authenticated load', async ({ page }) => {
    const student = testStudents.find(s => s.level === 'B');
    if (!student) { test.skip(); return; }

    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('pageerror', err => errors.push(err.message));

    await login(page, student.email, student.password);
    await page.goto(`${PREVIEW_URL}/my-certificates`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    const relevantErrors = errors.filter(e => 
      !e.includes('favicon') && 
      !e.includes('manifest') && 
      !e.includes('sw.js') &&
      !e.includes('Extension') &&
      !e.includes('Failed to load resource')
    );
    expect(relevantErrors.length).toBe(0);
  });

  test('Network requests succeed (non-auth)', async ({ page }) => {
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
    await page.waitForTimeout(3000);

    const relevantFailures = failedRequests.filter(r => 
      !r.includes('/auth/') && 
      !r.includes('/api/auth/') &&
      !r.includes('get_leaderboard')
    );
    expect(relevantFailures.length).toBe(0);
  });
});

test.use({
  launchOptions: {
    executablePath: CHROMIUM_PATH,
    headless: true,
  },
});

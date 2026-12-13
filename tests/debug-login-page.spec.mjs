import { test, expect } from '@playwright/test';
import fs from 'fs';

const LOCAL_URL = 'http://localhost:5173';
const CHROMIUM_PATH = 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe';

const levelCreds = JSON.parse(fs.readFileSync('C:\\Users\\miste\\dave-english-academy-github\\level-test-credentials.local.json', 'utf8'));
const testStudents = levelCreds.users.filter(u => u.exists);

test('Debug login page', async ({ page }) => {
  page.setDefaultTimeout(120000);
  
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Take screenshot
  await page.screenshot({ path: 'debug-login-page.png', fullPage: true });
  
  // Print all text on the page
  const bodyText = await page.locator('body').textContent();
  console.log('=== PAGE TEXT ===');
  console.log(bodyText.substring(0, 3000));
  
  // Check for login form elements
  const emailInputs = await page.locator('input[type="email"], input[name="email"]').count();
  const passwordInputs = await page.locator('input[type="password"], input[name="password"]').count();
  const buttons = await page.locator('button').count();
  
  console.log('Email inputs:', emailInputs);
  console.log('Password inputs:', passwordInputs);
  console.log('Buttons:', buttons);
  
  // Print all button texts
  const buttonTexts = await page.locator('button').allTextContents();
  console.log('Button texts:', buttonTexts);
  
  // Check for any auth-related elements
  const pageContent = await page.content();
  console.log('Page contains "Sign in":', pageContent.includes('Sign in'));
  console.log('Page contains "Login":', pageContent.includes('Login'));
  console.log('Page contains "Kirish":', pageContent.includes('Kirish'));
  console.log('Page contains "Xush kelibsiz":', pageContent.includes('Xush kelibsiz'));
});

test.use({
  launchOptions: {
    executablePath: 'C:\\Users\\miste\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe',
    headless: false, // Run headed to see what's happening
  },
});
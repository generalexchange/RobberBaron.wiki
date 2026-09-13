/**
 * Bootstrap GitHub wiki by creating Home page via web UI (required before git push works).
 * Uses persistent browser profile if GITHUB_USER_DATA_DIR is set, else ephemeral context.
 */
import { chromium } from '../RobberBaron-1/scripts/node_modules/playwright/index.mjs';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WIKI_NEW_URL = 'https://github.com/generalexchange/RobberBaron/wiki/_new';
const HOME_PATH = join(__dirname, 'Home.md');

async function main() {
  const body = readFileSync(HOME_PATH, 'utf8');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to wiki new page...');
  await page.goto(WIKI_NEW_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

  const url = page.url();
  console.log('Current URL:', url);

  if (url.includes('/login')) {
    console.error('NOT_LOGGED_IN: GitHub session required. Open wiki/_new in browser while logged in as generalexchange.');
    await browser.close();
    process.exit(2);
  }

  // Title field
  const titleInput = page.locator('#gollum-editor-title, input[name="page[name]"]').first();
  if (await titleInput.count()) {
    await titleInput.fill('Home');
  }

  // Markdown body - try textarea or CodeMirror
  const textarea = page.locator('#gollum-editor-body, textarea[name="page[body]"]').first();
  if (await textarea.count()) {
    await textarea.fill(body.slice(0, 50000));
  } else {
    const cm = page.locator('.CodeMirror');
    if (await cm.count()) {
      await page.evaluate((text) => {
        const el = document.querySelector('.CodeMirror');
        if (el && el.CodeMirror) el.CodeMirror.setValue(text);
      }, body.slice(0, 50000));
    } else {
      console.error('Could not find wiki editor body field');
      await page.screenshot({ path: join(__dirname, 'bootstrap-debug.png') });
      await browser.close();
      process.exit(3);
    }
  }

  const saveBtn = page.locator('#gollum-editor-submit, button:has-text("Save Page"), input[value="Save Page"]').first();
  if (!(await saveBtn.count())) {
    console.error('Save button not found');
    await page.screenshot({ path: join(__dirname, 'bootstrap-debug.png') });
    await browser.close();
    process.exit(4);
  }

  await saveBtn.click();
  await page.waitForTimeout(5000);

  const finalUrl = page.url();
  console.log('After save URL:', finalUrl);

  if (finalUrl.includes('/wiki/Home') || finalUrl.includes('/wiki/home')) {
    console.log('BOOTSTRAP_OK');
    await browser.close();
    process.exit(0);
  }

  // Check if wiki home exists now
  await page.goto('https://github.com/generalexchange/RobberBaron/wiki/Home', { waitUntil: 'domcontentloaded' });
  const title = await page.title();
  console.log('Home page title:', title);
  if (!title.toLowerCase().includes('page not found') && !title.toLowerCase().includes('404')) {
    console.log('BOOTSTRAP_OK');
    await browser.close();
    process.exit(0);
  }

  await page.screenshot({ path: join(__dirname, 'bootstrap-debug.png') });
  console.error('BOOTSTRAP_FAILED');
  await browser.close();
  process.exit(5);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

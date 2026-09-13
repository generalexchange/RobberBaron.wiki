/**
 * Playwright v2: navigate wiki welcome page, click Create first page, submit.
 * Uses isolated profile + gh token headers (web session may still be required).
 */
import { chromium } from '../RobberBaron-1/scripts/node_modules/playwright/index.mjs';
import { execSync } from 'child_process';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROFILE = join(__dirname, '.pw-profile-v2');

function token() {
  try { return execSync('gh auth token', { encoding: 'utf8' }).trim(); } catch { return ''; }
}

async function boot(owner, repo, body) {
  const t = token();
  mkdirSync(PROFILE, { recursive: true });

  const browser = await chromium.launchPersistentContext(PROFILE, {
    headless: true,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
    extraHTTPHeaders: t ? { Authorization: `Bearer ${t}` } : {},
  });

  const page = browser.pages()[0] || await browser.newPage();

  // Visit repo wiki tab
  const wikiUrl = `https://github.com/${owner}/${repo}/wiki`;
  console.log(`[${repo}] goto ${wikiUrl}`);
  await page.goto(wikiUrl, { waitUntil: 'networkidle', timeout: 90000 });
  console.log(`[${repo}] url after wiki:`, page.url());

  // Click create first page / new page links
  const createLink = page.locator('a[href*="/wiki/_new"], a:has-text("Create the first page"), a:has-text("New Page")').first();
  if (await createLink.count()) {
    await createLink.click();
    await page.waitForLoadState('domcontentloaded');
    console.log(`[${repo}] url after create click:`, page.url());
  } else {
    await page.goto(`https://github.com/${owner}/${repo}/wiki/_new`, { waitUntil: 'networkidle', timeout: 90000 });
    console.log(`[${repo}] direct _new url:`, page.url());
  }

  if (page.url().includes('/login')) {
    await page.screenshot({ path: join(__dirname, `v2-login-${repo}.png`), fullPage: true });
    await browser.close();
    return { ok: false, error: 'LOGIN_REQUIRED', url: page.url() };
  }

  // Dump visible buttons for debug
  const buttons = await page.locator('button, input[type=submit]').allTextContents();
  console.log(`[${repo}] buttons:`, buttons.slice(0, 20));

  const titleInput = page.locator('#gollum-editor-title, input[name="page[name]"]').first();
  if (await titleInput.count()) await titleInput.fill('Home');

  const textarea = page.locator('#gollum-editor-body, textarea[name="page[body]"]').first();
  if (await textarea.count()) {
    await textarea.fill(body.slice(0, 50000));
  } else {
    await page.evaluate((text) => {
      const el = document.querySelector('.CodeMirror');
      if (el?.CodeMirror) el.CodeMirror.setValue(text);
    }, body.slice(0, 50000));
  }

  const save = page.locator('#gollum-editor-submit, button:has-text("Save Page"), input[value="Save Page"]').first();
  if (!(await save.count())) {
    const html = await page.content();
    const hasEditor = html.includes('gollum') || html.includes('wiki-pages-body');
    await page.screenshot({ path: join(__dirname, `v2-nosave-${repo}.png`), fullPage: true });
    await browser.close();
    return { ok: false, error: 'NO_SAVE_BUTTON', hasEditor, url: page.url() };
  }

  await save.click();
  await page.waitForTimeout(8000);
  const final = page.url();
  console.log(`[${repo}] final url:`, final);
  const ok = /\/wiki\/home/i.test(final);
  await browser.close();
  return { ok, url: final };
}

const robberBody = existsSync(join(__dirname, 'Home.md'))
  ? readFileSync(join(__dirname, 'Home.md'), 'utf8')
  : '# Home\n';
const floppyPath = join(dirname(__dirname), 'FloppyDisk.wiki', 'Home.md');
const floppyBody = existsSync(floppyPath) ? readFileSync(floppyPath, 'utf8') : '# Home\n';

const results = {
  RobberBaron: await boot('generalexchange', 'RobberBaron', robberBody),
  FloppyDisk: await boot('generalexchange', 'FloppyDisk', floppyBody),
};
console.log(JSON.stringify(results, null, 2));
process.exit(Object.values(results).every(r => r.ok) ? 0 : 1);

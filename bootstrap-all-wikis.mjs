/**
 * Bootstrap GitHub wikis via Playwright with gh token auth attempts.
 * Creates Home page on RobberBaron and FloppyDisk wikis.
 */
import { chromium } from '../RobberBaron-1/scripts/node_modules/playwright/index.mjs';
import { execSync } from 'child_process';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROFILE_DIR = join(__dirname, '.playwright-profile');

function getGhToken() {
  try {
    return execSync('gh auth token', { encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}

async function tryApiBootstrap(owner, repo, title, body) {
  const token = getGhToken();
  if (!token) return { ok: false, method: 'api', error: 'no token' };

  const endpoints = [
    `https://api.github.com/repos/${owner}/${repo}/wiki/pages`,
    `https://api.github.com/repos/${owner}/${repo}/wiki`,
  ];

  for (const url of endpoints) {
    for (const auth of [`Bearer ${token}`, `token ${token}`]) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            Authorization: auth,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title, body, format: 'markdown' }),
        });
        const text = await res.text();
        if (res.ok) {
          return { ok: true, method: 'api', url, status: res.status, text: text.slice(0, 200) };
        }
      } catch (e) {
        /* continue */
      }
    }
  }
  return { ok: false, method: 'api', error: 'all API endpoints failed' };
}

async function bootstrapViaBrowser(owner, repo, title, body, profileDir) {
  const token = getGhToken();
  const wikiNewUrl = `https://github.com/${owner}/${repo}/wiki/_new`;
  const wikiHomeUrl = `https://github.com/${owner}/${repo}/wiki/${title}`;

  const browser = await chromium.launch({
    headless: true,
    channel: undefined,
  });

  const contextOpts = {
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  };

  if (token) {
    contextOpts.extraHTTPHeaders = {
      Authorization: `Bearer ${token}`,
    };
  }

  const context = await browser.newContext(contextOpts);

  if (token) {
    await context.addCookies([
      {
        name: 'logged_in',
        value: 'yes',
        domain: '.github.com',
        path: '/',
      },
    ]);
  }

  const page = await context.newPage();

  // Try internal JSON endpoint from authenticated page context
  if (token) {
    const internalResult = await page.evaluate(
      async ({ owner, repo, title, body, token }) => {
        const urls = [
          `https://api.github.com/repos/${owner}/${repo}/wiki/pages`,
          `/api/v3/repos/${owner}/${repo}/wiki/pages`,
        ];
        for (const url of urls) {
          try {
            const res = await fetch(url, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/vnd.github+json',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ title, body }),
            });
            if (res.ok) return { ok: true, url, status: res.status };
          } catch (e) {
            /* continue */
          }
        }
        return { ok: false };
      },
      { owner, repo, title, body, token }
    );
    if (internalResult.ok) {
      await browser.close();
      return { ok: true, method: 'browser-fetch', detail: internalResult };
    }
  }

  console.log(`[${repo}] Navigating to ${wikiNewUrl}`);
  await page.goto(wikiNewUrl, { waitUntil: 'domcontentloaded', timeout: 90000 });
  let url = page.url();
  console.log(`[${repo}] Current URL: ${url}`);

  if (url.includes('/login')) {
    await browser.close();
    return { ok: false, method: 'browser', error: 'NOT_LOGGED_IN' };
  }

  const titleInput = page.locator('#gollum-editor-title, input[name="page[name]"], #wiki-pages-body input[type="text"]').first();
  if (await titleInput.count()) {
    await titleInput.fill(title);
  }

  const textarea = page.locator('#gollum-editor-body, textarea[name="page[body]"], #wiki-pages-body textarea').first();
  if (await textarea.count()) {
    await textarea.fill(body.slice(0, 50000));
  } else {
    await page.evaluate((text) => {
      const el = document.querySelector('.CodeMirror');
      if (el && el.CodeMirror) el.CodeMirror.setValue(text);
    }, body.slice(0, 50000));
  }

  const saveBtn = page
    .locator('#gollum-editor-submit, button:has-text("Save Page"), input[value="Save Page"], button[type="submit"]')
    .first();

  if (!(await saveBtn.count())) {
    const shot = join(__dirname, `bootstrap-debug-${repo}.png`);
    await page.screenshot({ path: shot, fullPage: true });
    await browser.close();
    return { ok: false, method: 'browser', error: 'SAVE_BUTTON_NOT_FOUND', shot };
  }

  await saveBtn.click();
  await page.waitForTimeout(8000);
  url = page.url();
  console.log(`[${repo}] After save URL: ${url}`);

  if (url.toLowerCase().includes(`/wiki/${title.toLowerCase()}`)) {
    await browser.close();
    return { ok: true, method: 'browser', url };
  }

  await page.goto(wikiHomeUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const pageTitle = await page.title();
  const content = await page.content();
  const ok =
    !pageTitle.toLowerCase().includes('404') &&
    !content.includes('This page does not exist') &&
    !content.includes('Page not found');

  if (!ok) {
    const shot = join(__dirname, `bootstrap-debug-${repo}.png`);
    await page.screenshot({ path: shot, fullPage: true });
  }

  await browser.close();
  return ok
    ? { ok: true, method: 'browser-verify', url: wikiHomeUrl }
    : { ok: false, method: 'browser', error: 'BOOTSTRAP_FAILED', pageTitle };
}

async function bootstrapRepo(owner, repo, homeBody) {
  console.log(`\n=== Bootstrapping ${owner}/${repo} wiki ===`);

  const apiResult = await tryApiBootstrap(owner, repo, 'Home', homeBody);
  console.log('API result:', JSON.stringify(apiResult));
  if (apiResult.ok) return apiResult;

  if (!existsSync(PROFILE_DIR)) mkdirSync(PROFILE_DIR, { recursive: true });
  const browserResult = await bootstrapViaBrowser(owner, repo, 'Home', homeBody, PROFILE_DIR);
  console.log('Browser result:', JSON.stringify(browserResult));
  return browserResult;
}

async function main() {
  const robberHomePath = join(__dirname, 'Home.md');
  const floppyHomePath = join(dirname(__dirname), 'FloppyDisk.wiki', 'Home.md');

  const robberBody = existsSync(robberHomePath)
    ? readFileSync(robberHomePath, 'utf8')
    : '# Home\n\nRobber Baron documentation wiki.';
  const floppyBody = existsSync(floppyHomePath)
    ? readFileSync(floppyHomePath, 'utf8')
    : '# Home\n\nFloppyDisk documentation wiki.';

  const results = {
    RobberBaron: await bootstrapRepo('generalexchange', 'RobberBaron', robberBody),
    FloppyDisk: await bootstrapRepo('generalexchange', 'FloppyDisk', floppyBody),
  };

  console.log('\n=== FINAL RESULTS ===');
  console.log(JSON.stringify(results, null, 2));

  const allOk = Object.values(results).every((r) => r.ok);
  process.exit(allOk ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

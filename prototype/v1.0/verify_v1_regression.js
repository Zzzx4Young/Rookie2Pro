#!/usr/bin/env node
/**
 * Rookie2Pro V1.0 Offline Regression & Screenshot Runner
 * Runs positive & negative assertions for all 7 PR #2 review remediation items
 * plus baseline health checks (0 console errors, 0 page errors, 0 broken images, 0 horizontal overflow)
 * on:
 *   1) Desktop source (1440x900) via file:// with all http/https blocked
 *   2) Mobile unzipped ZIP (390x844) via file:// with all http/https blocked
 *
 * Usage:
 *   node prototype/v1.0/verify_v1_regression.js [--mode desktop|mobile-zip|both] [--screenshots] [--zip /path/to.zip]
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

function loadPlaywright() {
  const candidates = [
    'playwright-core',
    'playwright',
    '/home/zzzx47/.nvm/versions/node/v22.23.1/lib/node_modules/@playwright/cli/node_modules/playwright-core'
  ];
  for (const mod of candidates) {
    try {
      return require(mod);
    } catch (_) {}
  }
  throw new Error('Could not locate playwright-core or playwright.');
}

const { chromium } = loadPlaywright();

const PROTO_DIR = __dirname;
const DEFAULT_ZIP = path.join(PROTO_DIR, 'rookie2pro-v1.0-prototype.zip');

function parseArgs(argv) {
  const opts = { mode: 'both', screenshots: false, zipPath: DEFAULT_ZIP };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--mode' && argv[i + 1]) opts.mode = argv[++i];
    else if (argv[i] === '--screenshots') opts.screenshots = true;
    else if (argv[i] === '--zip' && argv[i + 1]) opts.zipPath = argv[++i];
  }
  return opts;
}

function unzipToTemp(zipPath) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2p-v1-zip-'));
  execFileSync('python3', ['-c', `
import zipfile, sys
with zipfile.ZipFile(sys.argv[1], 'r') as zf:
    zf.extractall(sys.argv[2])
`, zipPath, tmpDir]);
  const indexPath = path.join(tmpDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Extracted index.html not found at ${indexPath}`);
  }
  return { tmpDir, indexPath };
}

async function runSuite({ label, indexPath, viewport, captureScreenshots }) {
  const results = [];
  const consoleErrors = [];
  const pageErrors = [];
  const brokenImages = [];
  const overflowRoutes = [];

  const check = (item, name, cond, expected, actual) => {
    results.push({ item, name, pass: Boolean(cond), expected, actual });
    if (!cond) {
      console.error(`  [FAIL] [${item}] ${name}\n    expected: ${expected}\n    actual:   ${actual}`);
    }
  };

  function resolveChromiumExecutable() {
    if (process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)) return process.env.CHROMIUM_PATH;
    const cacheDir = path.join(os.homedir(), '.cache', 'ms-playwright');
    if (fs.existsSync(cacheDir)) {
      const dirs = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().reverse();
      for (const d of dirs) {
        const p = path.join(cacheDir, d, 'chrome-linux64', 'chrome');
        if (fs.existsSync(p)) return p;
      }
    }
    if (fs.existsSync('/snap/bin/chromium')) return '/snap/bin/chromium';
    return undefined;
  }

  const executablePath = resolveChromiumExecutable();
  const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const context = await browser.newContext({ viewport });
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return route.abort();
    }
    return route.continue();
  });

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });

  const fileUrl = 'file://' + indexPath;
  const gotoHash = async (hash) => {
    await page.evaluate((h) => { location.hash = h; }, hash);
    await page.waitForTimeout(120);
  };
  const setRole = async (role) => {
    await page.selectOption('#roleSwitcher', role);
    await page.waitForTimeout(100);
  };
  const resetApp = async () => {
    await page.goto(fileUrl + '#explore', { waitUntil: 'load' });
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(150);
  };
  const auditRouteHealth = async (routeHash) => {
    await gotoHash(routeHash);
    const audit = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('img')];
      const badImgs = imgs.filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.getAttribute('src'));
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      return { badImgs, overflow, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth };
    });
    if (audit.badImgs.length) brokenImages.push({ routeHash, badImgs: audit.badImgs });
    if (audit.overflow) overflowRoutes.push({ routeHash, scrollW: audit.scrollW, innerW: audit.innerW });
  };

  await resetApp();

  // 0. Baseline route health (incl. photography 20-gear items & account/compare)
  const healthRoutes = [
    '#explore', '#catalog', '#product/tennis-pd-2025', '#product/bad-yonex-77play',
    '#product/lens-z-24', '#product/cof-grinder-c3', '#product/cam-sony-a7m4', '#product/cam-panasonic-g9m2',
    '#kits', '#compare', '#community', '#thread/post-2', '#hobby/outdoor-photo', '#hobby/suburban-photo', '#account', '#admin'
  ];
  for (const r of healthRoutes) {
    await auditRouteHealth(r);
  }
  check('Health', 'Zero console errors on baseline routes', consoleErrors.length === 0, '0 errors', `${consoleErrors.length}: ${consoleErrors.join('; ')}`);
  check('Health', 'Zero uncaught page errors', pageErrors.length === 0, '0 errors', `${pageErrors.length}: ${pageErrors.join('; ')}`);
  check('Health', 'Zero broken images', brokenImages.length === 0, '0 broken', JSON.stringify(brokenImages));
  check('Health', `Zero horizontal overflow (${viewport.width}x${viewport.height})`, overflowRoutes.length === 0, '0 overflow', JSON.stringify(overflowRoutes));

  // =========================================================================
  // ITEM 1 (P1 · Scenario 68): Author permission on edit modal & retract/restore
  // =========================================================================
  await resetApp();
  await setRole('member_b');
  await gotoHash('#thread/post-2');
  const p2BtnsForChen = await page.evaluate(() => ({
    hasRetract: !!document.getElementById('retractPostBtn'),
    hasEdit: !!document.getElementById('editPostBtn'),
    hasGuard: !!document.querySelector('[data-author-guard="readonly"]')
  }));
  check('P1-1', 'Non-author (陈远) cannot see retract/edit on 阿舟 post-2',
    !p2BtnsForChen.hasRetract && !p2BtnsForChen.hasEdit && p2BtnsForChen.hasGuard,
    'hasRetract=false, hasEdit=false, hasGuard=true', JSON.stringify(p2BtnsForChen));

  // Author 林小满 retracts & edits her own post
  await setRole('member_a');
  await gotoHash('#thread/post-53b-primary-only');
  const ownBtns = await page.evaluate(() => ({
    hasRetract: !!document.getElementById('retractPostBtn'),
    hasEdit: !!document.getElementById('editPostBtn')
  }));
  check('P1-1', 'Author (林小满) sees retract & edit on own post',
    ownBtns.hasRetract && ownBtns.hasEdit, 'both true', JSON.stringify(ownBtns));

  await page.click('#editPostBtn');
  await page.waitForTimeout(80);
  const modalBodyVal = await page.inputValue('#epBody');
  check('P1-1', 'Author can open edit modal and read own post body',
    modalBodyVal.includes('场景 53-B 甲独有讨论'), 'contains original body', modalBodyVal.slice(0, 40));
  await page.click('#closeModalBtn');
  await page.waitForTimeout(60);

  await page.click('#retractPostBtn');
  await page.waitForTimeout(100);
  const retractedByAuthor = await page.evaluate(() => document.body.innerText.includes('[本帖已撤回'));
  check('P1-1', 'Author can retract own post', retractedByAuthor, 'retracted banner visible', String(retractedByAuthor));

  // Switch to 陈远 (non-author) and visit retracted post
  await setRole('member_b');
  await gotoHash('#thread/post-53b-primary-only');
  const retractedNonAuthor = await page.evaluate(() => {
    const text = document.getElementById('appMain').innerText;
    return {
      showsUnavailable: text.includes('原内容已不可用'),
      leaksOriginal: text.includes('场景 53-B 甲独有讨论') || text.includes('高山星野测光'),
      hasRetract: !!document.getElementById('retractPostBtn'),
      hasEdit: !!document.getElementById('editPostBtn'),
      likeDisabled: !!document.getElementById('likePostBtn')?.disabled
    };
  });
  check('P1-1', 'Non-author (陈远) blocked from retracted body, edit modal, and restore',
    retractedNonAuthor.showsUnavailable && !retractedNonAuthor.leaksOriginal && !retractedNonAuthor.hasRetract && !retractedNonAuthor.hasEdit && retractedNonAuthor.likeDisabled,
    'unavailable=true, leaks=false, no retract/edit, likeDisabled=true', JSON.stringify(retractedNonAuthor));

  // Switch back to 林小满 and restore
  await setRole('member_a');
  await gotoHash('#thread/post-53b-primary-only');
  await page.click('#retractPostBtn');
  await page.waitForTimeout(100);
  const restoredByAuthor = await page.evaluate(() => !document.body.innerText.includes('[本帖已撤回'));
  check('P1-1', 'Author can restore own retracted post', restoredByAuthor, 'retracted banner cleared', String(restoredByAuthor));

  // =========================================================================
  // ITEM 2 (P1 · Scenario 67): Default auth consistency + display_only/revoked history suppression
  // =========================================================================
  await resetApp();
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(100);
  const defaultAuthCheck = await page.evaluate(() => {
    const raw = localStorage.getItem('r2p_v1_proto_state_20261219');
    const st = raw ? JSON.parse(raw) : null;
    return {
      ledgerTmallMode: st?.remed?.channelLedger?.tmall?.mode,
      ledgerTmallRetain: st?.remed?.channelLedger?.tmall?.retainHistory,
      chTmallStatus: st?.channels?.tmall?.status,
      chTmallRetain: st?.channels?.tmall?.retainHistory
    };
  });
  check('P1-2', 'Default Tmall authorization consistent between M-01 ledger and frontend channels',
    defaultAuthCheck.ledgerTmallMode === 'full' && defaultAuthCheck.chTmallStatus === 'active' && defaultAuthCheck.ledgerTmallRetain === true && defaultAuthCheck.chTmallRetain === true,
    'ledger=full/retain=true, channel=active/retain=true', JSON.stringify(defaultAuthCheck));

  // Scenario 66 sanity check under consistent defaults (Channel static range separated from official dual price)
  await gotoHash('#product/tennis-pd-2025');
  const g2Range = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  await page.click('[data-select-variant="g3"]');
  await page.waitForTimeout(100);
  const g3Range = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  check('P1-2', 'Scenario 66 G2/G3 channel static ranges intact (multi-price range vs single value, no official mix)',
    g2Range === '¥1,480–1,520' && g3Range === '¥1,540',
    'G2=¥1,480–1,520, G3=¥1,540', `G2=${g2Range}, G3=${g3Range}`);

  // Set Tmall -> display_only, JD -> revoked; switch to guest
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(100);
  await page.click('[data-m01-act="display_only"][data-m01-ch="tmall"]');
  await page.waitForTimeout(80);
  await page.click('[data-m01-act="revoke"][data-m01-ch="jd"]');
  await page.waitForTimeout(80);
  await setRole('guest');

  await gotoHash('#product/bad-yonex-77play');
  const yonexCheck = await page.evaluate(() => {
    const mainTxt = document.getElementById('appMain').innerText;
    return {
      hasSuppressedRow: !!document.querySelector('[data-quote-history-suppressed="true"]'),
      hasHistRestricted: !!document.querySelector('[data-history-restricted="true"]'),
      leaks329: mainTxt.includes('329'),
      leaks339: mainTxt.includes('339')
    };
  });
  check('P1-2', 'Display-only Tmall hides historical ¥329 quote & ¥339/329 history chart on bad-yonex-77play',
    yonexCheck.hasSuppressedRow && yonexCheck.hasHistRestricted && !yonexCheck.leaks329 && !yonexCheck.leaks339,
    'suppressed=true, histRestricted=true, leaks329=false, leaks339=false', JSON.stringify(yonexCheck));

  await gotoHash('#product/lens-z-18-140');
  const lens18140Check = await page.evaluate(() => {
    const mainTxt = document.getElementById('appMain').innerText;
    return {
      hasMissingBanner: !!document.querySelector('[data-detail-price-status="missing"]'),
      hasHistRestricted: !!document.querySelector('[data-history-restricted="true"]'),
      leaks3899: mainTxt.includes('3,899') || mainTxt.includes('3899'),
      leaks3799: mainTxt.includes('3,799') || mainTxt.includes('3799')
    };
  });
  check('P1-2', 'Revoked JD removes current range AND derived ¥3,899/3,799 history chart on lens-z-18-140',
    lens18140Check.hasMissingBanner && lens18140Check.hasHistRestricted && !lens18140Check.leaks3899 && !lens18140Check.leaks3799,
    'missing=true, histRestricted=true, leaks3899=false, leaks3799=false', JSON.stringify(lens18140Check));

  // =========================================================================
  // ITEM 3 (Static Reference Price Option A · Scenario 15 & 67): No 24h/7d auto-expiry & zero polling
  // =========================================================================
  await resetApp();
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(100);

  const noOldPolling = await page.evaluate(() => ({
    has7DaySimBtn: !!document.getElementById('run7DaySimBtn'),
    hasOld24hBtn: !!document.getElementById('simQuoteExpiryBtn')
  }));
  check('P2-3', 'Legacy 24h/7d expiry & 7-day polling UI removed from Admin console',
    !noOldPolling.has7DaySimBtn && !noOldPolling.hasOld24hBtn,
    'both false', JSON.stringify(noOldPolling));

  // Advance simulated clock by 48h and 9 days: static prices MUST NOT auto-expire!
  await page.click('[data-m01-clock="2026-12-22 15:45:00"]');
  await page.waitForTimeout(80);
  if (captureScreenshots) {
    await page.screenshot({ path: path.join(PROTO_DIR, 'screenshots', '18-remed-m01-ledger-desktop.png'), fullPage: false });
  }
  await gotoHash('#product/cyc-giant-escape');
  const escAfter9d = await page.evaluate(() => ({
    officialPrice: document.querySelector('[data-official-budget-price]')?.getAttribute('data-official-budget-price'),
    channelRange: document.querySelector('[data-detail-price-range]')?.getAttribute('data-detail-price-range'),
    hasCaptchaBtn: !!document.getElementById('toggleJdCaptchaBtn')
  }));
  await gotoHash('#product/climb-shoe-finale');
  const finAfter9d = await page.evaluate(() => ({
    officialPrice: document.querySelector('[data-official-budget-price]')?.getAttribute('data-official-budget-price'),
    channelRange: document.querySelector('[data-detail-price-range]')?.getAttribute('data-detail-price-range')
  }));
  check('P2-3', 'After 9 days elapsed: static official & channel prices stay valid (0 auto-expiry, 0 polling, no capture-pause btn)',
    escAfter9d.officialPrice === '2498' && escAfter9d.channelRange === '¥2,498' && !escAfter9d.hasCaptchaBtn &&
    finAfter9d.officialPrice === '899' && finAfter9d.channelRange === '¥899',
    'Escape=2498/¥2,498, Finale=899/¥899, no captcha btn', JSON.stringify({ escAfter9d, finAfter9d }));

  // =========================================================================
  // ITEM 4 (P2 · Scenario 53-A): Variant- & quantity-aware kit lens deduplication
  // =========================================================================
  await resetApp();
  await gotoHash('#kits');
  await page.click('.demo-drawer summary');
  await page.click('#preset53ADedupeBtn');
  await page.waitForTimeout(120);
  const dedupe1 = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    badge: document.querySelector('[data-dedupe-status]')?.getAttribute('data-dedupe-status'),
    lineTotal: document.querySelector('[data-kit-line-total="1"]')?.innerText.trim(),
    hasSimMark: document.getElementById('appMain').innerText.includes('[模拟样本]')
  }));
  check('P2-4', '53-A same-variant kit lens qty=1 deduped (total ¥4,199, labeled [模拟样本])',
    dedupe1.total === '4199' && dedupe1.badge === 'full' && dedupe1.lineTotal.includes('¥0') && dedupe1.hasSimMark,
    'total=4199, badge=full, lineTotal=¥0, hasSimMark=true', JSON.stringify(dedupe1));

  if (captureScreenshots) {
    await page.screenshot({ path: path.join(PROTO_DIR, 'screenshots', '05-kits-budget-desktop.png'), fullPage: false });
  }

  // Qty = 2 -> 1 deduped + 1 billed (4199 + 1199 = 5398)
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(100);
  const dedupe2 = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    badge: document.querySelector('[data-dedupe-status]')?.getAttribute('data-dedupe-status')
  }));
  check('P2-4', '53-A same-variant kit lens qty=2 charges extra 1 unit (total ¥5,398)',
    dedupe2.total === '5398' && dedupe2.badge === 'partial',
    'total=5398, badge=partial', JSON.stringify(dedupe2));

  // Switch qty back to 1 and variant to silver -> different variant billed (4199 + 1299 = 5498)
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="-1"]');
  await page.waitForTimeout(80);
  await page.selectOption('[data-kit-variant="1"]', 'z-1650-silver');
  await page.waitForTimeout(100);
  const dedupeDiff = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    badge: document.querySelector('[data-dedupe-status]')?.getAttribute('data-dedupe-status')
  }));
  check('P2-4', '53-A different variant (silver) not deduped (total ¥5,498)',
    dedupeDiff.total === '5498' && dedupeDiff.badge === 'diff-variant',
    'total=5498, badge=diff-variant', JSON.stringify(dedupeDiff));

  // 3-way compatibility check
  await page.click('.demo-drawer summary');
  await page.click('#swapCompatibleBtn');
  await page.waitForTimeout(80);
  const cCompat = await page.getAttribute('[data-kit-compat-status]', 'data-kit-compat-status');
  await page.click('.demo-drawer summary');
  await page.click('#swapIncompatibleBtn');
  await page.waitForTimeout(80);
  const cIncompat = await page.evaluate(() => ({
    st: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-compat-status'),
    usable: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-usable')
  }));
  await page.click('.demo-drawer summary');
  await page.click('#swapUnknownCompatBtn');
  await page.waitForTimeout(80);
  const cUnknown = await page.evaluate(() => ({
    st: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-compat-status'),
    usable: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-usable')
  }));
  check('P2-4', '53-A 3-way compatibility (compatible / incompatible / unknown)',
    cCompat === 'compatible' && cIncompat.st === 'incompatible' && cIncompat.usable === 'false' && cUnknown.st === 'unknown' && cUnknown.usable === 'false',
    'compatible, incompatible(usable=false), unknown(usable=false)',
    JSON.stringify({ cCompat, cIncompat, cUnknown }));

  // =========================================================================
  // ITEM 5 (P2 · Scenario 53-B): Unique + overlapping posts & collections, permissions, bidirectional merge & rollback
  // =========================================================================
  await resetApp();
  const read53BCounts = async () => page.evaluate(() => {
    const colEls = [...document.querySelectorAll('[data-collection-id]')];
    const postLinks = [...document.querySelectorAll('.post-list a[href^="#thread/"]')].map((a) => a.getAttribute('href'));
    const uniquePosts = [...new Set(postLinks)];
    return {
      hash: location.hash,
      posts: uniquePosts,
      colIds: colEls.map((e) => e.getAttribute('data-collection-id')),
      privCount: colEls.filter((e) => e.getAttribute('data-collection-visibility') === 'private').length
    };
  });

  // Pre-merge as member_a (林小满)
  await setRole('member_a');
  await gotoHash('#hobby/outdoor-photo');
  const prePriA = await read53BCounts();
  await gotoHash('#hobby/suburban-photo');
  const preSubA = await read53BCounts();
  check('P2-5', 'Pre-merge member_a sees 2 posts & 3 collections (1 private) on both outdoor-photo & suburban-photo',
    prePriA.posts.length === 2 && prePriA.colIds.length === 3 && prePriA.privCount === 1 &&
    preSubA.posts.length === 2 && preSubA.colIds.length === 3 && preSubA.privCount === 1,
    'each: 2 posts, 3 cols, 1 private', JSON.stringify({ prePriA, preSubA }));

  // Pre-merge as member_b (陈远): 0 private leaked, merge attempt blocked
  await setRole('member_b');
  await gotoHash('#hobby/suburban-photo');
  const preSubB = await read53BCounts();
  await page.click('#tryUserMergeBtn');
  await page.waitForTimeout(80);
  const blockedMsg = await page.evaluate(() => document.getElementById('suburbanMergeFb')?.innerText || '');
  check('P2-5', 'Pre-merge member_b sees 0 private collections & cannot confirm merge',
    preSubB.colIds.length === 2 && preSubB.privCount === 0 && blockedMsg.includes('权限拦截'),
    '2 public cols, 0 private, blocked message', JSON.stringify({ preSubB, blockedMsg }));

  // Admin merges into outdoor-photo (甲)
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('#simCatMergeBtn');
  await page.waitForTimeout(100);
  if (captureScreenshots) {
    await page.screenshot({ path: path.join(PROTO_DIR, 'screenshots', '17-remed-p001-scope-desktop.png'), fullPage: false });
  }

  // Verify redirect & merged counts for member_a and member_b
  await setRole('member_a');
  await gotoHash('#hobby/suburban-photo');
  const mergedPriA = await read53BCounts();
  check('P2-5', 'Merged into outdoor-photo: redirect works, member_a sees 3 deduped posts & 5 deduped cols (2 private)',
    mergedPriA.hash.startsWith('#hobby/outdoor-photo') && mergedPriA.posts.length === 3 && mergedPriA.colIds.length === 5 && mergedPriA.privCount === 2,
    'hash=#hobby/outdoor-photo..., 3 posts, 5 cols, 2 private', JSON.stringify(mergedPriA));

  await setRole('member_b');
  await gotoHash('#hobby/outdoor-photo');
  const mergedPriB = await read53BCounts();
  check('P2-5', 'Merged into outdoor-photo: member_b sees 3 public cols & 0 private leaked',
    mergedPriB.colIds.length === 3 && mergedPriB.privCount === 0,
    '3 public cols, 0 private', JSON.stringify(mergedPriB));

  // Admin rolls back
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('#simCatRollbackBtn');
  await page.waitForTimeout(100);
  await setRole('member_a');
  await gotoHash('#hobby/suburban-photo');
  const rolledSubA = await read53BCounts();
  check('P2-5', 'Rollback restores suburban-photo independent link, 2 posts & 3 cols (1 private)',
    rolledSubA.hash === '#hobby/suburban-photo' && rolledSubA.posts.length === 2 && rolledSubA.colIds.length === 3 && rolledSubA.privCount === 1,
    'hash=#hobby/suburban-photo, 2 posts, 3 cols, 1 private', JSON.stringify(rolledSubA));

  // Bidirectional check: Admin selects suburban-photo (乙) as primary and merges!
  await setRole('admin');
  await gotoHash('#admin');
  await page.selectOption('#simCatPrimarySel', 'suburban-photo');
  await page.waitForTimeout(80);
  await page.click('#simCatMergeBtn');
  await page.waitForTimeout(100);
  await setRole('member_a');
  await gotoHash('#hobby/outdoor-photo');
  const mergedSubA = await read53BCounts();
  check('P2-5', 'Bidirectional merge (suburban-photo as primary): outdoor-photo redirects & merges 3 posts / 5 cols',
    mergedSubA.hash.startsWith('#hobby/suburban-photo') && mergedSubA.posts.length === 3 && mergedSubA.colIds.length === 5 && mergedSubA.privCount === 2,
    'hash=#hobby/suburban-photo..., 3 posts, 5 cols, 2 private', JSON.stringify(mergedSubA));

  // =========================================================================
  // ITEM 6 (P2 · AI Modal Drawer Focus Management)
  // =========================================================================
  await resetApp();
  await page.focus('#openAiBtn');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(120);
  const aiOpenFocus = await page.evaluate(() => {
    const drawer = document.querySelector('#aiBackdrop .ai-drawer');
    return {
      open: !document.getElementById('aiBackdrop').hidden,
      inDrawer: !!(drawer && drawer.contains(document.activeElement)),
      activeId: document.activeElement?.id || document.activeElement?.tagName
    };
  });
  check('P2-6', 'AI drawer opens via keyboard Enter and moves focus inside drawer',
    aiOpenFocus.open && aiOpenFocus.inDrawer, 'open=true, inDrawer=true', JSON.stringify(aiOpenFocus));

  let escapedTrap = false;
  const visitedIds = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const st = await page.evaluate(() => {
      const drawer = document.querySelector('#aiBackdrop .ai-drawer');
      return { inDrawer: !!(drawer && drawer.contains(document.activeElement)), id: document.activeElement?.id || document.activeElement?.tagName };
    });
    visitedIds.push(st.id);
    if (!st.inDrawer) escapedTrap = true;
  }
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Shift+Tab');
    const st = await page.evaluate(() => {
      const drawer = document.querySelector('#aiBackdrop .ai-drawer');
      return { inDrawer: !!(drawer && drawer.contains(document.activeElement)) };
    });
    if (!st.inDrawer) escapedTrap = true;
  }
  check('P2-6', 'Tab / Shift+Tab stays trapped inside AI drawer (never leaks to background)',
    !escapedTrap, 'escapedTrap=false', `escapedTrap=${escapedTrap}, sample=${visitedIds.slice(0, 5).join(',')}`);

  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  const aiCloseFocus = await page.evaluate(() => ({
    closed: document.getElementById('aiBackdrop').hidden,
    activeId: document.activeElement?.id
  }));
  check('P2-6', 'Escape closes AI drawer and restores focus to #openAiBtn',
    aiCloseFocus.closed && aiCloseFocus.activeId === 'openAiBtn',
    'closed=true, activeId=openAiBtn', JSON.stringify(aiCloseFocus));

  // =========================================================================
  // ITEM 7 (P2 · Catalog Independent Brand & Scenario Filters)
  // =========================================================================
  await resetApp();
  await gotoHash('#catalog');
  const facetInit = await page.evaluate(() => ({
    hasBrandSel: !!document.getElementById('catBrandSelect'),
    hasScenarioSel: !!document.getElementById('catScenarioSelect'),
    brandOpts: document.getElementById('catBrandSelect')?.options.length || 0,
    scenarioOpts: document.getElementById('catScenarioSelect')?.options.length || 0
  }));
  check('P2-7', 'Catalog exposes independent Brand & Scenario selects to guests without login',
    facetInit.hasBrandSel && facetInit.hasScenarioSel && facetInit.brandOpts > 5 && facetInit.scenarioOpts > 5,
    'both visible with >5 options', JSON.stringify(facetInit));

  await page.selectOption('#catBrandSelect', 'Babolat 百保力');
  await page.waitForTimeout(100);
  const babolatCount = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  await page.selectOption('#catScenarioSelect', '俱乐部比赛');
  await page.waitForTimeout(100);
  const babolatMatchCount = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  check('P2-7', 'Independent Brand (Babolat) + Scenario (俱乐部比赛) filters narrow catalog accurately',
    babolatCount === '2' && babolatMatchCount === '1',
    'babolat=2, babolat+match=1', `babolat=${babolatCount}, babolat+match=${babolatMatchCount}`);

  if (captureScreenshots) {
    await page.selectOption('#catBrandSelect', 'all');
    await page.selectOption('#catScenarioSelect', 'all');
    await page.waitForTimeout(80);
    await page.screenshot({ path: path.join(PROTO_DIR, 'screenshots', '23-scenario66-67-pricing-policy-desktop.png'), fullPage: false });
  }

  // Category-adaptive scenarios: switch hobby to photography -> 俱乐部比赛 disappears, 旅行轻装 appears
  await page.click('[data-cat-hobby="photography"]');
  await page.waitForTimeout(120);
  const photoScenarios = await page.evaluate(() =>
    [...document.getElementById('catScenarioSelect').options].map((o) => o.value)
  );
  check('P2-7', 'Scenario options adapt to selected hobby (photography has 旅行轻装, drops 俱乐部比赛)',
    photoScenarios.includes('旅行轻装') && !photoScenarios.includes('俱乐部比赛'),
    'includes 旅行轻装, excludes 俱乐部比赛', JSON.stringify(photoScenarios));

  // Decision scenarios use the same blocked-network browser as the baseline.
  page.setDefaultTimeout(3500);
  const stateOf = () => page.evaluate(() => {
    const key = 'r2p_v1_proto_state_20261219';
    return {...JSON.parse(localStorage.getItem(key)), ...JSON.parse(sessionStorage.getItem(key))};
  });
  const click = selector => page.locator(selector).first().click();
  const visible = selector => page.locator(selector).first().isVisible();
  const mainText = () => page.innerText('#appMain');
  const expectCase = (id, name, pass) => {
    console.log(id, name, pass ? 'PASS' : 'FAIL');
    check(id, name, pass, true, pass);
  };
  const budget = async value => {
    await page.fill('#kitBudgetInput', value);
    await page.dispatchEvent('#kitBudgetInput','change');
  };
  const checkExplore = async label => {
    const main = page.locator('#appMain');
    expectCase('A-006', label + ' category filters', await visible('#appMain [data-cat="racket"]'));
    expectCase('A-006', label + ' no recommendation area or controls',
      !/兴趣推荐|不感兴趣|个性化|恢复推荐/.test(await main.textContent()) &&
      await main.locator('a.chip[href^="#hobby/"], [data-dislike-hobby], #exploreTogglePersBtn, #togglePersonalizeBtn, #restoreDislikedBtn').count() === 0);
  };
  await resetApp();
  await checkExplore('guest');
  await page.fill('#globalSearchInput','孤岛观察XYZ');
  await page.press('#globalSearchInput','Enter');
  await click('[data-action="go-forum-new"]');
  await click('#cancelLoginPrompt');
  expectCase('A-003','cancel',await page.inputValue('#roleSwitcher') === 'guest');
  await click('[data-action="go-forum-new"]');
  await click('#confirmDemoLogin');
  await page.waitForSelector('#cpTitle');
  expectCase('A-003','prefill',(await page.inputValue('#cpTitle')).includes('孤岛观察XYZ'));
  await gotoHash('#explore');
  await click('[data-cat="racket"]');
  expectCase('A-001','category browse',await visible('.activity-tile[href="#hobby/tennis"]') && !await visible('.activity-tile[href="#hobby/coffee"]'));
  await checkExplore('filtered');
  const original = await page.evaluate(() => {
    const key = 'r2p_v1_proto_state_20261219';
    const data = JSON.parse(localStorage.getItem(key));
    const member = data.accounts.member_a;
    member.dislikedHobbies = ['tennis'];
    member.aiMemory.items.push({id: 'mem-test', text: '偏好摄影', source: '个人中心手动维护'});
    localStorage.setItem(key, JSON.stringify(data));
    return member;
  });
  await page.reload();
  for (const enabled of [false, true]) {
    await checkExplore('before toggle to ' + enabled);
    await gotoHash('#account');
    await click('#togglePersonalizeBtn');
    await page.reload();
    expectCase('A-006', 'persisted ' + enabled,
      (await stateOf()).accounts.member_a.personalizationEnabled === enabled &&
      (await page.innerText('#togglePersonalizeBtn')).includes(enabled ? '关闭' : '开启'));
    await gotoHash('#explore');
    const member = (await stateOf()).accounts.member_a;
    for (const field of ['defaultBudget', 'followedHobbies', 'dislikedHobbies', 'browseHistory',
      'searchHistory', 'savedGearIds', 'savedWikiIds', 'savedPostIds', 'aiMemory']) {
      expectCase('A-006', field + ' retained ' + enabled,
        JSON.stringify(member[field]) === JSON.stringify(original[field]));
    }
  }
  await gotoHash('#hobby/climbing');
  expectCase('A-008','no risk label',!/(高风险|风险提示)/.test(await page.innerText('#appMain section.panel-dark')));
  await setRole('guest');
  await gotoHash('#product/cam-z30');
  await click('#askForumProdBtn');
  await gotoHash('#kits');
  expectCase('B-015','leave',!await visible('#r2pModal') && (await stateOf()).role === 'guest');
  await click('#clearKitBtn');
  await gotoHash('#product/cam-z30');
  expectCase('B-006/B-022','detail versions & two-zone static pricing',await visible('[data-select-variant]') && await visible('[data-official-price-zone]') && await visible('[data-channel-price-zone]'));
  await click('#toggleOwnedBtn');
  await click('#addToKitBtn');
  page.once('dialog', d => d.accept('1'));
  await click('#addToKitBtn');
  await page.locator('[data-select-variant]:not(.active)').first().click();
  for (let i=0;i<4;i++) await click('#addToKitBtn');
  const lines = (await stateOf()).activeKit.items;
  expectCase('C-010','temporary product cap & exact-spec owned isolation',
    lines.length===2 && lines[0].qty===2 && lines[0].ownedQty===1 && !lines[0].owned &&
    lines[1].qty===3 && !lines[1].owned && (lines[1].ownedQty||0)===0);
  await gotoHash('#kits');
  await click('[data-kit-owned-btn="0"]');
  await click('[data-kit-owned-btn="1"]');
  await budget('0');
  expectCase('C-004','owned only',(await mainText()).includes('符合预算'));
  await click('[data-kit-owned-btn="0"]');
  expectCase('C-004','zero',(await mainText()).includes('超出预算') || (await mainText()).includes('超预算'));
  await budget('');
  expectCase('C-004','blank',(await mainText()).includes('未设预算上限'));
  await click('#shareKitBtn');
  await click('#confirmCreateShareBtn');
  expectCase('C-018','guest share',await visible('#confirmDemoLogin') && !Object.keys((await stateOf()).sharedSnapshots).length);
  await click('#cancelLoginPrompt');
  await gotoHash('#compare');
  await click('[data-cmp-preset="cameras"]');
  const camera = await mainText();
  await click('[data-cmp-preset="badminton"]');
  expectCase('B-017','spec rows',camera.includes('卡口') && (await mainText()).includes('穿线状态') && !(await mainText()).includes('卡口'));
  await click('#saveComparison');
  await click('#cancelLoginPrompt');
  await click('#saveComparison');
  await click('#confirmDemoLogin');
  expectCase('B-018','no migration',!await visible('[data-load-comparison]'));
  for(let i=0;i<2;i++) {
    page.once('dialog', d => d.accept('我的私有对比'));
    await click('#saveComparison');
  }
  expectCase('B-018','same name',await page.locator('[data-load-comparison]').count()===2);
  await gotoHash('#kits');
  await budget('12345');
  await click('#saveKitBtn');
  await click('#saveKitBtn');
  const saved = (await stateOf()).savedKits;
  expectCase('C-015','save as',saved.length===2 && saved[0].id!==saved[1].id);
  for(const role of ['member_b','guest','member_a']) {
    await gotoHash('#compare');
    await setRole(role);
    await click('[data-cmp-tab="gear"]');
    const own = role === 'member_a';
    const hasComparison = (await mainText()).includes('我的私有对比');
    await click('[data-cmp-tab="kit"]');
    const hasKit = await page.locator('#cmpKitA option[value="'+saved[0].id+'"]').count();
    await gotoHash('#kits');
    const cleared = await page.inputValue('#kitBudgetInput') !== '12345';
    await gotoHash('#kits/'+saved[0].id);
    const access = own ? await page.inputValue('#kitBudgetInput') === '12345' : (await mainText()).includes('无权查看') && !await visible('#kitBudgetInput');
    expectCase('C-014',role,hasComparison===own && Boolean(hasKit)===own && (await stateOf()).savedKits.length===(own?2:0) && cleared && access);
  }
  await gotoHash('#kits');
  await click('.demo-drawer summary');
  await click('#swapIncompatibleBtn');
  await page.evaluate(() => {
    const key = 'r2p_v1_proto_state_20261219';
    const s = JSON.parse(sessionStorage.getItem(key));
    s.activeKit.items.push({productId:'lens-weight-300',variantId:'std-300',qty:1});
    sessionStorage.setItem(key,JSON.stringify(s));
  });
  await page.reload();
  expectCase('C-008','mixed',await visible('[data-compat-panel="incompatible"]') && await visible('[data-compat-panel="unknown"]') && !(await mainText()).includes('核验通过'));
  await click('#openTplBtn');
  const priorDrafts = (await stateOf()).kitDrafts.length;
  await click('#modalBody [data-copy-kit]');
  await click('#newTemplateCopy');
  expectCase('C-011','copy',(await stateOf()).kitDrafts.length===priorDrafts+1);
  await budget('3333');
  await click('#openTplBtn');
  await click('#modalBody [data-copy-kit]');
  await click('#replaceTemplate');
  await click('#undoKit');
  expectCase('C-011','undo',(await stateOf()).kitDrafts.length===priorDrafts+1 && (await stateOf()).activeKit.budget===3333 && !(await stateOf()).undoKit);
  await gotoHash('#thread/post-1');
  const reportCount = (await stateOf()).reports.length;
  for(const accept of [false,true]) {
    page.once('dialog',d=>accept?d.accept():d.dismiss());
    await click('[data-report-reply="-1"]');
    expectCase('D-006',accept?'confirm':'cancel',(await stateOf()).reports.length===reportCount+Number(accept));
  }
  await gotoHash('#community');
  await click('[data-fsort="unanswered"]');
  expectCase('D-010','zero visible',await page.evaluate(()=>{
    const posts=JSON.parse(localStorage.getItem('r2p_v1_proto_state_20261219')).posts;
    const cards=[...document.querySelectorAll('[data-post-id]')];
    return cards.length>0 && cards.every(c=>!posts.find(p=>p.id===c.dataset.postId).replies.some(r=>!r.hiddenByAdmin));
  }));
  for(const [method,code] of [['sms','123456'],['email','654321'],['wechat',null]]) {
    await resetApp();
    await gotoHash('#account');
    await click('#openPcAuthBtn');
    await click('[data-auth-tab="'+method+'"]');
    const submit = async good => {
      if (!code) return click(good?'#wxConfirmBtn':'#wxFailBtn');
      const field = method==='sms'?'#authSmsCode':'#authEmailCode';
      await page.fill(field,good?code:'999999');
      await page.press(field,'Enter');
    };
    await submit(false);
    const failed = (await page.innerText('#authErr')).length>0 && await page.inputValue('#roleSwitcher')==='guest';
    await submit(true);
    expectCase('D-011',method,failed && (await stateOf()).role!=='guest');
  }
  await resetApp();
  await gotoHash('#community');
  await click('#openComposeBtn');
  expectCase('C-018','guest compose blocked',await visible('#confirmDemoLogin'));
  await click('#cancelLoginPrompt');
  await gotoHash('#thread/post-1');
  await page.fill('#replyInput','访客回复演练');
  await page.locator('#replyForm').evaluate(f=>f.requestSubmit());
  expectCase('C-018','guest reply blocked',await visible('#confirmDemoLogin'));
  await click('#cancelLoginPrompt');
  await click('[data-report-reply="-1"]');
  expectCase('D-006','guest report blocked',await visible('#confirmDemoLogin'));
  await click('#cancelLoginPrompt');
  await gotoHash('#product/cam-z30');
  await click('#askForumProdBtn');
  await click('#cancelLoginPrompt');
  const guest = await page.inputValue('#roleSwitcher')==='guest';
  await click('#askForumProdBtn');
  await click('#confirmDemoLogin');
  await page.waitForSelector('#cpTitle');
  expectCase('B-015','cancel then confirm',guest && (await page.inputValue('#cpTitle')).includes('Z30'));
  await gotoHash('#kits');
  await click('#shareKitBtn');
  await click('#confirmCreateShareBtn');
  expectCase('C-018','member share',Object.values((await stateOf()).sharedSnapshots)[0]?.budget===null);
  await gotoHash('#explore');
  await click('#openAiBtn');
  await click('[data-feedback]');
  await click('[data-ai-report-err]');
  await click('[data-ai-report-err]');
  const feedbackState = await stateOf();
  expectCase('A-018','feedback + duplicate',feedbackState.aiMessages[0].feedback==='有帮助' && feedbackState.aiGov.aiErrorReports[0].count===2);
  await click('#closeAiBtn');
  await setRole('admin');
  await gotoHash('#admin');
  await click('[data-ad-tab="aiGov"]');
  await click('#simFallbackSuccessBtn');
  await click('#toggleGlobalBudgetBtn');
  const gov = (await stateOf()).aiGov;
  expectCase('D-022','local fallback and pause',gov.routingSimNote.includes('备用') && gov.globalBudgetExhausted);
  await resetApp();
  await setRole('member_a');
  await page.evaluate(()=>{
    const key='r2p_v1_proto_state_20261219';
    const s=JSON.parse(sessionStorage.getItem(key));
    s.activeKit.items=[{productId:'cyc-giant-escape',variantId:'size-m-black',qty:1}];
    sessionStorage.setItem(key,JSON.stringify(s));
  });
  await page.reload();
  for (const [time, valid] of [['2026-12-13 15:45:01', true], ['2026-12-13 15:45:00', false]]) {
    await page.evaluate((t) => {
      const p = R2P_DATA.products.find((x) => x.id === 'cyc-giant-escape');
      p.variants[0].skus[0].quotes[0].expiresAt = t;
      p.variants[0].officialPricing.regularPrice.expiresAt = t;
    }, time);
    await gotoHash('#product/cyc-giant-escape');
    const liveCh = await visible('[data-detail-price-range]');
    const liveOff = await visible('[data-official-budget-price]');
    await gotoHash('#kits');
    expectCase('B-012', 'explicit source deadline ' + time, liveCh === valid && liveOff === valid && (await mainText()).includes('暂不判定是否超预算') !== valid);
  }
  for (const status of ['revoked', 'unauthorized', 'display_only']) {
    await page.evaluate((mode) => {
      const key = 'r2p_v1_proto_state_20261219';
      const s = JSON.parse(localStorage.getItem(key));
      s.channels.jd.status = mode;
      s.channels.jd.allowCompare = mode === 'active';
      localStorage.setItem(key, JSON.stringify(s));
    }, status);
    await page.reload();
    await gotoHash('#product/cyc-giant-escape');
    expectCase('B-011', 'channel ' + status + ' removes channel range without affecting official price',
      (await page.innerText('[data-channel-price-zone]')).includes('暂无可比渠道价') &&
      !await visible('[data-detail-price-range]') &&
      await page.getAttribute('[data-official-budget-price]', 'data-official-budget-price') === '2498' &&
      !await visible('#toggleJdCaptchaBtn'));
  }
  await resetApp();
  // In-memory fixture only. No extra category is shipped in data.js.
  await page.evaluate(()=>{
    const data=R2P_DATA;
    const h=structuredClone(data.hobbies[0]);
    Object.assign(h,{id:'fixture',name:'扩展示例',wikiTerms:['fixture-term'],relatedGearIds:['fixture-a','fixture-b']});
    data.hobbies.push(h);
    data.wikiTerms.push({...structuredClone(data.wikiTerms[0]),id:'fixture-term',hobbyIds:['fixture'],title:'扩展知识'});
    for (const suffix of ['a','b']) {
      const p=structuredClone(data.products.find(p=>p.id==='cyc-giant-escape'));
      Object.assign(p,{id:'fixture-'+suffix,model:'Fixture '+suffix,hobbyId:h.id,name:'扩展商品'+suffix,gearCategory:'扩展装备',wikiTerms:h.wikiTerms});
      if (suffix==='a') Object.assign(p.specs,{扩展参数:'样本',另一参数:'选项'});
      else p.inapplicableSpecs=['另一参数'];
      data.products.push(p);
      data.communityKits.push({...structuredClone(data.communityKits[0]),id:'fixture-kit-'+suffix,hobbyId:h.id,name:'扩展套装'+suffix,items:[{productId:p.id,variantId:p.variants[0].id,qty:1}]});
    }
    document.getElementById('resetProtoBtn').click();
  });
  await page.fill('#globalSearchInput','扩展示例');
  await page.press('#globalSearchInput','Enter');
  const found=await page.locator('a[href="#hobby/fixture"]').count();
  await gotoHash('#hobby/fixture');
  const term=(await mainText()).includes('扩展知识');
  await gotoHash('#catalog');
  await click('[data-catbar-toggle]');
  await click('[data-cat-hobby="fixture"]');
  const count=await page.locator('[data-product-id^="fixture-"]').count();
  expectCase('C-024','extra category + knowledge + catalog',found>=2 && term && count===2);
  for (const id of ['fixture-a','fixture-b']) await click('[data-toggle-cmp="'+id+'"]');
  await gotoHash('#compare');
  const specText=await mainText();
  expectCase('B-017','dynamic + missing + N/A',specText.includes('扩展参数') && specText.includes('暂无数据') && specText.includes('不适用'));
  await click('[data-cmp-tab="kit"]');
  await page.selectOption('#cmpKitA','fixture-kit-a');
  await page.selectOption('#cmpKitB','fixture-kit-b');
  const kitText=await mainText();
  expectCase('C-024','extra kit pair',kitText.includes('扩展商品a') && kitText.includes('扩展商品b'));
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await click('#openAddBtn');
  await click('[data-pick-hobby="fixture"]');
  await click('[data-pick-gear="fixture-a"]');
  expectCase('C-024','extra builder',(await stateOf()).activeKit.items[0].productId==='fixture-a');
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  await budget('4567');
  await click('#saveKitBtn');
  const ownerKit=(await stateOf()).savedKits[0];
  await budget('7654');
  const freshTab=await context.newPage();
  await freshTab.goto(fileUrl+'#kits');
  expectCase('C-014','new session',await freshTab.inputValue('#kitBudgetInput')!=='7654');
  await freshTab.close();
  await gotoHash('#account');
  await click('#logoutBtn');
  await gotoHash('#kits');
  await click('#toggleAllKitsBtn');
  const leaked=await page.locator('[data-pop-switch="'+ownerKit.id+'"]').count();
  expectCase('C-014','logout clears drafts',!leaked && await page.inputValue('#kitBudgetInput')!=='7654' && (await stateOf()).savedKits.length===0);
  await gotoHash('#community');
  await click('[data-fsort="latest"]');
  expectCase('D-010','time descending',await page.evaluate(()=>{
    const posts=JSON.parse(localStorage.getItem('r2p_v1_proto_state_20261219')).posts;
    const times=[...document.querySelectorAll('[data-post-id]')].map(c=>posts.find(p=>p.id===c.dataset.postId).createdAt);
    return times.length>1 && times.every((t,i)=>!i || t<=times[i-1]);
  }));
  // Design 6a–6c. Seed inputs only, then drive the rendered controls.
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  const seedCamera = async owned => {
    await page.evaluate(owned => {
      const key = 'r2p_v1_proto_state_20261219';
      const s = JSON.parse(sessionStorage.getItem(key));
      Object.assign(s.activeKit, { hobbyId:'photography', budget:0,
        items:['body-only','kit-1650'].map((variantId,i) =>
          ({productId:'cam-z30',variantId,qty:1,owned:i===owned})) });
      sessionStorage.setItem(key, JSON.stringify(s));
    }, owned);
    await page.reload();
  };
  const spendIs = async n => (await page.innerText('.summary-spend-num')).replace(/,/g,'').includes('¥'+n);
  for (const target of [1,0]) for (const owned of [0,1]) {
    const selector = '[data-kit-variant="'+(1-target)+'"]';
    const spec = target ? 'kit-1650' : 'body-only';
    const price = target ? 4199 : 3000;
    for (const count of [0,2,1]) {
      await seedCamera(owned);
      const before = JSON.stringify((await stateOf()).activeKit);
      const answers = [null,'-1','0.5','3',String(count)];
      const answer = d => {
        const value = answers.shift();
        return value == null ? d.dismiss() : d.accept(value);
      };
      page.on('dialog',answer);
      await page.selectOption(selector,spec);
      const restored = before === JSON.stringify((await stateOf()).activeKit) &&
        await page.inputValue(selector) !== spec && await spendIs(owned ? 3000 : 4199);
      await page.selectOption(selector,spec);
      page.off('dialog',answer);
      const rows = (await stateOf()).activeKit.items;
      expectCase('6a',spec+' owned='+owned+' reuse='+count,restored && !answers.length &&
        rows.length===1 && rows[0].ownedQty===count && rows[0].qty===2 &&
        await page.getAttribute('[data-kit-total]','data-kit-total')===String(2*price) &&
        await spendIs((2-count)*price));
    }
  }
  for (const [delta,cost] of [[1,6000],[-1,3000],[-1,0],[1,3000]]) {
    await click('[data-kit-qty-delta="'+delta+'"]');
    expectCase('6b','resize '+delta+' to '+cost,await spendIs(cost) && await page.inputValue('[data-reuse]')==='1');
  }
  const limits = [['','未设预算上限'],['0','超出预算 ¥3,000'],['3000','恰好'],['3500','剩余 ¥500'],['2500','超出预算 ¥500']];
  for (const [value,status] of limits) {
    await page.fill('#kitBudgetInput',value);
    await page.locator('#kitBudgetInput').blur();
    await click('#saveKitBtn');
    const id = (await stateOf()).savedKits.find(k=>k.budget===(value===''?null:Number(value))).id;
    await gotoHash('#compare');
    await click('[data-cmp-tab="kit"]');
    await page.selectOption('#cmpKitA',id);
    const compared = (await mainText()).includes('沿用 1 件 · 需购 1 件') && (await mainText()).includes(status);
    await gotoHash('#kits/'+id);
    expectCase('6c','save compare restore '+value,compared && await spendIs(3000) &&
      await page.inputValue('#kitBudgetInput')===value && (await page.innerText('.budget-status-text')).includes(status));
  }
  await gotoHash('#kits');
  await page.evaluate(()=>{
    const key='r2p_v1_proto_state_20261219';
    const s=JSON.parse(sessionStorage.getItem(key));
    s.activeKit.items=[
      {productId:'cam-z30',variantId:'body-only',qty:1,owned:false},
      {productId:'lens-z-18-140',variantId:'z-mount',qty:1,owned:false}
    ];
    sessionStorage.setItem(key,JSON.stringify(s));
  });
  await page.reload();
  const partial = await page.innerText('.kits-summary-card');
  expectCase('6c','expired lens',await spendIs(3000) && partial.includes('已知小计') &&
    partial.includes('暂不判定') && !partial.includes('符合预算') &&
    await page.getAttribute('[data-kit-total]','data-kit-total')==='3000');
  const previewPath = path.join(PROTO_DIR,'kits-preview.html');
  if (fs.existsSync(previewPath)) {
    // The standalone preview is deliberately outside the ZIP. Use its own mock prices.
    await page.goto('file://' + previewPath);
    await page.evaluate(()=>document.querySelector('#demoMissing').click());
    expectCase('6c','preview missing',await spendIs(4199) && (await page.innerText('.kits-summary-card')).includes('暂不判定'));
    await page.evaluate(()=>{
      document.querySelector('#demoBundle').click();
      getGear('cam-z30-body').variants[1].min=4000;
      getGear('cam-z-1650').variants[0].min=1000;
      render();
    });
    await click('[data-qty-idx="1"][data-qty-delta="1"]');
    expectCase('6b','preview bundle',await spendIs(5000) && (await page.innerText('.summary-breakdown')).includes('5,000'));
    await page.selectOption('[data-reuse="1"]','1');
    expectCase('6b','preview bundle option A auto-covers to-buy',
      await spendIs(4000) && (await page.innerText('.summary-breakdown')).includes('5,000') &&
      (await page.innerText('.kits-summary-card')).includes('预算为估算价，具体以实际购买价格为准') &&
      !(await page.innerText('.kits-summary-card')).includes('覆盖归属待确认'));
    for (const target of [0,1]) {
      await page.evaluate(()=>{
        kitState.items=['body','kit1650'].map((variantId,i)=>({gearId:'cam-z30-body',variantId,qty:1,owned:i===0}));
        kitState.budget=0;
        render();
      });
      const selector = '[data-variant-idx="'+(1-target)+'"]';
      const spec = target ? 'kit1650' : 'body';
      const snapshot = () => page.evaluate(()=>JSON.stringify(kitState));
      const before = await snapshot();
      page.once('dialog',d=>d.dismiss());
      await page.selectOption(selector,spec);
      const restored = before===await snapshot() && await page.inputValue(selector)!==spec;
      page.once('dialog',d=>d.accept('1'));
      await page.selectOption(selector,spec);
      expectCase('6a','preview '+spec,restored && await spendIs(target?4000:4199) &&
        (await page.innerText('.budget-status-text')).includes('超出预算'));
      await page.selectOption('[data-reuse]','2');
      expectCase('6c','preview zero '+spec,await spendIs(0) && (await page.innerText('.budget-status-text')).includes('恰好'));
    }
    await page.evaluate(()=>{
      kitState.items=[{gearId:'cam-z30-body',variantId:'body',qty:2,owned:false}];
      render();
    });
    await page.selectOption('[data-reuse]','1');
    for (const [value,status] of limits) {
      await page.fill('#budgetInput',value);
      await page.locator('#budgetInput').blur();
      await click('#saveBtn');
      await page.reload();
      const restored = await page.inputValue('#budgetInput')===value && await spendIs(4199);
      await page.evaluate(()=>{ getGear('cam-z30-body').variants[0].min=3000; render(); });
      expectCase('6c','preview restore '+value,restored && await spendIs(3000) &&
        (await page.innerText('.budget-status-text')).includes(status));
    }
  } else console.log('Standalone preview outside package, preview checks skipped');

  // =========================================================================
  // NEW SUITE S-01..S-08: Static Reference Price (Option A), Multi-Variant Filter,
  // Pending-Spec, Deduction Priority, Bundle Option A, Reopen Recalc,
  // Dual-Entry Actual Paid Isolation, Professional Parameters & Photography 20-Item Checks
  // =========================================================================

  // S-01: Product Card rules (no channel range, no dropdown, no bottom "参数与参考" btn, unselected multi shows 选规格查看参考价)
  await resetApp();
  await gotoHash('#catalog');
  const s01CardCheck = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.item-card')];
    const hasSelectInCards = cards.some((c) => c.querySelector('select'));
    const hasOldParamBtn = cards.some((c) => c.innerText.includes('参数与参考'));
    const z24Card = document.querySelector('.item-card[data-product-id="lens-z-24"]');
    const z24SelectPrompt = z24Card?.querySelector('[data-price-status="select-spec"]')?.innerText.trim();
    const a6400Card = document.querySelector('.item-card[data-product-id="cam-a6400"]');
    const a6400Price = a6400Card?.querySelector('[data-price-status="valid"]')?.innerText.trim();
    const hasChannelText = cards.some((c) => c.innerText.includes('渠道静态参考区间'));
    return { count: cards.length, hasSelectInCards, hasOldParamBtn, z24SelectPrompt, a6400Price, hasChannelText };
  });
  check('S-01', 'Cards have no dropdown, no 参数与参考 btn, no channel range; multi-unselected=选规格查看参考价, single=official launch price',
    s01CardCheck.count > 20 && !s01CardCheck.hasSelectInCards && !s01CardCheck.hasOldParamBtn && !s01CardCheck.hasChannelText &&
    s01CardCheck.z24SelectPrompt === '选规格查看参考价' && s01CardCheck.a6400Price === '¥5,299',
    'no dropdown/oldBtn/channel, z24=选规格查看参考价, a6400=¥5,299', JSON.stringify(s01CardCheck));

  // S-02: Multi-variant official price filter (Scenario 75) + Pending-spec add without adopting filter price
  await page.fill('#catInlineQuery', '尼克尔');
  await page.fill('#catMinPriceInput', '1900');
  await page.selectOption('#catBudgetSelect', '2200');
  await page.waitForTimeout(100);
  const s02FilterCheck = await page.evaluate(() => {
    const card = document.querySelector('.item-card[data-product-id="lens-z-24"]');
    const matchedIds = [...(card?.querySelectorAll('[data-matched-variant-id]') || [])].map((e) => e.getAttribute('data-matched-variant-id'));
    const st = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    return {
      hasCard: !!card,
      matchedIds,
      autoSelected: Boolean(st.userSelectedVariants && st.userSelectedVariants['lens-z-24']),
      hasPendingBtn: !!card?.querySelector('[data-add-pending-kit="lens-z-24"]')
    };
  });
  check('S-02', 'Scenario 75: 1900–2200 filter matches ONLY z-mount-filter-bundle (¥2,129), excludes launch ¥2,500 & channel-only ¥2,000, never auto-selects',
    s02FilterCheck.hasCard && JSON.stringify(s02FilterCheck.matchedIds) === '["z-mount-filter-bundle"]' && !s02FilterCheck.autoSelected && s02FilterCheck.hasPendingBtn,
    'matchedIds=["z-mount-filter-bundle"], autoSelected=false, hasPendingBtn=true', JSON.stringify(s02FilterCheck));

  // Click "暂不选规格，加入方案" and verify pending-spec item does NOT adopt ¥2,129 filter price
  await page.click('[data-add-pending-kit="lens-z-24"]');
  await page.waitForTimeout(80);
  await gotoHash('#kits');
  const s02KitPending = await page.evaluate(() => {
    const txt = document.getElementById('appMain').innerText;
    return {
      hasPendingBadge: !!document.querySelector('[data-pending-spec-badge="true"]'),
      hasUnknownBudget: txt.includes('暂不判定是否超预算'),
      hasDisclaimer: txt.includes('预算为估算价，具体以实际购买价格为准'),
      adopted2129: txt.includes('2,129')
    };
  });
  check('S-02', 'Pending-spec item added to kit marks 待选规格, keeps budget uncertain, shows disclaimer, never adopts filter price ¥2,129',
    s02KitPending.hasPendingBadge && s02KitPending.hasUnknownBudget && s02KitPending.hasDisclaimer && !s02KitPending.adopted2129,
    'pending=true, unknownBudget=true, disclaimer=true, adopted2129=false', JSON.stringify(s02KitPending));

  // S-03: Exact-match priority deduction + remaining same-model per-item confirmation + anti-double-deduction (Scenario 76 · real UI flow)
  await resetApp();
  await setRole('member_a');
  // Add rec-A (z-mount) & rec-B (z-mount-filter-bundle) via real Account Center UI
  await gotoHash('#account');
  await page.selectOption('#addOwnedProdSel', 'lens-z-24');
  await page.selectOption('#addOwnedVarSel', 'z-mount');
  await page.fill('#addOwnedPaidInp', '1900');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(80);
  await page.selectOption('#addOwnedProdSel', 'lens-z-24');
  await page.selectOption('#addOwnedVarSel', 'z-mount-filter-bundle');
  await page.fill('#addOwnedPaidInp', '2050');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(80);
  const s03OwnedRecs = (await stateOf()).accounts.member_a.ownedGearRecords.filter((r) => r.productId === 'lens-z-24');
  const recAId = s03OwnedRecs.find((r) => r.variantId === 'z-mount')?.recordId;
  const recBId = s03OwnedRecs.find((r) => r.variantId === 'z-mount-filter-bundle')?.recordId;
  // Clear kit, set budget 0, add pending-spec lens-z-24 via real kit picker modal (no pre-seeded activeKit!)
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await budget('0');
  await click('#openAddBtn');
  await click('[data-pick-hobby="photography"]');
  await click('[data-pick-gear="lens-z-24"]');
  await page.waitForTimeout(80);
  // Then add selected-spec z-mount via real Product Detail UI (must auto-reuse exact-spec rec-A without pre-seeding!)
  await gotoHash('#product/lens-z-24');
  await page.click('[data-select-variant="z-mount"]');
  await page.waitForTimeout(60);
  await page.click('#addToKitBtn');
  await page.waitForTimeout(80);
  await gotoHash('#kits');
  const s03BeforeConfirm = await page.evaluate(({ recAId, recBId }) => {
    const promptBox = document.querySelector('[data-pending-deduct-prompt="0"]');
    const txt = promptBox ? promptBox.innerText : '';
    const summaryTxt = document.querySelector('.kits-summary-card')?.innerText || '';
    const line1 = document.querySelector('[data-kit-line-total="1"]')?.innerText || '';
    return {
      offersRecB: Boolean(recBId) && txt.includes(recBId),
      offersRecA: Boolean(recAId) && txt.includes(recAId),
      line1AutoOwnedZero: line1.includes('¥0'),
      budgetUncertain: summaryTxt.includes('暂不判定是否超预算')
    };
  }, { recAId, recBId });
  await page.click(`[data-confirm-deduct="0"][data-record-id="${recBId}"]`);
  await page.waitForTimeout(100);
  const s03AfterConfirm = await page.evaluate(() => {
    const summaryTxt = document.querySelector('.kits-summary-card')?.innerText || '';
    const line0 = document.querySelector('[data-kit-line-total="0"]')?.innerText || '';
    return {
      line0Zero: line0.includes('¥0'),
      exactZeroBudgetPass: summaryTxt.includes('恰好用完')
    };
  });
  // Add a 2nd pending-spec lens-z-24 -> neither rec-A nor rec-B can be reused!
  await page.click('[data-kit-qty-idx="0"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(100);
  const s03AntiDouble = await page.evaluate(() => !document.querySelector('[data-pending-deduct-prompt="0"]'));
  check('S-03', 'Scenario 76 (real UI flow): exact-spec auto-reserves rec-A first, pending-spec offers only rec-B, unconfirmed stays uncertain, confirmed=¥0 exact pass, no double-deduction',
    Boolean(recAId && recBId) && s03BeforeConfirm.offersRecB && !s03BeforeConfirm.offersRecA && s03BeforeConfirm.line1AutoOwnedZero && s03BeforeConfirm.budgetUncertain &&
    s03AfterConfirm.line0Zero && s03AfterConfirm.exactZeroBudgetPass && s03AntiDouble,
    'rec-B offered, rec-A auto-reserved, confirmed=¥0 pass, no reuse', JSON.stringify({ recAId, recBId, s03BeforeConfirm, s03AfterConfirm, s03AntiDouble }));

  // S-04: Official Launch-Price Priority & Option A Dispute Fallback & Bundle Option A (Scenarios 6, 74, 77)
  await resetApp();
  await gotoHash('#kits');
  const s04Default = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, ''),
    status: document.querySelector('.budget-status-text')?.innerText,
    disclaimer: document.querySelector('[data-budget-disclaimer]')?.innerText
  }));
  // Trigger Option A launch-price dispute in Admin
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-official-sim="launch_disputed"]');
  await page.waitForTimeout(80);
  await gotoHash('#kits');
  const s04Fallback = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, ''),
    status: document.querySelector('.budget-status-text')?.innerText,
    hasBanner: !!document.querySelector('[data-option-a-fallback-banner="true"]')
  }));
  // Trigger both official prices revoked -> new spend unknown (never borrows channel ¥2,000!)
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-official-sim="both_revoked"]');
  await page.waitForTimeout(80);
  await gotoHash('#kits');
  const s04Revoked = await page.evaluate(() => ({
    spend: document.querySelector('.summary-spend-num')?.innerText,
    status: document.querySelector('.budget-status-text')?.innerText
  }));
  // Switch missing-price lens to owned -> all-owned new spend = 0 -> normal budget pass!
  await page.click('[data-kit-owned-btn="1"]');
  await page.waitForTimeout(80);
  const s04AllOwned = await page.evaluate(() => ({
    spend: document.querySelector('.summary-spend-num')?.innerText,
    status: document.querySelector('.budget-status-text')?.innerText
  }));
  check('S-04', 'Scenario 6 & 74: launch ¥2,500 priority (5500/2500 恰好用完) -> Option A dispute fallback ¥2,000 (5000/2000 剩余 ¥500) -> both revoked unknown -> all-owned ¥0 pass',
    s04Default.total === '5500' && s04Default.spend.includes('¥2500') && s04Default.status.includes('恰好用完') && s04Default.disclaimer === '预算为估算价，具体以实际购买价格为准' &&
    s04Fallback.total === '5000' && s04Fallback.spend.includes('¥2000') && s04Fallback.status.includes('剩余 ¥500') && s04Fallback.hasBanner &&
    s04Revoked.spend.includes('预计新增未知') && s04Revoked.status.includes('暂不判定') &&
    s04AllOwned.spend.includes('¥0') && s04AllOwned.status.includes('符合预算'),
    'default=5500/2500, fallback=5000/2000, revoked=unknown, allOwned=¥0 pass',
    JSON.stringify({ s04Default, s04Fallback, s04Revoked, s04AllOwned }));

  // Bundle Option A in main app (q=2, r=1, d=1 -> Q=1, R=1, toBuy=0 -> total=5398, newSpend=4199)
  await resetApp();
  await gotoHash('#kits');
  await page.click('.demo-drawer summary');
  await page.click('#preset53ADedupeBtn');
  await page.waitForTimeout(80);
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(80);
  await page.selectOption('[data-reuse="1"]', '1');
  await page.waitForTimeout(80);
  const s04BundleA = await page.evaluate(() => ({
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
    spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, ''),
    status: document.querySelector('.budget-status-text')?.innerText
  }));
  check('S-04', 'Scenario 6b & 77: Main app Bundle Option A preserves r=1 and auto-covers remaining to-buy 1 (total 5398, new 4199, passes budget)',
    s04BundleA.total === '5398' && s04BundleA.spend.includes('¥4199') && s04BundleA.status.includes('符合预算'),
    'total=5398, spend=¥4199, 符合预算', JSON.stringify(s04BundleA));

  // S-05: Saved Kit Reopen Local Recalculation (Scenario 78)
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  await page.click('#saveKitBtn');
  await page.waitForTimeout(100);
  const s05SavedId = (await stateOf()).savedKits[0].id;
  // Remove cam-z30 from 我的装备 in Account Center
  await gotoHash('#account');
  await page.click('[data-remove-owned-rec="0"]');
  await page.waitForTimeout(100);
  // Reopen saved kit -> auto local recalc shows newSpend 5500 (orig 2500) + holding change reason!
  await gotoHash('#kits/' + s05SavedId);
  await page.waitForTimeout(120);
  const s05Reopen = await page.evaluate(() => {
    const card = document.querySelector('[data-reopen-recalc="true"]');
    const txt = card ? card.innerText : '';
    const spend = document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, '') || '';
    return {
      hasCard: !!card,
      hasOrig2500: txt.includes('2,500'),
      hasHoldingReason: txt.includes('持有变化'),
      newSpend5500: spend.includes('¥5500')
    };
  });
  check('S-05', 'Scenario 78: Reopen saved kit auto-recalculates locally (¥2,500 -> ¥5,500) with dated original estimate & holding change reason',
    s05Reopen.hasCard && s05Reopen.hasOrig2500 && s05Reopen.hasHoldingReason && s05Reopen.newSpend5500,
    'hasCard, orig 2,500, 持有变化, newSpend 5500', JSON.stringify(s05Reopen));

  // S-06: Dual-Entry Personal Actual Paid Price Dedupe & Complete Share Privacy Isolation (Scenario 79)
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  // Mark lens-z-24 purchased with actual paid 1800
  await page.click('[data-mark-purchased="1"]');
  await page.waitForTimeout(80);
  await page.fill('#mpActualPaidInput', '1800');
  await page.click('#markPurchasedForm button[type="submit"]');
  await page.waitForTimeout(100);
  // Re-save the SAME purchase record in Account Center ("我的装备") & edit paid price to 1850 -> must dedupe (still 2 records, counted once!)
  await gotoHash('#account');
  await page.click('[data-save-paid-idx="1"]');
  await page.waitForTimeout(80);
  const s06ResaveSame = await page.evaluate(() => ({
    knownTotal: document.querySelector('[data-known-paid-total]')?.getAttribute('data-known-paid-total'),
    recCnt: document.querySelector('[data-owned-record-count]')?.getAttribute('data-owned-record-count')
  }));
  await page.fill('[data-edit-paid-input="1"]', '1850');
  await page.click('[data-save-paid-idx="1"]');
  await page.waitForTimeout(80);
  // Add 1 blank-paid record -> 1 unknown (not 0!), total records = 3
  await page.selectOption('#addOwnedProdSel', 'bad-rsl-5');
  await page.fill('#addOwnedPaidInp', '');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(100);
  const s06Account = await page.evaluate(() => ({
    knownTotal: document.querySelector('[data-known-paid-total]')?.getAttribute('data-known-paid-total'),
    unknownCnt: document.querySelector('[data-unknown-paid-count]')?.getAttribute('data-unknown-paid-count'),
    recCnt: document.querySelector('[data-owned-record-count]')?.getAttribute('data-owned-record-count')
  }));
  // Re-save the SAME purchase record via Kit "标记已购" entry too -> must stay 3 records (no duplicate created!)
  await gotoHash('#kits');
  await page.click('[data-mark-purchased="1"]');
  await page.waitForTimeout(80);
  await page.click('#markPurchasedForm button[type="submit"]');
  await page.waitForTimeout(80);
  const s06RecCntAfterKitResave = (await stateOf()).accounts.member_a.ownedGearRecords.length;
  // Generate public share view and verify complete privacy isolation (DOM + snapshot object + guest/member_b views)
  await page.click('#shareKitBtn');
  await page.waitForTimeout(80);
  await page.click('#confirmCreateShareBtn');
  await page.waitForTimeout(120);
  const s06ShareHash = await page.evaluate(() => location.hash);
  const s06ShareId = s06ShareHash.replace('#share/', '');
  const s06SnapCheck = await page.evaluate((sid) => {
    const ls = JSON.parse(localStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const snap = ls.sharedSnapshots && ls.sharedSnapshots[sid];
    const raw = JSON.stringify(snap || {});
    return {
      hasSnap: !!snap,
      leaksLinkedRec: raw.includes('linkedRecordId') || raw.includes('own-rec-'),
      leaksPaid: raw.includes('actualPaidPrice') || raw.includes('1850') || raw.includes('2600'),
      leaksPrivateNote: raw.includes('个人内部预算上限') || raw.includes('xiaoman@example.com') || raw.includes('13800138001')
    };
  }, s06ShareId);
  const checkShareDomIsolation = () => page.evaluate(() => {
    const txt = document.getElementById('appMain').innerText;
    return {
      leaksPaid: txt.includes('1,850') || txt.includes('1850') || txt.includes('1,800') || txt.includes('1800') || txt.includes('2,600') || txt.includes('2600') || txt.includes('4,450') || txt.includes('4450'),
      leaksPrivate: txt.includes('个人内部预算上限') || txt.includes('xiaoman@example.com') || txt.includes('13800138001'),
      hasPrivacyNotice: txt.includes('个人实付价与个人投入统计')
    };
  });
  const s06ShareSelf = await checkShareDomIsolation();
  await setRole('guest');
  await gotoHash(s06ShareHash);
  const s06ShareGuest = await checkShareDomIsolation();
  await setRole('member_b');
  await gotoHash(s06ShareHash);
  const s06ShareMemberB = await checkShareDomIsolation();
  await gotoHash('#account');
  const s06MemberBAccountIsolated = await page.evaluate(() => {
    const txt = document.getElementById('appMain').innerText;
    return !txt.includes('4,450') && !txt.includes('1,850') && !txt.includes('2,600');
  });
  // Confirm lens-z-24 public official budget price stays 2500 (unaffected by personal actual paid 1850)
  await gotoHash('#product/lens-z-24');
  const s06PublicUnchanged = await page.getAttribute('[data-official-budget-price]', 'data-official-budget-price');
  check('S-06', 'Scenario 79: Dual-entry re-save deduped (2->2, edited 1850 => known=4450, blank=1 unknown, kit re-save=3), share snapshot & guest/member_b views strictly isolated, public price=2500',
    s06ResaveSame.knownTotal === '4400' && s06ResaveSame.recCnt === '2' &&
    s06Account.knownTotal === '4450' && s06Account.unknownCnt === '1' && s06Account.recCnt === '3' &&
    s06RecCntAfterKitResave === 3 &&
    s06SnapCheck.hasSnap && !s06SnapCheck.leaksLinkedRec && !s06SnapCheck.leaksPaid && !s06SnapCheck.leaksPrivateNote &&
    !s06ShareSelf.leaksPaid && !s06ShareSelf.leaksPrivate && s06ShareSelf.hasPrivacyNotice &&
    !s06ShareGuest.leaksPaid && !s06ShareGuest.leaksPrivate &&
    !s06ShareMemberB.leaksPaid && !s06ShareMemberB.leaksPrivate && s06MemberBAccountIsolated &&
    s06PublicUnchanged === '2500',
    'dual-entry deduped, full share & account privacy isolation, public=2500',
    JSON.stringify({ s06ResaveSame, s06Account, s06RecCntAfterKitResave, s06SnapCheck, s06ShareSelf, s06ShareGuest, s06ShareMemberB, s06MemberBAccountIsolated, s06PublicUnchanged }));

  // S-07: Professional Parameters (all 19 schemas, version-exclusive, non-comparable, disputed 待核验)
  await resetApp();
  const s07SchemaCount = await page.evaluate(() => {
    const cats = [...new Set(R2P_DATA.products.map((p) => p.gearCategory))];
    return { total: cats.length, missing: cats.filter((c) => !R2P_DATA.categorySchemas[c]).length };
  });
  await gotoHash('#product/cof-grinder-c3');
  const grinderStdEx = await page.evaluate(() => document.getElementById('appMain').innerText.includes('手柄可折叠'));
  await page.click('[data-select-variant="c3-fold"]');
  await page.waitForTimeout(80);
  const grinderFoldEx = await page.evaluate(() => !!document.querySelector('[data-exclusive-spec="true"]') && document.getElementById('appMain').innerText.includes('手柄可折叠'));
  await gotoHash('#product/tennis-pd-2025');
  const pdDispute = await page.evaluate(() => {
    const row = document.querySelector('[data-disputed-spec="挥重"]');
    return {
      hasPendingRow: !!row,
      hides319: !(row && row.innerText.includes('319')),
      hasPendingBadge: !!(row && row.innerText.includes('待核验'))
    };
  });
  await gotoHash('#compare');
  await page.click('[data-cmp-preset="badminton"]');
  await page.waitForTimeout(80);
  const cmpNonComp = await page.evaluate(() => !!document.querySelector('[data-non-comparable="中杆软硬"]'));
  await page.click('[data-cmp-preset="tennis"]');
  await page.waitForTimeout(80);
  const cmpTennis = await page.evaluate(() => ({
    nonCompWeight: !!document.querySelector('[data-non-comparable="空拍重量"]'),
    disputedSwing: !!document.querySelector('[data-compare-disputed="挥重"]')
  }));
  check('S-07', 'Scenarios 80–82: All 19 schemas covered, version-exclusive isolated, disputed 挥重 hidden as 待核验, non-comparable standards/conditions flagged',
    s07SchemaCount.missing === 0 && !grinderStdEx && grinderFoldEx &&
    pdDispute.hasPendingRow && pdDispute.hides319 && pdDispute.hasPendingBadge &&
    cmpNonComp && cmpTennis.nonCompWeight && cmpTennis.disputedSwing,
    'missing=0, exclusive isolated, dispute hidden, non-comparable flagged',
    JSON.stringify({ s07SchemaCount, grinderStdEx, grinderFoldEx, pdDispute, cmpNonComp, cmpTennis }));

  // S-08: Existing Photography 20 Gear Items + 32 Isolated Sample Prices + Compatibility Presets preserved!
  await resetApp();
  const s08Data = await page.evaluate(() => {
    const sampleProds = R2P_DATA.products.filter((p) => (p.variants || []).some((v) => (v.samplePrices || []).length > 0));
    const sampleCnt = sampleProds.reduce((n, p) => n + p.variants.reduce((m, v) => m + (v.samplePrices || []).length, 0), 0);
    return { sampleProdCount: sampleProds.length, sampleCnt };
  });
  await gotoHash('#product/cam-sony-a7m4');
  const s08A7m4 = await page.evaluate(() => ({
    hasSamplePanel: !!document.querySelector('[data-price-sample-panel="true"]'),
    sampleCount: document.querySelector('[data-price-sample-panel="true"]')?.getAttribute('data-sample-count'),
    noOfficialBudget: !document.querySelector('[data-official-budget-price]')
  }));
  await gotoHash('#kits');
  await page.click('.demo-drawer summary');
  await page.click('#presetG9IncompatBtn');
  await page.waitForTimeout(100);
  const s08G9 = await page.evaluate(() => ({
    status: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-compat-status'),
    usable: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-usable')
  }));
  await page.click('.demo-drawer summary');
  await page.click('#presetS5CompatBtn');
  await page.waitForTimeout(100);
  const s08S5 = await page.evaluate(() => ({
    status: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-compat-status'),
    usable: document.querySelector('[data-kit-compat-status]')?.getAttribute('data-kit-usable')
  }));
  check('S-08', 'Photography 20 items & 32 isolated sample prices preserved + G9M2/S50 M4/3 vs L-Mount incompat & S5M2/S50 compat intact',
    s08Data.sampleProdCount === 20 && s08Data.sampleCnt === 32 &&
    s08A7m4.hasSamplePanel && s08A7m4.sampleCount === '2' && s08A7m4.noOfficialBudget &&
    s08G9.status === 'incompatible' && s08G9.usable === 'false' &&
    s08S5.status === 'compatible' && s08S5.usable === 'true',
    '20 items, 32 samples, G9 incompat, S5 compat', JSON.stringify({ s08Data, s08A7m4, s08G9, s08S5 }));

  // S-09 (PR #4 Review Fix 1): Exact-spec ownership & auto-reuse cap (member_a holds ONLY cam-z30:body-only)
  await resetApp();
  await setRole('member_a');
  await gotoHash('#product/cam-z30');
  const s09BodyOwnedText = await page.innerText('#toggleOwnedBtn');
  await page.click('[data-select-variant="kit-1650"]');
  await page.waitForTimeout(80);
  const s09KitOwnedText = await page.innerText('#toggleOwnedBtn');
  await page.click('#addToKitBtn');
  await page.waitForTimeout(80);
  // Adding a 2nd cam-z30:body-only when member_a holds only 1 must NOT auto-mark the 2nd unit as owned (triggers merge prompt)
  await page.click('[data-select-variant="body-only"]');
  await page.waitForTimeout(80);
  let s09PromptedFor2ndBody = false;
  page.once('dialog', (d) => { s09PromptedFor2ndBody = true; d.accept('1'); });
  await page.click('#addToKitBtn');
  await page.waitForTimeout(80);
  await gotoHash('#kits');
  const s09Result = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const bodyRow = ss.activeKit.items.find((i) => i.productId === 'cam-z30' && i.variantId === 'body-only');
    const kitRow = ss.activeKit.items.find((i) => i.productId === 'cam-z30' && i.variantId === 'kit-1650');
    const spend = document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, '') || '';
    return {
      bodyQty: bodyRow?.qty,
      bodyOwnedQty: bodyRow?.ownedQty,
      kitOwned: kitRow?.owned,
      kitOwnedQty: kitRow?.ownedQty,
      spend
    };
  });
  check('S-09', 'PR#4 Fix 1: member_a holding only cam-z30:body-only does NOT mark kit-1650 owned (newSpend includes ¥4,199 + 2nd body ¥3,000 + lens ¥2,500 = ¥9,699) and caps auto-reuse',
    s09BodyOwnedText.includes('已标记') && !s09KitOwnedText.includes('已标记') &&
    s09PromptedFor2ndBody && s09Result.bodyQty === 2 && s09Result.bodyOwnedQty === 1 &&
    s09Result.kitOwned === false && s09Result.kitOwnedQty === 0 && s09Result.spend.includes('¥9699'),
    'body owned only, kit-1650 not owned, 2nd body prompted, spend=¥9699',
    JSON.stringify({ s09BodyOwnedText, s09KitOwnedText, s09PromptedFor2ndBody, s09Result }));

  // S-10 (PR #4 Review Fix 2): Disabling history-retention prevents writing savedSnapshotTotal & savedSnapshot (PRD.cn.md:496)
  await resetApp();
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-kit-history-retention="deny"]');
  await page.waitForTimeout(80);
  await setRole('member_a');
  await gotoHash('#kits');
  await page.click('#saveKitBtn');
  await page.waitForTimeout(100);
  const s10SavedCheck = await page.evaluate(() => {
    const ls = JSON.parse(localStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const sk = ls.savedKits && ls.savedKits[0];
    return {
      id: sk?.id,
      hasSavedSnapshotTotal: sk ? Object.prototype.hasOwnProperty.call(sk, 'savedSnapshotTotal') : true,
      hasSavedSnapshot: sk ? Object.prototype.hasOwnProperty.call(sk, 'savedSnapshot') : true,
      historyRetentionAllowed: sk?.historyRetentionAllowed
    };
  });
  await gotoHash('#kits/' + s10SavedCheck.id);
  await page.waitForTimeout(100);
  const s10ReopenUi = await page.evaluate(() => {
    const card = document.querySelector('[data-reopen-recalc="true"]');
    const txt = card ? card.innerText : '';
    return {
      hasCard: !!card,
      mentionsNoRetention: txt.includes('无历史留存权') && txt.includes('未保留原估算快照'),
      showsOrigEstimate: txt.includes('原估算（')
    };
  });
  check('S-10', 'PR#4 Fix 2 (PRD.cn.md:496): Disallowing history retention omits savedSnapshotTotal & savedSnapshot completely and reopens with no-retention notice',
    !s10SavedCheck.hasSavedSnapshotTotal && !s10SavedCheck.hasSavedSnapshot && s10SavedCheck.historyRetentionAllowed === false &&
    s10ReopenUi.hasCard && s10ReopenUi.mentionsNoRetention && !s10ReopenUi.showsOrigEstimate,
    'no savedSnapshotTotal, no savedSnapshot, reopen shows no-retention notice',
    JSON.stringify({ s10SavedCheck, s10ReopenUi }));

  // S-11 (PR #4 Review Fix 3): Multi-variant normal add in kit modal keeps pending-spec state (never silently takes variants[0])
  await resetApp();
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await click('#openAddBtn');
  await click('[data-pick-hobby="photography"]');
  await click('[data-pick-gear="cam-z30"]');
  await page.waitForTimeout(80);
  const s11Multi = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const row = ss.activeKit.items[0];
    return {
      productId: row?.productId,
      pendingSpec: row?.pendingSpec,
      variantId: row?.variantId,
      hasPendingBadge: !!document.querySelector('[data-pending-spec-badge="true"]')
    };
  });
  // Single-variant product still adds its sole variant directly
  await click('#clearKitBtn');
  await click('#openAddBtn');
  await click('[data-pick-hobby="badminton"]');
  await click('[data-pick-gear="bad-rsl-5"]');
  await page.waitForTimeout(80);
  const s11Single = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const row = ss.activeKit.items[0];
    return { productId: row?.productId, pendingSpec: Boolean(row?.pendingSpec), variantId: row?.variantId };
  });
  check('S-11', 'PR#4 Fix 3: Multi-variant normal add stays pendingSpec (variantId=null), single-variant normal add adds sole variant directly',
    s11Multi.productId === 'cam-z30' && s11Multi.pendingSpec === true && s11Multi.variantId === null && s11Multi.hasPendingBadge &&
    s11Single.productId === 'bad-rsl-5' && !s11Single.pendingSpec && Boolean(s11Single.variantId),
    'multi=pendingSpec/null, single=concrete variant', JSON.stringify({ s11Multi, s11Single }));

  // S-12 (PR #4 Review Fix 4): Canceling merge/spec confirmation dialog losslessly restores pendingSpec & confirmedOwnedRecordIds
  await resetApp();
  await setRole('member_a');
  await gotoHash('#account');
  await page.selectOption('#addOwnedProdSel', 'lens-z-24');
  await page.selectOption('#addOwnedVarSel', 'z-mount');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(60);
  await page.selectOption('#addOwnedProdSel', 'lens-z-24');
  await page.selectOption('#addOwnedVarSel', 'z-mount-filter-bundle');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(60);
  const s12RecBId = (await stateOf()).accounts.member_a.ownedGearRecords.find((r) => r.productId === 'lens-z-24' && r.variantId === 'z-mount-filter-bundle')?.recordId;
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await click('#openAddBtn');
  await click('[data-pick-hobby="photography"]');
  await click('[data-pick-gear="lens-z-24"]');
  await gotoHash('#product/lens-z-24');
  await page.click('[data-select-variant="z-mount"]');
  await page.click('#addToKitBtn');
  await gotoHash('#kits');
  await page.click(`[data-confirm-deduct="0"][data-record-id="${s12RecBId}"]`);
  await page.waitForTimeout(80);
  const s12Before = JSON.stringify((await stateOf()).activeKit);
  // Attempt to merge pending Row 0 into z-mount (Row 1) and CANCEL dialog -> must restore byte-for-byte!
  let s12CancelMergePrompted = false;
  page.once('dialog', (d) => { s12CancelMergePrompted = true; d.dismiss(); });
  await page.selectOption('[data-kit-variant="0"]', 'z-mount');
  await page.waitForTimeout(80);
  const s12AfterCancelMerge = JSON.stringify((await stateOf()).activeKit);
  const s12SelectValAfterCancel = await page.inputValue('[data-kit-variant="0"]');
  // Also attempt to resolve pending Row 0 to standalone z-mount-filter-bundle and CANCEL dialog -> must also restore byte-for-byte!
  let s12CancelStandalonePrompted = false;
  page.once('dialog', (d) => { s12CancelStandalonePrompted = true; d.dismiss(); });
  await page.selectOption('[data-kit-variant="0"]', 'z-mount-filter-bundle');
  await page.waitForTimeout(80);
  const s12AfterCancelStandalone = JSON.stringify((await stateOf()).activeKit);
  // Now accept merge dialog with '1' -> cleanly merges to 1 row (qty=2, ownedQty=1)
  page.once('dialog', (d) => d.accept('1'));
  await page.selectOption('[data-kit-variant="0"]', 'z-mount');
  await page.waitForTimeout(80);
  const s12MergedItems = (await stateOf()).activeKit.items;
  check('S-12', 'PR#4 Fix 4: Canceling merge or spec-resolve prompt losslessly preserves pendingSpec=true & confirmedOwnedRecordIds; accepting merges cleanly',
    s12CancelMergePrompted && s12AfterCancelMerge === s12Before && s12SelectValAfterCancel === '' &&
    s12CancelStandalonePrompted && s12AfterCancelStandalone === s12Before &&
    s12MergedItems.length === 1 && s12MergedItems[0].variantId === 'z-mount' && s12MergedItems[0].qty === 2 && s12MergedItems[0].ownedQty === 1,
    'cancel restores exact activeKit, accept merges cleanly',
    JSON.stringify({ s12CancelMergePrompted, matchMerge: s12AfterCancelMerge === s12Before, s12SelectValAfterCancel, s12CancelStandalonePrompted, matchStandalone: s12AfterCancelStandalone === s12Before, s12MergedItems }));

  // S-13 (PR #4 Review Fix 5): Pending-spec per-item bundle included confirmation (max once) + real fromBundleKey anti-double-deduction
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await budget('5000');
  // Add cam-z30:kit-1650 (includes 1x lens-z-16-50-sim:z-1650-std) + pending-spec lens-z-16-50-sim
  await gotoHash('#product/cam-z30');
  await page.click('[data-select-variant="kit-1650"]');
  await page.click('#addToKitBtn');
  await gotoHash('#kits');
  await click('#openAddBtn');
  await click('[data-pick-gear="lens-z-16-50-sim"]');
  await page.waitForTimeout(80);
  const s13BeforeBundleConfirm = await page.evaluate(() => ({
    hasBundleConfirmBtn: !!document.querySelector('[data-confirm-bundle-deduct="1"]'),
    budgetUncertain: (document.querySelector('.kits-summary-card')?.innerText || '').includes('暂不判定是否超预算')
  }));
  await page.click('[data-confirm-bundle-deduct="1"]');
  await page.waitForTimeout(80);
  const s13AfterBundleConfirm = await page.evaluate(() => ({
    line1Zero: (document.querySelector('[data-kit-line-total="1"]')?.innerText || '').includes('¥0'),
    total4199: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total') === '4199',
    budgetPass: (document.querySelector('.budget-status-text')?.innerText || '').includes('符合预算')
  }));
  // Increase pending-spec qty to 2 -> same bundle unit CANNOT be reused a 2nd time!
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(80);
  const s13NoReuseBundle = await page.evaluate(() => ({
    noSecondBundleBtn: !document.querySelector('[data-confirm-bundle-deduct="1"]'),
    uncertainAgain: (document.querySelector('.kits-summary-card')?.innerText || '').includes('暂不判定是否超预算')
  }));
  // Real UI fromBundleKey anti-double-deduction: record lens-z-16-50-sim:z-1650-std sourced from cam-z30:kit-1650 in Account Center
  await gotoHash('#account');
  await page.selectOption('#addOwnedProdSel', 'lens-z-16-50-sim');
  await page.selectOption('#addOwnedVarSel', 'z-1650-std');
  await page.selectOption('#addOwnedFromBundleSel', 'cam-z30:kit-1650');
  await page.click('#addOwnedGearForm button[type="submit"]');
  await page.waitForTimeout(80);
  const s13HasFromBundleRec = (await stateOf()).accounts.member_a.ownedGearRecords.some(
    (r) => r.productId === 'lens-z-16-50-sim' && r.variantId === 'z-1650-std' && r.fromBundleKey === 'cam-z30:kit-1650'
  );
  // Load kit-1650 + selected-spec lens-z-16-50-sim (qty=2, reuse=1 using fromBundleKey record) -> same physical unit NOT double-deducted (toBuy=1, newSpend=5398!)
  await gotoHash('#kits');
  await page.click('.demo-drawer summary');
  await page.click('#preset53ADedupeBtn');
  await page.waitForTimeout(80);
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(80);
  await page.selectOption('[data-reuse="1"]', '1');
  await page.waitForTimeout(80);
  const s13AntiDoubleSelected = await page.evaluate(() => ({
    spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, '') || '',
    total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total')
  }));
  // Also verify pending-spec bidirectional anti-double-deduction when fromBundleKey record & bundle unit both exist (qty=2 -> confirming owned record consumes same physical bundle unit so max 1 deducted!)
  await click('#clearKitBtn');
  await gotoHash('#product/cam-z30');
  await page.click('[data-select-variant="kit-1650"]');
  await page.click('#addToKitBtn');
  await gotoHash('#kits');
  await click('#openAddBtn');
  await click('[data-pick-gear="lens-z-16-50-sim"]');
  await page.waitForTimeout(60);
  await page.click('[data-kit-qty-idx="1"][data-kit-qty-delta="1"]');
  await page.waitForTimeout(60);
  await page.click('[data-confirm-deduct="1"]');
  await page.waitForTimeout(80);
  const s13AntiDoublePending = await page.evaluate(() => ({
    noBundleBtnLeft: !document.querySelector('[data-confirm-bundle-deduct="1"]'),
    noOwnedBtnLeft: !document.querySelector('[data-confirm-deduct="1"]'),
    stillNeeds1: (document.querySelector('[data-kit-pending-spec="true"]')?.innerText || '').includes('仍需新增 1 件')
  }));
  check('S-13', 'PR#4 Fix 5 (PRD.cn.md:137-138): Pending-spec confirms remaining bundle unit (max once) + real fromBundleKey prevents double-deduction on both selected & pending rows',
    s13BeforeBundleConfirm.hasBundleConfirmBtn && s13BeforeBundleConfirm.budgetUncertain &&
    s13AfterBundleConfirm.line1Zero && s13AfterBundleConfirm.total4199 && s13AfterBundleConfirm.budgetPass &&
    s13NoReuseBundle.noSecondBundleBtn && s13NoReuseBundle.uncertainAgain &&
    s13HasFromBundleRec && s13AntiDoubleSelected.spend.includes('¥5398') && s13AntiDoubleSelected.total === '6597' &&
    s13AntiDoublePending.noBundleBtnLeft && s13AntiDoublePending.noOwnedBtnLeft && s13AntiDoublePending.stillNeeds1,
    'bundle unit confirmed once, no 2nd reuse, fromBundleKey prevents double-deduction on selected & pending rows',
    JSON.stringify({ s13BeforeBundleConfirm, s13AfterBundleConfirm, s13NoReuseBundle, s13HasFromBundleRec, s13AntiDoubleSelected, s13AntiDoublePending }));

  // S-14 (PR #4 Re-Review P2 Fix): Stable kit rowId keeps confirmed bundle deduction intact after deleting/reordering preceding rows & migrates legacy rows without rowId
  await resetApp();
  await setRole('member_a');
  await gotoHash('#kits');
  await click('#clearKitBtn');
  await budget('5000');
  // Add cam-z30:body-only (row 0), cam-z30:kit-1650 (row 1), and pending-spec lens-z-16-50-sim (row 2)
  await gotoHash('#product/cam-z30');
  await page.click('[data-select-variant="body-only"]');
  await page.waitForTimeout(60);
  await page.click('#addToKitBtn');
  await page.waitForTimeout(60);
  await page.click('[data-select-variant="kit-1650"]');
  await page.waitForTimeout(60);
  await page.click('#addToKitBtn');
  await page.waitForTimeout(60);
  await gotoHash('#kits');
  await click('#openAddBtn');
  await click('[data-pick-gear="lens-z-16-50-sim"]');
  await page.waitForTimeout(80);
  const s14Initial = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const items = ss.activeKit?.items || [];
    const btn = document.querySelector('[data-confirm-bundle-deduct="2"]');
    return {
      rowIds: items.map((it) => it.rowId),
      btnUnitId: btn?.getAttribute('data-bundle-unit-id') || '',
      uncertainBefore: (document.querySelector('.kits-summary-card')?.innerText || '').includes('暂不判定')
    };
  });
  await page.click('[data-confirm-bundle-deduct="2"]');
  await page.waitForTimeout(80);
  const s14AfterConfirm = await page.evaluate(() => ({
    status: document.querySelector('.budget-status-text')?.innerText || '',
    spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, '') || '',
    hasPrompt: !!document.querySelector('[data-pending-deduct-prompt]')
  }));
  // Delete row 0 (body-only) -> kit-1650 shifts from index 1 to 0, pending lens shifts from index 2 to 1
  await page.click('[data-kit-remove="0"]');
  await page.waitForTimeout(100);
  const s14AfterRemoveFirst = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const items = ss.activeKit?.items || [];
    const summaryTxt = document.querySelector('.kits-summary-card')?.innerText || '';
    return {
      rowIds: items.map((it) => it.rowId),
      status: document.querySelector('.budget-status-text')?.innerText || '',
      spend: document.querySelector('.summary-spend-num')?.innerText.replace(/,/g, '') || '',
      total: document.querySelector('[data-kit-total]')?.getAttribute('data-kit-total'),
      line1Txt: document.querySelector('[data-kit-line-total="1"]')?.innerText.trim() || '',
      isUncertain: summaryTxt.includes('暂不判定'),
      hasPrompt: !!document.querySelector('[data-pending-deduct-prompt]'),
      hasConfirmBtn: !!document.querySelector('[data-confirm-bundle-deduct]'),
      hasUnconfirmBtn: !!document.querySelector('[data-unconfirm-bundle-deduct="1"]')
    };
  });
  // Reorder rows (put pending row before kit-1650) & reload -> confirmed bundle deduction must remain valid
  await page.evaluate(() => {
    const key = 'r2p_v1_proto_state_20261219';
    const ss = JSON.parse(sessionStorage.getItem(key) || '{}');
    ss.activeKit.items.reverse();
    sessionStorage.setItem(key, JSON.stringify(ss));
  });
  await page.reload();
  await page.waitForTimeout(100);
  const s14AfterReorder = await page.evaluate(() => ({
    status: document.querySelector('.budget-status-text')?.innerText || '',
    isUncertain: (document.querySelector('.kits-summary-card')?.innerText || '').includes('暂不判定'),
    hasPrompt: !!document.querySelector('[data-pending-deduct-prompt]')
  }));
  // Legacy compatibility: historical saved kit without rowId & with index-based bundle ID (`bundle:1:...`) migrates on load/reopen and survives deleting row 0
  await page.evaluate(() => {
    const key = 'r2p_v1_proto_state_20261219';
    const ls = JSON.parse(localStorage.getItem(key) || '{}');
    const legacyKit = {
      id: 'saved-kit-legacy-no-rowid',
      name: '历史无 rowId 方案',
      hobbyId: 'photography',
      budget: 5000,
      savedAt: '2026-12-20',
      items: [
        { productId: 'cam-z30', variantId: 'body-only', qty: 1, owned: true, ownedQty: 1 },
        { productId: 'cam-z30', variantId: 'kit-1650', qty: 1, owned: false, ownedQty: 0 },
        {
          productId: 'lens-z-16-50-sim',
          variantId: null,
          pendingSpec: true,
          qty: 1,
          owned: false,
          ownedQty: 0,
          confirmedBundleUnitIds: ['bundle:1:cam-z30:kit-1650:lens-z-16-50-sim:z-1650-std:1']
        }
      ]
    };
    ls.savedKits = [legacyKit];
    if (ls.accounts && ls.accounts.member_a) ls.accounts.member_a.savedKits = [legacyKit];
    localStorage.setItem(key, JSON.stringify(ls));
  });
  await page.reload();
  await page.waitForTimeout(100);
  await gotoHash('#kits/saved-kit-legacy-no-rowid');
  await page.waitForTimeout(100);
  await page.click('[data-kit-remove="0"]');
  await page.waitForTimeout(100);
  const s14LegacyAfterRemove = await page.evaluate(() => {
    const ss = JSON.parse(sessionStorage.getItem('r2p_v1_proto_state_20261219') || '{}');
    const items = ss.activeKit?.items || [];
    return {
      allHaveRowIds: items.length === 2 && items.every((it) => typeof it.rowId === 'string' && it.rowId.startsWith('row-')),
      status: document.querySelector('.budget-status-text')?.innerText || '',
      isUncertain: (document.querySelector('.kits-summary-card')?.innerText || '').includes('暂不判定'),
      hasPrompt: !!document.querySelector('[data-pending-deduct-prompt]')
    };
  });
  check('S-14', 'PR#4 Re-review P2 Fix: Stable rowId preserves confirmed bundle deduction (剩余 ¥801, no re-prompt) after deleting first row, reordering rows, and migrating legacy kits without rowId',
    s14Initial.rowIds.length === 3 && new Set(s14Initial.rowIds).size === 3 &&
    s14Initial.rowIds.every((id) => typeof id === 'string' && id.startsWith('row-')) &&
    s14Initial.btnUnitId.startsWith(`bundle:${s14Initial.rowIds[1]}:cam-z30:kit-1650:`) && s14Initial.uncertainBefore &&
    s14AfterConfirm.status.includes('剩余 ¥801') && s14AfterConfirm.spend.includes('¥4199') && !s14AfterConfirm.hasPrompt &&
    s14AfterRemoveFirst.rowIds[0] === s14Initial.rowIds[1] && s14AfterRemoveFirst.rowIds[1] === s14Initial.rowIds[2] &&
    s14AfterRemoveFirst.status.includes('剩余 ¥801') && s14AfterRemoveFirst.spend.includes('¥4199') && s14AfterRemoveFirst.total === '4199' &&
    s14AfterRemoveFirst.line1Txt.includes('¥0') && !s14AfterRemoveFirst.isUncertain && !s14AfterRemoveFirst.hasPrompt &&
    !s14AfterRemoveFirst.hasConfirmBtn && s14AfterRemoveFirst.hasUnconfirmBtn &&
    s14AfterReorder.status.includes('剩余 ¥801') && !s14AfterReorder.isUncertain && !s14AfterReorder.hasPrompt &&
    s14LegacyAfterRemove.allHaveRowIds && s14LegacyAfterRemove.status.includes('剩余 ¥801') && !s14LegacyAfterRemove.isUncertain && !s14LegacyAfterRemove.hasPrompt,
    'stable rowId unitId, stays 剩余 ¥801 without re-prompt after removing row 0, reordering, and legacy migration',
    JSON.stringify({ s14Initial, s14AfterConfirm, s14AfterRemoveFirst, s14AfterReorder, s14LegacyAfterRemove }));

  // Final check: no new errors during all interactive flows
  check('Health', 'Zero console/page errors across entire interactive run',
    consoleErrors.length === 0 && pageErrors.length === 0,
    '0 console, 0 page', `console=${consoleErrors.length}, page=${pageErrors.length}`);

  await browser.close();

  const passed = results.filter((r) => r.pass).length;
  const failed = results.length - passed;
  console.log(`\n[${label}] Summary: ${passed}/${results.length} PASSED, ${failed} FAILED`);
  return { label, passed, failed, total: results.length, results };
}

(async () => {
  const opts = parseArgs(process.argv);
  const summaries = [];
  let tmpCleanup = null;

  try {
    if (opts.mode === 'desktop' || opts.mode === 'both' || opts.mode === 'desktop-mobile') {
      const s = await runSuite({
        label: 'Desktop Source (1440x900)',
        indexPath: path.join(PROTO_DIR, 'index.html'),
        viewport: { width: 1440, height: 900 },
        captureScreenshots: opts.screenshots
      });
      summaries.push(s);
    }
    if (opts.mode === 'mobile' || opts.mode === 'desktop-mobile') {
      const s = await runSuite({
        label: 'Mobile Source (390x844)',
        indexPath: path.join(PROTO_DIR, 'index.html'),
        viewport: { width: 390, height: 844 },
        captureScreenshots: false
      });
      summaries.push(s);
    }
    if (opts.mode === 'mobile-zip' || opts.mode === 'both') {
      const extracted = unzipToTemp(opts.zipPath);
      tmpCleanup = extracted.tmpDir;
      const s = await runSuite({
        label: 'Mobile Unzipped ZIP (390x844)',
        indexPath: extracted.indexPath,
        viewport: { width: 390, height: 844 },
        captureScreenshots: false
      });
      summaries.push(s);
    }
  } finally {
    if (tmpCleanup) {
      fs.rmSync(tmpCleanup, { recursive: true, force: true });
    }
  }

  const totalFailed = summaries.reduce((acc, s) => acc + s.failed, 0);
  process.exit(totalFailed > 0 ? 1 : 0);
})();

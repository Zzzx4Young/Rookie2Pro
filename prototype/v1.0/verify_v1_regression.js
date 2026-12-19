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

  // 0. Baseline route health
  const healthRoutes = [
    '#explore', '#catalog', '#product/tennis-pd-2025', '#product/bad-yonex-77play',
    '#kits', '#community', '#thread/post-2', '#hobby/outdoor-photo', '#hobby/suburban-photo', '#admin'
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

  // Scenario 66 sanity check under consistent defaults
  await gotoHash('#product/tennis-pd-2025');
  const g2Range = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  await page.click('[data-select-variant="g3"]');
  await page.waitForTimeout(100);
  const g3Range = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  check('P1-2', 'Scenario 66 G2/G3 ranges intact under consistent default auth',
    g2Range === '约 ¥1,480–1,520' && g3Range === '约 ¥1,540',
    'G2=约 ¥1,480–1,520, G3=约 ¥1,540', `G2=${g2Range}, G3=${g3Range}`);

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
  // ITEM 3 (P2 · Scenario 67): 24h / 7d real expiry boundaries linked to budget
  // =========================================================================
  await resetApp();
  await setRole('admin');
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(100);

  // 24h - 1s: Escape 2 still valid & matches <= 2500 budget
  await page.click('[data-m01-clock="2026-12-14 14:29:59"]');
  await page.waitForTimeout(80);
  await gotoHash('#product/cyc-giant-escape');
  const escBefore24 = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  await gotoHash('#catalog');
  await page.fill('#catInlineQuery', 'Giant');
  await page.selectOption('#catBudgetSelect', '2500');
  await page.waitForTimeout(100);
  const escCatBefore = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  await page.evaluate(() => {
    const raw = sessionStorage.getItem('r2p_v1_proto_state_20261219');
    const st = JSON.parse(raw);
    st.activeKit = {
      id: 'user-kit-active',
      name: '24h 时效联动预算测试方案',
      hobbyId: 'cycling',
      budget: 3000,
      items: [{ productId: 'cyc-giant-escape', variantId: 'size-m-black', qty: 1, owned: false }]
    };
    sessionStorage.setItem('r2p_v1_proto_state_20261219', JSON.stringify(st));
  });
  await page.goto(fileUrl + '#kits', { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(120);
  const kitBudgetBefore24 = await page.evaluate(() => document.getElementById('appMain').innerText.includes('剩余 ¥502'));
  check('P2-3', '24h-1s (2026-12-14 14:29:59): Escape 2 valid (约 ¥2,498), passes <= ¥2,500 catalog & kit budget (剩余 ¥502)',
    escBefore24 === '约 ¥2,498' && escCatBefore === '1' && kitBudgetBefore24,
    'range=约 ¥2,498, catalogCount=1, kitBudget=剩余 ¥502', `range=${escBefore24}, catalogCount=${escCatBefore}, kitBudgetBefore24=${kitBudgetBefore24}`);

  // 24h exact: Escape 2 expires & fails <= 2500 budget
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-m01-clock="2026-12-14 14:30:00"]');
  await page.waitForTimeout(80);
  if (captureScreenshots) {
    await page.screenshot({ path: path.join(PROTO_DIR, 'screenshots', '18-remed-m01-ledger-desktop.png'), fullPage: false });
  }
  await gotoHash('#product/cyc-giant-escape');
  const escAt24 = await page.evaluate(() => ({
    status: document.querySelector('[data-detail-price-status]')?.getAttribute('data-detail-price-status'),
    has24hBadge: document.getElementById('appMain').textContent.includes('满24h到期')
  }));
  await gotoHash('#catalog');
  await page.fill('#catInlineQuery', 'Giant');
  await page.selectOption('#catBudgetSelect', '2500');
  await page.waitForTimeout(100);
  const escCatAt24 = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  // Verify kit budget linkage when Escape 2 expires at 24h
  await page.evaluate(() => {
    const raw = sessionStorage.getItem('r2p_v1_proto_state_20261219');
    const st = JSON.parse(raw);
    st.activeKit = {
      id: 'user-kit-active',
      name: '24h 时效联动预算测试方案',
      hobbyId: 'cycling',
      budget: 3000,
      items: [{ productId: 'cyc-giant-escape', variantId: 'size-m-black', qty: 1, owned: false }]
    };
    sessionStorage.setItem('r2p_v1_proto_state_20261219', JSON.stringify(st));
  });
  await page.goto(fileUrl + '#kits', { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(120);
  const kitBudgetAt24 = await page.evaluate(() => document.getElementById('appMain').innerText.includes('暂不判定是否超预算'));
  check('P2-3', '24h exact (2026-12-14 14:30:00): Escape 2 expires, exits <= ¥2,500 catalog budget & turns kit budget unknown',
    escAt24.status === 'expired' && escAt24.has24hBadge && escCatAt24 === '0' && kitBudgetAt24,
    'status=expired, has24hBadge=true, catalogCount=0, kitBudgetUnknown=true',
    `${JSON.stringify(escAt24)}, catalogCount=${escCatAt24}, kitBudgetUnknown=${kitBudgetAt24}`);

  // 7d - 1s: Finale still valid & matches <= 1000 budget
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-m01-clock="2026-12-17 10:59:59"]');
  await page.waitForTimeout(80);
  await gotoHash('#product/climb-shoe-finale');
  const finBefore7d = await page.getAttribute('[data-detail-price-range]', 'data-detail-price-range');
  await gotoHash('#catalog');
  await page.fill('#catInlineQuery', 'Finale');
  await page.selectOption('#catBudgetSelect', '1000');
  await page.waitForTimeout(100);
  const finCatBefore = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  check('P2-3', '7d-1s (2026-12-17 10:59:59): Finale valid (约 ¥899) and passes <= ¥1,000 budget',
    finBefore7d === '约 ¥899' && finCatBefore === '1',
    'range=约 ¥899, catalogCount=1', `range=${finBefore7d}, catalogCount=${finCatBefore}`);

  // 7d exact: Finale expires & exits <= 1000 budget
  await gotoHash('#admin');
  await page.click('[data-ad-tab="channels"]');
  await page.waitForTimeout(80);
  await page.click('[data-m01-clock="2026-12-17 11:00:00"]');
  await page.waitForTimeout(80);
  await gotoHash('#product/climb-shoe-finale');
  const finAt7d = await page.evaluate(() => ({
    status: document.querySelector('[data-detail-price-status]')?.getAttribute('data-detail-price-status'),
    has7dBadge: document.getElementById('appMain').textContent.includes('满7天到期')
  }));
  await gotoHash('#catalog');
  await page.fill('#catInlineQuery', 'Finale');
  await page.selectOption('#catBudgetSelect', '1000');
  await page.waitForTimeout(100);
  const finCatAt7d = await page.getAttribute('#catalogGearGrid', 'data-exact-count');
  check('P2-3', '7d exact (2026-12-17 11:00:00): Finale expires and exits <= ¥1,000 budget',
    finAt7d.status === 'expired' && finAt7d.has7dBadge && finCatAt7d === '0',
    'status=expired, has7dBadge=true, catalogCount=0', `${JSON.stringify(finAt7d)}, catalogCount=${finCatAt7d}`);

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
  await resetApp();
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
  await click('[data-dislike-hobby]');
  await click('#exploreTogglePersBtn');
  const prefs = (await stateOf()).accounts.member_a;
  expectCase('A-006','history retained',!prefs.personalizationEnabled && prefs.dislikedHobbies.length === 1);
  await gotoHash('#hobby/climbing');
  expectCase('A-008','no risk label',!/(高风险|风险提示)/.test(await page.innerText('#appMain section.panel-dark')));
  await setRole('guest');
  await gotoHash('#product/cam-z30');
  await click('#askForumProdBtn');
  await gotoHash('#kits');
  expectCase('B-015','leave',!await visible('#r2pModal') && (await stateOf()).role === 'guest');
  await click('#clearKitBtn');
  await gotoHash('#product/cam-z30');
  expectCase('B-006/B-022','detail versions',await visible('[data-select-variant]') && await visible('.channel-range-row'));
  await click('#toggleOwnedBtn');
  await click('#addToKitBtn');
  await click('#addToKitBtn');
  await page.locator('[data-select-variant]:not(.active)').first().click();
  for (let i=0;i<4;i++) await click('#addToKitBtn');
  const lines = (await stateOf()).activeKit.items;
  expectCase('C-010','temporary product cap',lines.length===2 && lines[0].qty===2 && lines[1].qty===3 && lines.every(l=>l.owned));
  await gotoHash('#kits');
  await budget('0');
  expectCase('C-004','owned only',(await mainText()).includes('符合预算'));
  await click('[data-kit-owned-btn]');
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
  for (const [time,valid] of [['2026-12-13 15:45:01',true],['2026-12-13 15:45:00',false]]) {
    await page.evaluate(t=>R2P_DATA.products.find(p=>p.id==='cyc-giant-escape').variants[0].skus[0].quotes[0].expiresAt=t,time);
    await gotoHash('#product/cyc-giant-escape');
    const live = await visible('[data-detail-price-range]');
    await gotoHash('#kits');
    expectCase('B-012',time,live===valid && (await mainText()).includes('暂不判定是否超预算')!==valid);
  }
  for (const status of ['revoked','unauthorized','rate_limited','captcha_paused']) {
    await page.evaluate(mode=>{
      const key='r2p_v1_proto_state_20261219';
      const s=JSON.parse(localStorage.getItem(key));
      s.channels.jd.status=mode;
      localStorage.setItem(key,JSON.stringify(s));
    },status);
    await page.reload();
    await gotoHash('#product/cyc-giant-escape');
    if(status==='revoked') await click('#toggleJdCaptchaBtn');
    expectCase('B-011',status,(await page.innerText('.channel-range-row')).includes('京东') &&
      (await page.innerText('.channel-range-row')).includes('采集暂停') && !await visible('[data-detail-price-range]') && (await stateOf()).channels.jd.status===status);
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
    expectCase('6b','unresolved coverage', (await page.innerText('.kits-summary-card')).includes('覆盖归属待确认') &&
      !(await page.innerText('.budget-status-text')).includes('符合预算'));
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
    if (opts.mode === 'desktop' || opts.mode === 'both') {
      const s = await runSuite({
        label: 'Desktop Source (1440x900)',
        indexPath: path.join(PROTO_DIR, 'index.html'),
        viewport: { width: 1440, height: 900 },
        captureScreenshots: opts.screenshots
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

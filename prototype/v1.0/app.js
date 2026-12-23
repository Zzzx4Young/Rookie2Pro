/* Rookie2Pro V1.0 Interactive Prototype Application
 * Zero-dependency client-side SPA covering all V1.0 PRD journeys & Scenarios 1-14.
 * Strictly no gear scoring, stars, or match percentages (per PRD 4.1 & Scenario 14).
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'r2p_v1_proto_state_20261219';
  const DATA = window.R2P_DATA;

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const clone = (o) => JSON.parse(JSON.stringify(o));

  let _kitRowSeq = 0;
  function createKitRowId() {
    _kitRowSeq += 1;
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return 'row-' + crypto.randomUUID().slice(0, 12);
    }
    return 'row-' + Date.now().toString(36) + '-' + _kitRowSeq.toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function ensureKitRowIds(kit) {
    if (!kit || !Array.isArray(kit.items)) return kit;
    const seen = new Set();
    const legacyIdxToRow = new Map();
    kit.items.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const hasValidRowId = typeof item.rowId === 'string' && item.rowId.trim().length > 0 && !item.rowId.includes(':');
      if (!hasValidRowId || seen.has(item.rowId)) {
        let nextId = createKitRowId();
        while (seen.has(nextId)) nextId = createKitRowId();
        item.rowId = nextId;
      }
      seen.add(item.rowId);
      if (!hasValidRowId) {
        legacyIdxToRow.set(String(idx), item);
      }
    });
    // Migrate legacy numeric-index bundle unit IDs (`bundle:<idx>:<prodId>:<varId>:...`) on historical rows without rowId
    if (legacyIdxToRow.size > 0) {
      const migrateBundleUid = (uid) => {
        if (typeof uid !== 'string' || !uid.startsWith('bundle:')) return uid;
        const parts = uid.split(':');
        if (parts.length >= 7 && /^\d+$/.test(parts[1])) {
          const bundleRow = legacyIdxToRow.get(parts[1]);
          if (bundleRow && bundleRow.productId === parts[2] && bundleRow.variantId === parts[3]) {
            parts[1] = bundleRow.rowId;
            return parts.join(':');
          }
        }
        return uid;
      };
      kit.items.forEach((item) => {
        if (!item || typeof item !== 'object') return;
        if (Array.isArray(item.confirmedBundleUnitIds) && item.confirmedBundleUnitIds.length) {
          item.confirmedBundleUnitIds = [...new Set(item.confirmedBundleUnitIds.map(migrateBundleUid))];
        }
        if (Array.isArray(item.rejectedBundleUnitIds) && item.rejectedBundleUnitIds.length) {
          item.rejectedBundleUnitIds = [...new Set(item.rejectedBundleUnitIds.map(migrateBundleUid))];
        }
      });
    }
    return kit;
  }

  function normalizeStateKitRows(st) {
    if (!st || typeof st !== 'object') return st;
    ensureKitRowIds(st.activeKit);
    ensureKitRowIds(st.undoKit);
    if (Array.isArray(st.kitDrafts)) st.kitDrafts.forEach(ensureKitRowIds);
    if (Array.isArray(st.savedKits)) st.savedKits.forEach(ensureKitRowIds);
    if (st.accounts && typeof st.accounts === 'object') {
      Object.values(st.accounts).forEach((acc) => {
        if (acc && Array.isArray(acc.savedKits)) acc.savedKits.forEach(ensureKitRowIds);
      });
    }
    if (st.sharedSnapshots && typeof st.sharedSnapshots === 'object') {
      Object.values(st.sharedSnapshots).forEach(ensureKitRowIds);
    }
    return st;
  }

  function buildInitialState() {
    const firstKit = clone(DATA.communityKits[0]);
    firstKit.id = 'user-kit-active';
    firstKit.name = '我的方案：轻装旅行人文一套 (复制自阿舟)';
    firstKit.sourceKitId = DATA.communityKits[0].id;
    firstKit.sourceAuthor = DATA.communityKits[0].author;
    firstKit.budget = 2500;
    firstKit.saved = false;
    ensureKitRowIds(firstKit);

    const remedInit = window.R2P_REMED ? window.R2P_REMED.buildInitialState() : {};
    const initChannels = clone(DATA.channels);
    if (remedInit && remedInit.channelLedger) {
      Object.entries(remedInit.channelLedger).forEach(([k, l]) => {
        if (!initChannels[k]) return;
        if (l.mode === 'full') {
          initChannels[k].status = 'active';
          initChannels[k].allowCompare = true;
          initChannels[k].retainHistory = l.retainHistory !== false;
        } else if (l.mode === 'display_only') {
          initChannels[k].status = 'display_only';
          initChannels[k].allowCompare = false;
          initChannels[k].retainHistory = false;
        } else if (l.mode === 'revoked') {
          initChannels[k].status = 'revoked';
          initChannels[k].allowCompare = false;
          initChannels[k].retainHistory = false;
        } else {
          initChannels[k].status = 'unauthorized';
          initChannels[k].allowCompare = false;
          initChannels[k].retainHistory = false;
        }
      });
    }
    const initPosts = clone(DATA.initialPosts);
    initPosts.push(
      {
        id: 'post-53b-primary-only',
        hobbyId: 'outdoor-photo',
        type: '经验分享',
        title: '[模拟样本 · 甲独有] 户外摄影高山星野测光与防寒装备清单',
        author: '林小满',
        createdAt: '2026-12-13 10:15',
        updatedAt: null,
        body: '【模拟样本 · 场景 53-B 甲独有讨论】本帖仅归属「户外摄影」，用于验证合并去重后保留甲独有帖子且回滚后恢复原归属，同时作为作者本人帖子用于验证场景 68 的撤回/修订权限。',
        linkedGearIds: ['cam-z30', 'lens-z-18-140'],
        linkedWikiIds: ['outdoor-weather-safety'],
        linkedKitId: null,
        likes: 9,
        replies: []
      },
      {
        id: 'post-53b-suburban-only',
        hobbyId: 'suburban-photo',
        type: '经验分享',
        title: '[模拟样本 · 乙独有] 郊野公园轻装晨拍与便携反光板实测',
        author: '林小满',
        createdAt: '2026-12-13 11:20',
        updatedAt: null,
        body: '【模拟样本 · 场景 53-B 乙独有讨论】本帖仅归属「郊野摄影」，用于验证合并至主品类时迁移保留、不与重叠帖重复计数，并在回滚后恢复回「郊野摄影」。',
        linkedGearIds: ['cam-z30', 'hike-osprey-daylite'],
        linkedWikiIds: ['hiking-pack-volume'],
        linkedKitId: null,
        likes: 6,
        replies: []
      }
    );

    return {
      role: 'guest', // guest | member_a | member_b | admin
      aiGov: {
        dailyLimit: 5,
        inputTokens: 1840,
        outputTokens: 920,
        platformCostYuan: 0.08,
        correctionBudgetExhausted: false,
        globalBudgetExhausted: false,
        lastSimNote: '',
        routingPolicy: {
          specExtract: 'Local-Spec-7B (本地轻量)',
          kitAnalysis: 'Cloud-Pro-Standard (云端主力)',
          backupModel: 'Cloud-Backup-Fast (云端备用)',
          localOnlyStrict: true
        },
        routingSimNote: '',
        externalLeakCount: 0,
        aiErrorReports: [],
        auditLogs: [
          { time: '2026-12-13 16:50', msg: '风控初始化：仅允许登录账号调用平台定义业务任务，禁止通用模型代理' }
        ]
      },
      aiOutage: false,
      aiOpen: false,
      aiContext: null,
      aiDraftInput: '',
      aiGuideState: { active: false, budget: '3000-5000', topic: '旅行人文', weight: '越轻越好 (<600g)' },
      aiMessages: [
        {
          id: 'ai-welcome',
          sender: 'assistant',
          text: '你好，我是入门派 AI 助手。你可以直接问知识术语、让我按条件做选购引导（如“想买旅行相机”），或结合当前装备/对比页追问取舍。说明：我不提供商品评分、星级或适配百分比，也绝不编造参数或价格。',
          sources: ['遵循 PRD V1.0 证据与安全边界规则']
        }
      ],
      exploreFilters: { time: 'all', space: 'all', budget: 'all', vibe: 'all', category: 'all' },
      searchQuery: '',
      catalogFilter: { hobby: 'all', category: 'all', brand: 'all', minPrice: '', maxPrice: 'all', scenario: 'all', q: '', nlQuery: '', nlLightPref: false },
      officialPriceOverrides: {}, // { 'productId:variantId': { launchStatus, regularStatus, versionDisputed, ... } }
      disputedSpecs: clone(DATA.defaultDisputedSpecs || {}),
      selectedVariants: {
        'tennis-pd-2025': 'g2',
        'bad-victor-9500': '4u-unstrung',
        'cam-z30': 'body-only',
        'cof-bean-yirga': '200g'
      },
      userSelectedVariants: {},
      unselectedSpecPolicy: 'default_variant', // default_variant | grouped_variants
      withdrawnProductIds: [],
      compareTab: 'gear', // gear | kit
      compareGearIds: ['bad-victor-9500', 'bad-yonex-77play'],
      compareOnlyDiff: false,
      compareKitIds: ['kit-photo-travel', 'user-kit-active'],
      activeKit: firstKit,
      savedKits: [],
      simulateSaveTimeout: false,
      lastSaveToken: null,
      sharedSnapshots: {},
      hobbies: clone(DATA.hobbies),
      wikiTerms: clone(DATA.wikiTerms),
      channels: initChannels,
      posts: initPosts,
      communityFilter: { hobby: 'all', type: 'all', q: '' },
      corrections: clone(DATA.initialCorrections),
      categoryProposals: clone(DATA.initialCategoryProposals),
      searchGaps: clone(DATA.searchGapAnalytics),
      channelLogs: [
        { time: '2026-12-13 15:40', channel: 'official', level: 'info', msg: '首次收录核验完成：官网发行价与官网常规售价分列建档（无周期轮询）' },
        { time: '2026-12-13 15:20', channel: 'tmall', level: 'info', msg: '静态样本人工核对完成：已排除会员价、限时与促销样本' },
        { time: '2026-12-13 09:00', channel: 'pdd', level: 'warn', msg: '拼多多开放平台授权尚未核实，渠道权限保持默认关闭（0 调用）' }
      ],
      accounts: window.R2P_V1_EXT ? window.R2P_V1_EXT.buildInitialAccounts() : {},
      reports: window.R2P_V1_EXT ? window.R2P_V1_EXT.buildInitialReports() : [],
      remed: remedInit,
      guestDraftModified: false,
      cadenceSimResult: null,
      notifFilter: 'all',
      userProfile: {
        name: '林小满',
        defaultBudget: 2500,
        privateNote: '个人内部预算上限 ¥2,500（仅自己可见，不可随方案公开）',
        followedHobbies: ['photography', 'badminton', 'coffee'],
        savedGearIds: ['cam-z30', 'lens-z-24'],
        ownedGearIds: [],
        ownedSpecKeys: [],
        savedWikiIds: ['focal-length'],
        savedPostIds: ['post-2'],
        browseHistory: ['摄影入门指南', '焦距 (Focal Length)', '尼康 Z30'],
        searchHistory: ['旅行相机', '焦距', '网球拍']
      },
      adminTab: 'categories', // categories | corrections | channels | moderation | ops
      lastBackHash: '#explore'
    };
  }

  function currentAccount() {
    if (state.role === 'guest') return null;
    if (state.role === 'member') state.role = 'member_a';
    return state.accounts?.[state.role] || null;
  }

  function isPostPublic(post) {
    if (!post) return false;
    if (post.retracted || post.hiddenByAdmin || post.isPrivate) return false;
    if (post.modStatus === 'pending_review' || post.modStatus === 'rejected') return false;
    return true;
  }

  function isPostLikedByCurrent(postId) {
    const acc = currentAccount();
    if (!acc) return false;
    return Array.isArray(acc.likedPostIds) && acc.likedPostIds.includes(postId);
  }

  function isPostSavedByCurrent(postId) {
    const acc = currentAccount();
    if (!acc) return false;
    return Array.isArray(acc.savedPostIds) && acc.savedPostIds.includes(postId);
  }

  // Keep unsaved work in this tab; persist account records separately.
  const sessionFields = ['activeKit','kitDrafts','undoKit','compareGearIds','compareKitIds',
    'selectedVariants','userSelectedVariants','simulateSaveTimeout','pendingForumPrefill',
    'guestDraftModified','aiMessages','aiContext','aiDraftInput'];
  let state = loadState();
  let sessionRole = state.role;
  let afterLogin;
  function syncIdentity() {
    if (sessionRole === state.role) return;
    const fresh = buildInitialState();
    const previous = state.accounts[sessionRole];
    if (previous) {
      previous.savedKits = state.savedKits;
      previous.ownedGearIds = state.userProfile.ownedGearIds;
    }
    const next = state.accounts[state.role];
    state.aiDraftInput = '';
    state.userProfile.name = next?.name || '游客';
    state.savedKits = next?.savedKits || [];
    state.savedKits.forEach(ensureKitRowIds);
    state.userProfile.ownedGearIds = next?.ownedGearIds || (state.role === 'member_a' ? ['cam-z30'] : []);
    state.userProfile.ownedSpecKeys = [];
    if (sessionRole !== 'guest') {
      kitTitleEditing = false;
      for (const key of sessionFields) state[key] = fresh[key];
      state.kitDrafts = [];
      state.undoKit = null;
      state.pendingForumPrefill = null;
      state.guestDraftModified = false;
    }
    sessionRole = state.role;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildInitialState();
      const parsed = JSON.parse(raw);
      for (const [key, rows] of [['hobbies',DATA.hobbies],['wikiTerms',DATA.wikiTerms]]) {
        for (const row of rows) if (!parsed[key].some(item => item.id === row.id)) parsed[key].push(clone(row));
      }
      const draft = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
      return normalizeStateKitRows(Object.assign(buildInitialState(), parsed, draft.role === parsed.role ? draft : {}));
    } catch {
      return buildInitialState();
    }
  }

  function saveState() {
    syncIdentity();

    try {
      const persistent = {...state};
      const draft = {role:state.role};
      for (const key of sessionFields) {
        draft[key] = persistent[key];
        delete persistent[key];
      }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistent));
    } catch {
      // ignore quota error
    }
    syncChrome();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  /* ---------- Pricing, Exact Model Matching & 4-Layer Unified Catalog Helpers ---------- */

  const SIM_KIT_LENS_PRODUCT = {
    id: 'lens-z-16-50-sim',
    isSimulatedSample: true,
    hobbyId: 'photography',
    gearCategory: '微单镜头',
    brand: 'Nikon 尼克尔',
    model: 'Z DX 16-50mm f/3.5-6.3 VR (模拟样本)',
    name: '[模拟样本] 尼克尔 Z DX 16-50mm f/3.5-6.3 VR 单镜（53-A 防重算验证）',
    demandLevel: '入门便携变焦（模拟样本）',
    mount: 'Nikon Z',
    scenarios: ['旅行轻装', '日常扫街'],
    image: 'assets/photo2.webp',
    summary: '【模拟样本 · 仅用于场景 53-A 套机同款单镜去重与版本/数量边界验证】模拟 Z30 套机内含的 16-50mm 变焦单镜及不同颜色版本。',
    safetyReminder: '模拟样本提示：仅用于演示套机展开去重与版本/数量防重算，不代表真实电商采集价。',
    upgradeNote: '若已选 Z30 16-50mm 变焦套机，同版本单镜首支不重复计价；额外单买第 2 支或切换不同版本时单独计费。',
    compareTraits: { weight: '135g（模拟）', fit: 'Z 卡口 APS-C 套机标配同款', limit: '光圈 f/3.5-6.3 偏小，暗光不如大光圈定焦' },
    specs: [
      { key: '卡口', val: 'Nikon Z (DX)', source: '模拟样本说明' },
      { key: '重量', val: '135g', source: '模拟样本说明' }
    ],
    variants: [
      {
        id: 'z-1650-std',
        label: 'Z卡口 · 黑色标配单镜（同套机内含版本 · 模拟）',
        scopeNote: '模拟样本：与 Z30 16-50mm 变焦套机内含镜头同版本，同方案内按方案 A 自动优先覆盖同规格需购项。',
        officialPricing: {
          launchPrice: { amount: 1199, currency: 'CNY', source: '尼康模拟单镜官网发行定价', announcedDate: '2022-06-29', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
          regularPrice: { amount: 1199, currency: 'CNY', source: '尼康模拟单镜官网常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
        },
        history: [{ date: '12-13', jd: 1199 }],
        skus: [
          {
            channel: 'jd',
            store: '尼康模拟单镜测试店（模拟样本）',
            rawTitle: '[模拟样本] Nikon Z DX 16-50mm f/3.5-6.3 VR 黑色单镜',
            inStock: true,
            shipping: '模拟免运费',
            quotes: [
              { kind: 'public', label: '模拟常规公开价', price: 1199, condition: '模拟样本报价（场景 53-A 同款单镜去重演示）', observedAt: '2026-12-13 15:40', expired: false }
            ]
          }
        ]
      },
      {
        id: 'z-1650-silver',
        label: 'Z卡口 · 银色限定版单镜（不同版本 · 不与黑版去重 · 模拟）',
        scopeNote: '模拟样本：与套机黑色标配版本不同，加入同方案时按不同版本独立计费。',
        officialPricing: {
          launchPrice: { amount: 1299, currency: 'CNY', source: '尼康模拟银色单镜官网发行定价', announcedDate: '2023-03-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
          regularPrice: { amount: 1299, currency: 'CNY', source: '尼康模拟银色单镜官网常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
        },
        history: [{ date: '12-13', jd: 1299 }],
        skus: [
          {
            channel: 'jd',
            store: '尼康模拟单镜测试店（模拟样本）',
            rawTitle: '[模拟样本] Nikon Z DX 16-50mm f/3.5-6.3 VR 银色限定版单镜',
            inStock: true,
            shipping: '模拟免运费',
            quotes: [
              { kind: 'public', label: '模拟常规公开价', price: 1299, condition: '模拟样本报价（不同版本不与套机黑版去重）', observedAt: '2026-12-13 15:40', expired: false }
            ]
          }
        ]
      }
    ]
  };

  const BUNDLE_MANIFESTS = {
    'cam-z30:kit-1650': {
      bundleLabel: '尼康 Z30 + 16-50mm 变焦套机',
      includedComponents: [
        {
          name: '尼康 Z30 APS-C 机身',
          qty: 1,
          role: '套机主机',
          priceNote: '计入套机总价'
        },
        {
          name: '尼克尔 Z DX 16-50mm f/3.5-6.3 VR 变焦镜头（黑色标配）',
          qty: 1,
          role: '套机已含镜头',
          priceNote: '已含于套机内，数量为 1，同版本单镜首支不重复计价；额外数量或不同版本单独计费',
          dedupeProductIds: ['lens-z-16-50-sim'],
          dedupeSpecs: [{ productId: 'lens-z-16-50-sim', variantId: 'z-1650-std', qty: 1 }]
        }
      ]
    },
    'lens-z-24:z-mount-filter-bundle': {
      bundleLabel: '尼克尔 Z DX 24mm f/1.7 + 原厂 UV 保护镜套装',
      includedComponents: [
        {
          name: '尼克尔 Z DX 24mm f/1.7 定焦镜头',
          qty: 1,
          role: '套装主体',
          priceNote: '计入套装总价'
        },
        {
          name: '46mm 多层镀膜 UV 保护镜',
          qty: 1,
          role: '套装已含配件',
          priceNote: '已含于套装内，数量为 1，不重复计价',
          dedupeProductIds: [],
          dedupeSpecs: []
        }
      ]
    }
  };

  function getAllCatalogProducts() {
    return [...DATA.products, SIM_KIT_LENS_PRODUCT];
  }

  function getActiveProducts() {
    const withdrawn = new Set(state.withdrawnProductIds || []);
    const enabled = new Set(getPublishedHobbies().map(h => h.id));
    return getAllCatalogProducts().filter((p) => enabled.has(p.hobbyId) && !p.withdrawn && !withdrawn.has(p.id));
  }

  function getProduct(id) {
    const withdrawn = new Set(state.withdrawnProductIds || []);
    if (withdrawn.has(id)) return null;
    const p = getAllCatalogProducts().find((x) => x.id === id);
    return (p && !p.withdrawn) ? p : null;
  }

  function normalizeModelKey(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[（）()\[\]【】·\-_/\\\s]+/g, '')
      .trim();
  }

  // Derive canonical standard models & confirmed aliases strictly from existing standard product metadata (NEVER SKU rawTitle / quote remarks)
  function getProductCanonicalModelKeys(p) {
    const keys = new Set();
    const add = (val) => {
      const k = normalizeModelKey(val);
      if (k && k.length >= 2) keys.add(k);
    };
    const model = String(p.model || '').trim();
    const brandTokens = String(p.brand || '').split(/[\s/]+/).map((x) => x.trim()).filter(Boolean);
    const modelNoParen = model.replace(/\([^)]*\)/g, '').trim();
    add(model);
    add(modelNoParen);
    add(p.name);

    // Extract parenthesized confirmed model codes (e.g., CHA-9500, AX77-PL, ILCE-6400; exclude generic descriptor notes)
    const parenMatches = model.match(/\(([^)]+)\)/g) || [];
    parenMatches.forEach((m) => {
      const inner = m.slice(1, -1).trim();
      if (/^[A-Za-z0-9][A-Za-z0-9\- ]{1,}$/.test(inner) && !/^(aps-c|资料待补)$/i.test(inner)) {
        add(inner);
        brandTokens.forEach((bt) => add(`${bt} ${inner}`));
      }
    });

    // Extract leading concise model identifier before descriptive Chinese suffix (e.g., "PE3899 家用泵压意式机" -> "PE3899", "Triban RC100 入门平把版" -> "Triban RC100" & "RC100")
    const leadCode = modelNoParen.match(/^([A-Za-z0-9][A-Za-z0-9.\-/]*(?:\s+[A-Za-z0-9.\-/]+){0,3})/);
    if (leadCode) {
      const lc = leadCode[1].trim();
      if (/\d/.test(lc) || /^(tarantula|finale|pure drive|boost drive)$/i.test(lc)) {
        add(lc);
        brandTokens.forEach((bt) => add(`${bt} ${lc}`));
        // If multi-token like "Triban RC100" or "MH500 20L" or "V60 01", also keep confirmed alphanumeric model token with digits (excluding bare capacity like "20L")
        lc.split(/\s+/).forEach((tok) => {
          if (/^[A-Za-z]+[0-9][A-Za-z0-9.\-]*$/i.test(tok) && !/^\d+(g|ml|l|mm|cm)$/i.test(tok)) {
            add(tok);
          }
        });
      }
    }
    // Extract Chinese-prefixed model code (e.g. "栗子 C3", "挑战者 9500", "天斧 77 Play")
    if (/[\u4e00-\u9fa5]/.test(modelNoParen) && /\d/.test(modelNoParen)) {
      add(modelNoParen);
      brandTokens.forEach((bt) => add(`${bt} ${modelNoParen}`));
    }
    // Lens shorthand without aperture (e.g., "Z DX 24mm f/1.7" -> "Z DX 24mm", "Z 24mm f/1.7")
    if (/f\/\d/.test(modelNoParen)) {
      add(modelNoParen.replace(/\s*f\/[0-9.\-]+(?:\s+[A-Z]+)?$/i, '').trim());
    }
    // Explicit confirmedAliases field if present on a standard product
    if (Array.isArray(p.confirmedAliases)) {
      p.confirmedAliases.forEach(add);
    }
    // Alpha 6400 widely recognized Sony shorthand A6400 derived from Alpha 6400 / ILCE-6400
    if (p.id === 'cam-a6400') { add('A6400'); add('Sony A6400'); add('索尼 A6400'); }
    if (p.id === 'lens-z-24') { add('Z 24mm f/1.7'); add('Z 24mm'); }
    if (p.id === 'bad-rsl-5') { add('RSL No.5'); add('RSL 5号'); }
    if (p.id === 'cof-kettle') { add('鱼 Smart'); }
    brandTokens.forEach((bt) => add(`${bt} ${modelNoParen}`));

    return [...keys];
  }

  function isFullModelQuery(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) return false;
    // Contains alphanumeric model pattern with digits (e.g. Z30, Z30X, Pure Drive 2025, Pure Drive 2021, CHA-9500, AX77-PL, ILCE-6400, H4006, TEST-06, PE3899, RC100, A670, Lite-300g)
    if (/[A-Za-z]/.test(q) && /\d/.test(q)) return true;
    // Chinese series + model number (e.g. 挑战者 9500, 天斧 77, 栗子 C3)
    if (/[\u4e00-\u9fa5]/.test(q) && /\d{2,}/.test(q)) return true;
    // Or exact match against any canonical standard model / confirmed alias (e.g. Tarantula, Finale)
    const normQ = normalizeModelKey(q);
    if (normQ.length >= 3 && getActiveProducts().some((p) => getProductCanonicalModelKeys(p).includes(normQ))) {
      // Pure brand names like "Nikon" / "Babolat" are not single-model queries
      const isPureBrand = DATA.products.some((p) =>
        String(p.brand || '').split(/[\s/]+/).some((bt) => normalizeModelKey(bt) === normQ)
      );
      if (!isPureBrand) return true;
    }
    return false;
  }

  function matchProductsByQuery(products, rawQuery) {
    const q = String(rawQuery || '').trim();
    const dedup = (arr) => {
      const seen = new Set();
      return arr.filter((p) => {
        if (!p || seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
    };
    if (!q) return { isModelQuery: false, exact: dedup(products), related: [] };

    const ql = q.toLowerCase();
    const normQ = normalizeModelKey(q);
    const modelQuery = isFullModelQuery(q);

    if (modelQuery) {
      const exact = [];
      const related = [];
      const qAlphaRoot = normQ.replace(/\d+[a-z]*$/i, '');

      dedup(products).forEach((p) => {
        const keys = getProductCanonicalModelKeys(p);
        if (keys.includes(normQ)) {
          exact.push(p);
          return;
        }
        // Check if similar/related model (shared series prefix or base code, NEVER quote remarks or rawTitle!)
        const isSimilar = keys.some((k) => {
          if (k.length < 3 || normQ.length < 3) return false;
          // Prefix/superstring relation (e.g. Z30 vs Z30X / Z30II, CHA9500 vs CHA9500X, H4006 vs H4006X)
          if (normQ.startsWith(k) || k.startsWith(normQ)) return true;
          // Same alphabetic series root of length >= 4 (e.g. puredrive2021 vs puredrive2025, ax77pro vs ax77pl)
          const kAlphaRoot = k.replace(/\d+[a-z]*$/i, '');
          if (qAlphaRoot.length >= 4 && kAlphaRoot.length >= 4 && qAlphaRoot === kAlphaRoot) return true;
          return false;
        });
        if (isSimilar) related.push(p);
      });
      return { isModelQuery: true, exact, related };
    }

    // General keyword search (brand / category / series name — NEVER quote remarks or rawTitle!)
    const hits = dedup(products).filter((p) =>
      (p.name || '').toLowerCase().includes(ql)
      || (p.brand || '').toLowerCase().includes(ql)
      || (p.model || '').toLowerCase().includes(ql)
      || (p.gearCategory || '').toLowerCase().includes(ql)
    );
    return { isModelQuery: false, exact: hits, related: [] };
  }

  function getVariant(product, variantId) {
    if (!product) return null;
    const vid = variantId || state.selectedVariants[product.id] || product.variants[0].id;
    return product.variants.find((v) => v.id === vid) || product.variants[0];
  }

  function getSpecDisputeRecord(productId, variantId, specKey) {
    if (!state.disputedSpecs) return null;
    const exact = state.disputedSpecs[`${productId}:${variantId}:${specKey}`];
    if (exact && exact.status === 'disputed') return exact;
    const prodWide = state.disputedSpecs[`${productId}:*:${specKey}`];
    if (prodWide && prodWide.status === 'disputed') return prodWide;
    return null;
  }

  function evaluateVariantQuotes(product, variant) {
    const parseTs = (ts) => {
      if (!ts) return NaN;
      const norm = String(ts).trim().replace(' ', 'T');
      if (/[zZ]$|[+-]\d\d:\d\d$/.test(norm)) return Date.parse(norm);
      const withSec = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(norm) ? `${norm}:00` : norm;
      return Date.parse(`${withSec}+08:00`);
    };
    const simNowMs = parseTs(state.remed?.quoteSimClock || '2026-12-13 15:45:00');

    // --- 1. Official Static Dual Pricing (Option A: launch priority, regular fallback; NEVER mixes channel prices) ---
    const rawOff = variant?.officialPricing || {};
    const ovKey = `${product?.id || ''}:${variant?.id || ''}`;
    const ov = (state.officialPriceOverrides && state.officialPriceOverrides[ovKey]) || {};
    const versionDisputed = Boolean(ov.versionDisputed ?? rawOff.versionDisputed);
    const versionDisputeNote = ov.versionDisputeNote || rawOff.versionDisputeNote || '版本归属存在争议，已暂停使用受影响规格版本的全部价格';

    const buildOfficialSlot = (rawSlot, ovStatus, ovNote) => {
      if (!rawSlot || typeof rawSlot.amount !== 'number') {
        return {
          present: false,
          amount: null,
          currency: 'CNY',
          source: rawSlot?.source || '',
          date: rawSlot?.announcedDate || rawSlot?.date || '',
          collectedDate: rawSlot?.collectedDate || rawSlot?.date || '',
          status: ovStatus || 'unavailable',
          disputeNote: ovNote || '',
          usable: false,
          hidden: false
        };
      }
      const status = ovStatus || rawSlot.status || 'verified';
      const expiredByExplicitDeadline = rawSlot.expiresAt ? parseTs(rawSlot.expiresAt) <= simNowMs : false;
      const effectiveStatus = expiredByExplicitDeadline ? 'expired' : status;
      const isCny = !rawSlot.currency || rawSlot.currency === 'CNY';
      const hidden = effectiveStatus === 'disputed' || effectiveStatus === 'revoked';
      const usable = !versionDisputed && effectiveStatus === 'verified' && rawSlot.allowEstimate !== false && rawSlot.allowDisplay !== false && isCny;
      return {
        present: true,
        amount: rawSlot.amount,
        currency: rawSlot.currency || 'CNY',
        source: rawSlot.source || '品牌官网公开资料',
        date: rawSlot.announcedDate || rawSlot.date || '资料日期未知',
        collectedDate: rawSlot.collectedDate || rawSlot.date || '采集日期未知',
        status: effectiveStatus,
        disputeNote: ovNote || rawSlot.disputeNote || '',
        usable,
        hidden
      };
    };

    const launch = buildOfficialSlot(rawOff.launchPrice, ov.launchStatus, ov.launchDisputeNote);
    const regular = buildOfficialSlot(rawOff.regularPrice, ov.regularStatus, ov.regularDisputeNote);

    let budgetPrice = null;
    let officialBasis = 'missing'; // launch | regular_fallback | regular_fallback_dispute | regular_fallback_revoked | version_disputed | missing
    let officialBasisLabel = '';
    let officialMissingReason = '';

    if (versionDisputed) {
      officialBasis = 'version_disputed';
      officialBasisLabel = '版本归属待核验（暂停用价）';
      officialMissingReason = versionDisputeNote;
    } else if (launch.usable) {
      budgetPrice = launch.amount;
      officialBasis = 'launch';
      officialBasisLabel = regular.usable && regular.amount < launch.amount
        ? '官网发行价（发行价优先，常规售价更低仍优先发行价）'
        : '官网发行价';
    } else if (regular.usable) {
      budgetPrice = regular.amount;
      if (launch.status === 'disputed') {
        officialBasis = 'regular_fallback_dispute';
        officialBasisLabel = '方案 A 回退官网常规售价（官网发行价争议已隐藏）';
      } else if (launch.status === 'revoked') {
        officialBasis = 'regular_fallback_revoked';
        officialBasisLabel = '回退官网常规售价（官网发行价已撤权）';
      } else {
        officialBasis = 'regular_fallback';
        officialBasisLabel = '官网常规售价（无发行价记录兜底）';
      }
    } else {
      officialBasis = 'missing';
      if (launch.status === 'disputed' || regular.status === 'disputed') {
        officialMissingReason = '官网发行价与常规售价均不可用或存在未决争议（渠道静态价不补缺）';
      } else if (launch.status === 'revoked' || regular.status === 'revoked') {
        officialMissingReason = '官网静态参考价已撤权/停用（渠道静态价不补缺）';
      } else {
        officialMissingReason = '当前规格暂无可用官网发行价或官网常规售价（不以 0 元或渠道价补缺）';
      }
    }

    const official = {
      launch,
      regular,
      versionDisputed,
      versionDisputeNote,
      budgetPrice,
      basis: officialBasis,
      basisLabel: officialBasisLabel,
      shortBasisTag: officialBasis === 'launch' ? '官网发行价'
        : officialBasis === 'regular_fallback_dispute' ? '官网常规售价 · 方案A回退'
        : officialBasis === 'regular_fallback_revoked' ? '官网常规售价 · 撤权回退'
        : officialBasis === 'regular_fallback' ? '官网常规售价'
        : officialBasis === 'version_disputed' ? '版本待核验'
        : '暂无官网价',
      isFallbackDispute: officialBasis === 'regular_fallback_dispute',
      hasOfficialPrice: budgetPrice !== null,
      missingReason: officialMissingReason
    };

    // --- 2. Channel Static Reference Range (Detail page ONLY; NEVER for budget or list price filter; NO 24h/7d auto-expiry!) ---
    const skus = variant ? (variant.skus || []) : [];
    const entries = [];
    const pausedChannels = new Set();
    const exclusionReasons = new Set();

    skus.forEach((sku) => {
      const ch = state.channels[sku.channel];
      const chStatus = ch ? ch.status : 'unknown';
      const isUnknownSource = !ch || !sku.store || sku.unknownSource === true;

      if (isUnknownSource) {
        exclusionReasons.add('存在来源不明样本（已排除，不计入渠道静态区间）');
        entries.push({
          sku,
          channel: ch || { name: '来源不明渠道', status: 'unknown' },
          unavailable: true,
          unavailableReason: '来源不明：缺少已核验渠道或店铺信息，不计入渠道静态区间'
        });
        return;
      }

      if (chStatus === 'unauthorized' || chStatus === 'revoked' || chStatus === 'captcha_paused' || chStatus === 'rate_limited') {
        pausedChannels.add(ch.name);
        const reason = chStatus === 'revoked'
          ? `${ch.name}已撤权停用（已清理原值与派生区间）`
          : chStatus === 'unauthorized'
            ? `${ch.name}未获授权（默认关闭）`
            : `${ch.name}暂不可访问（按既有许可暂停展示）`;
        exclusionReasons.add(reason);
        entries.push({
          sku,
          channel: ch,
          unavailable: true,
          unavailableReason: reason
        });
        return;
      }

      const isDisplayOnly = chStatus === 'display_only' || ch.allowCompare === false;
      const canRetainHistory = chStatus !== 'revoked' && chStatus !== 'unauthorized' && !isDisplayOnly && ch.retainHistory !== false;

      (sku.quotes || []).forEach((q) => {
        const isPromo = q.kind === 'promo' || q.kind === 'flash' || q.isPromo === true || /限时|秒杀|促销|补贴|用券|二手/.test(q.label || '');
        const isMember = q.kind === 'member' || q.isMember === true || /会员/.test(q.label || '');
        // MVP cancels automatic 24h/7d expiry! Only explicit source deadline (expiresAt) or explicit q.expired applies.
        const expiredByChannel = [q, sku, ch].some((source) => source && source.expiresAt && parseTs(source.expiresAt) <= simNowMs);
        const isExpired = Boolean(q.expired) || expiredByChannel;
        const isCny = !q.currency || q.currency === 'CNY';
        const isRegularType = q.kind === 'public' || q.kind === 'kit';

        const comparableRegular = !isDisplayOnly && !isExpired && !isPromo && !isMember && isCny && isRegularType;
        if (isDisplayOnly) exclusionReasons.add(`${ch.name}仅获展示权（无比较权），不纳入渠道静态区间`);
        if (isExpired) {
          const ttlText = expiredByChannel ? '来源明确有效期限已到' : '早期静态样本已标停用/过期';
          exclusionReasons.add(
            canRetainHistory ? `${ttlText}（仅作带日期历史参考，不纳入渠道区间）` : `${ttlText}且无历史留存权`
          );
        }
        if (isMember && !comparableRegular) exclusionReasons.add('会员专享价不纳入可比渠道静态区间');
        if (isPromo && !comparableRegular) exclusionReasons.add('限时/促销/用券/补贴/二手样本不纳入可比渠道静态区间');

        entries.push({
          sku,
          channel: ch,
          quote: q,
          unavailable: false,
          isDisplayOnly,
          isPromo,
          isMember,
          isExpired,
          expiredByChannel,
          expiredByAge: false,
          canRetainHistory,
          comparableForChannelRange: comparableRegular,
          validForBudget: false, // Channel prices NEVER participate in budget!
          isPublicLowestCandidate: comparableRegular
        });
      });
    });

    const comparableValid = entries.filter((e) => !e.unavailable && e.comparableForChannelRange && e.quote && typeof e.quote.price === 'number');
    const lowestChannel = comparableValid.length
      ? comparableValid.reduce((a, b) => (a.quote.price <= b.quote.price ? a : b))
      : null;
    const highestChannel = comparableValid.length
      ? comparableValid.reduce((a, b) => (a.quote.price >= b.quote.price ? a : b))
      : null;
    const minPrice = lowestChannel ? lowestChannel.quote.price : null;
    const maxPrice = highestChannel ? highestChannel.quote.price : null;
    // Single value or identical prices -> display single value; multi distinct -> min–max
    const channelRangeText = comparableValid.length
      ? (minPrice === maxPrice ? `¥${minPrice.toLocaleString()}` : `¥${minPrice.toLocaleString()}–${maxPrice.toLocaleString()}`)
      : null;

    const permittedExpired = entries
      .filter((e) => !e.unavailable && e.quote && e.isExpired && e.canRetainHistory)
      .sort((a, b) => String(b.quote.observedAt || '').localeCompare(String(a.quote.observedAt || '')));
    const expiredOnly = !lowestChannel && permittedExpired.length > 0;
    const latestExpired = expiredOnly ? permittedExpired[0] : null;

    const samplePrices = Array.isArray(variant?.samplePrices) ? variant.samplePrices : [];
    const sampleObservedRange = variant?.sampleObservedRange || '';

    let channelMissingReason = '';
    if (!lowestChannel) {
      if (exclusionReasons.size > 0) channelMissingReason = [...exclusionReasons][0];
      else if (samplePrices.length > 0) channelMissingReason = `仅有 ${samplePrices.length} 条隔离观察样本（未核实公开比较权，不入渠道区间）`;
      else channelMissingReason = '暂无同时获准展示与比较权的可比渠道常规价';
    }

    let missingReason = official.missingReason;
    if (!official.hasOfficialPrice && samplePrices.length > 0) {
      missingReason = `暂无官网参考价；仅有 ${samplePrices.length} 条历史/促销/补贴/发布观察样本（库存、保修、发票及公开比价权未核实，严禁作为预算依据）`;
    } else if (!official.hasOfficialPrice && lowestChannel) {
      missingReason = `暂无可用官网发行价或常规售价（商品页渠道静态价 ${channelRangeText} 绝不参与预算）`;
    }

    return {
      official,
      budgetPrice: official.budgetPrice,
      hasBudgetPrice: official.hasOfficialPrice,
      hasValidPrice: official.hasOfficialPrice,
      entries,
      comparableValid,
      comparableCount: comparableValid.length,
      lowestPublic: lowestChannel,
      highestPublic: highestChannel,
      minPrice,
      maxPrice,
      rangeText: channelRangeText,
      channelRangeText,
      hasChannelRange: !!lowestChannel,
      channelMissingReason,
      expiredOnly,
      latestExpired,
      missingReason,
      pausedChannels: [...pausedChannels],
      samplePrices,
      samplePriceCount: samplePrices.length,
      sampleObservedRange
    };
  }

  function getKitById(id) {
    if (id === 'user-kit-active') return state.activeKit;
    return state.savedKits.find((k) => k.id === id) || DATA.communityKits.find((k) => k.id === id);
  }

  function getOwnedGearRecords() {
    const acc = currentAccount();
    if (!acc) return [];
    if (!Array.isArray(acc.ownedGearRecords)) acc.ownedGearRecords = [];
    return acc.ownedGearRecords;
  }

  function findBundleSourcesForSpec(productId, variantId) {
    if (!productId || !variantId) return [];
    const results = [];
    Object.entries(BUNDLE_MANIFESTS).forEach(([bundleKey, manifest]) => {
      (manifest.includedComponents || []).forEach((comp) => {
        const hit = (comp.dedupeSpecs || []).some((sp) => sp.productId === productId && sp.variantId === variantId);
        if (hit) results.push({ bundleKey, bundleLabel: manifest.bundleLabel, compName: comp.name });
      });
    });
    return results;
  }

  function getExactOwnedRecords(productId, variantId) {
    if (!productId || !variantId) return [];
    return getOwnedGearRecords().filter((r) => r.productId === productId && r.variantId === variantId);
  }

  function isSpecOwned(productId, variantId) {
    if (!productId || !variantId) return false;
    if (currentAccount()) {
      return getExactOwnedRecords(productId, variantId).length > 0;
    }
    const keys = Array.isArray(state.userProfile.ownedSpecKeys) ? state.userProfile.ownedSpecKeys : [];
    return keys.includes(`${productId}:${variantId}`);
  }

  function getRemainingExactOwnedCount(productId, variantId, exceptIdx = -1) {
    if (!productId || !variantId) return 0;
    const alreadyReused = (state.activeKit?.items || []).reduce((sum, it, i) => {
      if (i === exceptIdx) return sum;
      if (!it.pendingSpec && it.productId === productId && it.variantId === variantId) {
        return sum + KitMath.reuse(it);
      }
      return sum;
    }, 0);
    if (currentAccount()) {
      return Math.max(0, getExactOwnedRecords(productId, variantId).length - alreadyReused);
    }
    const totalGuest = isSpecOwned(productId, variantId) ? 1 : 0;
    return Math.max(0, totalGuest - alreadyReused);
  }

  function upsertPurchaseRecord({ recordId, productId, variantId, actualPaidPrice, entrySource, fromBundleKey }) {
    const acc = currentAccount();
    if (!acc) return null;
    if (!Array.isArray(acc.ownedGearRecords)) acc.ownedGearRecords = [];
    let rec = recordId ? acc.ownedGearRecords.find((r) => r.recordId === recordId) : null;
    const paidVal = actualPaidPrice === '' || actualPaidPrice == null || Number.isNaN(Number(actualPaidPrice))
      ? null
      : Math.max(0, Number(actualPaidPrice));
    if (rec) {
      rec.productId = productId;
      rec.variantId = variantId;
      rec.actualPaidPrice = paidVal;
      if (entrySource) rec.entrySource = entrySource;
      if (fromBundleKey !== undefined) {
        if (fromBundleKey) rec.fromBundleKey = fromBundleKey;
        else delete rec.fromBundleKey;
      }
    } else {
      rec = {
        recordId: 'own-rec-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
        productId,
        variantId,
        purchasedAt: '2026-12-23',
        actualPaidPrice: paidVal,
        entrySource: entrySource || 'kit_purchased',
        note: '仅本人可见（不替代官网预算单价）'
      };
      if (fromBundleKey) rec.fromBundleKey = fromBundleKey;
      acc.ownedGearRecords.push(rec);
    }
    acc.ownedGearIds = [...new Set(acc.ownedGearRecords.map((r) => r.productId))];
    state.userProfile.ownedGearIds = [...acc.ownedGearIds];
    return rec;
  }

  function reconcileKitOnReopen(kit) {
    ensureKitRowIds(kit);
    const records = getOwnedGearRecords();
    const recordIds = new Set(records.map((r) => r.recordId));
    const holdingDropNotes = [];

    (kit.items || []).forEach((item) => {
      const prod = getProduct(item.productId);
      if (!prod) return;
      if (item.pendingSpec || !item.variantId) {
        if (Array.isArray(item.confirmedOwnedRecordIds) && item.confirmedOwnedRecordIds.length > 0) {
          const kept = item.confirmedOwnedRecordIds.filter((rid) => recordIds.has(rid));
          if (kept.length < item.confirmedOwnedRecordIds.length) {
            const lost = item.confirmedOwnedRecordIds.length - kept.length;
            holdingDropNotes.push(`抵扣失效：${prod.name}（待选规格）有 ${lost} 件已确认抵扣持有不再在「我的装备」中，已退出抵扣`);
            item.confirmedOwnedRecordIds = kept;
            KitMath.set(item, Math.min(KitMath.reuse(item), kept.length));
          }
        }
        return;
      }
      // Selected-spec item: check if holdings dropped since save
      const curExactCount = records.filter((r) => r.productId === item.productId && r.variantId === item.variantId).length;
      const savedExactCount = typeof item._savedExactOwnedCount === 'number' ? item._savedExactOwnedCount : null;
      const hadLinkedLost = item.linkedRecordId && !recordIds.has(item.linkedRecordId);
      if (hadLinkedLost || (savedExactCount !== null && curExactCount < savedExactCount && KitMath.reuse(item) > curExactCount)) {
        const oldR = KitMath.reuse(item);
        const nextR = Math.min(oldR, curExactCount);
        KitMath.set(item, nextR);
        if (hadLinkedLost) delete item.linkedRecordId;
        const ver = prod.variants.find((v) => v.id === item.variantId);
        holdingDropNotes.push(`持有变化：${prod.name}（${ver?.label || item.variantId}）已移出「我的装备」，沿用数由 ${oldR} 调整为 ${nextR}，退出抵扣`);
      }
    });

    kit._reopenHoldingNotes = holdingDropNotes;
    kit._reopenedLocalRecalc = true;
    return kit;
  }

  function evaluateKit(kit) {
    ensureKitRowIds(kit);
    let totalRef = 0;
    let ownedRef = 0;
    let newSpend = 0;
    const missingPriceItems = [];
    const pendingSpecItems = [];
    const ownedUnknownPriceItems = [];
    const versionMismatchItems = [];
    const uncertainBundleItems = [];
    const fallbackDisputeNotes = [];
    const incompatibleReasons = [];
    const unknownCompatReasons = [];
    const mounts = [];
    const kitBodies = [];
    const kitLenses = [];
    const kitAccessories = [];
    const compatNotes = [];
    const bundleDetails = [];
    let totalWeightNote = [];

    const normMount = (m) => {
      const s = String(m || '').trim();
      if (!s || s === '未知卡口') return s;
      if (/^nikon[\s\-]?z$/i.test(s)) return 'Nikon-Z';
      if (/^sony[\s\-]?e$/i.test(s)) return 'Sony-E';
      if (/^canon[\s\-]?rf$/i.test(s)) return 'Canon-RF';
      if (/^fuji(film)?[\s\-]?x$/i.test(s)) return 'Fujifilm-X';
      if (/^l[\s\-]?mount$/i.test(s)) return 'L-Mount';
      if (/^m4\/3$/i.test(s)) return 'M4/3';
      return s;
    };

    const ownedRecords = getOwnedGearRecords();
    const consumedRecordIds = new Set();

    // Stage 1: Exact-match priority reservation for selected-spec rows (PRD §4 #2 & Scenario 76)
    const rowMeta = (kit.items || []).map(() => ({}));
    (kit.items || []).forEach((item, idx) => {
      const prod = getProduct(item.productId);
      if (!prod) return;
      const isPending = Boolean(item.pendingSpec || !item.variantId);
      if (isPending) return;
      const exactVar = (prod.variants || []).find((v) => v.id === item.variantId);
      if (!exactVar) {
        rowMeta[idx].versionMismatch = true;
        return;
      }
      const q = Math.max(1, Number(item.qty) || 1);
      const exactMatches = ownedRecords.filter((r) => r.productId === prod.id && r.variantId === exactVar.id && !consumedRecordIds.has(r.recordId));
      // Reserve matching physical records for this exact-spec row FIRST so pending-spec rows cannot claim them.
      // Auto-reserve applies when reuse is unset/auto; explicit manual settings are preserved.
      const hasExplicitReuse = item.ownedQty !== undefined || item.owned !== undefined;
      const manualR = KitMath.reuse(item);
      const effectiveR = (!hasExplicitReuse || item.autoExactReserve)
        ? Math.min(q, Math.max(manualR, exactMatches.length))
        : manualR;
      const reserveCount = Math.min(exactMatches.length, effectiveR);
      const reserved = exactMatches.slice(0, reserveCount);
      reserved.forEach((r) => consumedRecordIds.add(r.recordId));
      rowMeta[idx].effectiveR = effectiveR;
      rowMeta[idx].exactReservedRecords = reserved;
      rowMeta[idx].exactUnusedAvailable = exactMatches.slice(reserveCount);
    });

    // Stage 2: Identify bundle items & build physical-unit included component pool (Option A, anti-double-deduction)
    const bundleUnitPool = [];
    const consumedBundleUnitIds = new Set();
    const coveredProductIds = new Set();
    const physicalBundleUsedTracker = {};
    (kit.items || []).forEach((item) => {
      const prod = getProduct(item.productId);
      if (!prod || item.pendingSpec || !item.variantId) return;
      const variant = (prod.variants || []).find((v) => v.id === item.variantId);
      if (!variant) return;
      const bQty = Math.max(1, Number(item.qty) || 1);
      const bKey = `${prod.id}:${variant.id}`;
      const manifest = BUNDLE_MANIFESTS[bKey];
      if (manifest) {
        bundleDetails.push({ product: prod, variant, qty: bQty, manifest });
        if (manifest.unknownContents || manifest.contentsDisputed) {
          uncertainBundleItems.push(`${prod.name}（${variant.label}）：套装含件数量不明或存在争议，暂不判定完整总额`);
          return;
        }
        (manifest.includedComponents || []).forEach((comp) => {
          (comp.dedupeSpecs || []).forEach((sp) => {
            const trackKey = `${bKey}|${sp.productId}:${sp.variantId}`;
            const totalSamePhysicalUsed = ownedRecords.filter(
              (r) => consumedRecordIds.has(r.recordId) && r.fromBundleKey === bKey && r.productId === sp.productId && r.variantId === sp.variantId
            ).length;
            const alreadyAccounted = physicalBundleUsedTracker[trackKey] || 0;
            const remainPhysicalUsed = Math.max(0, totalSamePhysicalUsed - alreadyAccounted);
            const rawUnits = (sp.qty || 1) * bQty;
            const deductPhysical = Math.min(rawUnits, remainPhysicalUsed);
            physicalBundleUsedTracker[trackKey] = alreadyAccounted + deductPhysical;
            const availCount = Math.max(0, rawUnits - deductPhysical);
            const bundleRowId = item.rowId;
            for (let u = 1; u <= availCount; u += 1) {
              bundleUnitPool.push({
                unitId: `bundle:${bundleRowId}:${bKey}:${sp.productId}:${sp.variantId}:${u}`,
                bundleRowId,
                bundleKey: bKey,
                bundleLabel: manifest.bundleLabel,
                productId: sp.productId,
                variantId: sp.variantId,
                compName: comp.name
              });
            }
            coveredProductIds.add(sp.productId);
          });
        });
      }
    });

    const itemDedupeInfo = new Array((kit.items || []).length);

    // Stage 3: Evaluate selected-spec rows FIRST so exact-spec Option A auto-coverage claims matching bundle units before pending-spec rows
    (kit.items || []).forEach((item, idx) => {
      const prod = getProduct(item.productId);
      if (!prod) {
        itemDedupeInfo[idx] = { qty: 0, r: 0, dedupedQty: 0, billableQty: 0, toBuyQty: 0, differentVariant: false, isPendingSpec: false };
        return;
      }
      const isPending = Boolean(item.pendingSpec || !item.variantId);
      if (isPending) return;

      const q = Math.max(1, Number(item.qty) || 1);
      const exactVar = (prod.variants || []).find((v) => v.id === item.variantId);
      if (!exactVar) {
        itemDedupeInfo[idx] = { qty: q, r: KitMath.reuse(item), dedupedQty: 0, billableQty: q, toBuyQty: Math.max(0, q - KitMath.reuse(item)), versionMismatch: true };
        versionMismatchItems.push({
          name: `${prod.name}（原版本 ${item.variantId} 无法对应）×${q}`,
          reason: '原保存规格版本无法对应当前资料库，已保留需求，请重新确认规格版本'
        });
        return;
      }

      const variant = exactVar;
      const qInfo = evaluateVariantQuotes(prod, variant);
      const availUnits = bundleUnitPool.filter(
        (u) => u.productId === prod.id && u.variantId === variant.id && !consumedBundleUnitIds.has(u.unitId)
      );

      // Option A (方案 A): preserve exact/effective owned reuse r, auto-cover to-buy (q - r) with matching bundle included units
      const effectiveR = rowMeta[idx].effectiveR !== undefined ? rowMeta[idx].effectiveR : KitMath.reuse(item);
      const effectiveItem = effectiveR !== KitMath.reuse(item)
        ? { ...item, ownedQty: effectiveR, owned: effectiveR === q }
        : item;
      const alloc = KitMath.allocateOptionA(effectiveItem, availUnits.length);
      for (let k = 0; k < alloc.d; k += 1) {
        consumedBundleUnitIds.add(availUnits[k].unitId);
      }
      const differentVariant = alloc.d === 0 && coveredProductIds.has(prod.id);

      itemDedupeInfo[idx] = {
        qty: alloc.q,
        r: alloc.R,
        dedupedQty: alloc.d,
        billableQty: alloc.Q,
        toBuyQty: alloc.toBuy,
        differentVariant,
        isPendingSpec: false,
        versionMismatch: false,
        qInfo,
        exactReservedRecords: rowMeta[idx].exactReservedRecords || [],
        exactUnusedAvailable: rowMeta[idx].exactUnusedAvailable || []
      };

      if (alloc.Q === 0) {
        // Fully covered by bundle (d === q, Q === 0) -> no standalone unit price needed!
      } else if (qInfo.hasBudgetPrice) {
        const p = qInfo.budgetPrice;
        totalRef += p * alloc.Q;
        ownedRef += p * alloc.R;
        newSpend += p * alloc.toBuy;
        if (qInfo.official.isFallbackDispute) {
          fallbackDisputeNotes.push(`${prod.name}（${getVariantShortLabel(variant)}）：官网发行价争议已隐藏，按方案 A 回退采用同规格官网常规售价 ¥${p.toLocaleString()}`);
        }
      } else {
        // Missing official price (channel price NEVER substitutes!)
        if (alloc.toBuy > 0) {
          missingPriceItems.push({
            name: `${prod.name}（${variant.label}）×${alloc.toBuy}`,
            owned: false,
            reason: qInfo.missingReason || '暂无可用官网发行价或官网常规售价'
          });
        } else {
          // All owned (Q - R === 0): newSpend is 0 (does NOT block budget judgment!), reference & owned totals show known subtotals
          ownedUnknownPriceItems.push({
            name: `${prod.name}（${variant.label}）`,
            reason: '全沿用新增支出为 ¥0，未知官网单价留空，整套参考价与沿用价值仅列已知小计'
          });
        }
      }

      if (prod.mount) {
        mounts.push({ name: `${prod.name}（${variant.label}）`, mount: normMount(prod.mount), rawMount: prod.mount, cat: prod.gearCategory, productId: prod.id });
      }
      if (prod.gearCategory === '微单机身') kitBodies.push({ prod, variant });
      else if (prod.gearCategory === '微单镜头') kitLenses.push({ prod, variant });
      else if (prod.compatMeta) kitAccessories.push({ prod, variant });
      if (prod.compareTraits && prod.compareTraits.weight) {
        totalWeightNote.push(`${prod.model}: ${prod.compareTraits.weight}`);
      }
    });

    // Stage 4: Evaluate pending-spec rows AFTER exact-spec rows (per-item confirmation for remaining owned records & remaining bundle included units, max once per physical unit)
    (kit.items || []).forEach((item, idx) => {
      const prod = getProduct(item.productId);
      if (!prod) return;
      const isPending = Boolean(item.pendingSpec || !item.variantId);
      if (!isPending) return;

      const q = Math.max(1, Number(item.qty) || 1);
      const confirmedIds = Array.isArray(item.confirmedOwnedRecordIds) ? item.confirmedOwnedRecordIds : [];
      const rejectedIds = new Set(Array.isArray(item.rejectedOwnedRecordIds) ? item.rejectedOwnedRecordIds : []);
      const confirmedBundleIds = Array.isArray(item.confirmedBundleUnitIds) ? item.confirmedBundleUnitIds : [];
      const rejectedBundleIds = new Set(Array.isArray(item.rejectedBundleUnitIds) ? item.rejectedBundleUnitIds : []);

      const validConfirmed = [];
      const validConfirmedBundles = [];

      confirmedIds.forEach((rid) => {
        if (validConfirmed.length + validConfirmedBundles.length >= q) return;
        if (consumedRecordIds.has(rid)) return;
        const rec = ownedRecords.find((r) => r.recordId === rid && r.productId === prod.id);
        if (rec) {
          consumedRecordIds.add(rid);
          validConfirmed.push(rec);
          // Anti-double-deduction: if this owned record physically came from a bundle in the kit, also consume 1 matching bundle unit
          if (rec.fromBundleKey) {
            const sameBundleUnit = bundleUnitPool.find(
              (u) => !consumedBundleUnitIds.has(u.unitId) && u.bundleKey === rec.fromBundleKey && u.productId === rec.productId && u.variantId === rec.variantId
            );
            if (sameBundleUnit) consumedBundleUnitIds.add(sameBundleUnit.unitId);
          }
        }
      });

      confirmedBundleIds.forEach((uid) => {
        if (validConfirmed.length + validConfirmedBundles.length >= q) return;
        if (consumedBundleUnitIds.has(uid)) return;
        const unit = bundleUnitPool.find((u) => u.unitId === uid && u.bundleRowId && u.productId === prod.id);
        if (unit) {
          consumedBundleUnitIds.add(uid);
          validConfirmedBundles.push(unit);
          // Anti-double-deduction: if an unused owned record points to the same physical bundle item, consume it so it cannot be double-offered
          const samePhysicalRec = ownedRecords.find(
            (r) => !consumedRecordIds.has(r.recordId) && r.fromBundleKey === unit.bundleKey && r.productId === unit.productId && r.variantId === unit.variantId
          );
          if (samePhysicalRec) consumedRecordIds.add(samePhysicalRec.recordId);
        }
      });

      // Remaining unused same-model physical records & remaining unused same-model bundle included units
      const candidateRecords = ownedRecords.filter(
        (r) => r.productId === prod.id && !consumedRecordIds.has(r.recordId) && !rejectedIds.has(r.recordId)
      );
      const candidateBundleUnits = bundleUnitPool.filter(
        (u) => u.productId === prod.id && !consumedBundleUnitIds.has(u.unitId) && !rejectedBundleIds.has(u.unitId)
      );

      const r = validConfirmed.length;
      const d = validConfirmedBundles.length;
      const toBuy = Math.max(0, q - r - d);
      itemDedupeInfo[idx] = {
        qty: q,
        r,
        dedupedQty: d,
        billableQty: Math.max(0, q - d),
        toBuyQty: toBuy,
        differentVariant: false,
        isPendingSpec: true,
        confirmedRecords: validConfirmed,
        candidateRecords,
        rejectedRecordIds: [...rejectedIds],
        confirmedBundleUnits: validConfirmedBundles,
        candidateBundleUnits,
        rejectedBundleUnitIds: [...rejectedBundleIds]
      };
      if (toBuy > 0) {
        pendingSpecItems.push({
          name: `${prod.name}（待选规格）×${toBuy}`,
          reason: '待选规格且仍有需购项，不套用筛选命中价，仅报已知小计、总预算待定'
        });
      }
      if (prod.mount) {
        mounts.push({ name: `${prod.name}（待选规格）`, mount: normMount(prod.mount), rawMount: prod.mount, cat: prod.gearCategory, productId: prod.id });
      }
    });

    // Combined body + lens working weight summary (matches Photography.xlsx 阅读与搭配: working body + lens only, not full rig payload)
    const bodyLensWeights = [...kitBodies, ...kitLenses]
      .map((x) => x.prod.compatMeta?.workingWeightG ?? x.prod.weightGrams)
      .filter((w) => typeof w === 'number' && w > 0);
    if (kitBodies.length > 0 && kitLenses.length > 0 && bodyLensWeights.length === kitBodies.length + kitLenses.length) {
      const sumG = bodyLensWeights.reduce((a, b) => a + b, 0);
      totalWeightNote.unshift(`机镜工作重量合计约 ${sumG} g（仅含工作机身与镜头，非完整上机负载）`);
    }

    // Three-way compatibility check (Scenario 53-A: 兼容 / 不兼容 / 未知 separated; incompatible or unknown MUST NOT claim whole kit usable)
    const knownMounts = [...new Set(mounts.map((m) => m.mount).filter((m) => m !== '未知卡口'))];
    const unknownMounts = mounts.filter((m) => m.mount === '未知卡口');
    if (knownMounts.length > 1) {
      const isM43AndL = knownMounts.includes('M4/3') && knownMounts.includes('L-Mount');
      const extraHint = isM43AndL ? '（松下 LUMIX DC-G9M2 / G9 II 为 M4/3 卡口，不能直接安装 L 卡口镜头如 LUMIX S 50mm F1.8 · S-S50）' : '';
      incompatibleReasons.push(`卡口不兼容：方案同时包含 ${mounts.filter((m) => m.mount !== '未知卡口').map((m) => `${m.name} [${m.mount}]`).join(' 与 ')}，无法直接安装使用${extraHint}，不得标整套可用。`);
    }
    if (unknownMounts.length > 0) {
      unknownCompatReasons.push(`兼容性未知：${unknownMounts.map((m) => m.name).join('、')} 缺少卡口规格依据，请先核实，不得标整套可用。`);
    }

    // Photography accessory compatibility checks (battery, flash hotshoe, gimbal payload/clearance, wireless mic, SD vs CFexpress)
    let checkedAccessoryCompat = false;
    const inferHotshoeBrand = (prod) => {
      if (prod.compatMeta?.hotshoeBrand) return prod.compatMeta.hotshoeBrand;
      if (prod.id === 'cam-a6400' || /索尼|sony/i.test(prod.brand || '')) return 'Sony';
      if (prod.id === 'cam-z30' || /尼康|nikon/i.test(prod.brand || '')) return 'Nikon';
      return '';
    };
    kitAccessories.forEach(({ prod }) => {
      const cm = prod.compatMeta || {};
      if (Array.isArray(cm.requiresBatteryModel) && kitBodies.length > 0) {
        checkedAccessoryCompat = true;
        kitBodies.forEach(({ prod: bp }) => {
          const bm = bp.compatMeta?.batteryModel;
          if (!bm) {
            unknownCompatReasons.push(`电池兼容性未知：${bp.name} 未在规格中标明适配电池型号，无法确认是否兼容 ${prod.name}，不得标整套可用。`);
          } else if (!cm.requiresBatteryModel.includes(bm)) {
            incompatibleReasons.push(`电池不兼容：${bp.name} 使用 ${bm} 电池，无法使用 ${prod.name}（仅适配 ${cm.requiresBatteryModel.join('/')}），不得标整套可用。`);
          }
        });
      }
      if (cm.requiresHotshoeBrand && kitBodies.length > 0) {
        checkedAccessoryCompat = true;
        kitBodies.forEach(({ prod: bp }) => {
          const hb = inferHotshoeBrand(bp);
          if (!hb) {
            unknownCompatReasons.push(`热靴兼容性未知：未能确认 ${bp.name} 热靴协议，无法确认是否兼容 ${prod.name}，不得标整套可用。`);
          } else if (hb !== cm.requiresHotshoeBrand) {
            incompatibleReasons.push(`热靴/TTL 不兼容：${prod.name} 仅按索尼热靴版选配，不能直接匹配 ${bp.name}（${hb} 热靴），不得标整套可用。`);
          } else {
            compatNotes.push(`${prod.name} 与 ${bp.name} 均为索尼热靴体系，仍须按机身说明书核对具体机型、快门类型与高速同步模式。`);
          }
        });
      }
      if (Array.isArray(cm.gimbalPayloadRangeG) && (kitBodies.length > 0 || kitLenses.length > 0)) {
        checkedAccessoryCompat = true;
        const [minG, maxG] = cm.gimbalPayloadRangeG;
        const rigItems = [...kitBodies, ...kitLenses];
        const rigWeights = rigItems.map((x) => x.prod.compatMeta?.workingWeightG ?? x.prod.weightGrams);
        const allKnown = rigWeights.every((w) => typeof w === 'number' && w > 0);
        const totalRigG = rigWeights.reduce((a, b) => a + (typeof b === 'number' ? b : 0), 0);
        if (allKnown && (totalRigG > maxG || (kitBodies.length > 0 && kitLenses.length > 0 && totalRigG < minG))) {
          incompatibleReasons.push(`稳定器负载不兼容：${prod.name} 测试负载 ${minG / 1000}–${maxG / 1000} kg，当前机镜合计约 ${totalRigG} g 超出负载区间，不得标整套可用。`);
        } else {
          const wHint = allKnown ? `当前机镜约 ${totalRigG} g（仅含工作机身与镜头，非完整上机负载）` : '部分器材重量待补';
          unknownCompatReasons.push(`稳定器适配待核：${prod.name} 测试负载 ${minG / 1000}–${maxG / 1000} kg（${wHint}），重量合格仍须实核镜头长度、变焦伸缩重心、轴臂间隙、控制线及固件，未核验前不得标整套可用。`);
        }
      }
      if (cm.audioNeedsVerify && kitBodies.length > 0) {
        checkedAccessoryCompat = true;
        unknownCompatReasons.push(`收音接口待核：${prod.name} 接收器支持 3.5 mm TRS / USB-C，须核对所选机身音频输入接口；相机模拟输入不等于发射器 32 位浮点内录，未核验前不得标整套可用。`);
      }
      if (cm.cardFormat === 'SD-UHS-II-V90' && kitBodies.length > 0) {
        checkedAccessoryCompat = true;
        const cfeBodies = kitBodies.filter(({ prod: bp }) => bp.compatMeta?.hasCfexpress);
        if (cfeBodies.length > 0) {
          compatNotes.push(`${prod.name} 可用于 SD 卡槽，但 ${cfeBodies.map((x) => x.prod.model).join('、')} 的高码率视频模式须按编码核对卡速，不能以 SD 卡顶替强制 CFexpress 的模式。`);
        }
      }
    });

    const compatIssues = [...incompatibleReasons, ...unknownCompatReasons];
    let compatStatus = 'single'; // compatible | incompatible | unknown | incompatible_and_unknown | single
    if (incompatibleReasons.length > 0 && unknownCompatReasons.length > 0) compatStatus = 'incompatible_and_unknown';
    else if (incompatibleReasons.length > 0) compatStatus = 'incompatible';
    else if (unknownCompatReasons.length > 0) compatStatus = 'unknown';
    else if (mounts.length >= 2 || bundleDetails.length > 0 || checkedAccessoryCompat) compatStatus = 'compatible';
    const wholeKitUsable = incompatibleReasons.length === 0 && unknownCompatReasons.length === 0;

    const rawBudget = kit.budget === undefined ? kit.budgetDefault : kit.budget;
    const budget = rawBudget == null || rawBudget === '' ? null : Math.max(0, Number(rawBudget));
    const uncertainItems = [...missingPriceItems, ...pendingSpecItems, ...versionMismatchItems, ...uncertainBundleItems.map((r) => ({ name: '套装含件待核', reason: r }))];
    const hasUncertainNewSpend = uncertainItems.length > 0;
    const hasPartialRefOnly = hasUncertainNewSpend || ownedUnknownPriceItems.length > 0;
    const budgetKnownEnough = !hasUncertainNewSpend && budget !== null ? (budget - newSpend) : null;

    // Reopen local recalculation comparison (Scenario 78: default current estimate + dated original estimate & change reasons)
    let reopenDiff = null;
    if (kit._reopenedLocalRecalc && (kit.savedSnapshot || kit.historyRetentionAllowed === false)) {
      const snap = kit.savedSnapshot || null;
      const reasons = [...(kit._reopenHoldingNotes || [])];
      if (snap && snap.historyRetentionAllowed !== false) {
        (snap.itemSnapshots || []).forEach((sItem) => {
          const curIdx = (kit.items || []).findIndex((it) => it.productId === sItem.productId && (it.variantId || null) === (sItem.variantId || null));
          const prod = getProduct(sItem.productId);
          if (!prod || curIdx < 0) return;
          const di = itemDedupeInfo[curIdx];
          if (di?.versionMismatch) {
            reasons.push(`版本归属无法对应：${prod.name} 原保存版本（${sItem.variantId}）已无法对应，已保留需求请重新确认`);
          } else if (di?.qInfo) {
            const curP = di.qInfo.hasBudgetPrice ? di.qInfo.budgetPrice : null;
            if (sItem.unitPrice !== null && curP === null) {
              reasons.push(`官网价停用/撤权：${prod.name}（${sItem.variantLabel}）原估算单价 ¥${sItem.unitPrice.toLocaleString()}，现官网价不可用已标「未知」（不用旧价补缺）`);
            } else if (sItem.unitPrice !== null && curP !== null && sItem.unitPrice !== curP) {
              reasons.push(`官网价更正 / 方案 A 回退：${prod.name}（${sItem.variantLabel}）由 ¥${sItem.unitPrice.toLocaleString()} 变为 ¥${curP.toLocaleString()}（${di.qInfo.official.basisLabel}）`);
            } else if (sItem.unitPrice === null && curP !== null) {
              reasons.push(`官网价补录生效：${prod.name}（${sItem.variantLabel}）现已采用库内官网价 ¥${curP.toLocaleString()}`);
            }
          }
        });
        reopenDiff = {
          historyRetentionAllowed: true,
          savedDate: snap.date,
          origTotalRef: snap.totalRef,
          origOwnedRef: snap.ownedRef,
          origNewSpend: snap.newSpend,
          changed: snap.newSpend !== newSpend || snap.totalRef !== totalRef || reasons.length > 0,
          reasons
        };
      } else {
        reopenDiff = {
          historyRetentionAllowed: false,
          savedDate: kit.savedAt || snap?.date || '',
          reasons
        };
      }
    }

    return {
      totalRef,
      ownedRef,
      newSpend,
      budget,
      remaining: budgetKnownEnough,
      missingPriceItems,
      pendingSpecItems,
      ownedUnknownPriceItems,
      versionMismatchItems,
      uncertainBundleItems,
      uncertainItems,
      hasUncertainNewSpend,
      hasPartialRefOnly,
      fallbackDisputeNotes,
      compatIssues,
      incompatibleReasons,
      unknownCompatReasons,
      compatNotes,
      compatStatus,
      wholeKitUsable,
      bundleDetails,
      itemDedupeInfo,
      totalWeightNote,
      reopenDiff
    };
  }

  /* ---------- Chrome & Header Sync ---------- */

  function syncChrome() {
    const cmpBadge = document.getElementById('cmpBadge');
    if (cmpBadge) cmpBadge.textContent = String(state.compareGearIds.length);

    const pendingCount = state.categoryProposals.filter((p) => p.status === 'pending_review').length
      + state.corrections.filter((c) => c.status === 'pending').length
      + state.posts.filter((p) => p.modStatus === 'pending_review').length
      + (state.reports || []).filter((r) => r.status === 'open' || r.status === 'appeal_submitted').length;
    const adminBadge = document.getElementById('adminBadge');
    if (adminBadge) adminBadge.textContent = String(pendingCount);

    const acc = currentAccount();
    const unreadNotifs = acc ? acc.notifications.filter((n) => !n.read).length : 0;
    const notifBadge = document.getElementById('notifBadge');
    if (notifBadge) notifBadge.textContent = String(unreadNotifs);

    const roleSel = document.getElementById('roleSwitcher');
    if (roleSel) {
      if (state.role === 'member') state.role = 'member_a';
      if (acc && ![...roleSel.options].some(o => o.value === state.role)) roleSel.add(new Option(acc.name,state.role));
      roleSel.value = state.role;
    }

    const hash = location.hash.slice(1) || 'explore';
    const root = hash.split('/')[0].split('?')[0];
    document.querySelectorAll('.main-nav a').forEach((a) => {
      const target = a.dataset.nav;
      const active = (root === target)
        || (target === 'explore' && ['hobby', 'wiki'].includes(root))
        || (target === 'catalog' && root === 'product')
        || (target === 'community' && ['thread', 'compose'].includes(root))
        || (target === 'kits' && root === 'share');
      a.classList.toggle('active', active);
    });
  }

  /* ---------- Routing ---------- */

  function parseRoute() {
    const raw = location.hash.slice(1) || 'explore';
    const [pathPart, queryPart] = raw.split('?');
    const segments = pathPart.split('/');
    const params = new URLSearchParams(queryPart || '');
    return { screen: segments[0] || 'explore', id: segments[1] || '', sub: segments[2] || '', params, raw };
  }

  function renderApp() {
    syncChrome();
    const main = document.getElementById('appMain');
    const route = parseRoute();

    if (route.screen === 'explore') renderExplore(main);
    else if (route.screen === 'hobby') renderHobby(main, route.id, route.params);
    else if (route.screen === 'wiki') renderWiki(main, route.id, route.params);
    else if (route.screen === 'catalog') renderCatalog(main);
    else if (route.screen === 'product') renderProduct(main, route.id);
    else if (route.screen === 'compare') renderCompare(main);
    else if (route.screen === 'kits' && route.id) {
      const saved = state.savedKits.find((k) => k.id === route.id);
      if (!currentAccount() || !saved) {
        main.innerHTML = '<p class="panel">方案不可用或无权查看。<a href="#kits">返回工作台</a></p>';
      } else {
        state.activeKit = reconcileKitOnReopen({ ...clone(saved), id: 'user-kit-active', draftId: saved.id });
        history.replaceState(null, '', '#kits');
        saveState();
        renderKits(main);
      }
    }
    else if (route.screen === 'kits') renderKits(main);
    else if (route.screen === 'share') renderShareView(main, route.id);
    else if (route.screen === 'community') renderCommunity(main);
    else if (route.screen === 'thread') renderThread(main, route.id);
    else if (route.screen === 'profile') window.R2P_V1_EXT.renderProfileView(extCtx(), main, route.id);
    else if (route.screen === 'notifications') window.R2P_V1_EXT.renderNotificationsView(extCtx(), main);
    else if (route.screen === 'account') renderAccount(main);
    else if (route.screen === 'admin') renderAdmin(main);
    else renderExplore(main);

    if (state.aiOpen) renderAiDrawer();
  }

  function extCtx() {
    return { state, esc, getProduct, getAllCatalogProducts, findBundleSourcesForSpec, openModal, closeModal, saveState, showToast, renderApp, renderPostCard, isPostPublic, bindCommonButtons };
  }

  /* ---------- 1. Explore & Wish Finder + Global Search ---------- */

  function getPublishedHobbies() {
    return state.hobbies.filter((h) => !h.hiddenPending);
  }

  function renderExplore(main) {
    const f = state.exploreFilters;
    const published = getPublishedHobbies();

    // Global search results (exact model/alias matching for gear per PRD §4 & Scenario 69; Scenario 53-B/53-C category rules)
    const q = state.searchQuery.trim();
    const cm = state.remed?.categoryMerge || {};
    let searchBlock = '';
    const computeExploreSearch = (rawQ) => {
      const term = String(rawQ || '').trim();
      const tl = term.toLowerCase();
      const cmPrimaryId = cm.primaryId || 'outdoor-photo';
      const hitHobbies = published.filter((h) => {
        if (cm.merged && cmPrimaryId === 'suburban-photo' && h.id === 'outdoor-photo') return false;
        const aliasMatch = cm.merged && cmPrimaryId === 'outdoor-photo' && h.id === 'outdoor-photo' && ('郊野摄影'.includes(term) || term.includes('郊野摄影'));
        return h.name.includes(term) || h.en.toLowerCase().includes(tl) || h.summary.includes(term) || h.tags.some((t) => t.includes(term)) || aliasMatch;
      }).map((h) => ({
        id: h.id,
        name: h.name,
        aliasHit: Boolean(cm.merged && cmPrimaryId === 'outdoor-photo' && h.id === 'outdoor-photo' && ('郊野摄影'.includes(term) || term.includes('郊野摄影')))
      }));
      // Scenario 53-B: Pre-merge / post-rollback suburban-photo is independently searchable; when merged with suburban-photo as primary, 户外摄影 alias hits suburban-photo
      if (!cm.merged && ('郊野摄影'.includes(term) || term.includes('郊野摄影') || tl === 'suburban-photo')) {
        hitHobbies.push({ id: 'suburban-photo', name: '郊野摄影（独立品类 · 待管理员确认）', aliasHit: false });
      } else if (cm.merged && cmPrimaryId === 'suburban-photo' && ('郊野摄影'.includes(term) || term.includes('郊野摄影') || '户外摄影'.includes(term) || term.includes('户外摄影') || tl === 'suburban-photo' || tl === 'outdoor-photo')) {
        const isAlias = '户外摄影'.includes(term) || term.includes('户外摄影') || tl === 'outdoor-photo';
        hitHobbies.push({ id: 'suburban-photo', name: '郊野摄影（已合并主品类）', aliasHit: isAlias });
      }
      // Scenario 53-C: Pre-offline mistaken-demo is searchable; once offline, completely hidden
      if (!cm.mistakenOffline && ('误发演示品类'.includes(term) || term.includes('误发') || tl.includes('mistaken'))) {
        hitHobbies.push({ id: 'mistaken-demo', name: '误发演示品类（场景 53-C 预置样本）', aliasHit: false });
      }
      const hitWiki = state.wikiTerms.filter((w) =>
        w.title.toLowerCase().includes(tl) || w.summary.includes(term) || w.plainExplain.includes(term)
      );
      const gearMatch = matchProductsByQuery(getActiveProducts(), term);
      const hitGear = gearMatch.exact;
      const relatedGear = gearMatch.related;
      const hitPosts = state.posts.filter((p) => isPostPublic(p) && (p.title.toLowerCase().includes(tl) || p.body.toLowerCase().includes(tl)));
      const totalHits = hitHobbies.length + hitWiki.length + hitGear.length + hitPosts.length;
      return { hitHobbies, hitWiki, hitGear, relatedGear, isModelQuery: gearMatch.isModelQuery, hitPosts, totalHits };
    };

    if (q) {
      const res = computeExploreSearch(q);
      const { hitHobbies, hitWiki, hitGear, relatedGear, isModelQuery, hitPosts, totalHits } = res;

      const relatedBlockHtml = relatedGear.length ? `
        <div class="hero-related-models" data-related-models="explore">
          <div class="row" style="gap:8px;margin-bottom:6px">
            <small style="color:#d6e4c4;font-weight:700">相关型号（不计入精确命中数 · ${relatedGear.length} 款相似参考）</small>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            ${relatedGear.slice(0, 4).map((g) => `<a class="hero-res-link" style="flex:0 1 auto" href="#product/${g.id}"><span>${esc(g.name)}</span><span>→</span></a>`).join('')}
          </div>
        </div>` : '';

      if (totalHits === 0) {
        searchBlock = `
          <div class="hero-results is-empty" aria-live="polite" data-exact-hits="0">
            <div class="between" style="gap:12px">
              <div>
                <strong style="font-size:14px">${isModelQuery ? `精确命中 0 款：未找到与完整型号「${esc(q)}」精确匹配的标准商品` : `未找到与「${esc(q)}」匹配的公开品类、百科或装备`}</strong>
                <p style="color:#e9d8a6;margin-top:4px;font-size:12.5px">${isModelQuery ? '完整型号仅以标准型号或已确认别名精确匹配，渠道备注、店铺描述与相似型号不冒充精确命中。' : '高风险或待审品类公开前不参与搜索；如为新兴趣，可在社区发帖由 AI 评估是否收录。'}</p>
              </div>
              <div class="row" style="gap:8px;flex-shrink:0">
                <button type="button" class="btn btn-lime btn-sm" data-action="go-forum-new" data-q="${esc(q)}">去社区发帖提问 ↗</button>
                <button type="button" class="hero-res-clear" data-action="clear-search">清空</button>
              </div>
            </div>
            ${relatedBlockHtml}
          </div>`;
      } else {
        searchBlock = `
          <div class="hero-results" aria-live="polite" data-exact-hits="${hitGear.length}">
            <div class="between">
              <div class="row" style="gap:8px">
                <strong style="font-size:14px">「${esc(q)}」搜索结果</strong>
                <span class="badge badge-lime">精确命中共 ${totalHits} 项</span>
                ${isModelQuery ? `<span class="badge" style="background:rgba(255,255,255,.14);color:#e6f2d8">标准装备精确命中 ${hitGear.length} 款</span>` : ''}
              </div>
              <button type="button" class="hero-res-clear" data-action="clear-search">清空 (Esc)</button>
            </div>
            ${isModelQuery && hitGear.length === 0 ? `<div style="margin-top:8px;font-size:12.5px;color:#e9d8a6">未找到与完整型号「${esc(q)}」精确匹配的标准装备（精确命中 0 款）。</div>` : ''}
            <div class="hero-results-grid">
              ${hitWiki.length ? `
                <div class="hero-res-group">
                  <small>专业百科 (${hitWiki.length})</small>
                  ${hitWiki.map((w) => `<a class="hero-res-link" href="#wiki/${w.id}?back=explore"><span>${esc(w.title)}</span><span>→</span></a>`).join('')}
                </div>` : ''}
              ${hitHobbies.length ? `
                <div class="hero-res-group">
                  <small>兴趣指南 (${hitHobbies.length})</small>
                  ${hitHobbies.map((h) => `<a class="hero-res-link" href="#hobby/${h.id}"><span>${esc(h.name)}${h.aliasHit ? '（别名命中：郊野摄影）' : ''}</span><span>→</span></a>`).join('')}
                </div>` : ''}
              ${hitGear.length ? `
                <div class="hero-res-group" data-exact-gear-group="explore">
                  <small>标准装备 (${hitGear.length})</small>
                  ${hitGear.slice(0, 4).map((g) => `<a class="hero-res-link" href="#product/${g.id}"><span>${esc(g.name)}</span><span>→</span></a>`).join('')}
                </div>` : ''}
              ${hitPosts.length ? `
                <div class="hero-res-group">
                  <small>社区讨论 (${hitPosts.length})</small>
                  ${hitPosts.slice(0, 3).map((p) => `<a class="hero-res-link" href="#thread/${p.id}"><span>${esc(p.title)}</span><span>→</span></a>`).join('')}
                </div>` : ''}
            </div>
            ${relatedBlockHtml}
          </div>`;
      }
    }

    // Apply wish finder + category filters
    const matchConstraints = (h, overrides = {}) => {
      const cf = Object.assign({}, f, overrides);
      if (cf.category !== 'all') {
        const inCat = h.entryPaths.some((ep) => ep.category === cf.category);
        if (!inCat) return false;
      }
      if (cf.time !== 'all' && !h.timeSlots.includes(cf.time)) return false;
      if (cf.space !== 'all' && !h.spaces.includes(cf.space)) return false;
      if (cf.budget !== 'all' && h.minBudget > Number(cf.budget)) return false;
      if (cf.vibe !== 'all' && !h.vibes.includes(cf.vibe)) return false;
      return true;
    };

    const filtered = published.filter((h) => {
      if (f.category !== 'all') {
        return h.entryPaths.some((ep) => ep.category === f.category);
      }
      return true;
    });

    // Explore 页暂关闭「兴趣推荐」UI，账号侧 personalizationEnabled / dislikedHobbies 等数据仍保留

    // If empty, diagnose WHICH constraints blocked results
    let emptyDiagnosis = '';
    if (filtered.length === 0) {
      const relaxHints = [];
      if (f.space !== 'all' && published.some((h) => matchConstraints(h, { space: 'all' }))) {
        relaxHints.push({ key: 'space', label: '放宽「空间限制」（允许球馆/户外）' });
      }
      if (f.vibe !== 'all' && published.some((h) => matchConstraints(h, { vibe: 'all' }))) {
        relaxHints.push({ key: 'vibe', label: '放宽「体验偏好」' });
      }
      if (f.time !== 'all' && published.some((h) => matchConstraints(h, { time: 'all' }))) {
        relaxHints.push({ key: 'time', label: '放宽「可用时长」' });
      }
      if (f.category !== 'all' && published.some((h) => matchConstraints(h, { category: 'all' }))) {
        relaxHints.push({ key: 'category', label: '查看「全部分类」' });
      }
      emptyDiagnosis = `
        <div class="empty-box" role="status" aria-live="polite">
          <span class="badge badge-warn">条件过严 · 暂无完全匹配的兴趣</span>
          <h3>当前组合条件限制了结果，我们为你保留了所有已选条件</h3>
          <p class="muted" style="max-width:560px">
            例如同时选择「室内」与「动一动」时，球拍类项目多需专业球馆（场地），而室内零预算常见为手冲咖啡。你可以只放宽其中一项继续探索：
          </p>
          <div class="row" style="justify-content:center">
            ${relaxHints.map((r) => `<button type="button" class="btn btn-lime btn-sm" data-action="relax-filter" data-key="${r.key}">${esc(r.label)}</button>`).join('')}
            <button type="button" class="btn btn-outline btn-sm" data-action="reset-explore">重置全部条件</button>
          </div>
        </div>`;
    }

    const activeFilterSummary = [];
    if (f.time !== 'all') activeFilterSummary.push({ k: 'time', label: f.time === '1h' ? '≤1小时' : f.time === '2h' ? '周末2小时' : '半天以上' });
    if (f.space !== 'all') activeFilterSummary.push({ k: 'space', label: f.space === 'indoor' ? '室内' : f.space === 'outdoor' ? '户外' : '场馆/球场' });
    if (f.budget !== 'all') activeFilterSummary.push({ k: 'budget', label: f.budget === '0' ? '¥0 先不买装备' : `≤¥${f.budget}` });
    if (f.vibe !== 'all') activeFilterSummary.push({ k: 'vibe', label: { active: '动一动', creative: '创作记录', calm: '慢生活放松', nogear: '纯无装备' }[f.vibe] || f.vibe });

    main.innerHTML = `
      <section class="mast">
        <span class="eyebrow">ROOKIE2PRO · FIRST-ATTEMPT DECISION GUIDE</span>
        <h1>先看懂，再决定<span>怎么开始</span>。</h1>
        <p class="lead">
          不用一上来就买全套装备。先看清入门路径、安全边界与核心参数，再按公开常规价理性决策。
        </p>
        <form class="hero-search" id="globalSearchForm" role="search">
          <svg class="hero-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" id="globalSearchInput" value="${esc(state.searchQuery)}" placeholder="搜兴趣、术语（焦距）、装备型号（Pure Drive）或新想法…" aria-label="全局搜索">
          ${state.searchQuery ? `<button type="button" class="hero-search-clear" data-action="clear-search" aria-label="清空搜索">×</button>` : ''}
          <button type="submit" class="btn btn-lime">搜索</button>
        </form>
        <div class="hero-hints">
          <span>直达：</span>
          <button type="button" data-direct-hash="#wiki/focal-length?back=explore">焦距百科</button>
          <button type="button" data-direct-hash="#hobby/photography">摄影入门</button>
          <button type="button" data-direct-catalog="tennis">网球拍</button>
          <button type="button" data-direct-hash="#hobby/climbing">室内攀岩</button>
          <button type="button" class="hint-gap" data-quick-search="在家烘咖啡豆">搜不到？试试「在家烘咖啡豆」</button>
        </div>
        ${searchBlock}
        <div class="hero-crossbar">
          <span><strong style="color:var(--lime)">跨场景共享</strong> · 同一兴趣多路径直达，百科与装备同步更新</span>
          <div class="row" style="gap:8px">
            <a href="#hobby/outdoor-photo?from=photography">摄影视角 · 户外摄影 →</a>
            <a href="#hobby/outdoor-photo?from=hiking">徒步视角 · 户外摄影 →</a>
            ${!cm.mistakenOffline ? `<a href="#hobby/mistaken-demo" data-mistaken-ref="explore" style="color:#f7d97e">AI 误发推荐样本：误发演示品类 (53-C) →</a>` : ''}
          </div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <span class="en">MULTI-PATH INTEREST DIRECTORY</span>
          <h2>探索兴趣品类（支持多分类入口共享同一兴趣）</h2>
        </div>
        <div class="chip-row" role="group" aria-label="按分类筛选">
          ${DATA.categories.map((c) => `
            <button type="button" class="chip ${f.category === c.id ? 'active' : ''}" data-cat="${c.id}" aria-pressed="${f.category === c.id}">${esc(c.name)}</button>
          `).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? emptyDiagnosis : `
        <div class="tile-grid">
          ${filtered.map((h) => {
            const fromParam = f.category === 'outdoor' && h.id === 'outdoor-photo' ? '?from=hiking' : (h.id === 'outdoor-photo' ? '?from=photography' : '');
            const trailLabel = (f.category === 'outdoor' && h.id === 'outdoor-photo')
              ? '入口：户外与体能 → 徒步相关'
              : h.entryPaths[0].trail.join(' → ');
            return `
              <a class="activity-tile" href="#hobby/${h.id}${fromParam}">
                <img src="${esc(h.cover)}" alt="">
                <div class="tile-top">
                  <span class="tile-pill">${esc(h.depth)}</span>
                  ${h.noGear ? `<span class="tile-pill lime">无需装备</span>` : ''}
                  ${h.entryPaths.length > 1 ? `<span class="tile-pill lime">多入口共享</span>` : ''}
                </div>
                <div>
                  <span class="en" style="color:#dbe4d4;margin-bottom:2px">${esc(trailLabel)}</span>
                  <h3>${esc(h.name)}</h3>
                  <p>${esc(h.summary)}</p>
                </div>
              </a>`;
          }).join('')}
        </div>
      `}

      <div class="section-head">
        <div>
          <span class="en">V1.0 CORE SCENARIO SHORTCUTS</span>
          <h2>核心流程直达演示</h2>
        </div>
      </div>
      <div class="card-grid">
        <div class="panel stack">
          <span class="badge badge-lime" style="justify-self:start">场景 3 &amp; 14 · 无评分对比</span>
          <h4>参数影响与证据透明对比</h4>
          <p class="muted">对比旧价/缺失耐用性的羽毛球拍，或仅含重量(300g vs 600g)的两支镜头；不生成评分与百分比。</p>
          <div class="row">
            <a class="btn btn-dark btn-sm" href="#compare" data-preset-cmp="badminton">羽球拍证据对比</a>
            <a class="btn btn-outline btn-sm" href="#compare" data-preset-cmp="weight-lenses">300g vs 600g 镜头</a>
          </div>
        </div>
        <div class="panel stack">
          <span class="badge badge-lime" style="justify-self:start">场景 4 &amp; 6 &amp; 8 · 整套搭配</span>
          <h4>沿用已有装备与隐私分享</h4>
          <p class="muted">已有机身官网发行价 ¥3,000 + 新镜头发行价 ¥2,500（常规价 ¥2,000），验证方案 A 预算、套装抵扣与脱敏分享。</p>
          <a class="btn btn-dark btn-sm" href="#kits" style="justify-self:start">打开整套方案工作台 →</a>
        </div>
        <div class="panel stack">
          <span class="badge badge-lime" style="justify-self:start">场景 13 &amp; 66 · 统一商品库</span>
          <h4>多握柄归一与静态参考价</h4>
          <p class="muted">同型号网球拍归一为一个标准商品，切换 G2/G3 握柄同步刷新官网双价、渠道静态区间与争议参数待核验态。</p>
          <a class="btn btn-dark btn-sm" href="#product/tennis-pd-2025" style="justify-self:start">查看网球拍标准商品 →</a>
        </div>
        <div class="panel stack">
          <span class="badge badge-lime" style="justify-self:start">场景 10 &amp; 11 · 论坛发现</span>
          <h4>发帖发现新兴趣与分级发布</h4>
          <p class="muted">无对应品类也可在论坛发帖，体验 AI 判断新增、普通自动公开、高风险/争议拦截至后台复核。</p>
          <a class="btn btn-dark btn-sm" href="#community" style="justify-self:start">前往社区与发帖模拟 →</a>
        </div>
      </div>
    `;

    // Wire events
    const form = document.getElementById('globalSearchForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('globalSearchInput').value.trim();
      state.searchQuery = val;
      if (val && !state.userProfile.searchHistory.includes(val)) {
        state.userProfile.searchHistory.unshift(val);
      }
      // Track search gap if zero exact hits (aligned with computeExploreSearch)
      const checkRes = val ? computeExploreSearch(val) : { totalHits: 1 };
      if (val && checkRes.totalHits === 0 && !state.searchGaps.some((g) => g.query === val)) {
        state.searchGaps.unshift({ query: val, count: 1, note: '本轮探索搜索未命中' });
      }
      saveState();
      renderExplore(main);
    });

    const searchInputEl = document.getElementById('globalSearchInput');
    if (searchInputEl) {
      searchInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && (state.searchQuery || searchInputEl.value)) {
          state.searchQuery = '';
          saveState();
          renderExplore(main);
        }
      });
    }

    main.querySelectorAll('[data-direct-hash]').forEach((btn) => {
      btn.addEventListener('click', () => {
        location.hash = btn.dataset.directHash;
      });
    });

    main.querySelectorAll('[data-direct-catalog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetHobby = btn.dataset.directCatalog;
        state.catalogFilter = {
          hobby: targetHobby,
          category: targetHobby === 'tennis' ? '网球拍' : 'all',
          brand: 'all',
          maxPrice: 'all',
          scenario: 'all',
          q: '',
          sort: 'default',
          nlQuery: '',
          nlLightPref: false
        };
        saveState();
        location.hash = '#catalog';
      });
    });

    main.querySelectorAll('[data-quick-search]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.searchQuery = btn.dataset.quickSearch;
        saveState();
        renderExplore(main);
      });
    });

    ['fTime', 'fSpace', 'fBudget', 'fVibe'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => {
        state.exploreFilters.time = document.getElementById('fTime').value;
        state.exploreFilters.space = document.getElementById('fSpace').value;
        state.exploreFilters.budget = document.getElementById('fBudget').value;
        state.exploreFilters.vibe = document.getElementById('fVibe').value;
        saveState();
        renderExplore(main);
      });
    });

    main.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.exploreFilters.category = btn.dataset.cat;
        saveState();
        renderExplore(main);
      });
    });

    main.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.action;
        if (act === 'clear-search') {
          state.searchQuery = '';
          saveState();
          renderExplore(main);
        } else if (act === 'preset-weekend') {
          state.exploreFilters = { time: '2h', space: 'indoor', budget: '0', vibe: 'all', category: 'all' };
          saveState();
          renderExplore(main);
        } else if (act === 'preset-strict') {
          state.exploreFilters = { time: '1h', space: 'indoor', budget: '0', vibe: 'active', category: 'all' };
          saveState();
          renderExplore(main);
        } else if (act === 'relax-filter') {
          state.exploreFilters[btn.dataset.key] = 'all';
          saveState();
          renderExplore(main);
        } else if (act === 'reset-explore') {
          state.exploreFilters = { time: 'all', space: 'all', budget: 'all', vibe: 'all', category: 'all' };
          saveState();
          renderExplore(main);
        } else if (act === 'go-forum-new') {
          if (state.role === 'guest') {
            return openLoginPrompt('带着搜索词去社区提问', () => btn.click());
          }
          state.pendingForumPrefill = { title: `想了解「${btn.dataset.q}」，新手应该从哪里开始？`, hobbyId: 'uncategorized' };
          saveState();
          location.hash = '#community';
        }
      });
    });

    main.querySelectorAll('[data-preset-cmp]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        state.compareTab = 'gear';
        if (a.dataset.presetCmp === 'weight-lenses') {
          state.compareGearIds = ['lens-weight-300', 'lens-weight-600'];
        } else {
          state.compareGearIds = ['bad-victor-9500', 'bad-yonex-77play'];
        }
        saveState();
        location.hash = '#compare';
      });
    });
  }

  /* ---------- 2. Hobby Guide + Safety Boundaries + Starter Tools ---------- */

  function renderHobby(main, id, params) {
    // Scenario 53 (P1-06 Confirmed B): Alias redirect, independent pre-merge / post-rollback view, and mistaken offline block!
    const cm = state.remed?.categoryMerge;
    const isAdminNow = state.role === 'admin' && !(state.remed && state.remed.adminPermRevoked);
    if (id === 'mistaken-demo') {
      if (cm && cm.mistakenOffline) {
        main.innerHTML = `
          <div class="crumb"><a href="#explore">← 返回探索首页</a></div>
          <div class="panel-danger stack" data-mistaken-offline="true">
            <span class="badge badge-danger" style="justify-self:start">品类已下线 · 场景 53-C</span>
            <h2>该误发品类已下线，旧链接不可用</h2>
            <p>管理员已直接下线误生成的演示品类，游客与普通用户均不可见其推荐或引用，且旧链接不跳转至无关品类。</p>
            <a class="btn btn-dark btn-sm" href="#explore" style="justify-self:start">返回探索首页</a>
          </div>`;
        return;
      }
      main.innerHTML = `
        <div class="crumb"><a href="#explore">← 返回探索首页</a></div>
        <div class="panel stack" data-mistaken-offline="false">
          <span class="badge badge-warn" style="justify-self:start">误发演示品类（待下线 · 场景 53-C）</span>
          <h2>误发演示品类（场景 53-C 测试样本）</h2>
          <p class="muted">${esc(cm?.mistakenData?.recommendationText || '预置可见推荐与引用，供验证管理员直接下线前后的可见性差异。')}</p>
          <div class="panel-tint" style="font-size:13px">${esc(cm?.mistakenData?.citationNote || '预置引用：探索页 AI 新发现推荐位 → #hobby/mistaken-demo')}</div>
          <div class="row">
            <button type="button" class="btn btn-danger btn-sm" id="tryOfflineMistakenBtn">${isAdminNow ? '管理员直接下线此误发品类' : '尝试下线此品类（普通用户/游客验证无效）'}</button>
            <a class="btn btn-outline btn-sm" href="#admin">前往维护台品类治理 →</a>
          </div>
          <div id="mistakenAttemptFb" aria-live="polite"></div>
        </div>`;
      const tryOffBtn = document.getElementById('tryOfflineMistakenBtn');
      if (tryOffBtn) tryOffBtn.addEventListener('click', () => {
        if (!isAdminNow) {
          document.getElementById('mistakenAttemptFb').innerHTML = '<div class="panel-danger" style="font-size:13px"><strong>[权限拦截 · 场景 53-C]</strong> 普通用户或游客尝试下线无效，该品类状态保持不变。</div>';
          showToast('普通用户或游客无权下线品类，状态未改变');
          return;
        }
        cm.mistakenOffline = true;
        cm.log.unshift('[场景 53-C · 管理员直接下线] 已下线误发品类 #hobby/mistaken-demo：停止推荐与引用，旧链接不可用且不跳转。');
        saveState();
        renderHobby(main, id, params);
      });
      return;
    }
    const filterVisibleCollections = (cols) => {
      const deduped = [];
      const seen = new Set();
      (cols || []).forEach((c) => {
        if (!c || seen.has(c.id)) return;
        seen.add(c.id);
        if (c.visibility === 'private' && state.role !== c.ownerRole) return;
        deduped.push(c);
      });
      return deduped;
    };
    const renderCollectionsBlock = (cols, scopeAttr) => `
      <div style="border-top:1px solid var(--line);padding-top:12px" data-collections-scope="${esc(scopeAttr)}" data-collections-count="${cols.length}">
        <strong>关联收藏 (${cols.length} · 公开与私密权限隔离 · 场景 53-B)：</strong>
        <div class="stack" style="margin-top:8px">
          ${cols.map((c) => `
            <div class="${c.visibility === 'private' ? 'panel-tint' : 'panel'}" style="padding:10px 12px;font-size:13px" data-collection-id="${esc(c.id)}" data-collection-visibility="${esc(c.visibility)}">
              <div class="between" style="gap:8px;flex-wrap:wrap">
                <div>
                  <span class="badge ${c.visibility === 'private' ? 'badge-warn' : 'badge-ok'}">${c.visibility === 'private' ? '私密收藏 · 仅本人可见' : '公开收藏'}</span>
                  <strong style="margin-left:6px">${esc(c.title)}</strong>
                </div>
                <span class="muted" style="font-size:12px">归属：${esc(c.ownerName)} · 来源：${esc(c.source || '社区整理')} · ${esc(c.version || 'v1.0')}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;

    const cmPrimaryId = cm?.primaryId || 'outdoor-photo';
    if (id === 'outdoor-photo' && cm && cm.merged && cmPrimaryId === 'suburban-photo') {
      location.hash = '#hobby/suburban-photo?mergedFrom=outdoor-photo';
      return;
    }

    if (id === 'suburban-photo') {
      if (cm && cm.merged && cmPrimaryId !== 'suburban-photo') {
        // Redirect old link to primary category 'outdoor-photo' (Scenario 53-B)
        location.hash = `#hobby/${cmPrimaryId}?mergedFrom=suburban-photo`;
        return;
      }
      const priHobby = state.hobbies.find((h) => h.id === 'outdoor-photo');
      const priData = cm?.primaryData || { postIds: ['post-3', 'post-53b-primary-only'], collections: [] };
      const sub = cm?.suburbanData || {
        name: '郊野摄影',
        summary: '城市近郊与公园轻户外拍摄（管理员确认前保持独立）。',
        wikiIds: ['focal-length', 'hiking-pack-volume'],
        gearIds: ['cam-z30', 'lens-z-24', 'hike-osprey-daylite'],
        postIds: ['post-3', 'post-53b-suburban-only'],
        collections: [],
        contributionNote: '贡献记录：林小满整理 · 来源：社区实拍经验 · 版本 v1.0',
        privateRecord: { ownerRole: 'member_a', ownerName: '林小满', title: '[模拟样本 · 乙独有私密收藏] 京郊晨拍轻装清单笔记（仅本人可见）' }
      };
      const isMergedAsSuburbanPrimary = Boolean(cm && cm.merged && cmPrimaryId === 'suburban-photo');
      const effWikiIds = isMergedAsSuburbanPrimary ? [...new Set([...(sub.wikiIds || []), ...(priHobby?.wikiTerms || [])])] : (sub.wikiIds || []);
      const effGearIds = isMergedAsSuburbanPrimary ? [...new Set([...(sub.gearIds || []), ...(priHobby?.relatedGearIds || [])])] : (sub.gearIds || []);
      const effPostIds = isMergedAsSuburbanPrimary ? [...new Set([...(sub.postIds || []), ...(priData.postIds || [])])] : (sub.postIds || []);
      const effCols = filterVisibleCollections(isMergedAsSuburbanPrimary ? [...(sub.collections || []), ...(priData.collections || [])] : (sub.collections || []));
      const subWiki = state.wikiTerms.filter((w) => effWikiIds.includes(w.id));
      const subGear = getActiveProducts().filter((p) => effGearIds.includes(p.id));
      const subPosts = state.posts.filter((p) => isPostPublic(p) && effPostIds.includes(p.id));
      const canSeePrivate = state.role === (sub.privateRecord?.ownerRole || 'member_a');
      main.innerHTML = `
        <div class="crumb"><a href="#explore">← 返回探索首页</a> &nbsp;/&nbsp; 艺术与创作 / ${isMergedAsSuburbanPrimary ? '郊野摄影（已由旧链「户外摄影」合并为主品类 · 场景 53-B）' : '郊野摄影'}</div>
        <div class="panel stack" data-suburban-independent="${isMergedAsSuburbanPrimary ? 'false' : 'true'}" ${isMergedAsSuburbanPrimary ? 'data-merged-primary="suburban-photo"' : ''}>
          <span class="badge ${isMergedAsSuburbanPrimary ? 'badge-ok' : 'badge-warn'}" style="justify-self:start">${isMergedAsSuburbanPrimary ? '已合并主品类 · 吸收「户外摄影」并去重关联（场景 53-B）' : '独立品类 · AI 建议合并入「户外摄影」（管理员确认前保持独立 · 场景 53-B）'}</span>
          <h1>郊野摄影（${isMergedAsSuburbanPrimary ? '场景 53-B 已合并主品类' : '场景 53-B 独立品类样本'}）</h1>
          <p class="muted">${esc(sub.summary)}</p>
          <div class="muted" style="font-size:12.5px">${esc(sub.contributionNote)}</div>
          ${canSeePrivate ? `<div class="panel-tint" style="font-size:13px" data-private-record="${isMergedAsSuburbanPrimary ? 'merged' : 'suburban'}"><strong>[私密收藏 · 仅本人可见]</strong> ${esc(sub.privateRecord.title)}（归属：${esc(sub.privateRecord.ownerName)}）</div>` : ''}
          <div class="row">
            ${!isMergedAsSuburbanPrimary ? `<button type="button" class="btn btn-outline btn-sm" id="tryUserMergeBtn">${isAdminNow ? '前往维护台确认合并 →' : '普通用户尝试确认合并（验证无效）'}</button>` : `<a class="btn btn-outline btn-sm" href="#admin">前往维护台回滚或核对日志 →</a>`}
            <a class="btn btn-outline btn-sm" href="#hobby/outdoor-photo">${isMergedAsSuburbanPrimary ? '测试旧链 #hobby/outdoor-photo 跳转' : '查看甲品类「户外摄影」'}</a>
          </div>
          <div id="suburbanMergeFb" aria-live="polite"></div>
          <div style="border-top:1px solid var(--line);padding-top:12px">
            <strong>关联知识 (${subWiki.length})：</strong>
            <div class="row" style="margin-top:6px">
              ${subWiki.map((w) => `<a class="btn btn-outline btn-sm" href="#wiki/${w.id}?back=hobby/suburban-photo">${esc(w.title)} (${esc(w.version)})</a>`).join('')}
            </div>
          </div>
          <div style="border-top:1px solid var(--line);padding-top:12px">
            <strong>关联装备 (${subGear.length})：</strong>
            <div class="card-grid" style="margin-top:10px">${subGear.map((p) => renderProductCard(p)).join('')}</div>
          </div>
          ${renderCollectionsBlock(effCols, isMergedAsSuburbanPrimary ? 'suburban-merged' : 'suburban-independent')}
          <div style="border-top:1px solid var(--line);padding-top:12px">
            <strong>关联公开讨论 (${subPosts.length})：</strong>
            <div class="post-list" style="margin-top:8px">${subPosts.map((p) => renderPostCard(p)).join('')}</div>
          </div>
        </div>`;
      const tryMergeBtn = document.getElementById('tryUserMergeBtn');
      if (tryMergeBtn) tryMergeBtn.addEventListener('click', () => {
        if (!isAdminNow) {
          document.getElementById('suburbanMergeFb').innerHTML = '<div class="panel-danger" style="font-size:13px"><strong>[权限拦截 · 场景 53-B]</strong> AI 建议与普通用户尝试确认均不改变甲乙两个品类的独立状态。</div>';
          showToast('普通用户无权确认品类合并，甲乙状态保持不变');
          return;
        }
        state.adminTab = 'categories';
        saveState();
        location.hash = '#admin';
      });
      bindCommonButtons(main);
      return;
    }

    // Enforce Scenario 11: pending-review proposals MUST NOT be publicly accessible via direct link!
    const pendingProp = state.categoryProposals.find((p) => p.draftHobby.id === id && p.status === 'pending_review');
    if (pendingProp) {
      main.innerHTML = `
        <div class="crumb"><a href="#explore">← 返回探索首页</a></div>
        <div class="panel-danger stack">
          <span class="badge badge-danger" style="justify-self:start">未公开访问受限 · 审核拦截中</span>
          <h2>该兴趣品类尚未公开访问</h2>
          <p>「${esc(pendingProp.draftHobby.name)}」由论坛帖子触发 AI 分析生成，被判定为<strong>${pendingProp.containsOperationalSteps ? '高风险超范围（含操作步骤，即便附免责声明也不得发布 · P0-01）' : pendingProp.riskClass === 'high' ? '高风险品类（须管理员按内容范围合规审核，仅限常识/风险提示/装备参考）' : '存在争议品类（须人工审核）'}</strong>。审核通过前，无法通过搜索、分类目录或直达链接公开访问。</p>
          <div class="row">
            <a class="btn btn-dark btn-sm" href="#admin">维护者视角：前往后台审核该品类 →</a>
            <a class="btn btn-outline btn-sm" href="#explore">返回探索首页</a>
          </div>
        </div>`;
      return;
    }

    const hobby = state.hobbies.find((h) => h.id === id);
    if (!hobby) {
      main.innerHTML = `<div class="empty-box"><h3>未找到该兴趣品类</h3><a class="btn btn-dark btn-sm" href="#explore">返回探索首页</a></div>`;
      return;
    }

    const from = params.get('from');
    const mergedFrom = params.get('mergedFrom');
    const trail = (hobby.id === 'outdoor-photo' && from === 'hiking')
      ? '户外与体能 / 徒步相关 / 户外摄影'
      : (hobby.id === 'outdoor-photo' && mergedFrom === 'suburban-photo')
        ? '艺术与创作 / 户外摄影（已由旧链「郊野摄影」自动跳转 · 场景 53）'
        : hobby.entryPaths[0].trail.join(' / ');

    const isFollowed = state.userProfile.followedHobbies.includes(hobby.id);
    // Scenario 53-B: When suburban-photo is merged into primary outdoor-photo, deduplicate & include unique associations while preserving versions & permissions
    const isMergedPrimary = Boolean(cm && cm.merged && hobby.id === 'outdoor-photo' && cmPrimaryId === 'outdoor-photo');
    const subData = isMergedPrimary ? (cm.suburbanData || {}) : null;
    const priData53b = hobby.id === 'outdoor-photo' ? (cm?.primaryData || { postIds: ['post-3', 'post-53b-primary-only'], collections: [] }) : null;
    const effectiveWikiIds = [...new Set([...(hobby.wikiTerms || []), ...(subData?.wikiIds || [])])];
    const effectiveGearIds = [...new Set([...(hobby.relatedGearIds || []), ...(subData?.gearIds || [])])];
    const canSeeMergedPrivate = Boolean(isMergedPrimary && subData?.privateRecord && state.role === subData.privateRecord.ownerRole);
    const hobbyVisibleCollections = priData53b
      ? filterVisibleCollections(isMergedPrimary ? [...(priData53b.collections || []), ...(subData?.collections || [])] : (priData53b.collections || []))
      : [];

    const linkedTerms = state.wikiTerms.filter((w) => effectiveWikiIds.includes(w.id) || w.hobbyIds.includes(hobby.id));
    const linkedGear = getActiveProducts().filter((p) => effectiveGearIds.includes(p.id));
    const gearCategories = [...new Set(linkedGear.map((p) => p.gearCategory).filter(Boolean))];
    if (!state.hobbyGearFilter) state.hobbyGearFilter = {};
    if (!state.hobbyGearQuery) state.hobbyGearQuery = {};
    if (!state.hobbyGearSort) state.hobbyGearSort = {};
    const activeGearCat = (state.hobbyGearFilter[hobby.id] && gearCategories.includes(state.hobbyGearFilter[hobby.id]))
      ? state.hobbyGearFilter[hobby.id]
      : 'all';
    const activeGearQuery = state.hobbyGearQuery[hobby.id] || '';
    const activeGearSort = state.hobbyGearSort[hobby.id] || 'default';

    const sortGearItems = (arr, sort) => {
      if (sort === 'low' || sort === 'high') {
        const priceOf = (p) => {
          const prices = (p.variants || [])
            .map((v) => evaluateVariantQuotes(p, v))
            .filter((qi) => qi && qi.hasBudgetPrice)
            .map((qi) => qi.budgetPrice);
          if (prices.length) return sort === 'low' ? Math.min(...prices) : Math.max(...prices);
          return sort === 'low' ? Number.MAX_SAFE_INTEGER : -1;
        };
        return arr.slice().sort((a, b) => sort === 'low' ? priceOf(a) - priceOf(b) : priceOf(b) - priceOf(a));
      }
      return arr;
    };

    const getDisplayGearResult = () => {
      const cat = (state.hobbyGearFilter[hobby.id] && gearCategories.includes(state.hobbyGearFilter[hobby.id]))
        ? state.hobbyGearFilter[hobby.id] : 'all';
      const q = (state.hobbyGearQuery[hobby.id] || '').trim();
      const sort = state.hobbyGearSort[hobby.id] || 'default';
      const base = cat === 'all' ? linkedGear.slice() : linkedGear.filter((p) => p.gearCategory === cat);
      const matched = matchProductsByQuery(base, q);
      return {
        q,
        isModelQuery: matched.isModelQuery,
        exact: sortGearItems(matched.exact, sort),
        related: sortGearItems(matched.related, sort)
      };
    };
    const renderHobbyGearHtml = (res) => {
      let html = '';
      if (res.exact.length) {
        html = res.exact.map((p) => renderProductCard(p)).join('');
      } else {
        html = `<div class="empty-box" style="grid-column:1/-1" data-exact-hits="0"><p class="muted">${res.isModelQuery ? `精确命中 0 款：未找到与完整型号「${esc(res.q)}」精确匹配的标准装备（渠道备注与相似型号不冒充精确命中）。` : '未找到匹配的品牌或型号，请尝试其他关键词。'}</p></div>`;
      }
      if (res.related.length) {
        html += `
          <div class="related-models-block" style="grid-column:1/-1" data-related-models="hobby">
            <div class="related-models-head">
              <strong>相关型号（不计入精确命中数 · ${res.related.length} 款相似参考）</strong>
              <span class="muted">仅展示同系列或近似型号供参考，不替代完整型号精确命中</span>
            </div>
            <div class="card-grid">${res.related.map((p) => renderProductCard(p)).join('')}</div>
          </div>`;
      }
      return html;
    };
    const hobbyGearResult = getDisplayGearResult();
    const linkedPosts = state.posts.filter((p) => isPostPublic(p) && (p.hobbyId === hobby.id || (isMergedPrimary && (subData?.postIds || []).includes(p.id))));



    main.innerHTML = `
      <div class="crumb">
        <div><a href="#explore">← 返回探索结果（保留已选条件）</a> &nbsp;/&nbsp; ${esc(trail)}</div>
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" id="followHobbyBtn">${isFollowed ? '✓ 已关注此兴趣' : '+ 关注兴趣'}</button>
          <button type="button" class="btn btn-dark btn-sm" id="askAiHobbyBtn">围绕「${esc(hobby.name)}」问 AI</button>
        </div>
      </div>

      <section class="panel-dark stack" style="background-image:linear-gradient(95deg,rgba(12,24,18,.94) 30%,rgba(12,24,18,.68)),url('${esc(hobby.cover)}');background-size:cover;background-position:center">
        <div class="row">
          <span class="badge badge-lime">${esc(hobby.detailDepth || hobby.depth)}</span>

          ${hobby.noGear ? `<span class="badge badge-lime">无装备独立品类</span>` : ''}
        </div>
        <h1 style="font-size:clamp(28px,3.2vw,44px)">${esc(hobby.name)} <span style="font-size:15px;font-weight:500;opacity:.8">${esc(hobby.en)}</span></h1>
        <p style="max-width:740px;color:#e5ece1">${esc(hobby.detailSummary || hobby.summary)}</p>
        <div class="panel-tint" style="color:var(--ink)">
          <strong>不买装备也能做的第一步：</strong>${esc(hobby.firstStep)}
        </div>
        ${hobby.id === 'photography' ? `
          <div class="row">
            <span style="font-size:13px;color:#cfe0c7">延伸共享子兴趣：</span>
            <a class="btn btn-lime btn-sm" href="#hobby/outdoor-photo?from=photography">进入「户外摄影」（与徒步共享百科与讨论）→</a>
          </div>` : ''}
        ${hobby.id === 'outdoor-photo' ? `
          <div class="row">
            <span style="font-size:13px;color:#cfe0c7">切换验证另一分类入口（共享同一份内容）：</span>
            <a class="btn btn-outline btn-sm" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.38)" href="#hobby/outdoor-photo?from=${from === 'hiking' ? 'photography' : 'hiking'}">
              改从「${from === 'hiking' ? '艺术与创作 → 摄影' : '户外与体能 → 徒步相关'}」进入
            </a>
          </div>` : ''}
        ${isMergedPrimary ? `
          <div class="panel-tint" style="color:var(--ink);font-size:13px" data-merged-primary="outdoor-photo">
            <strong>[场景 53-B · 已合并「郊野摄影」别名并去重]</strong>
            搜索别名「郊野摄影」与旧链 #hobby/suburban-photo 均指向本主品类；已合并去重知识 (${linkedTerms.length} 条) 与装备 (${linkedGear.length} 件)，原贡献记录（${esc(subData?.contributionNote || '')}）、版本与访问权限均保持不变。
            ${canSeeMergedPrivate ? `<div style="margin-top:4px" data-private-record="merged"><strong>[私密收藏迁移 · 仅本人可见]</strong> ${esc(subData.privateRecord.title)}</div>` : ''}
          </div>` : ''}
        <div style="border-top:1px solid rgba(255,255,255,.16);padding-top:14px;margin-top:4px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">
            <span style="font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--lime)">关键术语百科</span>
            ${linkedTerms.map((w) => `
              <a class="btn btn-sm" style="background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.26)" href="#wiki/${w.id}?back=${encodeURIComponent(location.hash.slice(1))}">
                <strong>${esc(w.title)}</strong> <span class="badge badge-lime" style="margin-left:4px">${esc(w.version)}</span>
              </a>
            `).join('')}
          </div>
          <a class="btn btn-sm" style="background:transparent;color:#d6e8ce;border:1px solid rgba(255,255,255,.24)" href="#wiki">查看全部百科 →</a>
        </div>
      </section>

      <!-- Linked Gear OR Explicit No-Gear Confirmation -->
      ${hobby.id === 'photography' && DATA.photographySampleGuide ? `
        <details class="panel stack" style="margin-top:16px" data-photo-sample-guide="true">
          <summary style="cursor:pointer;font-weight:700;font-size:14.5px">
            ${esc(DATA.photographySampleGuide.title)} · 20件样本阅读口径、原生搭配重量与 32 条样本价隔离说明 ▾
          </summary>
          <div class="stack" style="margin-top:10px;font-size:13px">
            ${DATA.photographySampleGuide.notes.map((n) => `<div><strong>${esc(n.key)}：</strong>${esc(n.text)}</div>`).join('')}
            <div class="matrix-wrap" style="margin-top:6px">
              <table class="cmp-table" style="min-width:520px">
                <thead>
                  <tr><th>样本机身</th><th>本表原生搭配镜头</th><th>工作合计重量 / 兼容提示</th></tr>
                </thead>
                <tbody>
                  ${DATA.photographySampleGuide.nativePairings.map((row) => `
                    <tr>
                      <td><a href="#product/${esc(row.bodyId)}">${esc(row.body)} ↗</a></td>
                      <td>${row.lensId ? `<a href="#product/${esc(row.lensId)}">${esc(row.lens)} ↗</a>` : `<span class="badge badge-danger">${esc(row.lens)}</span>`}</td>
                      <td>${row.compatible ? esc(row.weightText) : `<span class="badge badge-danger">${esc(row.weightText)}</span>`}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      ` : ''}
      ${hobby.noGear ? `
        <section class="panel-tint" style="margin-top:18px">
          <strong>无装备独立品类说明：</strong>「${esc(hobby.name)}」不依赖装备购买即可完整开展，因此本页不强行展示商品购买入口，你可以直接查看百科与书友讨论。
        </section>
      ` : `
        <div class="section-head">
          <div>
            <span class="en">RELATED STANDARD PRODUCTS</span>
            <h3>相关装备参考（无评分 · 看参数、实测依据与公开报价）</h3>
          </div>
          <div class="row">
            <a class="btn btn-outline btn-sm" href="#catalog">进入完整装备库</a>
            <a class="btn btn-lime btn-sm" href="#kits">去搭配整套方案 →</a>
          </div>
        </div>
        <div class="hobby-gear-toolbar">
          ${gearCategories.length > 0 ? `
            <div class="chip-row" role="group" aria-label="按装备类型筛选">
              <button type="button" class="chip ${activeGearCat === 'all' ? 'active' : ''}" data-hobby-gear-cat="all" aria-pressed="${activeGearCat === 'all'}">全部装备 (${linkedGear.length})</button>
              ${gearCategories.map((cat) => {
                const cnt = linkedGear.filter((p) => p.gearCategory === cat).length;
                return `<button type="button" class="chip ${activeGearCat === cat ? 'active' : ''}" data-hobby-gear-cat="${esc(cat)}" aria-pressed="${activeGearCat === cat}">${esc(cat)} (${cnt})</button>`;
              }).join('')}
            </div>` : '<div></div>'}
          <div class="hobby-gear-controls">
            <input class="form-control" type="search" id="ttInlineQuery" value="${esc(activeGearQuery)}" placeholder="搜索品牌或型号" aria-label="搜索品牌或型号">
            <select class="form-select" aria-label="排序" id="ttInlineSort">
              <option value="default" ${activeGearSort === 'default' ? 'selected' : ''}>精选排序</option>
              <option value="low" ${activeGearSort === 'low' ? 'selected' : ''}>价格从低到高</option>
              <option value="high" ${activeGearSort === 'high' ? 'selected' : ''}>价格从高到低</option>
            </select>
          </div>
        </div>
        <div class="card-grid" id="hobbyGearGrid" data-exact-count="${hobbyGearResult.exact.length}">
          ${renderHobbyGearHtml(hobbyGearResult)}
        </div>
      `}

      <!-- Linked Community Threads -->
      ${priData53b ? `<section class="panel stack" style="margin-top:16px">${renderCollectionsBlock(hobbyVisibleCollections, isMergedPrimary ? 'outdoor-merged' : 'outdoor-independent')}</section>` : ''}
      <div class="section-head">
        <div>
          <span class="en">COMMUNITY DISCUSSIONS</span>
          <h3>${esc(hobby.name)}相关社区讨论 (${linkedPosts.length})</h3>
        </div>
        <a class="btn btn-dark btn-sm" href="#community" data-go-hobby-forum="${hobby.id}">进入${esc(hobby.name)}社区 / 发帖 →</a>
      </div>
      <div class="post-list">
        ${linkedPosts.length ? linkedPosts.map((p) => renderPostCard(p)).join('') : `<div class="empty-box"><p class="muted">本品类暂无示例帖子，去社区发第一条讨论吧。</p></div>`}
      </div>
    `;

    // Wire gear category filter, inline search & price sort on hobby detail page
    const rerenderGearGrid = () => {
      const grid = document.getElementById('hobbyGearGrid');
      if (!grid) return;
      const res = getDisplayGearResult();
      grid.dataset.exactCount = String(res.exact.length);
      grid.innerHTML = renderHobbyGearHtml(res);
      bindCommonButtons(grid);
    };
    main.querySelectorAll('[data-hobby-gear-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.hobbyGearFilter) state.hobbyGearFilter = {};
        state.hobbyGearFilter[hobby.id] = btn.dataset.hobbyGearCat;
        saveState();
        renderHobby(main, id, params);
      });
    });
    const inlineQuery = document.getElementById('ttInlineQuery');
    if (inlineQuery) inlineQuery.addEventListener('input', (e) => {
      state.hobbyGearQuery[hobby.id] = e.target.value;
      saveState();
      rerenderGearGrid();
    });
    const inlineSort = document.getElementById('ttInlineSort');
    if (inlineSort) inlineSort.addEventListener('change', (e) => {
      state.hobbyGearSort[hobby.id] = e.target.value;
      saveState();
      rerenderGearGrid();
    });

    document.getElementById('followHobbyBtn').addEventListener('click', () => {
      if (state.role === 'guest') {
        openLoginPrompt('关注兴趣并跨设备同步');
        return;
      }
      const list = state.userProfile.followedHobbies;
      if (list.includes(hobby.id)) state.userProfile.followedHobbies = list.filter((x) => x !== hobby.id);
      else list.push(hobby.id);
      saveState();
      renderHobby(main, id, params);
    });

    document.getElementById('askAiHobbyBtn').addEventListener('click', () => {
      openAiWithContext({ type: 'hobby', id: hobby.id, label: `兴趣：${hobby.name}` });
    });

    bindCommonButtons(main);
  }

  /* ---------- 3. Encyclopedia ---------- */

  function renderWiki(main, id, params) {
    if (!id) {
      main.innerHTML = `
        <div class="section-head">
          <div>
            <span class="en">ENCYCLOPEDIA &amp; SAFETY KNOWLEDGE</span>
            <h2>专业百科与术语解释（从参数追到实践影响）</h2>
          </div>
          <a class="btn btn-outline btn-sm" href="#explore">← 返回探索</a>
        </div>
        <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
          ${state.wikiTerms.map((w) => `
            <article class="panel stack">
              <div class="between">
                <span class="en">${esc(w.en)}</span>
                <span class="badge">${esc(w.version)} · ${esc(w.updatedAt)}</span>
              </div>
              <h3><a href="#wiki/${w.id}">${esc(w.title)}</a></h3>
              <p class="muted">${esc(w.summary)}</p>
              <div class="row" style="margin-top:auto">
                <a class="btn btn-dark btn-sm" href="#wiki/${w.id}">查看完整解释 →</a>
                <button type="button" class="btn btn-outline btn-sm" data-correct-type="wiki" data-correct-id="${w.id}" data-correct-name="${esc(w.title)}">纠错</button>
              </div>
            </article>
          `).join('')}
        </div>`;
      bindCommonButtons(main);
      return;
    }

    const term = state.wikiTerms.find((w) => w.id === id);
    if (!term) {
      main.innerHTML = `<div class="empty-box"><h3>未找到该百科条目</h3><a class="btn btn-dark btn-sm" href="#wiki">查看全部百科</a></div>`;
      return;
    }

    const back = params.get('back') ? `#${params.get('back')}` : '#wiki';
    const relatedGear = getActiveProducts().filter((p) => term.relatedGearIds.includes(p.id));
    const relatedHobbies = state.hobbies.filter((h) => term.hobbyIds.includes(h.id));

    main.innerHTML = `
      <div class="crumb">
        <div><a href="${esc(back)}">← 返回刚才的页面</a> &nbsp;/&nbsp; <a href="#wiki">专业百科</a> &nbsp;/&nbsp; ${esc(term.title)}</div>
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" data-correct-type="wiki" data-correct-id="${term.id}" data-correct-name="${esc(term.title)}">发现错误？提交纠错</button>
          <button type="button" class="btn btn-dark btn-sm" id="askAiTermBtn">围绕「${esc(term.title)}」问 AI</button>
        </div>
      </div>

      <article class="panel stack">
        <div class="row">
          <span class="badge badge-lime">${esc(term.en)}</span>
          <span class="badge">版本 ${esc(term.version)}</span>
          <span class="badge">最后更新 ${esc(term.updatedAt)}</span>
          ${relatedHobbies.map((h) => `<a class="badge" href="#hobby/${h.id}">关联兴趣：${esc(h.name)} ↗</a>`).join('')}
        </div>
        <h1 style="font-size:clamp(26px,2.8vw,38px)">${esc(term.title)}</h1>
        <p style="font-size:16px;font-weight:600">${esc(term.summary)}</p>

        <div class="panel-tint">
          <strong>日常语言怎么理解：</strong>${esc(term.plainExplain)}
        </div>

        <div>
          <h3 style="margin-bottom:8px">这个参数对实际体验的影响</h3>
          <ul style="padding-left:20px;display:grid;gap:7px">
            ${term.practiceImpact.map((i) => `<li>${esc(i)}</li>`).join('')}
          </ul>
        </div>

        <div class="panel-warn">
          <strong>常见误区：</strong>${esc(term.misconceptions)}
        </div>

        <div class="panel-danger">
          <strong>安全与风险提示：</strong>${esc(term.safetyNote)}
        </div>

        <div class="split-2">
          <div class="panel" style="background:#fafbf8">
            <h4>依据来源与时间</h4>
            <ul style="padding-left:18px;margin-top:8px;font-size:13.5px;display:grid;gap:6px">
              ${term.sources.map((s) => `<li><strong>${esc(s.name)}</strong>（${esc(s.type)} · ${esc(s.date)}）</li>`).join('')}
            </ul>
          </div>
          <div class="panel" style="background:#fafbf8">
            <h4>修订历史（跨入口统一生效）</h4>
            <ul style="padding-left:18px;margin-top:8px;font-size:13.5px;display:grid;gap:6px">
              ${term.revisions.map((r) => `<li><strong>${esc(r.ver)}</strong> (${esc(r.date)} · ${r.deletedContributor ? '<span class="badge badge-warn">原贡献者已注销（已移除身份与主页链接）</span>' : esc(r.by)}): ${esc(r.note)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </article>

      ${relatedGear.length ? `
        <div class="section-head">
          <div>
            <span class="en">RELATED GEAR</span>
            <h3>用到此术语的关联装备</h3>
          </div>
        </div>
        <div class="card-grid">${relatedGear.map((p) => renderProductCard(p)).join('')}</div>
      ` : ''}
    `;

    document.getElementById('askAiTermBtn').addEventListener('click', () => {
      openAiWithContext({ type: 'wiki', id: term.id, label: `百科：${term.title}` });
    });
    bindCommonButtons(main);
  }

  /* ---------- 4. Unified Product Catalog & Product Detail ---------- */

  function getVariantShortLabel(v) {
    return String(v?.label || '').replace(/\s*\([^)]*\)/g, '').replace(/\s*（[^）]*）/g, '').trim() || String(v?.label || '');
  }

  // Static Reference Price Card Display (PRD §4 & Scenarios 32–34, 66, 75):
  // - Product cards NEVER display channel static ranges and NEVER add spec dropdowns!
  // - Single-variant: shows official static reference price (launch priority, regular fallback).
  // - Multi-variant without price filter & unselected: shows "选规格查看参考价".
  // - With price filter: shows all matched variants & their official budget unit prices WITHOUT auto-selecting!
  function getProductPriceDisplay(p, filterMatchInfo = null) {
    const variants = p.variants || [];
    const hasExplicitSelection = Boolean(state.userSelectedVariants && state.userSelectedVariants[p.id]);
    if (filterMatchInfo && filterMatchInfo.isPriceFiltered && Array.isArray(filterMatchInfo.matchedVariants) && filterMatchInfo.matchedVariants.length > 0) {
      return {
        mode: 'filtered_matches',
        matchedVariants: filterMatchInfo.matchedVariants
      };
    }
    if (variants.length > 1 && !hasExplicitSelection) {
      return {
        mode: 'unselected_multi',
        variantCount: variants.length
      };
    }
    const selectedVar = getVariant(p);
    const qi = evaluateVariantQuotes(p, selectedVar);
    return {
      mode: 'single_variant',
      hasExplicitSelection,
      variant: selectedVar,
      shortLabel: getVariantShortLabel(selectedVar),
      qInfo: qi
    };
  }

  function renderProductCard(p, filterMatchInfo = null) {
    const disp = getProductPriceDisplay(p, filterMatchInfo);
    const inCmp = state.compareGearIds.includes(p.id);
    const isOwned = disp.mode === 'single_variant'
      ? isSpecOwned(p.id, disp.variant.id)
      : (currentAccount()
          ? getOwnedGearRecords().some((r) => r.productId === p.id)
          : (state.userProfile.ownedSpecKeys || []).some((k) => k.startsWith(`${p.id}:`)));
    const isMultiVariant = (p.variants || []).length > 1;
    const hasExplicitSelection = Boolean(state.userSelectedVariants && state.userSelectedVariants[p.id]);

    let priceHtml = '';
    if (disp.mode === 'filtered_matches') {
      priceHtml = `
        <div class="sku-price-grouped" data-price-status="filter-matched">
          ${disp.matchedVariants.map((mv) => `
            <div class="sku-price-group-row" data-matched-variant-id="${esc(mv.variant.id)}">
              <span class="sku-price-var">${esc(getVariantShortLabel(mv.variant))}</span>
              <strong class="sku-price-range" style="font-size:14.5px">¥${mv.qInfo.budgetPrice.toLocaleString()}</strong>
            </div>
          `).join('')}
          <div class="sku-price-sub">官网静态参考价命中 · 未自动选定规格</div>
        </div>`;
    } else if (disp.mode === 'unselected_multi') {
      priceHtml = `
        <span class="sku-price-range is-select-prompt" data-price-status="select-spec">选规格查看参考价</span>
        <span class="sku-price-sub">共 ${disp.variantCount} 个规格版本 · 进入详情切换版本查看官网价</span>`;
    } else {
      const qi = disp.qInfo;
      const off = qi.official;
      const specScopeTag = isMultiVariant
        ? `已选：${disp.shortLabel}`
        : disp.shortLabel;
      if (off.hasOfficialPrice) {
        priceHtml = `
          <div class="sku-official-line">
            <span class="sku-price-range" data-price-status="valid" data-price-basis="${esc(off.basis)}" data-variant-id="${esc(disp.variant.id)}">¥${off.budgetPrice.toLocaleString()}</span>
            <span class="price-basis-pill ${off.isFallbackDispute ? 'is-fallback' : ''}">${esc(off.shortBasisTag)}</span>
          </div>
          <span class="sku-price-sub">${esc(specScopeTag)} · 官网静态参考价（非实时）</span>`;
      } else if (qi.samplePriceCount > 0) {
        priceHtml = `
          <span class="sku-price-range is-missing" data-price-status="missing" data-variant-id="${esc(disp.variant.id)}">暂无官网参考价</span>
          <span class="sku-price-sub">${esc(specScopeTag)} · 含 ${qi.samplePriceCount} 条隔离观察样本（严禁作预算依据）</span>`;
      } else {
        priceHtml = `
          <span class="sku-price-range is-missing" data-price-status="missing" data-variant-id="${esc(disp.variant.id)}">暂无官网参考价</span>
          <span class="sku-price-sub">${esc(specScopeTag)} · ${esc(off.missingReason || '暂无可用官网参考价')}</span>`;
      }
    }

    const showPendingAddBtn = isMultiVariant && (!hasExplicitSelection || (filterMatchInfo && filterMatchInfo.isPriceFiltered));

    return `
      <article class="item-card" data-product-id="${esc(p.id)}">
        <a class="prod-img" href="#product/${p.id}">
          <img src="${esc(p.image)}" alt="${esc(p.name)}">
          <div class="sku-img-badges">
            <span class="sku-img-pill">${esc(p.gearCategory)}</span>
            <div class="row" style="gap:4px">
              ${isMultiVariant ? `<span class="sku-img-pill lime">${p.variants.length} 规格</span>` : ''}
              ${isOwned ? `<span class="sku-img-pill ok">已有</span>` : ''}
            </div>
          </div>
        </a>
        <div class="prod-body">
          <div class="sku-kicker">
            <span>${esc(p.brand)}</span>
            <span>·</span>
            <span>${esc(p.demandLevel)}</span>
          </div>
          <h3><a href="#product/${p.id}">${esc(p.name)}</a></h3>
          <p class="sku-summary">${esc(p.summary)}</p>
          <div class="sku-price-row">${priceHtml}</div>
          <div class="card-actions ${showPendingAddBtn ? 'is-dual' : ''}">
            <button type="button" class="btn ${inCmp ? 'btn-lime' : 'btn-outline'} btn-sm" data-toggle-cmp="${p.id}">
              ${inCmp ? '✓ 已选' : '+ 对比'}
            </button>
            ${showPendingAddBtn ? `
              <button type="button" class="btn btn-ghost btn-sm card-pending-btn" data-add-pending-kit="${p.id}" title="暂不选规格直接加入方案（不套用筛选命中价）">
                暂不选规格，加入方案
              </button>
            ` : ''}
          </div>
        </div>
      </article>`;
  }

  /* ---------- Scalable Single-Row Category Bar + Grouped Popover (Catalog & Community) ---------- */
  function renderScalableCategoryBar({ barId, allLabel, allCount, items, activeId, attrName, moreLabel, includeUncategorized }) {
    const MAX_PINNED = 6;
    const baseVisible = items.slice(0, MAX_PINNED);
    const activeExtra = activeId !== 'all' && activeId !== 'uncategorized' && !baseVisible.some((x) => x.id === activeId)
      ? items.find((x) => x.id === activeId)
      : null;

    // Group items by DATA.categories (excluding 'all')
    const groups = [];
    DATA.categories.filter((c) => c.id !== 'all').forEach((cat) => {
      const matched = items.filter((it) => it.primaryCategory === cat.id || (it.entryPaths || []).some((ep) => ep.category === cat.id));
      if (matched.length) groups.push({ title: cat.name, items: matched });
    });
    const groupedIds = new Set(groups.flatMap((g) => g.items.map((i) => i.id)));
    const otherItems = items.filter((i) => !groupedIds.has(i.id));
    if (includeUncategorized) {
      otherItems.push({ id: 'uncategorized', name: '未归类', count: null });
    }
    if (otherItems.length) groups.push({ title: '其他 / 新发现', items: otherItems });

    const labelOf = (it) => it.count !== null && it.count !== undefined ? `${it.name} (${it.count})` : it.name;

    return `
      <div class="catbar-wrap" id="${barId}">
        <div class="catbar-row">
          <div class="catbar-pills" role="group" aria-label="品类筛选">
            <button type="button" class="catbar-pill ${activeId === 'all' ? 'active' : ''}" ${attrName}="all" aria-pressed="${activeId === 'all'}">${esc(allLabel)}${allCount !== null && allCount !== undefined ? ` (${allCount})` : ''}</button>
            ${activeExtra ? `
              <button type="button" class="catbar-pill active" ${attrName}="${esc(activeExtra.id)}" aria-pressed="true">
                ${esc(labelOf(activeExtra))} <span class="pill-x" data-catbar-clear="1" title="清除已选品类">×</span>
              </button>` : ''}
            ${activeId === 'uncategorized' && includeUncategorized ? `
              <button type="button" class="catbar-pill active" ${attrName}="uncategorized" aria-pressed="true">
                未归类 <span class="pill-x" data-catbar-clear="1" title="清除已选品类">×</span>
              </button>` : ''}
            ${baseVisible.map((it) => `
              <button type="button" class="catbar-pill ${activeId === it.id ? 'active' : ''}" ${attrName}="${esc(it.id)}" aria-pressed="${activeId === it.id}">${esc(labelOf(it))}</button>
            `).join('')}
          </div>
          <button type="button" class="catbar-more-btn" data-catbar-toggle="${barId}" aria-expanded="false" aria-controls="${barId}-pop">
            ${esc(moreLabel)} (${items.length + (includeUncategorized ? 1 : 0)}) ⌄
          </button>
        </div>

        <div class="catbar-popover" id="${barId}-pop" hidden>
          <div class="catbar-popover-head">
            <input type="search" class="form-control" data-catbar-search="${barId}" placeholder="快搜品类名称（如：攀岩、骑行、咖啡…）" aria-label="快搜品类名称">
            <button type="button" class="btn btn-ghost btn-sm" data-catbar-close="${barId}">收起 ×</button>
          </div>
          <div class="catbar-groups" data-catbar-groups="${barId}">
            ${groups.map((g) => `
              <div class="catbar-group" data-catbar-group="1">
                <div class="catbar-group-title">${esc(g.title)}</div>
                <div class="catbar-group-list">
                  ${g.items.map((it) => `
                    <button type="button" class="catbar-group-item ${activeId === it.id ? 'active' : ''}" ${attrName}="${esc(it.id)}" data-catbar-name="${esc(it.name)}">${esc(labelOf(it))}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>`;
  }

  function bindScalableCategoryBar(root, { barId, attrName, onSelect }) {
    const wrap = root.querySelector(`#${barId}`);
    if (!wrap) return;
    const toggleBtn = wrap.querySelector(`[data-catbar-toggle="${barId}"]`);
    const pop = wrap.querySelector(`#${barId}-pop`);
    const closeBtn = wrap.querySelector(`[data-catbar-close="${barId}"]`);
    const searchEl = wrap.querySelector(`[data-catbar-search="${barId}"]`);

    const setOpen = (open) => {
      if (!pop || !toggleBtn) return;
      pop.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (open && searchEl) setTimeout(() => searchEl.focus(), 20);
    };

    if (toggleBtn) toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(pop.hidden);
    });
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        const q = e.target.value.trim().toLowerCase();
        wrap.querySelectorAll('[data-catbar-group]').forEach((grp) => {
          let visibleCount = 0;
          grp.querySelectorAll('.catbar-group-item').forEach((item) => {
            const match = !q || (item.dataset.catbarName || '').toLowerCase().includes(q);
            item.hidden = !match;
            if (match) visibleCount += 1;
          });
          grp.hidden = visibleCount === 0;
        });
      });
      searchEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
      });
    }

    wrap.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.target && e.target.dataset && e.target.dataset.catbarClear) {
          e.stopPropagation();
          onSelect('all');
          return;
        }
        onSelect(btn.getAttribute(attrName));
      });
    });
  }

  function renderCatalog(main) {
    const cf = state.catalogFilter;
    if (!cf.sort) cf.sort = 'default';
    const activeProducts = getActiveProducts();
    // Dynamically derive gear-bearing hobbies from published hobbies (consistent source of truth with Explore & Community!)
    const publishedGearHobbies = getPublishedHobbies()
      .filter((h) => activeProducts.some((p) => p.hobbyId === h.id))
      .map((h) => ({ ...h, count: activeProducts.filter((p) => p.hobbyId === h.id).length }));

    // 2nd-level sub-categories dynamically derived from the selected hobby (same pattern as #hobby/*)
    const hobbyProducts = cf.hobby === 'all' ? activeProducts : activeProducts.filter((p) => p.hobbyId === cf.hobby);
    const subCats = [...new Set(hobbyProducts.map((p) => p.gearCategory).filter(Boolean))];
    if (cf.category !== 'all' && !subCats.includes(cf.category) && !cf.nlLightPref) {
      cf.category = 'all';
    }

    const applyCatalogSort = (items) => {
      if (cf.sort === 'low' || cf.sort === 'high') {
        const priceOf = (p) => {
          const prices = (p.variants || [])
            .map((v) => evaluateVariantQuotes(p, v))
            .filter((qi) => qi && qi.hasBudgetPrice)
            .map((qi) => qi.budgetPrice);
          if (prices.length) return cf.sort === 'low' ? Math.min(...prices) : Math.max(...prices);
          return cf.sort === 'low' ? Number.MAX_SAFE_INTEGER : -1;
        };
        return [...items].sort((a, b) => cf.sort === 'low' ? priceOf(a) - priceOf(b) : priceOf(b) - priceOf(a));
      }
      if (cf.nlLightPref) {
        return [...items].sort((a, b) => (a.weightGrams || 9999) - (b.weightGrams || 9999));
      }
      return items;
    };

    const DERIVED_SCENARIOS = {
      photography: ['旅行轻装', '日常扫街'],
      'outdoor-photo': ['户外远景', '旅行轻装'],
      badminton: ['新手初学', '休闲打球'],
      coffee: ['家用手冲', '日常意式'],
      running: ['日常慢跑', '新手初学']
    };
    const getProductScenarios = (p) => {
      if (Array.isArray(p.scenarios) && p.scenarios.length > 0) return p.scenarios;
      if (p.id === 'lens-z-18-140' || p.id === 'lens-e-18-135') return ['户外远景', '旅行轻装'];
      if (p.id === 'cof-espresso') return ['日常意式'];
      if (p.id === 'cof-v60' || p.id === 'cof-kettle' || p.id === 'cof-bean-yirga') return ['家用手冲'];
      return DERIVED_SCENARIOS[p.hobbyId] || ['日常入门'];
    };

    const scopeForFacets = activeProducts.filter((p) => {
      if (cf.hobby !== 'all' && p.hobbyId !== cf.hobby) return false;
      if (cf.category !== 'all' && p.gearCategory !== cf.category) return false;
      return true;
    });
    const availableBrands = [...new Set(scopeForFacets.map((p) => p.brand).filter(Boolean))];
    const availableScenarios = [...new Set(scopeForFacets.flatMap((p) => getProductScenarios(p)).filter(Boolean))];
    if (cf.brand !== 'all' && !availableBrands.includes(cf.brand)) cf.brand = 'all';
    if (cf.scenario && cf.scenario !== 'all' && cf.scenario !== '全部场景' && !availableScenarios.includes(cf.scenario)) {
      cf.scenario = 'all';
    }

    const parsePriceBounds = () => {
      const minVal = cf.minPrice !== '' && cf.minPrice != null && !Number.isNaN(Number(cf.minPrice)) ? Math.max(0, Number(cf.minPrice)) : null;
      let maxVal = null;
      if (cf.maxPrice !== 'all' && cf.maxPrice !== '' && cf.maxPrice != null && !Number.isNaN(Number(cf.maxPrice))) {
        maxVal = Math.max(0, Number(cf.maxPrice));
      }
      return { minVal, maxVal, isPriceFiltered: minVal !== null || maxVal !== null };
    };

    const getCatalogMatchResult = () => {
      const { minVal, maxVal, isPriceFiltered } = parsePriceBounds();
      const matchedVariantsByProd = {};
      const baseFiltered = activeProducts.filter((p) => {
        if (cf.hobby !== 'all' && p.hobbyId !== cf.hobby) return false;
        if (cf.category !== 'all' && p.gearCategory !== cf.category) return false;
        if (cf.brand !== 'all' && p.brand !== cf.brand) return false;
        if (cf.scenario && cf.scenario !== 'all' && cf.scenario !== '全部场景') {
          if (!getProductScenarios(p).includes(cf.scenario)) return false;
        }
        if (isPriceFiltered) {
          // Per-variant official budget price filter (launch priority, regular fallback; channel-only NEVER matches; NEVER auto-selects!)
          const hits = (p.variants || []).map((ver) => ({ variant: ver, qInfo: evaluateVariantQuotes(p, ver) }))
            .filter(({ qInfo }) => {
              if (!qInfo.hasBudgetPrice) return false;
              const bp = qInfo.budgetPrice;
              if (minVal !== null && bp < minVal) return false;
              if (maxVal !== null && bp > maxVal) return false;
              return true;
            });
          if (hits.length === 0) return false;
          matchedVariantsByProd[p.id] = { isPriceFiltered: true, matchedVariants: hits };
        }
        return true;
      });
      const q = (cf.q || '').trim();
      const matched = matchProductsByQuery(baseFiltered, q);
      return {
        q,
        isModelQuery: matched.isModelQuery,
        isPriceFiltered,
        matchedVariantsByProd,
        exact: applyCatalogSort(matched.exact),
        related: applyCatalogSort(matched.related)
      };
    };

    const renderCatalogCardWithNl = (p, matchInfo) => {
      const card = renderProductCard(p, matchInfo);
      if (cf.nlLightPref && p.weightGrams) {
        return card.replace('<div class="card-actions', `<div class="panel-tint" style="padding:7px 10px;font-size:12px"><strong>轻便依据：</strong>空拍静态重 ${p.weightGrams}g${p.weightGrams <= 280 ? '（偏轻便，周末休闲挥拍负担更小）' : '（常规主力重量，未设克数硬门槛故保留供对照）'}</div><div class="card-actions`);
      }
      return card;
    };

    const renderCatalogCardsHtml = (res) => {
      let html = '';
      if (res.exact.length === 0) {
        html = `
          <div class="empty-box" style="grid-column:1/-1" data-exact-hits="0">
            <h3>${res.isModelQuery ? `精确命中 0 款：未找到与完整型号「${esc(res.q)}」匹配的标准商品` : '当前筛选条件下未找到匹配的标准商品'}</h3>
            <p class="muted">${res.isModelQuery ? '完整型号仅以标准型号或已确认别名精确匹配；渠道备注与相似型号不冒充精确命中。' : '价格筛选仅按各规格官网预算单价判定（发行价优先、常规售价兜底）；渠道静态价与无官网价规格不参与命中。'}</p>
            <button type="button" class="btn btn-outline btn-sm" id="resetCatBtn">清空全部筛选</button>
          </div>`;
      } else {
        html = res.exact.map((p) => renderCatalogCardWithNl(p, res.matchedVariantsByProd[p.id] || null)).join('');
      }
      if (res.related.length > 0) {
        html += `
          <div class="related-models-block" style="grid-column:1/-1" data-related-models="catalog">
            <div class="related-models-head">
              <strong>相关型号（不计入精确命中数 · ${res.related.length} 款相似参考）</strong>
              <span class="muted">仅展示同系列或近似型号供参考，不替代完整型号精确命中</span>
            </div>
            <div class="card-grid">${res.related.map((p) => renderCatalogCardWithNl(p, res.matchedVariantsByProd[p.id] || null)).join('')}</div>
          </div>`;
      }
      return html;
    };

    const catalogRes = getCatalogMatchResult();
    const sorted = catalogRes.exact;

    main.innerHTML = `
      <div class="section-head" style="margin-top:8px">
        <div>
          <span class="en">UNIFIED STANDARD PRODUCT CATALOG · STATIC OFFICIAL PRICING</span>
          <h2>装备库（统一标准商品 · 无评分 · 官网静态参考价）</h2>
        </div>
        <div class="row">
          <a class="btn btn-lime btn-sm" href="#compare">前往同类对比 (${state.compareGearIds.length}) →</a>
        </div>
      </div>

      <!-- Natural Language Filter (PRD 4.1 & Scenario 18) -->
      <section class="panel stack" style="margin-bottom:16px">
        <div class="between">
          <div>
            <span class="en">NATURAL LANGUAGE &amp; SCENARIO FILTER (SCENARIO 18)</span>
            <h3 style="font-size:18px">用大白话说出需求，或按品类与官网预算单价筛选</h3>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="presetNlTennisBtn">示范：预算 1000 元，周末和朋友打球，想找把轻便的网球拍</button>
        </div>
        <form id="nlCatalogForm" class="row">
          <input type="text" id="nlCatalogInput" value="${esc(cf.nlQuery || '')}" placeholder="例如：预算 1000 元，周末和朋友打球，想找把轻便的网球拍（AI 转为可修改条件，不擅自设定克数门槛）" style="flex:1;min-width:260px;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:#fff">
          <button type="submit" class="btn btn-dark btn-sm">AI 解析为可修改条件</button>
        </form>

        ${cf.nlLightPref ? `
          <div class="panel-tint" aria-live="polite">
            <div class="between">
              <div>
                <strong>AI 已解析可修改条件：</strong>
                类别 = <strong>${esc(cf.category === 'all' ? '不限' : cf.category)}</strong> ·
                预算 = <strong>${cf.maxPrice === 'all' ? '不限（已清除预算，保留其余条件）' : `≤ ¥${cf.maxPrice}`}</strong> ·
                场景 = <strong>${esc(cf.scenario === 'all' ? '不限' : cf.scenario)}</strong> ·
                轻便偏好 = <strong>优先展示较轻候选并解释重量差异（因未指定克数上限，不擅自排除 300g 等候选！）</strong>
              </div>
              <div class="row">
                ${cf.maxPrice !== 'all' ? `<button type="button" class="btn btn-outline btn-sm" id="clearBudgetKeepRestBtn">清除预算（保留类别、场景与轻便解释）</button>` : ''}
                <button type="button" class="btn btn-ghost btn-sm" id="clearNlPrefBtn">退出自然语言条件</button>
              </div>
            </div>
          </div>` : ''}

        <div class="muted" style="font-size:12.5px">说明：特性与专业参数仅用于详情解读与对比，不设独立筛选项；价格筛选逐规格按<strong>官网预算单价</strong>（发行价优先、常规售价兜底）命中且绝不自动代选规格，渠道静态区间仅在商品详情页展示。</div>
      </section>

      <!-- Level 1: Scalable Single-Row Category Bar + Grouped Popover -->
      ${renderScalableCategoryBar({
        barId: 'catalogCatBar',
        allLabel: '全部品类',
        allCount: activeProducts.length,
        items: publishedGearHobbies,
        activeId: cf.hobby,
        attrName: 'data-cat-hobby',
        moreLabel: '全部品类',
        includeUncategorized: false
      })}

      <!-- Level 2: Sub-category Chips (when hobby selected) + Inline Search, Brand, Scenario, Official Price Filter & Sort -->
      <div class="hobby-gear-toolbar">
        <div class="chip-row" role="group" aria-label="按装备子类型筛选">
          ${cf.hobby !== 'all' && subCats.length > 1 ? `
            <button type="button" class="chip ${cf.category === 'all' ? 'active' : ''}" data-cat-sub="all" aria-pressed="${cf.category === 'all'}">全部装备 (${hobbyProducts.length})</button>
            ${subCats.map((sc) => {
              const cnt = hobbyProducts.filter((p) => p.gearCategory === sc).length;
              return `<button type="button" class="chip ${cf.category === sc ? 'active' : ''}" data-cat-sub="${esc(sc)}" aria-pressed="${cf.category === sc}">${esc(sc)} (${cnt})</button>`;
            }).join('')}
          ` : `<span class="muted" style="font-size:13px">当前精确展示 <strong id="catalogCountNum">${sorted.length}</strong> 件标准商品</span>`}
        </div>
        <div class="hobby-gear-controls">
          <input class="form-control" type="search" id="catInlineQuery" value="${esc(cf.q || '')}" placeholder="搜索品牌或完整型号（如 Z30 / CHA-9500）" aria-label="搜索品牌或完整型号">
          <select class="form-select" aria-label="按品牌筛选" id="catBrandSelect">
            <option value="all" ${cf.brand === 'all' ? 'selected' : ''}>全部品牌</option>
            ${availableBrands.map((b) => `<option value="${esc(b)}" ${cf.brand === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
          </select>
          <select class="form-select" aria-label="按用途场景筛选" id="catScenarioSelect">
            <option value="all" ${!cf.scenario || cf.scenario === 'all' || cf.scenario === '全部场景' ? 'selected' : ''}>全部场景</option>
            ${availableScenarios.map((sc) => `<option value="${esc(sc)}" ${cf.scenario === sc ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
          </select>
          <div class="price-filter-pair" aria-label="官网预算单价区间筛选">
            <input class="form-control price-bound-inp" type="number" min="0" id="catMinPriceInput" value="${esc(cf.minPrice ?? '')}" placeholder="最低 ¥" aria-label="官网参考价最低">
            <span class="muted">–</span>
            <select class="form-select" aria-label="预算上限筛选（逐规格官网价）" id="catBudgetSelect">
              <option value="all" ${cf.maxPrice === 'all' ? 'selected' : ''}>不限上限</option>
              <option value="500" ${String(cf.maxPrice) === '500' ? 'selected' : ''}>≤ ¥500</option>
              <option value="1000" ${String(cf.maxPrice) === '1000' ? 'selected' : ''}>≤ ¥1,000</option>
              <option value="2200" ${String(cf.maxPrice) === '2200' ? 'selected' : ''}>≤ ¥2,200</option>
              <option value="2500" ${String(cf.maxPrice) === '2500' ? 'selected' : ''}>≤ ¥2,500</option>
              <option value="5000" ${String(cf.maxPrice) === '5000' ? 'selected' : ''}>≤ ¥5,000</option>
            </select>
          </div>
          <select class="form-select" aria-label="排序" id="catInlineSort">
            <option value="default" ${cf.sort === 'default' ? 'selected' : ''}>精选排序</option>
            <option value="low" ${cf.sort === 'low' ? 'selected' : ''}>官网价从低到高</option>
            <option value="high" ${cf.sort === 'high' ? 'selected' : ''}>官网价从高到低</option>
          </select>
        </div>
      </div>

      <div class="card-grid" id="catalogGearGrid" data-exact-count="${sorted.length}">
        ${renderCatalogCardsHtml(catalogRes)}
      </div>
    `;

    const rerenderCatalogGrid = () => {
      const grid = document.getElementById('catalogGearGrid');
      if (!grid) return;
      const res = getCatalogMatchResult();
      grid.dataset.exactCount = String(res.exact.length);
      grid.innerHTML = renderCatalogCardsHtml(res);
      const numEl = document.getElementById('catalogCountNum');
      if (numEl) numEl.textContent = String(res.exact.length);
      const rBtn = document.getElementById('resetCatBtn');
      if (rBtn) rBtn.addEventListener('click', () => {
        state.catalogFilter = { hobby: 'all', category: 'all', brand: 'all', minPrice: '', maxPrice: 'all', scenario: 'all', q: '', sort: 'default', nlQuery: '', nlLightPref: false };
        saveState();
        renderCatalog(main);
      });
      bindCommonButtons(grid);
    };

    const applyNl = (text) => {
      if (state.role === 'guest') {
        openLoginPrompt('使用 AI 自然语言筛选（游客可继续使用下方品类与搜索筛选）');
        return;
      }
      state.catalogFilter.nlQuery = text;
      if (text.includes('网球拍')) {
        state.catalogFilter.category = '网球拍';
        state.catalogFilter.hobby = 'all';
      } else if (text.includes('磨豆机')) {
        state.catalogFilter.category = '咖啡磨豆机';
      } else if (text.includes('镜头')) {
        state.catalogFilter.category = '微单镜头';
      }
      const m = text.match(/(\d{3,5})/);
      if (m) state.catalogFilter.maxPrice = m[1];
      if (text.includes('朋友') || text.includes('休闲')) state.catalogFilter.scenario = '休闲打球';
      if (text.includes('轻便') || text.includes('轻')) state.catalogFilter.nlLightPref = true;
      saveState();
      renderCatalog(main);
    };

    document.getElementById('nlCatalogForm').addEventListener('submit', (e) => {
      e.preventDefault();
      applyNl(document.getElementById('nlCatalogInput').value.trim());
    });
    document.getElementById('presetNlTennisBtn').addEventListener('click', () => {
      applyNl('预算 1000 元，周末和朋友打球，想找把轻便的网球拍');
    });

    const clearBudgetBtn = document.getElementById('clearBudgetKeepRestBtn');
    if (clearBudgetBtn) clearBudgetBtn.addEventListener('click', () => {
      state.catalogFilter.maxPrice = 'all';
      saveState();
      showToast('已清除预算限制，保留类别、场景与轻便偏好（未设重量硬门槛，300g 款也一并供对照）');
      renderCatalog(main);
    });
    const clearNlBtn = document.getElementById('clearNlPrefBtn');
    if (clearNlBtn) clearNlBtn.addEventListener('click', () => {
      state.catalogFilter.nlLightPref = false;
      state.catalogFilter.nlQuery = '';
      saveState();
      renderCatalog(main);
    });
    bindScalableCategoryBar(main, {
      barId: 'catalogCatBar',
      attrName: 'data-cat-hobby',
      onSelect: (hid) => {
        state.catalogFilter.hobby = hid;
        state.catalogFilter.category = 'all'; // Reset 2nd-level sub-category on hobby switch
        saveState();
        renderCatalog(main);
      }
    });
    main.querySelectorAll('[data-cat-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.catalogFilter.category = btn.dataset.catSub;
        saveState();
        renderCatalog(main);
      });
    });
    const catQuery = document.getElementById('catInlineQuery');
    if (catQuery) catQuery.addEventListener('input', (e) => {
      state.catalogFilter.q = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const catBrand = document.getElementById('catBrandSelect');
    if (catBrand) catBrand.addEventListener('change', (e) => {
      state.catalogFilter.brand = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const catScenario = document.getElementById('catScenarioSelect');
    if (catScenario) catScenario.addEventListener('change', (e) => {
      state.catalogFilter.scenario = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const catMinPrice = document.getElementById('catMinPriceInput');
    if (catMinPrice) catMinPrice.addEventListener('input', (e) => {
      state.catalogFilter.minPrice = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const catBudget = document.getElementById('catBudgetSelect');
    if (catBudget) catBudget.addEventListener('change', (e) => {
      state.catalogFilter.maxPrice = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const catSort = document.getElementById('catInlineSort');
    if (catSort) catSort.addEventListener('change', (e) => {
      state.catalogFilter.sort = e.target.value;
      saveState();
      rerenderCatalogGrid();
    });
    const resetBtn = document.getElementById('resetCatBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      state.catalogFilter = { hobby: 'all', category: 'all', brand: 'all', minPrice: '', maxPrice: 'all', scenario: 'all', q: '', sort: 'default', nlQuery: '', nlLightPref: false };
      saveState();
      renderCatalog(main);
    });
    bindCommonButtons(main);
  }

  function renderProduct(main, id) {
    const p = getProduct(id);
    if (!p) {
      main.innerHTML = `<div class="empty-box"><h3>未找到该标准商品</h3><a class="btn btn-dark btn-sm" href="#catalog">返回装备库</a></div>`;
      return;
    }

    const v = getVariant(p);
    const qInfo = evaluateVariantQuotes(p, v);
    const inCmp = state.compareGearIds.includes(p.id);
    const isOwned = isSpecOwned(p.id, v.id);
    const isSaved = state.userProfile.savedGearIds.includes(p.id);
    const relatedPosts = state.posts.filter((post) => isPostPublic(post) && (post.linkedGearIds || []).includes(p.id));
    const off = qInfo.official;

    // Build history bars for selected variant (strictly filtered by channel history-retention & non-revoked permissions)
    const canRetainChHistory = (chKey) => {
      const ch = state.channels && state.channels[chKey];
      if (!ch) return false;
      const st = ch.status || 'active';
      if (st === 'revoked' || st === 'unauthorized' || st === 'display_only') return false;
      if (ch.allowCompare === false || ch.retainHistory === false) return false;
      return true;
    };
    const allowJdHist = canRetainChHistory('jd');
    const allowTmallHist = canRetainChHistory('tmall');
    const rawHist = v.history || [];
    const hist = rawHist
      .map((h) => ({
        date: h.date,
        jd: allowJdHist && typeof h.jd === 'number' ? h.jd : undefined,
        tmall: allowTmallHist && typeof h.tmall === 'number' ? h.tmall : undefined
      }))
      .filter((h) => typeof h.jd === 'number' || typeof h.tmall === 'number');
    let historyHtml = rawHist.length > 0
      ? '<p class="muted" data-history-restricted="true">暂无可展示的历史采样。</p>'
      : '<p class="muted">当前规格版本暂无可留存历史采样点（AI 不补造采样点）。</p>';
    if (hist.length > 0) {
      const vals = hist.flatMap((h) => [h.jd, h.tmall].filter((x) => typeof x === 'number'));
      const maxVal = Math.max(...vals, 1);
      const minVal = Math.min(...vals);
      historyHtml = `
        <div class="muted">当前版本获准留存静态采样参考：<strong>¥${minVal.toLocaleString()} – ¥${maxVal.toLocaleString()}</strong>（非实时，仅展示获准留存渠道采样点，缺失日留空不补造）</div>
        <div class="history-bars">
          ${hist.map((h) => `
            <div class="hbar-col">
              <div class="hbar-group">
                ${typeof h.jd === 'number' ? `<div class="hbar" style="height:${Math.max(16, Math.round(h.jd / maxVal * 54))}px" title="京东 ¥${h.jd}"></div>` : ''}
                ${typeof h.tmall === 'number' ? `<div class="hbar tmall" style="height:${Math.max(16, Math.round(h.tmall / maxVal * 54))}px" title="天猫 ¥${h.tmall}"></div>` : ''}
              </div>
              <span>${esc(h.date)}</span>
              <span class="muted" style="font-size:11px">${typeof h.jd === 'number' ? `京¥${h.jd}` : ''}${typeof h.jd === 'number' && typeof h.tmall === 'number' ? '/' : ''}${typeof h.tmall === 'number' ? `猫¥${h.tmall}` : ''}</span>
            </div>
          `).join('')}
        </div>`;
    }

    const getProductGallery = (prod) => {
      if (Array.isArray(prod.gallery) && prod.gallery.length) return prod.gallery;
      const isShoe = (prod.gearCategory || '').includes('鞋');
      const sceneMap = {
        badminton: isShoe ? { src: 'assets/shoe3.jpg', label: '细节实拍', cover: true } : { src: 'assets/ball.jpg', label: '球场实景', cover: true },
        tennis: { src: 'assets/ball.jpg', label: '球场实景', cover: true },
        photography: { src: 'assets/camera.jpg', label: '实拍参考', cover: true },
        coffee: { src: 'assets/coffee.jpg', label: '冲煮场景', cover: true },
        running: { src: 'assets/shoe3.jpg', label: '细节实拍', cover: true },
        cycling: { src: 'assets/ride.jpg', label: '骑行实景', cover: true }
      };
      const extraScene = sceneMap[prod.hobbyId];
      const slides = [
        { src: prod.image, label: '商品展示图', style: '', cover: false },
        { src: prod.image, label: '局部细节图', style: 'transform:scale(1.62);transform-origin:50% 34%;', cover: false },
        { src: prod.image, label: '结构与材质', style: 'transform:scale(1.68);transform-origin:56% 72%;', cover: false }
      ];
      if (extraScene && extraScene.src !== prod.image) {
        slides.push({ src: extraScene.src, label: extraScene.label, style: '', cover: !!extraScene.cover });
      } else {
        slides.push({ src: prod.image, label: '侧面细节图', style: 'transform:scale(1.48);transform-origin:28% 52%;', cover: false });
      }
      return slides;
    };
    const gallery = getProductGallery(p);
    const activeSlide = gallery[0];

    const renderOfficialSlotHtml = (title, slot, isPrimaryActive) => {
      if (slot.status === 'disputed') {
        return `
          <div class="official-slot is-disputed" data-official-slot="${title}">
            <div class="official-slot-head">
              <span class="official-slot-title">${title}</span>
              <span class="badge badge-warn">待核验 · 争议隐藏</span>
            </div>
            <div class="official-slot-val is-muted">数值已隐藏（待核验）</div>
            <div class="official-slot-meta">${esc(slot.disputeNote || '存在同版本同条件分歧，已隐藏并交管理员复核')}</div>
          </div>`;
      }
      if (slot.status === 'revoked') {
        return `
          <div class="official-slot is-unavailable" data-official-slot="${title}">
            <div class="official-slot-head">
              <span class="official-slot-title">${title}</span>
              <span class="badge badge-danger">已撤权停用</span>
            </div>
            <div class="official-slot-val is-muted">已停用清理</div>
            <div class="official-slot-meta">授权已撤回，已清理原值与派生金额</div>
          </div>`;
      }
      if (!slot.present || slot.amount == null || !slot.usable) {
        return `
          <div class="official-slot is-unavailable" data-official-slot="${title}">
            <div class="official-slot-head">
              <span class="official-slot-title">${title}</span>
              <span class="badge">暂无记录</span>
            </div>
            <div class="official-slot-val is-muted">暂无</div>
            <div class="official-slot-meta">${off.versionDisputed ? '版本归属待核验，暂不使用' : '首次收录未查得明确对应版本的公开官网价（不倒推）'}</div>
          </div>`;
      }
      return `
        <div class="official-slot ${isPrimaryActive ? 'is-active' : ''}" data-official-slot="${title}">
          <div class="official-slot-head">
            <span class="official-slot-title">${title}</span>
            ${isPrimaryActive ? '<span class="badge badge-lime">当前预算依据</span>' : '<span class="badge">参考分列</span>'}
          </div>
          <div class="official-slot-val">¥${slot.amount.toLocaleString()}</div>
          <div class="official-slot-meta">
            <span>来源：${esc(slot.source)}</span>
            <span>日期：${esc(slot.date)}${slot.collectedDate && slot.collectedDate !== slot.date ? ` · 采集 ${esc(slot.collectedDate)}` : ''}</span>
          </div>
        </div>`;
    };

    const schemaList = (DATA.categorySchemas && DATA.categorySchemas[p.gearCategory]) || [];
    const schemaMap = Object.fromEntries(schemaList.map((s) => [s.key, s]));
    const detailSpecs = specsFor(p, v);
    const exclusiveSpecs = v.variantExclusiveSpecs || {};
    const allExclusiveKeys = Object.keys(exclusiveSpecs);
    const prodConditions = p.specConditions || {};

    main.innerHTML = `
      <div class="crumb">
        <div><a href="#catalog">← 返回装备库</a> &nbsp;/&nbsp; <a href="#hobby/${p.hobbyId}">${esc(state.hobbies.find((h) => h.id === p.hobbyId)?.name || '')}</a> &nbsp;/&nbsp; ${esc(p.brand)} ${esc(p.model)}</div>
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" data-correct-type="gear" data-correct-id="${p.id}" data-correct-name="${esc(p.name)}">反馈资料问题 / 纠错</button>
        </div>
      </div>

      <section class="split-2">
        <div class="panel prod-gallery-panel" id="prodGallery">
          <div class="prod-stage">
            <img id="prodStageImg" src="${esc(activeSlide.src)}" alt="${esc(p.name)} - ${esc(activeSlide.label)}" class="${activeSlide.cover ? 'is-cover' : ''}" style="${activeSlide.style}">
            <span class="prod-stage-badge" id="prodStageBadge">${esc(activeSlide.label)}</span>
            <span class="prod-stage-count" id="prodStageCount">1 / ${gallery.length}</span>
            <button type="button" class="prod-stage-nav prev" id="prodPrevBtn" aria-label="上一张图">‹</button>
            <button type="button" class="prod-stage-nav next" id="prodNextBtn" aria-label="下一张图">›</button>
          </div>
          <div class="prod-thumbs" role="group" aria-label="商品展示图与细节图">
            ${gallery.map((g, idx) => `
              <button type="button" class="prod-thumb ${idx === 0 ? 'active' : ''}" data-gallery-idx="${idx}" aria-pressed="${idx === 0}">
                <span class="prod-thumb-img">
                  <img src="${esc(g.src)}" alt="${esc(p.name)} ${esc(g.label)}" class="${g.cover ? 'is-cover' : ''}" style="${g.style}">
                </span>
                <span class="prod-thumb-label">${esc(g.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="panel stack">
          <div class="row">
            <span class="badge badge-dark">标准商品</span>
            <span class="badge">${esc(p.gearCategory)}</span>
            <span class="badge">${esc(p.demandLevel)}</span>
          </div>
          <h1 style="font-size:clamp(23px,2.3vw,32px)">${esc(p.name)}</h1>
          <p class="muted">${esc(p.summary)}</p>

          <!-- Step 1: Variant Switcher -->
          <div style="border-top:1px solid var(--line);padding-top:12px">
            <span class="en">STEP 1 · SELECT VARIANT (VERSION / SPEC / KIT)</span>
            <div class="chip-row" style="margin-top:6px" role="group" aria-label="选择规格版本">
              ${p.variants.map((ver) => `
                <button type="button" class="chip ${ver.id === v.id ? 'active' : ''}" data-select-variant="${ver.id}" aria-pressed="${ver.id === v.id}">
                  ${esc(ver.label)}
                </button>
              `).join('')}
            </div>
            <p class="muted" style="margin-top:6px"><strong>当前版本适用范围：</strong>${esc(v.scopeNote || v.specDelta || p.demandLevel || '')}</p>
          </div>

          <!-- Two-Zone Static Pricing Card: Zone 1 Official Dual Pricing + Zone 2 Channel Static Reference Range -->
          <div class="pricing-zones" data-pricing-variant="${esc(v.id)}">
            <!-- Zone 1: Official Static Reference Price -->
            <div class="pricing-zone is-official" data-official-price-zone="true" ${off.hasOfficialPrice ? `data-official-budget-price="${off.budgetPrice}"` : `data-official-price-status="${esc(off.basis)}"`}>
              <div class="pricing-zone-head">
                <div class="row" style="gap:6px">
                  <span class="zone-title">官网静态参考价</span>
                  <span class="badge badge-dark">方案预算依据</span>
                  <span class="badge">非实时</span>
                </div>
                <span class="muted" style="font-size:11.5px">人民币 (¥) · 不导购 / 不收佣</span>
              </div>
              <div class="official-dual-grid">
                ${renderOfficialSlotHtml('官网发行价', off.launch, off.basis === 'launch')}
                ${renderOfficialSlotHtml('官网常规售价', off.regular, off.basis.startsWith('regular_fallback'))}
              </div>
              <div class="official-basis-bar ${off.isFallbackDispute ? 'is-fallback' : !off.hasOfficialPrice ? 'is-missing' : ''}" data-official-basis="${esc(off.basis)}">
                ${off.hasOfficialPrice
                  ? `<strong>当前预算取价：¥${off.budgetPrice.toLocaleString()}</strong> · ${esc(off.basisLabel)}`
                  : `<strong>预算取价未知：</strong>${esc(off.missingReason)}`}
              </div>
            </div>

            <!-- Zone 2: Channel Static Reference Range (Strictly separated, non-realtime, never used for budget or list price filter) -->
            <div class="pricing-zone is-channel" data-channel-price-zone="true">
              <div class="pricing-zone-head">
                <div class="row" style="gap:6px">
                  <span class="zone-title">渠道静态参考区间</span>
                  <span class="badge badge-warn">非实时</span>
                  <span class="badge">仅商品页对照 · 不参与预算与筛选</span>
                </div>
              </div>
              <div class="channel-range-summary" ${qInfo.hasChannelRange
                ? `data-detail-price-range="${esc(qInfo.channelRangeText)}"`
                : `data-detail-price-status="${qInfo.expiredOnly ? 'expired' : 'missing'}"`}>
                ${qInfo.hasChannelRange ? `
                  <span class="channel-range-num">${esc(qInfo.channelRangeText)}</span>
                  <span class="muted" style="font-size:12px">
                    ${qInfo.comparableCount > 1 && qInfo.minPrice !== qInfo.maxPrice
                      ? `基于 ${qInfo.comparableCount} 条获准展示+比较的同规格常规样本（不含官网价）`
                      : `基于 ${qInfo.comparableCount} 条获准同规格常规样本（单值展示，不含官网价）`}
                  </span>
                ` : `
                  <span class="channel-range-num is-missing">暂无可比渠道价</span>
                  <span class="muted" style="font-size:12px">${esc(qInfo.channelMissingReason)}</span>
                `}
              </div>

              ${qInfo.comparableValid.length > 0 ? `
                <div class="channel-sample-pills" aria-label="已纳入区间的渠道静态样本">
                  ${qInfo.comparableValid.map((entry) => `
                    <span class="channel-range-pill">
                      <span class="ch-name">${esc(entry.channel.name)}</span>
                      <span class="ch-val">¥${entry.quote.price.toLocaleString()}</span>
                      <span class="ch-date">采集 ${esc(String(entry.quote.observedAt || '').slice(0, 10))} · 非实时</span>
                    </span>
                  `).join('')}
                </div>` : ''}

              ${qInfo.samplePriceCount > 0 ? `
                <div class="channel-range-row" style="margin-top:6px">
                  <span class="channel-range-pill is-warn" data-sample-isolated-pill="true">
                    <span class="ch-name">观察样本已隔离</span>
                    <span class="ch-val">${qInfo.samplePriceCount} 条历史/促销/补贴/发布观察 · 不计区间与预算</span>
                  </span>
                </div>` : ''}

              <details class="quote-details-toggle">
                <summary>查看各渠道静态样本明细与来源（${qInfo.entries.length} 条 · 非实时） ▾</summary>
                <div class="quote-list">
                  ${qInfo.entries.length === 0 ? `<p class="muted">${qInfo.samplePriceCount > 0 ? '当前规格暂无获准展示+比较权的渠道常规样本；下方单列的观察样本严禁作为预算或比价依据。' : '当前规格暂无已收录渠道样本记录（允许规格版本无在售店铺 SKU）。'}</p>` : qInfo.entries.map((entry) => {
                    if (entry.unavailable) {
                      return `
                        <div class="quote-row expired">
                          <div>
                            <div class="row">
                              <span class="badge badge-danger">[已停用/未授权] ${esc(entry.channel?.name || entry.sku.channel)}</span>
                              <strong>${esc(entry.sku.store)}</strong>
                            </div>
                            <div class="muted" style="margin-top:4px">店铺原始标题：${esc(entry.sku.rawTitle)}</div>
                            <div style="color:var(--danger-ink);font-size:13px;margin-top:4px">${esc(entry.unavailableReason)}</div>
                          </div>
                          <span class="badge badge-danger">不纳入区间与预算</span>
                        </div>`;
                    }
                    const q = entry.quote;
                    if (entry.isExpired && !entry.canRetainHistory) {
                      return `
                        <div class="quote-row expired" data-quote-history-suppressed="true">
                          <div style="flex:1;min-width:220px">
                            <div class="row">
                              <span class="badge badge-warn">[无历史留存权限 · 已隐藏历史样本] ${esc(entry.channel.name)}</span>
                              <strong>${esc(entry.sku.store)}</strong>
                            </div>
                            <div class="muted" style="margin-top:4px">${esc(entry.channel.name)}当前仅获展示权或禁止留存历史，已到期样本不再呈现金额，不纳入渠道区间。</div>
                          </div>
                          <span class="badge badge-warn">不纳入区间与预算</span>
                        </div>`;
                    }
                    const excludedTag = entry.isDisplayOnly
                      ? '<span class="badge badge-warn">[仅展示 · 无比较权 · 不入区间]</span>'
                      : entry.isMember
                        ? '<span class="badge badge-warn">[会员专享 · 排除]</span>'
                        : entry.isPromo
                          ? '<span class="badge badge-warn">[促销/限时/补贴 · 排除]</span>'
                          : '';
                    return `
                      <div class="quote-row ${entry.comparableForChannelRange ? 'lowest' : 'expired'}">
                        <div style="flex:1;min-width:200px">
                          <div class="row">
                            <span class="badge badge-dark">${esc(entry.channel.name)}</span>
                            <strong>${esc(entry.sku.store)}</strong>
                            <span class="badge ${entry.comparableForChannelRange ? 'badge-ok' : 'badge-warn'}">${esc(q.label)}</span>
                            <span class="badge">非实时</span>
                            ${entry.isExpired ? `<span class="badge badge-warn">[来源已到期 · ${esc(String(q.observedAt || '').slice(0, 10))}]</span>` : ''}
                            ${excludedTag}
                          </div>
                          <div class="muted" style="margin-top:4px">原始店铺标题：${esc(entry.sku.rawTitle)}</div>
                          <div class="muted" style="margin-top:3px">
                            条件：${esc(q.condition)} · 采集日期：${esc(String(q.observedAt || '').slice(0, 10))}（静态样本，非实时查价）
                          </div>
                          ${entry.sku.filteredPromoNote ? `<div class="badge badge-warn" style="margin-top:5px;white-space:normal">[非可比样本已排除] ${esc(entry.sku.filteredPromoNote)}</div>` : ''}
                        </div>
                        <div style="text-align:right">
                          <div class="${entry.comparableForChannelRange ? 'cost' : 'cost-expired'}">¥${q.price.toLocaleString()}</div>
                          <div class="muted" style="font-size:11.5px">${entry.comparableForChannelRange ? '已纳入渠道区间' : '不纳入渠道区间'}</div>
                        </div>
                      </div>`;
                  }).join('')}
                  <div class="muted" style="font-size:12px">
                    渠道静态样本不含官网价、会员、限时、用券、补贴或二手价，不参与预算估算与列表价格筛选；查看页面不向外部商城发起实时询价。
                  </div>
                </div>
              </details>
            </div>

            ${qInfo.samplePriceCount > 0 ? `
              <div class="sample-price-panel" data-price-sample-panel="true" data-sample-count="${qInfo.samplePriceCount}">
                <div class="sample-price-head">
                  <span class="badge badge-warn">历史 / 促销 / 补贴 / 发布价观察样本 · 非实时报价 · 严禁作为预算或比价依据</span>
                  <span class="muted" style="font-size:12px">收录观察值：¥${esc(qInfo.sampleObservedRange)}（共 ${qInfo.samplePriceCount} 条）</span>
                </div>
                <p class="muted" style="font-size:12px;margin-top:4px">
                  区间为收录记录极值，可能跨日期、渠道、地区与补贴条件；单点只代表单次记录。库存、保修、发票及公开比价权均未核实；相对时间来自检索索引，非实际核价日期。
                </p>
                <div class="sample-price-list">
                  ${qInfo.samplePrices.map((sp) => `
                    <div class="sample-price-row" data-sample-record="true">
                      <div style="flex:1;min-width:180px">
                        <div class="row" style="gap:6px;flex-wrap:wrap">
                          <span class="badge badge-warn">${esc(sp.nature)}</span>
                          ${sp.needsCheck ? `<span class="badge badge-danger">[待核]</span>` : ''}
                          <strong>${esc(sp.condition)}</strong>
                          <span class="muted" style="font-size:12px">时间线索（相对检索日）：${esc(sp.timeClue)}</span>
                        </div>
                        <div class="muted sample-source-meta">来源标题：${esc(sp.sourceTitle)}</div>
                        <div class="muted sample-source-meta">参考原文：<a href="${esc(sp.url)}" target="_blank" rel="noopener noreferrer">${esc(sp.url)}</a></div>
                      </div>
                      <div style="text-align:right;white-space:nowrap">
                        <div class="cost-expired">¥${Number(sp.amount).toLocaleString()}</div>
                        <div class="muted" style="font-size:11px">样本价 · 不计预算</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="row" style="border-top:1px solid var(--line);padding-top:12px">
            <button type="button" class="btn ${inCmp ? 'btn-lime' : 'btn-dark'}" data-toggle-cmp="${p.id}">
              ${inCmp ? '✓ 已加入同类对比（去查看）' : '+ 加入同类对比'}
            </button>
            <button type="button" class="btn btn-outline" id="addToKitBtn">+ 加入当前整套方案</button>
            ${p.variants.length > 1 ? `<button type="button" class="btn btn-outline" id="addPendingToKitBtn">暂不选规格，加入方案</button>` : ''}
            <button type="button" class="btn btn-outline" id="askAiProdBtn">围绕此装备问 AI</button>
            <button type="button" class="btn btn-outline" id="askForumProdBtn">携带型号去社区提问</button>
            <button type="button" class="btn btn-ghost btn-sm" id="toggleOwnedBtn">${isOwned ? '✓ 已标记为「我已有」' : '标记为我已有'}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="toggleSaveGearBtn">${isSaved ? '已收藏' : '收藏'}</button>
          </div>
        </div>
      </section>

      <!-- Layer 2: Why this judgment? (B Detailed Specs + Version-Exclusive + Key Test Conditions + Disputed Pending Verification) -->
      <section class="split-2" style="margin-top:18px">
        <div class="panel stack">
          <div>
            <span class="en">LAYER 2 · PROFESSIONAL PARAMETERS, CONDITIONS &amp; VERSION-EXCLUSIVE FIELDS</span>
            <h3>所选版本专业参数（按「${esc(p.gearCategory)}」专属结构展示，区分暂无数据 / 不适用 / 待核验）</h3>
          </div>
          ${schemaList.length ? `
            <details class="schema-guide-box">
              <summary>查看「${esc(p.gearCategory)}」专业参数通俗解释与实际影响（${schemaList.length} 项） ▾</summary>
              <div class="schema-guide-list">
                ${schemaList.map((s) => `
                  <div class="schema-guide-item">
                    <strong>${esc(s.key)}</strong>：${esc(s.explain)}
                    ${s.impact ? `<div class="muted" style="font-size:12px">实际影响：${esc(s.impact)}</div>` : ''}
                    ${s.requiredConditions ? `<div class="muted" style="font-size:11.5px">关键测试条件：${esc(s.requiredConditions)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </details>` : ''}
          <div class="matrix-wrap">
            <table class="cmp-table spec-detail-table" style="min-width:0">
              <tbody>
                ${Object.entries(detailSpecs).map(([key, value]) => {
                  const dispute = getSpecDisputeRecord(p.id, v.id, key);
                  const isExclusive = allExclusiveKeys.includes(key);
                  const exMeta = isExclusive ? exclusiveSpecs[key] : null;
                  const condMeta = prodConditions[key] || null;
                  const schemaMeta = schemaMap[key] || null;
                  const arraySrc = Array.isArray(p.specs) && p.specs.find((s) => s.key === key)?.source;
                  const sourceText = exMeta?.source || condMeta?.source || arraySrc || '';
                  if (dispute) {
                    return `
                      <tr class="is-disputed-spec" data-disputed-spec="${esc(key)}">
                        <th style="width:34%">
                          <div>${esc(key)}</div>
                          <span class="badge badge-warn" style="margin-top:4px">待核验</span>
                        </th>
                        <td>
                          <div class="disputed-spec-box">
                            <div class="row" style="gap:6px;align-items:center">
                              <span class="badge badge-warn">待核验 · 争议数值已隐藏</span>
                              <button type="button" class="btn btn-outline btn-sm" data-correct-type="gear" data-correct-id="${p.id}" data-correct-name="${esc(p.name)} · ${esc(key)}">补充依据 / 反馈</button>
                            </div>
                            <div class="muted" style="font-size:12px;margin-top:4px">${esc(dispute.summary)}</div>
                          </div>
                        </td>
                      </tr>`;
                  }
                  const displayVal = value == null || value === '' ? '暂无数据' : value;
                  return `
                    <tr>
                      <th style="width:34%">
                        <div>${esc(key)} ${isExclusive ? '<span class="badge badge-lime" data-exclusive-spec="true">版本专属</span>' : ''}</div>
                        ${schemaMeta?.explain ? `<div class="spec-th-hint">${esc(schemaMeta.explain)}</div>` : ''}
                      </th>
                      <td>
                        <div class="spec-val-main">${esc(displayVal)}</div>
                        ${condMeta ? `<div class="spec-cond-meta" data-spec-condition="true"><strong>测试标准：</strong>${esc(condMeta.standard)} · <strong>关键条件：</strong>${esc(condMeta.condition)}</div>` : ''}
                        ${exMeta?.condition ? `<div class="spec-cond-meta"><strong>适用边界：</strong>${esc(exMeta.condition)}</div>` : ''}
                        ${sourceText ? `<div class="muted" style="font-size:11.5px;margin-top:2px">来源：${esc(sourceText)}</div>` : ''}
                      </td>
                    </tr>`;
                }).join('')}
                <tr><th style="background:#f5f6f1">D 适用人群（具体需求与限制）</th><td>${esc(p.compareTraits?.fitFor || p.compareTraits?.fit || p.demandLevel || '—')}</td></tr>
                <tr><th style="background:#f5f6f1">资料维护方式</th><td>长期静态资料库（人工核对与用户反馈触发复核，不设周期核价与 24h/7d 过期线）</td></tr>
              </tbody>
            </table>
          </div>
          ${(p.officialSources || []).length ? `
            <div class="panel-tint stack" style="font-size:12.5px;gap:4px" data-official-sources="true">
              <strong>型号级官方参考来源（部分字段依据搜索摘要整理，未逐项实测）：</strong>
              ${p.officialSources.map((src) => `<div class="sample-source-meta">• ${esc(src.label)}：<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.url)}</a></div>`).join('')}
            </div>` : ''}
          ${(p.wikiTerms || []).length ? `
            <div class="row">
              <span class="muted">I 相关知识与术语百科：</span>
              ${(p.wikiTerms || []).map((tid) => {
                const t = state.wikiTerms.find((w) => w.id === tid);
                return t ? `<a class="btn btn-outline btn-sm" href="#wiki/${t.id}?back=product/${p.id}">${esc(t.title)} →</a>` : '';
              }).join('')}
            </div>` : ''}
        </div>

        <div class="panel stack">
          <div>
            <span class="en">LAYER 2 &amp; 3 · F PLAYER EXPERIENCE (VERSION-SCOPED) &amp; E PRICE HISTORY</span>
            <h3>质量依据与玩家体验（严格按当前版本隔离，无评分）</h3>
          </div>
          ${v.hasVariantReview === false ? `
            <div class="panel-warn">
              <strong>[当前规格版本暂无独立测评 · 场景17]</strong>
              「${esc(v.label)}」目前暂无独立实测或玩家体验记录。为避免误导，我们<strong>不会把其他版本（如单镜版）的体验结论直接套用到本套装</strong>；你仍可正常查阅本版本的规格参数、静态参考价与搭配建议。
            </div>
          ` : `
            <div class="stack">
              ${(p.evidence || []).length ? (p.evidence || []).map((ev) => `
                <div style="border:1px solid var(--line);border-radius:9px;padding:11px 13px;background:#fafbf8">
                  <div class="between">
                    <span class="badge ${ev.sourceType.includes('缺失') ? 'badge-warn' : ev.sourceType.includes('实测') ? 'badge-ok' : ''}">${esc(ev.sourceType)}</span>
                    <span class="muted">${esc(ev.date)}</span>
                  </div>
                  <div style="font-weight:650;margin-top:5px">${esc(ev.label)}</div>
                  <div class="muted" style="margin-top:2px">来源：${esc(ev.detail)}</div>
                </div>
              `).join('') : `<div class="muted" style="font-size:13px">${p.isSimulatedSample ? '模拟样本暂无真实玩家实测，仅用于场景 53-A 套机防重算验证。' : '当前版本暂无额外实测条目，请结合上方优缺点与适用人群判断。'}</div>`}
            </div>
          `}
          <div style="border-top:1px solid var(--line);padding-top:12px">
            <h4 style="margin-bottom:6px">E 当前规格版本静态采样记录（获准留存渠道 · 非实时）</h4>
            ${historyHtml}
          </div>
        </div>
      </section>

      <!-- Layer 3: G Kit Suggestions & H Similar Alternatives -->
      <section class="panel stack" style="margin-top:18px">
        <span class="en">LAYER 3 · DOES IT FIT MY KIT? (G PAIRING + H SIMILAR CANDIDATES)</span>
        <div class="split-2">
          <div>
            <h4>G 搭配建议与兼容性</h4>
            <p class="muted" style="margin-top:6px">${esc(p.compareTraits?.compatibility || p.compareTraits?.fit || p.upgradeNote || '按具体规格与接口核对兼容性。')}</p>
            <div class="row" style="margin-top:10px">
              <a class="btn btn-dark btn-sm" href="#kits">放进整套方案检查预算与兼容性 →</a>
            </div>
          </div>
          <div>
            <h4>H 同类装备候选（说明值得比较的差异）</h4>
            <div class="row" style="margin-top:8px">
              ${DATA.products.filter((alt) => alt.gearCategory === p.gearCategory && alt.id !== p.id).slice(0, 3).map((alt) => `
                <a class="btn btn-outline btn-sm" href="#product/${alt.id}">${esc(alt.brand)} ${esc(alt.model)}（${esc(alt.demandLevel)}）↗</a>
              `).join('') || '<span class="muted">暂无同类别其他示范候选</span>'}
            </div>
          </div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <span class="en">LINKED COMMUNITY THREADS</span>
          <h3>关于「${esc(p.model)}」的社区测评与问答</h3>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="askForumProdBtn2">带着此型号提问 →</button>
      </div>
      <div class="post-list">
        ${relatedPosts.length ? relatedPosts.map((post) => renderPostCard(post)).join('') : `<div class="empty-box"><p class="muted">还没有关联此型号的帖子，欢迎成为第一个提问者。</p></div>`}
      </div>
    `;

    let currentGalleryIdx = 0;
    const setGallerySlide = (nextIdx) => {
      currentGalleryIdx = (nextIdx + gallery.length) % gallery.length;
      const item = gallery[currentGalleryIdx];
      const imgEl = document.getElementById('prodStageImg');
      const badgeEl = document.getElementById('prodStageBadge');
      const countEl = document.getElementById('prodStageCount');
      if (imgEl) {
        imgEl.src = item.src;
        imgEl.alt = `${p.name} - ${item.label}`;
        imgEl.className = item.cover ? 'is-cover' : '';
        imgEl.setAttribute('style', item.style || '');
      }
      if (badgeEl) badgeEl.textContent = item.label;
      if (countEl) countEl.textContent = `${currentGalleryIdx + 1} / ${gallery.length}`;
      main.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
        const active = Number(btn.dataset.galleryIdx) === currentGalleryIdx;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };
    main.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
      btn.addEventListener('click', () => setGallerySlide(Number(btn.dataset.galleryIdx)));
    });
    const prevBtn = document.getElementById('prodPrevBtn');
    const nextBtn = document.getElementById('prodNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => setGallerySlide(currentGalleryIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setGallerySlide(currentGalleryIdx + 1));

    main.querySelectorAll('[data-select-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedVariants[p.id] = btn.dataset.selectVariant;
        if (!state.userSelectedVariants) state.userSelectedVariants = {};
        state.userSelectedVariants[p.id] = btn.dataset.selectVariant;
        saveState();
        renderProduct(main, id);
      });
    });

    document.getElementById('addToKitBtn').addEventListener('click', () => {
      if (quantityFor(p.id) >= 5) return showToast('同商品累计最多 5 件');
      const exists = state.activeKit.items.find((it) => it.productId === p.id && !it.pendingSpec && it.variantId === v.id);
      if (!state.activeKit.items.length) state.activeKit.hobbyId = p.hobbyId;
      const availExact = getRemainingExactOwnedCount(p.id, v.id);
      const incomingOwnedQty = availExact > 0 ? 1 : 0;
      const incoming = { qty: 1, owned: incomingOwnedQty === 1, ownedQty: incomingOwnedQty };
      if (exists) {
        if (!KitMath.combine(exists, incoming, p.name + v.label)) return;
        showToast('同规格数量已增加');
      } else {
        state.activeKit.items.push({
          rowId: createKitRowId(),
          productId: p.id,
          variantId: v.id,
          qty: 1,
          owned: incomingOwnedQty === 1,
          ownedQty: incomingOwnedQty,
          note: '从装备详情页加入'
        });
        showToast(`已将「${p.name}」加入当前整套方案`);
      }
      if (state.role === 'guest') state.guestDraftModified = true;
      saveState();
    });

    document.getElementById('addPendingToKitBtn')?.addEventListener('click', () => {
      addPendingSpecToKit(p.id);
    });

    document.getElementById('askAiProdBtn').addEventListener('click', () => {
      openAiWithContext({ type: 'product', id: p.id, variantId: v.id, label: `装备：${p.name}（${v.label}）` });
    });

    const goAskForum = () => {
      if (state.role === 'guest') {
        return openLoginPrompt('发起装备提问', goAskForum);
      }
      state.pendingForumPrefill = {
        hobbyId: p.hobbyId,
        type: '新手求助',
        title: `关于 ${p.brand} ${p.model}（${v.label}）新手选购请教`,
        linkedGearIds: [p.id]
      };
      saveState();
      location.hash = '#community';
    };
    document.getElementById('askForumProdBtn').addEventListener('click', goAskForum);
    document.getElementById('askForumProdBtn2').addEventListener('click', goAskForum);

    if (state.role === 'guest') {
      const login = document.createElement('button');
      login.className = 'btn btn-outline btn-sm';
      login.textContent = '登录管理个人装备库';
      login.onclick = () => openLoginPrompt('管理个人装备库');
      document.getElementById('toggleOwnedBtn').after(login);
    }
    document.getElementById('toggleOwnedBtn').addEventListener('click', () => {
      const acc = currentAccount();
      if (acc) {
        if (!Array.isArray(acc.ownedGearRecords)) acc.ownedGearRecords = [];
        const hasExact = acc.ownedGearRecords.some((r) => r.productId === p.id && r.variantId === v.id);
        if (hasExact) {
          acc.ownedGearRecords = acc.ownedGearRecords.filter((r) => !(r.productId === p.id && r.variantId === v.id));
        } else {
          upsertPurchaseRecord({
            productId: p.id,
            variantId: v.id,
            actualPaidPrice: null,
            entrySource: 'product_detail'
          });
        }
        acc.ownedGearIds = [...new Set(acc.ownedGearRecords.map((r) => r.productId))];
        state.userProfile.ownedGearIds = [...acc.ownedGearIds];
      } else {
        if (!Array.isArray(state.userProfile.ownedSpecKeys)) state.userProfile.ownedSpecKeys = [];
        const specKey = `${p.id}:${v.id}`;
        if (state.userProfile.ownedSpecKeys.includes(specKey)) {
          state.userProfile.ownedSpecKeys = state.userProfile.ownedSpecKeys.filter((x) => x !== specKey);
        } else {
          state.userProfile.ownedSpecKeys.push(specKey);
        }
        state.userProfile.ownedGearIds = [...new Set(state.userProfile.ownedSpecKeys.map((k) => k.split(':')[0]))];
      }
      saveState();
      renderProduct(main, id);
      const nowOwned = isSpecOwned(p.id, v.id);
      showToast(state.role === 'guest'
        ? '仅临时试算，登录后可写入个人装备库'
        : nowOwned
          ? '已标记当前规格为我已有（加入同规格方案时将自动沿用）'
          : '已取消当前规格我已有标记');
    });

    document.getElementById('toggleSaveGearBtn').addEventListener('click', () => {
      if (state.role === 'guest') {
        openLoginPrompt('长期收藏心仪装备');
        return;
      }
      const list = state.userProfile.savedGearIds;
      if (list.includes(p.id)) state.userProfile.savedGearIds = list.filter((x) => x !== p.id);
      else list.push(p.id);
      saveState();
      renderProduct(main, id);
    });

    bindCommonButtons(main);
  }

  /* ---------- 5. Comparison (Strictly Same-Category Gear OR Complete Kits) ---------- */

  function quantityFor(id, except = -1) {
    return state.activeKit.items.reduce((n, it, i) => n + (it.productId === id && except !== i ? Number(it.qty) : 0), 0);
  }
  function addPendingSpecToKit(productId) {
    const prod = getProduct(productId);
    if (!prod) return;
    if (quantityFor(prod.id) >= 5) return showToast('同商品累计最多 5 件');
    if (!state.activeKit.items.length) state.activeKit.hobbyId = prod.hobbyId;
    const existingPending = state.activeKit.items.find((it) => it.productId === prod.id && (it.pendingSpec || !it.variantId));
    if (existingPending) {
      existingPending.qty = Math.min(5 - quantityFor(prod.id, state.activeKit.items.indexOf(existingPending)), (Number(existingPending.qty) || 1) + 1);
      showToast(`已将「${prod.name}（待选规格）」需求数量增至 ${existingPending.qty} 件`);
    } else {
      state.activeKit.items.push({
        rowId: createKitRowId(),
        productId: prod.id,
        variantId: null,
        pendingSpec: true,
        qty: 1,
        owned: false,
        ownedQty: 0,
        confirmedOwnedRecordIds: [],
        rejectedOwnedRecordIds: [],
        confirmedBundleUnitIds: [],
        rejectedBundleUnitIds: [],
        note: '暂不选规格加入（不套用筛选命中价）'
      });
      showToast(`已将「${prod.name}」以「待选规格」加入当前方案`);
    }
    if (state.role === 'guest') state.guestDraftModified = true;
    saveState();
  }
  function specsFor(p, explicitVariant) {
    const schema = DATA.categorySchemas[p.gearCategory] || [];
    const v = explicitVariant || getVariant(p);
    const base = Array.isArray(p.specs) ? Object.fromEntries(p.specs.map((s) => [s.key, s.val])) : (p.specs || {});
    const exclusive = v?.variantExclusiveSpecs
      ? Object.fromEntries(Object.entries(v.variantExclusiveSpecs).map(([k, obj]) => [k, obj.val]))
      : {};
    const fields = { ...Object.fromEntries(schema.map((s) => [s.key, null])), ...base, ...(p.commonSpecs || {}), ...(v?.variantSpecs || {}), ...exclusive };
    for (const key of p.inapplicableSpecs || []) fields[key] = '不适用';
    return fields;
  }
  function checkCompareRowComparability(items, specKey) {
    const conds = items.map((p) => {
      const c = p.specConditions && p.specConditions[specKey];
      return c || null;
    });
    const present = conds.filter(Boolean);
    if (present.length < 2) return { comparable: true, reason: '' };
    const standards = [...new Set(present.map((c) => c.standard).filter(Boolean))];
    const details = [...new Set(present.map((c) => c.condition).filter(Boolean))];
    if (standards.length > 1) {
      return {
        comparable: false,
        reason: `测试标准不等价（${standards.join(' vs ')}），仅并列原值与条件，不计算差值、不排名、不判优劣`
      };
    }
    if (details.length > 1) {
      return {
        comparable: false,
        reason: `关键测试条件不匹配（${details.join(' vs ')}），仅并列原值与条件，不计算差值、不排名、不判优劣`
      };
    }
    return { comparable: true, standard: standards[0] || '', condition: details[0] || '' };
  }
  function renderCompare(main) {
    const tab = state.compareTab;
    const allKits = [state.activeKit, ...DATA.communityKits, ...state.savedKits];

    let bodyHtml = '';
    if (tab === 'gear') {
      const items = state.compareGearIds.map(getProduct).filter(Boolean);
      const rowsDef = [
        { key: 'price', q: '官网静态参考价与渠道静态对照（非实时）', fn: (p) => {
          const v = getVariant(p);
          const qi = evaluateVariantQuotes(p, v);
          const off = qi.official;
          const offHtml = off.hasOfficialPrice
            ? `<div><strong>¥${off.budgetPrice.toLocaleString()}</strong> <span class="price-basis-pill ${off.isFallbackDispute ? 'is-fallback' : ''}">${esc(off.shortBasisTag)}</span></div>`
            : `<div><span class="badge badge-warn">暂无官网参考价</span></div>`;
          const chHtml = qi.hasChannelRange
            ? `<div class="muted" style="font-size:12px;margin-top:3px">渠道静态参考：${esc(qi.channelRangeText)}（非实时 · 不入预算）</div>`
            : qi.samplePriceCount > 0
              ? `<div class="muted" style="font-size:12px;margin-top:3px">含 ${qi.samplePriceCount} 条隔离观察样本（不入区间与预算）</div>`
              : `<div class="muted" style="font-size:12px;margin-top:3px">暂无可比渠道价</div>`;
          return offHtml + chHtml;
        }},
        { key: 'weight', q: '差在哪里 · 重量与便携负担', fn: (p) => esc(p.compareTraits?.weight ?? '暂无数据') },
        { key: 'material', q: '差在哪里 · 材料与结构（标称 vs 实测）', fn: (p) => esc(p.compareTraits?.material ?? '暂无数据') },
        { key: 'compatibility', q: '差在哪里 · 兼容性与配套要求', fn: (p) => esc(p.compareTraits?.compatibility ?? '暂无数据') },
        { key: 'fitFor', q: '适合谁 · 具体场景、限制与门槛', fn: (p) => esc(p.compareTraits?.fitFor ?? '暂无数据') },
        { key: 'durability', q: '长期使用如何 · 耐用性与玩家分歧', fn: (p) => esc(p.compareTraits?.durability ?? '暂无数据') },
        { key: 'valueNote', q: '值得多花钱吗 · 取舍与保留判断（无评分）', fn: (p) => esc(p.compareTraits?.valueNote ?? '暂无数据') }
      ];

      // Build union of selected variants' professional parameter fields (including version-exclusive fields!)
      const keys = new Set(items.flatMap((p) => Object.keys(specsFor(p))));
      for (const q of keys) {
        const compCheck = checkCompareRowComparability(items, q);
        const anyExclusive = items.some((p) => Boolean(getVariant(p)?.variantExclusiveSpecs?.[q]));
        const anyDisputed = items.some((p) => Boolean(getSpecDisputeRecord(p.id, getVariant(p)?.id, q)));
        rowsDef.push({
          q,
          compCheck,
          anyExclusive,
          anyDisputed,
          fn: (p) => {
            const v = getVariant(p);
            const dispute = getSpecDisputeRecord(p.id, v?.id, q);
            if (dispute) {
              return `<div class="disputed-spec-cell" data-compare-disputed="${esc(q)}"><span class="badge badge-warn">待核验</span><div class="muted" style="font-size:11.5px;margin-top:3px">争议数值已隐藏，暂停参与比较</div></div>`;
            }
            const exMeta = v?.variantExclusiveSpecs?.[q];
            const value = specsFor(p, v)[q];
            const condMeta = p.specConditions && p.specConditions[q];
            const rawText = p.inapplicableSpecs?.includes(q)
              ? '不适用'
              : (value === '' || value == null)
                ? (anyExclusive ? '未适用 / 不继承' : '暂无数据')
                : value;
            return `
              <div>${esc(rawText)} ${exMeta ? '<span class="badge badge-lime">版本专属</span>' : ''}</div>
              ${condMeta ? `<div class="spec-cond-meta" style="margin-top:3px">标准：${esc(condMeta.standard)} · 条件：${esc(condMeta.condition)}</div>` : ''}
            `;
          }
        });
      }
      const isWeightOnlyPair = items.some((p) => p.id.startsWith('lens-weight-'));

      bodyHtml = `
        <div class="panel stack">
          <div class="between">
              <button class="btn btn-dark btn-sm" id="saveComparison">另存装备对比</button>
              ${(currentAccount()?.comparisons || []).map((c, i) => `<button class="chip" data-load-comparison="${i}">${esc(c.name)}</button>`).join('')}
            <div class="row">
              <span class="muted" style="font-weight:700">快速切换示范组：</span>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="badminton">场景3/81：羽球拍（标准不等价不可直比）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="tennis">场景81/82：网球拍（条件不匹配 &amp; 挥重待核验）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="weight-lenses">场景14：两支仅含重量镜头（300g vs 600g）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="cameras">微单机身（Z30 vs A6400）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="panasonic-bodies">松下机身（S5M2 vs G9M2）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="sony-bodies">索尼全幅（α7 IV vs α7C II）</button>
              <button type="button" class="btn btn-outline btn-sm" data-cmp-preset="sample-lenses">样本镜头对比</button>
            </div>
            <div class="row">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:650;cursor:pointer">
                <input type="checkbox" id="onlyDiffChk" ${state.compareOnlyDiff ? 'checked' : ''}> 只看有差异项
              </label>
              <button type="button" class="btn btn-dark btn-sm" id="aiCompareBtn">让 AI 解释当前对比取舍</button>
            </div>
          </div>

          ${isWeightOnlyPair ? `
            <div class="panel-warn">
              <strong>[证据不足与无评分说明 · 场景14]</strong>
              这两支镜头目前仅录得相同称量条件下的重量（<strong>300g vs 600g</strong>）：重量差 300g 会明显影响徒步背包与长时间持握负担，经常徒步减负者可优先了解 300g 款。
              但若用于<strong>拍鸟/远摄</strong>，目前<strong>缺失焦距范围、最大光圈、光学防抖与对焦速度</strong>资料，因此无法判断哪支更适合拍鸟。本系统不生成总分、分项分数、星级或适配百分比。
            </div>` : ''}

          ${items.length < 2 ? `
            <div class="empty-box">
              <h3>至少选择 2 件同类装备才能并排对比</h3>
              <p class="muted">游客无需登录即可直接查看完整对比结果。请从装备库选择同类别商品，或点击上方示范组。</p>
              <a class="btn btn-dark btn-sm" href="#catalog">去装备库挑选 →</a>
            </div>
          ` : `
            <div class="matrix-wrap" tabindex="0" aria-label="同类装备五维对比表，可横向滚动">
              <table class="cmp-table">
                <thead>
                  <tr>
                    <th style="width:24%">对比判断维度（无评分/无排名）</th>
                    ${items.map((p) => `
                      <th>
                        <div class="between">
                          <a href="#product/${p.id}" style="font-size:15px">${esc(p.name)} ↗</a>
                          <button type="button" class="btn btn-ghost btn-sm" data-rm-cmp="${p.id}" aria-label="移出对比 ${esc(p.name)}">×</button>
                        </div>
                        <div class="muted" style="font-weight:400">${esc(p.gearCategory)} · ${esc(getVariant(p).label)}</div>
                      </th>
                    `).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${rowsDef.map((r) => {
                    const cells = items.map((p) => r.fn(p));
                    const isNonComparable = r.compCheck && !r.compCheck.comparable;
                    const isDiff = !isNonComparable && !r.anyDisputed && new Set(cells).size > 1;
                    if (state.compareOnlyDiff && !isDiff && !isNonComparable && !r.anyDisputed) return '';
                    return `
                      <tr class="${isNonComparable ? 'is-non-comparable' : r.anyDisputed ? 'is-disputed-spec' : isDiff ? 'is-diff' : ''}" ${isNonComparable ? `data-non-comparable="${esc(r.q)}"` : ''}>
                        <td>
                          <strong>${esc(r.q)}</strong>
                          <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">
                            ${r.anyExclusive ? '<span class="badge badge-lime">版本专属参数</span>' : ''}
                            ${isNonComparable
                              ? '<span class="badge badge-warn">不可直接比较</span>'
                              : r.anyDisputed
                                ? '<span class="badge badge-warn">含待核验项 · 暂停比较</span>'
                                : isDiff
                                  ? '<span class="badge badge-lime">[存在差异]</span>'
                                  : '<span class="badge">[一致]</span>'}
                          </div>
                          ${isNonComparable ? `<div class="muted" style="font-size:11.5px;margin-top:4px">${esc(r.compCheck.reason)}</div>` : ''}
                        </td>
                        ${cells.map((c) => `<td>${c}</td>`).join('')}
                      </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>`;
    } else {
      const k1 = getKitById(state.compareKitIds[0]) || DATA.communityKits[0];
      const k2 = getKitById(state.compareKitIds[1]) || state.activeKit;
      const e1 = evaluateKit(k1);
      const e2 = evaluateKit(k2);

      const renderKitPriceCell = (ev) => {
        let html = `<div>整套参考价${ev.hasPartialRefOnly ? '（已知小计）' : ''}：<strong>¥${ev.totalRef.toLocaleString()}</strong></div>`;
        html += `<div>已有沿用价值${ev.hasPartialRefOnly ? '（已知小计）' : ''}：¥${ev.ownedRef.toLocaleString()}</div>`;
        html += `<div>预计新增支出${ev.hasUncertainNewSpend ? '（已知小计）' : ''}：<strong style="color:var(--cost)">${ev.hasUncertainNewSpend && ev.newSpend === 0 ? '预计新增未知' : `¥${ev.newSpend.toLocaleString()}`}</strong></div>`;
        if (ev.hasUncertainNewSpend) {
          html += `<div class="badge badge-warn" style="margin-top:5px">[含待选/待补价项] 仅统计已知小计，不宣称预算足够</div>`;
        } else {
          html += `<div>${KitMath.meter(ev.budget, ev.newSpend, 0).budgetStatus}</div>`;
        }
        html += `<div class="muted" style="font-size:11.5px;margin-top:4px">${KitMath.BUDGET_DISCLAIMER}</div>`;
        return html;
      };

      bodyHtml = `
        <div class="panel stack">
          <div class="between">
            <div class="row">
              <label class="field"><span>方案 A</span>
                <select id="cmpKitA">${allKits.map((k) => `<option value="${k.id}" ${k.id === k1.id ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}</select>
              </label>
              <label class="field"><span>方案 B</span>
                <select id="cmpKitB">${allKits.map((k) => `<option value="${k.id}" ${k.id === k2.id ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}</select>
              </label>
            </div>
            <div class="row">
              <button type="button" class="btn btn-outline btn-sm" id="presetCoffeeKitsBtn">对比：手冲套 vs 意式套</button>
              <button type="button" class="btn btn-outline btn-sm" id="presetPhotoDiffBtn">对比：社区原方案 vs 我的修改版</button>
            </div>
          </div>

          <div class="matrix-wrap" tabindex="0">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th style="width:20%">整套方案对比维度</th>
                  <th>${esc(k1.name)}</th>
                  <th>${esc(k2.name)}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>包含物品与数量</strong></td>
                  <td>${k1.items.map((it) => `<div>• ${esc(getProduct(it.productId)?.name || it.productId)}（${esc(getVariant(getProduct(it.productId), it.variantId)?.label || it.variantId)}） ×${it.qty} 沿用 ${KitMath.reuse(it)} 件 · 需购 ${it.qty - KitMath.reuse(it)} 件</div>`).join('')}</td>
                  <td>${k2.items.map((it) => `<div>• ${esc(getProduct(it.productId)?.name || it.productId)}（${esc(getVariant(getProduct(it.productId), it.variantId)?.label || it.variantId)}） ×${it.qty} 沿用 ${KitMath.reuse(it)} 件 · 需购 ${it.qty - KitMath.reuse(it)} 件</div>`).join('')}</td>
                </tr>
                <tr class="is-diff">
                  <td><strong>价格、沿用与预算判断</strong><br><span class="badge badge-lime">[核心差异]</span></td>
                  <td>${renderKitPriceCell(e1)}</td>
                  <td>${renderKitPriceCell(e2)}</td>
                </tr>
                <tr>
                  <td><strong>兼容性与缺价核查</strong></td>
                  <td>${(() => {
                    const parts = [];
                    if (e1.incompatibleReasons.length) parts.push(...e1.incompatibleReasons.map((x) => `<div class="badge badge-danger" style="margin:2px 0;white-space:normal">[不兼容] ${esc(x)}</div>`));
                    if (e1.unknownCompatReasons.length) parts.push(...e1.unknownCompatReasons.map((x) => `<div class="badge badge-warn" style="margin:2px 0;white-space:normal">[未知] ${esc(x)}</div>`));
                    if (e1.missingPriceItems.length) parts.push(...e1.missingPriceItems.map((m) => `<div class="badge badge-warn" style="margin:2px 0;white-space:normal">[缺价] ${esc(m.name)}：${esc(m.reason)}</div>`));
                    if (!parts.length) return '<span class="badge badge-ok">[已确认兼容] 暂无兼容冲突与缺价</span>';
                    if (!e1.wholeKitUsable) parts.unshift('<div class="badge badge-danger" style="margin:2px 0">不得标整套可用</div>');
                    return parts.join('');
                  })()}</td>
                  <td>${(() => {
                    const parts = [];
                    if (e2.incompatibleReasons.length) parts.push(...e2.incompatibleReasons.map((x) => `<div class="badge badge-danger" style="margin:2px 0;white-space:normal">[不兼容] ${esc(x)}</div>`));
                    if (e2.unknownCompatReasons.length) parts.push(...e2.unknownCompatReasons.map((x) => `<div class="badge badge-warn" style="margin:2px 0;white-space:normal">[未知] ${esc(x)}</div>`));
                    if (e2.missingPriceItems.length) parts.push(...e2.missingPriceItems.map((m) => `<div class="badge badge-warn" style="margin:2px 0;white-space:normal">[缺价] ${esc(m.name)}：${esc(m.reason)}</div>`));
                    if (!parts.length) return '<span class="badge badge-ok">[已确认兼容] 暂无兼容冲突与缺价</span>';
                    if (!e2.wholeKitUsable) parts.unshift('<div class="badge badge-danger" style="margin:2px 0">不得标整套可用</div>');
                    return parts.join('');
                  })()}</td>
                </tr>
                <tr>
                  <td><strong>还缺什么（待补配件）</strong></td>
                  <td>${esc(k1.missingNote || '请核对耗材与附件')}</td>
                  <td>${esc(k2.missingNote || '请核对耗材与附件')}</td>
                </tr>
                <tr>
                  <td><strong>整体使用与携带负担</strong></td>
                  <td>${esc(k1.burdenNote || e1.totalWeightNote.join('；'))}</td>
                  <td>${esc(k2.burdenNote || e2.totalWeightNote.join('；'))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>`;
    }

    main.innerHTML = `
      <div class="section-head" style="margin-top:8px">
        <div>
          <span class="en">MULTI-DIMENSIONAL COMPARISON</span>
          <h2>多维度对比（独立对比限于同类装备与整套方案）</h2>
        </div>
        <div class="chip-row" role="tablist">
          <button type="button" class="chip ${tab === 'gear' ? 'active' : ''}" data-cmp-tab="gear" role="tab" aria-selected="${tab === 'gear'}">同类装备对比 (${state.compareGearIds.length})</button>
          <button type="button" class="chip ${tab === 'kit' ? 'active' : ''}" data-cmp-tab="kit" role="tab" aria-selected="${tab === 'kit'}">整套方案并排对比</button>
        </div>
      </div>
      ${bodyHtml}
    `;

    document.getElementById('saveComparison')?.addEventListener('click', () => {
      const account = currentAccount();
      if (!account) return openLoginPrompt('保存装备对比');
      if (state.compareGearIds.some(id => !getProduct(id))) return showToast('请先移除不可用装备');
      if (state.compareGearIds.length < 2) return showToast('请至少选择两件装备');
      const name = prompt('对比名称','我的装备对比')?.trim();
      if (!name) return;
      (account.comparisons ||= []).push({name, ids:[...state.compareGearIds], versions:Object.fromEntries(state.compareGearIds.map(id => [id,getVariant(getProduct(id)).id]))});
      saveState();
      renderCompare(main);
    });
    main.querySelectorAll('[data-load-comparison]').forEach(b => b.onclick = () => {
      const entry = currentAccount()?.comparisons?.[b.dataset.loadComparison];
      if (!entry) return;
      state.compareGearIds = [...entry.ids];
      Object.assign(state.selectedVariants,entry.versions);
      Object.assign(state.userSelectedVariants,entry.versions);
      saveState();
      renderCompare(main);
    });
    main.querySelectorAll('[data-cmp-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        state.compareTab = b.dataset.cmpTab;
        saveState();
        renderCompare(main);
      });
    });

    if (tab === 'gear') {
      const onlyDiff = document.getElementById('onlyDiffChk');
      if (onlyDiff) onlyDiff.addEventListener('change', () => {
        state.compareOnlyDiff = onlyDiff.checked;
        saveState();
        renderCompare(main);
      });
      main.querySelectorAll('[data-cmp-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          const k = b.dataset.cmpPreset;
          if (k === 'badminton') state.compareGearIds = ['bad-victor-9500', 'bad-yonex-77play'];
          else if (k === 'tennis') state.compareGearIds = ['tennis-pd-2025', 'tennis-lite-275'];
          else if (k === 'weight-lenses') state.compareGearIds = ['lens-weight-300', 'lens-weight-600'];
          else if (k === 'cameras') state.compareGearIds = ['cam-z30', 'cam-a6400'];
          else if (k === 'panasonic-bodies') state.compareGearIds = ['cam-panasonic-s5m2', 'cam-panasonic-g9m2'];
          else if (k === 'sony-bodies') state.compareGearIds = ['cam-sony-a7m4', 'cam-sony-a7cm2'];
          else if (k === 'sample-lenses') state.compareGearIds = ['lens-sony-2470gm2', 'lens-canon-rf50f18', 'lens-nikon-z40f2', 'lens-panasonic-s50'];
          saveState();
          renderCompare(main);
        });
      });
      main.querySelectorAll('[data-rm-cmp]').forEach((b) => {
        b.addEventListener('click', () => {
          state.compareGearIds = state.compareGearIds.filter((x) => x !== b.dataset.rmCmp);
          saveState();
          renderCompare(main);
        });
      });
      const aiBtn = document.getElementById('aiCompareBtn');
      if (aiBtn) aiBtn.addEventListener('click', () => {
        openAiWithContext({
          type: 'compare',
          ids: [...state.compareGearIds],
          label: `对比：${state.compareGearIds.map((i) => getProduct(i)?.model).join(' vs ')}`
        });
      });
    } else {
      document.getElementById('cmpKitA').addEventListener('change', (e) => {
        state.compareKitIds[0] = e.target.value;
        saveState();
        renderCompare(main);
      });
      document.getElementById('cmpKitB').addEventListener('change', (e) => {
        state.compareKitIds[1] = e.target.value;
        saveState();
        renderCompare(main);
      });
      document.getElementById('presetCoffeeKitsBtn').addEventListener('click', () => {
        state.compareKitIds = ['kit-coffee-pourover', 'kit-coffee-espresso'];
        saveState();
        renderCompare(main);
      });
      document.getElementById('presetPhotoDiffBtn').addEventListener('click', () => {
        state.compareKitIds = ['kit-photo-travel', 'user-kit-active'];
        saveState();
        renderCompare(main);
      });
    }
  }

  /* ---------- 6. Kit Builder, Owned Math, Compatibility, Timeout Retry & Safe Share ---------- */

  function sanitizeKitName(name, srcInvalid) {
    if (!srcInvalid) return name;
    return String(name || '').replace(/[\s(（]*复制自[^)）]+[)）]/g, '').trim();
  }

  let kitTitleEditing = false;

  function renderKits(main) {
    // Ensure lightweight multi-kit draft list stays synced with state.activeKit
    if (!Array.isArray(state.kitDrafts) || state.kitDrafts.length === 0) {
      const seed = clone(state.activeKit);
      if (!seed.draftId) seed.draftId = 'draft-main';
      state.activeKit.draftId = seed.draftId;
      state.kitDrafts = [seed];
    } else {
      if (!state.activeKit.draftId) state.activeKit.draftId = state.kitDrafts[0].draftId;
      const curIdx = state.kitDrafts.findIndex((d) => d.draftId === state.activeKit.draftId);
      if (curIdx >= 0) state.kitDrafts[curIdx] = clone(state.activeKit);
      else state.kitDrafts.unshift(clone(state.activeKit));
    }

    const kit = state.activeKit;
    const ev = evaluateKit(kit);
    const orig = kit.sourceKitId ? DATA.communityKits.find((k) => k.id === kit.sourceKitId) : null;
    const origEv = orig ? evaluateKit(orig) : null;
    const origPostId = kit.sourcePostId || orig?.sourcePostId;
    const origPost = origPostId ? state.posts.find((p) => p.id === origPostId) : null;
    const origInvalid = Boolean(origPostId && (!origPost || !isPostPublic(origPost)));

    const inferHobbyId = (k) => {
      if (k.hobbyId) return k.hobbyId;
      const firstProd = k.items && k.items[0] ? getProduct(k.items[0].productId) : null;
      return firstProd ? firstProd.hobbyId : 'badminton';
    };
    const activeHobbyId = inferHobbyId(kit);
    const hobbyNameOf = (hid) => (state.hobbies.find((h) => h.id === hid)?.name || '通用');
    const activeHobbyName = hobbyNameOf(activeHobbyId);
    const displayKitName = sanitizeKitName(kit.name, origInvalid);

    // Unified list of switchable kits (session drafts + saved kits)
    const savedOnly = (state.savedKits || []).filter((sk) => !state.kitDrafts.some((d) => d.draftId === sk.id));
    const totalKitCount = state.kitDrafts.length + savedOnly.length;

    // Budget progress bar computation (only uncertain to-buy items block budget pass; all-owned zero new spend judges normally!)
    const { pct, barClass, budgetStatus } = KitMath.meter(ev.budget, ev.newSpend, ev.uncertainItems.length);

    const fmtItemPrice = (qi, countQty) => {
      if (!qi || !qi.hasBudgetPrice) return '未知（待补官网价）';
      return `¥${(qi.budgetPrice * countQty).toLocaleString()}`;
    };

    const renderTemplateCardHtml = (ck, showHobbyBadge = true) => {
      const cev = evaluateKit(ck);
      const ckPost = ck.sourcePostId ? state.posts.find((p) => p.id === ck.sourcePostId) : null;
      const ckInvalid = Boolean(ck.sourcePostId && (!ckPost || !isPostPublic(ckPost)));
      const isCurrent = kit.sourceKitId === ck.id;
      return `
        <article class="tpl-rich-card">
          <div class="between">
            <div class="row" style="gap:6px">
              ${showHobbyBadge ? `<span class="badge badge-dark">${esc(hobbyNameOf(ck.hobbyId))}</span>` : ''}
              ${ck.level ? `<span class="badge">${esc(ck.level)}</span>` : ''}
              ${isCurrent ? `<span class="badge badge-lime">当前参考中</span>` : ''}
              ${ckInvalid ? `<span class="badge badge-warn">原内容已不可用</span>` : ''}
            </div>
            ${ckInvalid
              ? `<span class="muted" style="font-size:12px">原署名与链接已移除</span>`
              : `<a class="muted" href="#thread/${ck.sourcePostId}" style="font-size:12px" data-close-modal-nav="1">作者：${esc(ck.author)} · 原帖 ↗</a>`}
          </div>
          <div>
            <h4 style="font-size:15.5px;margin-bottom:3px">${esc(sanitizeKitName(ck.name, ckInvalid))}</h4>
            <p class="muted" style="font-size:13px">${ckInvalid ? '原来源文字与署名已移除（P1-05 已确认 B），仍可复制装备组合并自由编辑。' : esc(ck.description || '')}</p>
          </div>
          ${(!ckInvalid && (ck.fitFor || ck.burdenNote)) ? `
            <div class="tpl-highlights">
              ${ck.fitFor ? `<div><strong>适合人群：</strong>${esc(ck.fitFor)}</div>` : ''}
              ${ck.burdenNote ? `<div><strong>搭配与负担提示：</strong>${esc(ck.burdenNote)}</div>` : ''}
            </div>` : ''}
          <div class="tpl-items-preview" aria-label="方案内装备一览">
            ${(ck.items || []).map((it) => {
              const prod = getProduct(it.productId);
              if (!prod) return '';
              const ver = getVariant(prod, it.variantId);
              const qi = evaluateVariantQuotes(prod, ver);
              return `
                <a class="tpl-item-chip" href="#product/${prod.id}" data-close-modal-nav="1" title="查看「${esc(prod.name)}」详情">
                  <img src="${esc(prod.image)}" alt="${esc(prod.name)}">
                  <span>${esc(prod.brand)} ${esc(prod.model)}</span>
                  <span class="tpl-chip-price">${it.owned ? '已有沿用' : (qi.hasBudgetPrice ? `官网 ¥${qi.budgetPrice.toLocaleString()}` : '暂无官网价')}</span>
                </a>`;
            }).join('')}
          </div>
          <div class="tpl-footer">
            <div class="tpl-total">
              整套参考：<strong>¥${cev.totalRef.toLocaleString()}</strong>
              <span class="muted" style="font-size:12px;margin-left:6px">共 ${(ck.items || []).length} 件 · 建议预算 ¥${Number(ck.budgetDefault || cev.totalRef).toLocaleString()}</span>
            </div>
            <button type="button" class="btn btn-dark btn-sm" data-copy-kit="${ck.id}">复制并编辑</button>
          </div>
        </article>`;
    };

    main.innerHTML = `
      <div class="kits-topbar">
        <div class="kits-title-wrap">
          <div class="kits-title-row">
            ${kitTitleEditing ? `
              <span class="badge badge-dark">${esc(activeHobbyName)}</span>
              <input class="kits-title-input" id="kitNameInput" value="${esc(displayKitName)}" aria-label="方案名称">
              <button type="button" class="btn btn-dark btn-sm" id="saveKitTitleBtn">确定</button>
              <button type="button" class="btn btn-ghost btn-sm" id="cancelKitTitleBtn">取消</button>
            ` : `
              <div class="kit-switcher-wrap">
                <button type="button" class="kit-switcher-trigger" id="toggleAllKitsBtn" aria-expanded="false" title="点击切换或管理我的方案">
                  <span class="badge badge-dark">${esc(activeHobbyName)}</span>
                  <h1 class="kits-title-heading">${esc(displayKitName)}</h1>
                  <span class="kit-switcher-caret">${totalKitCount} 套方案 ⌄</span>
                </button>
                <button type="button" class="kits-rename-btn" id="renameKitBtn" title="修改方案名称">✎ 重命名</button>
                <div class="my-kits-popover" id="allKitsPopover" role="region" aria-label="切换或管理我的方案">
                  <div class="mk-pop-head">
                    <strong style="font-size:13.5px">我的方案（${totalKitCount}）</strong>
                    <button type="button" class="btn btn-dark btn-sm" id="newKitBtn">+ 新建方案</button>
                  </div>
                  ${totalKitCount >= 4 ? `<input class="form-control" type="search" id="kitsPopQuery" placeholder="搜索方案名或兴趣..." style="padding:6px 10px;font-size:12.5px">` : ''}
                  <div class="mk-pop-list" id="kitsPopList"></div>
                </div>
              </div>
            `}
          </div>
          <div class="kits-sub">
            <span>像配装机单一样自由组合装备：勾选「我已有」自动抵扣，实时核对预算与兼容性。</span>
          </div>
        </div>
        <div class="kits-actions">
          <button type="button" class="btn btn-outline btn-sm" id="openTplBtn">选用社区模板</button>
          <button type="button" class="btn btn-outline btn-sm" id="aiKitBtn">✦ AI 配一套</button>
          <button type="button" class="btn btn-dark btn-sm" id="openAddBtn">+ 添加装备</button>
        </div>
      </div>

      <div class="kits-grid">
        <!-- Left: My Kit Items Workspace -->
        <section class="kits-list-panel">
          <div class="kits-list-head">
            <h2>我的装备清单 <span class="kit-count-pill">${kit.items.length} 件</span></h2>
            <div class="row" style="gap:6px">
              ${orig ? `<a class="btn btn-ghost btn-sm" href="#compare" id="goKitCompareBtn">并排对比原方案 →</a>` : `<a class="btn btn-ghost btn-sm" href="#compare" id="goKitCompareBtn" style="display:none">并排对比原方案 →</a>`}
              ${kit.items.length ? `<button type="button" class="btn btn-ghost btn-sm" id="clearKitBtn">清空清单</button>` : ''}
            </div>
          </div>

          ${kit.items.length === 0 ? `
            <div class="kits-empty">
              <h3>当前方案还是空的</h3>
              <p class="muted" style="max-width:460px">你可以直接从下面挑一套社区现成模板起步，或点击右上角「+ 添加装备」从零自由挑选。</p>
              <div class="template-grid">
                ${DATA.communityKits.slice(0, 3).map((ck) => {
                  const cev = evaluateKit(ck);
                  const ckPost = ck.sourcePostId ? state.posts.find((p) => p.id === ck.sourcePostId) : null;
                  const ckInvalid = Boolean(ck.sourcePostId && (!ckPost || !isPostPublic(ckPost)));
                  return `
                    <div class="tpl-card">
                      <div class="between">
                        <span class="badge">${esc(hobbyNameOf(ck.hobbyId))}</span>
                        <span class="muted" style="font-size:12px">${ckInvalid ? '原内容已不可用' : `作者：${esc(ck.author)}`}</span>
                      </div>
                      <strong style="font-size:14.5px">${esc(sanitizeKitName(ck.name, ckInvalid))}</strong>
                      <p class="muted" style="font-size:12.5px;flex:1">${ckInvalid ? '仍可复制装备组合并自由编辑。' : esc(ck.description)}</p>
                      <div class="muted" style="font-size:12px">整套参考约 ¥${cev.totalRef.toLocaleString()}</div>
                      <button type="button" class="btn btn-dark btn-sm" data-copy-kit="${ck.id}">套用此模板</button>
                    </div>`;
                }).join('')}
              </div>
            </div>
          ` : `
            ${ev.reopenDiff ? `
              <div class="reopen-recalc-card" data-reopen-recalc="true" aria-live="polite">
                <div class="between" style="gap:8px;flex-wrap:wrap">
                  <div class="row" style="gap:6px">
                    <span class="badge badge-dark">已自动本地重算 · 0 外部询价</span>
                    <strong>默认显示本次估算</strong>
                  </div>
                  <span class="muted" style="font-size:12px">原保存日期：${esc(ev.reopenDiff.savedDate || '历史记录')}</span>
                </div>
                ${ev.reopenDiff.historyRetentionAllowed ? `
                  <div class="reopen-compare-row">
                    <div>
                      <span class="muted">原估算（${esc(ev.reopenDiff.savedDate)}）：</span>
                      <span>整套 ¥${Number(ev.reopenDiff.origTotalRef || 0).toLocaleString()} · 新增 <strong>¥${Number(ev.reopenDiff.origNewSpend || 0).toLocaleString()}</strong></span>
                    </div>
                    <div>
                      <span class="muted">本次估算：</span>
                      <span>整套 ¥${ev.totalRef.toLocaleString()} · 新增 <strong>${ev.hasUncertainNewSpend && ev.newSpend === 0 ? '预计新增未知' : `¥${ev.newSpend.toLocaleString()}`}</strong></span>
                    </div>
                  </div>
                  ${ev.reopenDiff.reasons.length ? `
                    <ul class="reopen-reasons-list">
                      ${ev.reopenDiff.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}
                    </ul>` : `<div class="muted" style="font-size:12px">当前持有、抵扣与库内官网静态价与保存时一致，估算无变化。</div>`}
                ` : `
                  <div class="muted" style="font-size:12px">该方案关联来源无历史留存权，未保留原估算快照；当前展示基于库内有效官网价与当前持有的本次本地重算结果。</div>
                  ${ev.reopenDiff.reasons.length ? `<ul class="reopen-reasons-list">${ev.reopenDiff.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
                `}
              </div>` : ''}

            ${ev.fallbackDisputeNotes.length ? `
              <div class="panel-warn stack" style="font-size:12.5px;padding:10px 12px" data-option-a-fallback-banner="true">
                <strong>官网发行价争议回退提示（方案 A 已生效）：</strong>
                ${ev.fallbackDisputeNotes.map((n) => `<div>• ${esc(n)}</div>`).join('')}
              </div>` : ''}

            ${ev.bundleDetails.length ? `
              <div class="panel-tint stack" style="font-size:12.5px;padding:10px 12px" data-bundle-summary="true">
                ${ev.bundleDetails.map((bd) => `
                  <details class="bundle-manifest">
                    <summary style="cursor:pointer;font-weight:700">套机清单（方案 A）：${esc(bd.manifest.bundleLabel)}（保留已有沿用，自动优先覆盖同规格需购项）</summary>
                    <ul style="padding-left:18px;margin-top:6px;display:grid;gap:4px">
                      ${bd.manifest.includedComponents.map((c) => `<li><strong>${esc(c.name)}</strong> ×${c.qty} <span class="badge badge-ok">${esc(c.role)}</span> — <span class="muted">${esc(c.priceNote)}</span></li>`).join('')}
                    </ul>
                  </details>
                `).join('')}
              </div>` : ''}

            ${kit.items.map((item, idx) => {
              const p = getProduct(item.productId);
              if (!p) return '';
              const di = (ev.itemDedupeInfo && ev.itemDedupeInfo[idx]) || { qty: Math.max(1, Number(item.qty) || 1), r: KitMath.reuse(item), dedupedQty: 0, billableQty: Math.max(1, Number(item.qty) || 1), toBuyQty: Math.max(0, (Number(item.qty) || 1) - KitMath.reuse(item)), differentVariant: false, isPendingSpec: false, versionMismatch: false };
              const swapCandidates = getActiveProducts().filter((cand) => cand.gearCategory === p.gearCategory || cand.hobbyId === p.hobbyId);
              const isIncompatItem = ev.incompatibleReasons.length && ev.incompatibleReasons.some((r) => r.includes(p.model) || r.includes(p.name));

              if (di.isPendingSpec) {
                const confirmedRecs = di.confirmedRecords || [];
                const candRecs = di.candidateRecords || [];
                const confirmedBundles = di.confirmedBundleUnits || [];
                const candBundles = di.candidateBundleUnits || [];
                const totalConfirmed = di.r + di.dedupedQty;
                return `
                  <article class="kit-item-card is-pending-spec ${di.toBuyQty === 0 ? 'is-owned' : ''}" data-kit-item-id="${esc(p.id)}" data-kit-pending-spec="true">
                    <a class="kit-thumb" href="#product/${p.id}" title="查看「${esc(p.name)}」详情">
                      <img src="${esc(p.image)}" alt="${esc(p.name)}">
                    </a>
                    <div class="kit-item-body">
                      <div class="kit-item-top">
                        <span class="badge">${esc(p.gearCategory)}</span>
                        <a class="kit-item-name" href="#product/${p.id}">${esc(p.name)}</a>
                        <span class="badge badge-warn" data-pending-spec-badge="true">待选规格</span>
                        ${di.toBuyQty === 0 ? '<span class="badge badge-ok">已由确认抵扣全额覆盖 · 新增 ¥0</span>' : '<span class="muted" style="font-size:12px">不套用筛选命中价</span>'}
                      </div>
                      <div class="kit-item-controls">
                        <select class="kit-mini-select" data-kit-variant="${idx}" aria-label="为待选规格选择具体版本">
                          <option value="" selected>待选规格（请选择具体版本）</option>
                          ${p.variants.map((ver) => `<option value="${ver.id}">${esc(ver.label)}</option>`).join('')}
                        </select>
                        <div class="kit-qty" aria-label="数量">
                          <button type="button" data-kit-qty-delta="-1" data-kit-qty-idx="${idx}" aria-label="减少数量">−</button>
                          <span>${di.qty}</span>
                          <button type="button" data-kit-qty-delta="1" data-kit-qty-idx="${idx}" aria-label="增加数量">+</button>
                        </div>
                        <span class="muted" style="font-size:12px">已确认抵扣 ${totalConfirmed} 件（持有 ${di.r} · 套装含件 ${di.dedupedQty}）· 仍需新增 ${di.toBuyQty} 件</span>
                      </div>
                      ${(confirmedRecs.length > 0 || confirmedBundles.length > 0) ? `
                        <div class="deduct-confirm-box is-confirmed">
                          ${confirmedRecs.map((rec) => {
                            const rv = (p.variants || []).find((x) => x.id === rec.variantId);
                            return `
                              <div class="between" style="gap:6px;flex-wrap:wrap">
                                <span>✓ 已确认使用同款持有：<strong>${esc(rv ? rv.label : rec.variantId)}</strong>（记录 ${esc(rec.recordId)}，不重复抵扣）</span>
                                <button type="button" class="btn btn-ghost btn-sm" data-unconfirm-deduct="${idx}" data-record-id="${esc(rec.recordId)}">撤销抵扣</button>
                              </div>`;
                          }).join('')}
                          ${confirmedBundles.map((bu) => {
                            const rv = (p.variants || []).find((x) => x.id === bu.variantId);
                            return `
                              <div class="between" style="gap:6px;flex-wrap:wrap">
                                <span>✓ 已确认使用套装含件：<strong>${esc(rv ? rv.label : bu.variantId)}</strong>（来自「${esc(bu.bundleLabel)}」，每件最多抵扣一次）</span>
                                <button type="button" class="btn btn-ghost btn-sm" data-unconfirm-bundle-deduct="${idx}" data-bundle-unit-id="${esc(bu.unitId)}">撤销抵扣</button>
                              </div>`;
                          }).join('')}
                        </div>` : ''}
                      ${di.toBuyQty > 0 && (candRecs.length > 0 || candBundles.length > 0) ? `
                        <div class="deduct-confirm-box" data-pending-deduct-prompt="${idx}">
                          <div style="font-weight:700;margin-bottom:4px">检测到剩余可用同款持有/套装含件（须逐件确认适用后才可抵扣待选需求）：</div>
                          ${candRecs.map((rec) => {
                            const rv = (p.variants || []).find((x) => x.id === rec.variantId);
                            return `
                              <div class="between" style="gap:6px;flex-wrap:wrap;padding:4px 0">
                                <span>剩余同款持有：<strong>${esc(rv ? rv.label : rec.variantId)}</strong>（记录 ${esc(rec.recordId)}）</span>
                                <div class="row" style="gap:4px">
                                  <button type="button" class="btn btn-lime btn-sm" data-confirm-deduct="${idx}" data-record-id="${esc(rec.recordId)}">确认适用并抵扣 1 件</button>
                                  <button type="button" class="btn btn-outline btn-sm" data-reject-deduct="${idx}" data-record-id="${esc(rec.recordId)}">不适用（不抵扣）</button>
                                </div>
                              </div>`;
                          }).join('')}
                          ${candBundles.map((bu) => {
                            const rv = (p.variants || []).find((x) => x.id === bu.variantId);
                            return `
                              <div class="between" style="gap:6px;flex-wrap:wrap;padding:4px 0">
                                <span>剩余套装含件：<strong>${esc(rv ? rv.label : bu.variantId)}</strong>（来自「${esc(bu.bundleLabel)}」）</span>
                                <div class="row" style="gap:4px">
                                  <button type="button" class="btn btn-lime btn-sm" data-confirm-bundle-deduct="${idx}" data-bundle-unit-id="${esc(bu.unitId)}">确认适用并抵扣 1 件</button>
                                  <button type="button" class="btn btn-outline btn-sm" data-reject-bundle-deduct="${idx}" data-bundle-unit-id="${esc(bu.unitId)}">不适用（不抵扣）</button>
                                </div>
                              </div>`;
                          }).join('')}
                        </div>` : ''}
                    </div>
                    <div class="kit-item-right">
                      <div>
                        ${di.toBuyQty === 0
                          ? `<div class="kit-item-price is-zero" data-kit-line-total="${idx}">已全抵扣 · ¥0</div><div class="kit-item-subprice">不推定待选单价</div>`
                          : `<div class="kit-item-price is-missing" data-kit-line-total="${idx}">待选规格</div><div class="kit-item-subprice">不套用筛选价</div>`}
                      </div>
                      <button type="button" class="kit-remove-btn" data-kit-remove="${idx}" aria-label="移除 ${esc(p.name)}">移除</button>
                    </div>
                  </article>`;
              }

              if (di.versionMismatch) {
                return `
                  <article class="kit-item-card is-incompat" data-kit-item-id="${esc(p.id)}" data-version-mismatch="true">
                    <a class="kit-thumb" href="#product/${p.id}"><img src="${esc(p.image)}" alt="${esc(p.name)}"></a>
                    <div class="kit-item-body">
                      <div class="kit-item-top">
                        <span class="badge badge-danger">版本无法对应</span>
                        <a class="kit-item-name" href="#product/${p.id}">${esc(p.name)}</a>
                      </div>
                      <div class="muted" style="font-size:12px">原保存版本（${esc(item.variantId)}）已无法对应当前库内记录，已保留需求 ×${di.qty}，请重新确认规格版本：</div>
                      <div class="kit-item-controls">
                        <select class="kit-mini-select" data-kit-variant="${idx}" aria-label="重新选择规格版本">
                          <option value="" selected>请重新确认规格版本</option>
                          ${p.variants.map((ver) => `<option value="${ver.id}">${esc(ver.label)}</option>`).join('')}
                        </select>
                      </div>
                    </div>
                    <div class="kit-item-right">
                      <div class="kit-item-price is-missing">待确认版本</div>
                      <button type="button" class="kit-remove-btn" data-kit-remove="${idx}">移除</button>
                    </div>
                  </article>`;
              }

              const v = getVariant(p, item.variantId);
              const qi = di.qInfo || evaluateVariantQuotes(p, v);
              const off = qi.official;
              const dedupeBadge = di.dedupedQty > 0 && di.billableQty === 0
                ? `<span class="badge badge-lime" data-dedupe-status="full">套机已含 · 不重复计价</span>`
                : di.dedupedQty > 0 && di.billableQty > 0
                  ? `<span class="badge badge-ok" data-dedupe-status="partial">方案 A：套机覆盖需购 ${di.dedupedQty} 件 · 保留沿用 ${di.r} 件 · 另购 ${di.toBuyQty} 件</span>`
                  : di.differentVariant
                    ? `<span class="badge badge-warn" data-dedupe-status="diff-variant">不同版本 · 独立计费 ${di.billableQty} 件</span>`
                    : '';
              const linkedRec = item.linkedRecordId ? getOwnedGearRecords().find((r) => r.recordId === item.linkedRecordId) : null;
              return `
                <article class="kit-item-card ${di.toBuyQty === 0 && di.r > 0 ? 'is-owned' : ''} ${isIncompatItem ? 'is-incompat' : ''}" data-kit-item-id="${esc(p.id)}" data-kit-item-variant="${esc(v.id)}">
                  <a class="kit-thumb" href="#product/${p.id}" title="查看「${esc(p.name)}」详情">
                    <img src="${esc(p.image)}" alt="${esc(p.name)}">
                  </a>
                  <div class="kit-item-body">
                    <div class="kit-item-top">
                      <span class="badge">${esc(p.gearCategory)}</span>
                      <a class="kit-item-name" href="#product/${p.id}">${esc(p.name)}</a>
                      ${dedupeBadge}
                      ${off.isFallbackDispute ? `<span class="badge badge-warn">方案A回退常规价</span>` : ''}
                      ${!qi.hasBudgetPrice && di.billableQty > 0 ? `<span class="badge badge-warn">${di.toBuyQty === 0 ? '全沿用 · 单价未知' : '官网价未知'}</span>` : ''}
                    </div>
                    <div class="kit-item-controls">
                      ${p.variants.length > 1 ? `
                        <select class="kit-mini-select" data-kit-variant="${idx}" aria-label="切换规格版本">
                          ${p.variants.map((ver) => `<option value="${ver.id}" ${ver.id === v.id ? 'selected' : ''}>${esc(ver.label)}</option>`).join('')}
                        </select>
                      ` : `<span class="muted" style="font-size:12px">规格：${esc(v.label)}</span>`}
                      ${swapCandidates.length > 1 ? `
                        <select class="kit-mini-select" data-kit-swap="${idx}" aria-label="替换单件装备">
                          ${swapCandidates.map((c) => `<option value="${c.id}" ${c.id === p.id ? 'selected' : ''}>换：${esc(c.brand)} ${esc(c.model)}${c.mount ? ` (${c.mount})` : ''}</option>`).join('')}
                        </select>
                      ` : ''}
                      <button type="button" class="kit-owned-toggle ${di.r === di.qty ? 'active' : ''}" data-kit-owned-btn="${idx}" aria-pressed="${Boolean(di.r === di.qty)}">
                        ${di.r === di.qty ? '✓ 我已有' : '+ 标记已有'}
                      </button>
                      <button type="button" class="kit-owned-toggle is-mark-bought" data-mark-purchased="${idx}" title="标记已购并选填仅本人可见的实付价（共用同一条购买记录）">
                        ${linkedRec ? '✓ 已购·改实付' : '标记已购 / 填实付'}
                      </button>
                      ${KitMath.control({ ...item, qty: di.qty, ownedQty: di.r, owned: di.r === di.qty }, idx, di.billableQty, di.dedupedQty)}
                      <div class="kit-qty" aria-label="数量">
                        <button type="button" data-kit-qty-delta="-1" data-kit-qty-idx="${idx}" aria-label="减少数量">−</button>
                        <span>${di.qty}</span>
                        <button type="button" data-kit-qty-delta="1" data-kit-qty-idx="${idx}" aria-label="增加数量">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="kit-item-right">
                    <div>
                      ${di.billableQty === 0
                        ? `<div class="kit-item-price is-zero" data-kit-line-total="${idx}">套机已含 · ¥0</div><div class="kit-item-subprice">避免重复计入</div>`
                        : di.toBuyQty === 0
                          ? `<div class="kit-item-price is-zero" data-kit-line-total="${idx}">${di.dedupedQty > 0 ? '沿用+套机覆盖 · ¥0' : '已有沿用 · ¥0'}</div><div class="kit-item-subprice">${qi.hasBudgetPrice ? `${esc(off.shortBasisTag)} ¥${qi.budgetPrice.toLocaleString()}` : '全沿用不计新增'}</div>`
                          : qi.hasBudgetPrice
                            ? `<div class="kit-item-price" data-kit-line-total="${idx}">${fmtItemPrice(qi, di.toBuyQty)}</div><div class="kit-item-subprice">${esc(off.shortBasisTag)}${di.toBuyQty > 1 ? ` · 单件 ¥${qi.budgetPrice.toLocaleString()}` : ''}</div>`
                            : `<div class="kit-item-price is-missing" data-kit-line-total="${idx}">未知</div><div class="kit-item-subprice">无可用官网价 · 仅计已知小计</div>`
                      }
                    </div>
                    <button type="button" class="kit-remove-btn" data-kit-remove="${idx}" aria-label="移除 ${esc(p.name)}">移除</button>
                  </div>
                </article>`;
            }).join('')}

            <button type="button" class="kit-add-slot" id="inlineAddBtn">+ 添加更多「${esc(activeHobbyName)}」装备到当前方案</button>

            ${orig && origEv ? `
              <details class="kit-diff-strip">
                <summary>
                  <span>${origInvalid
                    ? '来源内容：原内容已不可用（你的副本仍保留装备组合与个人修改）'
                    : `修改自社区模板「${esc(orig.name)}」（作者：${esc(orig.author)}）`}</span>
                  <span style="font-size:12px;color:var(--ink-muted)">查看改动对照 ▾</span>
                </summary>
                <div class="kit-diff-body">
                  ${origInvalid ? `
                    <div>原来源文字、图片、署名与链接已彻底移除；你的副本仍可继续自由编辑与保存。</div>
                    <div><strong>当前副本物品：</strong>${kit.items.map((i) => esc(getProduct(i.productId)?.model || '')).join(' + ')}</div>
                  ` : `
                    <div><strong>参考价对比：</strong>${origEv.missingPriceItems.length || ev.missingPriceItems.length ? "仅列已知小计 · " : ""}原方案 ¥${origEv.totalRef.toLocaleString()} → 当前 ¥${ev.totalRef.toLocaleString()}（差额 ${ev.totalRef - origEv.totalRef >= 0 ? '+' : ''}¥${(ev.totalRef - origEv.totalRef).toLocaleString()}）</div>
                    <div><strong>原方案物品：</strong>${orig.items.map((i) => esc(getProduct(i.productId)?.model || '')).join(' + ')}</div>
                    <div><strong>当前物品：</strong>${kit.items.map((i) => esc(getProduct(i.productId)?.model || '')).join(' + ')}</div>
                  `}
                  ${(kit.burdenNote || ev.totalWeightNote.length) ? `<div><strong>使用负担说明：</strong>${esc(kit.burdenNote || ev.totalWeightNote.join('；'))}</div>` : ''}
                </div>
              </details>
            ` : ''}
          `}
        </section>

        <!-- Right: Sticky Budget & Compatibility Summary Card -->
        <aside class="kits-summary-card">
          <div class="summary-spend-box">
            <span class="summary-spend-label">预计新增支出${ev.hasUncertainNewSpend ? '（已知小计）' : ''}</span>
            <div class="summary-spend-num">
              ${kit.items.length === 0
                ? '¥0'
                : (ev.hasUncertainNewSpend && ev.newSpend === 0
                  ? '预计新增未知'
                  : (ev.newSpend === 0 && !ev.hasUncertainNewSpend ? '¥0（均已拥有）' : `约 ¥${ev.newSpend.toLocaleString()}`))}
            </div>
            <span class="muted" style="font-size:12px">按所选规格官网静态参考价估算（发行价优先、常规售价兜底）· 个人实付不替代官网价</span>
          </div>

          <div class="summary-breakdown">
            <div class="summary-row">
              <span>整套参考价${ev.hasPartialRefOnly ? '（已知小计）' : ''}</span>
              <strong data-kit-total="${ev.totalRef}">¥${ev.totalRef.toLocaleString()}</strong>
            </div>
            <div class="summary-row is-deduct">
              <span>已有装备沿用价值${ev.hasPartialRefOnly ? '（已知小计）' : ''}</span>
              <strong>${ev.ownedRef > 0 ? `− ¥${ev.ownedRef.toLocaleString()}` : '¥0'}</strong>
            </div>
          </div>

          <div class="budget-meter-box" aria-live="polite">
            <div class="budget-meter-top">
              <span style="font-weight:600;color:var(--ink)">我的本次预算</span>
              <label class="budget-input-inline">
                <span>¥</span>
                <input type="number" id="kitBudgetInput" value="${ev.budget ?? ''}" min="0" step="any" placeholder="留空不限" aria-label="本次新增预算">
              </label>
            </div>
            <div class="budget-bar"><div class="budget-bar-fill ${barClass}" style="width:${pct}%"></div></div>
            <div class="budget-status-text ${barClass === 'is-over' ? 'is-over' : barClass === 'is-warn' ? 'is-warn' : ''}">${budgetStatus}</div>
            <div class="budget-disclaimer-fixed" data-budget-disclaimer="true">${KitMath.BUDGET_DISCLAIMER}</div>
          </div>

          <div class="compat-box ${ev.incompatibleReasons.length ? 'is-danger' : (ev.compatStatus === 'unknown' || ev.hasUncertainNewSpend ? 'is-warn' : '')}" data-kit-compat-status="${esc(ev.compatStatus)}" data-kit-usable="${String(ev.wholeKitUsable)}" aria-live="polite">
            ${ev.incompatibleReasons.length ? `
              <div data-compat-panel="incompatible">
                <strong>⚠ 检测到不兼容项（不得标整套可用）</strong>
                ${ev.incompatibleReasons.map((c) => `<div style="margin-top:3px">• ${esc(c)}</div>`).join('')}
              </div>
            ` : ''}
            ${ev.unknownCompatReasons.length ? `
              <div data-compat-panel="unknown">
                <strong>ℹ 兼容性未知（缺乏依据）</strong>
                ${ev.unknownCompatReasons.map((c) => `<div style="margin-top:3px">• ${esc(c)}</div>`).join('')}
              </div>
            ` : ''}
            ${ev.uncertainItems.length ? `
              <strong>存在待选规格或官网价待补项（总预算待定）</strong>
              ${ev.uncertainItems.map((m) => `<div style="margin-top:3px">• ${esc(m.name)}：${esc(m.reason)}</div>`).join('')}
            ` : !ev.wholeKitUsable ? '' : `
              <strong>✓ 接口与搭配核验通过</strong>
              <span>${kit.items.length ? '当前方案已核对版本的接口/卡口规格一致，整套可配合使用。' : '添加装备后将自动校验接口与卡口兼容性。'}</span>
            `}
            ${(ev.compatNotes || []).length ? `
              <div style="margin-top:6px;font-size:12px" data-compat-notes="true">
                ${ev.compatNotes.map((n) => `<div>• 搭配提示：${esc(n)}</div>`).join('')}
              </div>
            ` : ''}
          </div>

          <div class="summary-cta-stack">
            ${state.undoKit ? '<button class="btn btn-outline" id="undoKit">撤销模板覆盖</button>' : ''}
            <button type="button" class="btn btn-dark" id="saveKitBtn">另存我的方案</button>
            <button type="button" class="btn btn-outline" id="shareKitBtn">脱敏预览并分享 →</button>
          </div>
          <div id="saveKitFeedback" aria-live="polite"></div>
          <div class="summary-footnote">
            游客草稿仅在本次会话临时保留；登录后可长期保存并在顶部标题下拉中随时切换回看。
          </div>
        </aside>
      </div>

      <!-- Collapsed V1.0 Demo & QA Tools -->
      <details class="demo-drawer">
        <summary>V1.0 演示工具与场景核验快捷入口（仅原型验收用） ▾</summary>
        <div class="demo-drawer-btns">
          <button type="button" class="btn btn-dark btn-sm" id="preset53ABundleBtn">53-A：Z30 变焦套机（防重算）</button>
          <button type="button" class="btn btn-lime btn-sm" id="preset53ADedupeBtn">53-A：套机+同款单镜去重</button>
          <button type="button" class="btn btn-outline btn-sm" id="swapCompatibleBtn">试配兼容（Z 24mm）</button>
          <button type="button" class="btn btn-outline btn-sm" id="swapIncompatibleBtn">换入不兼容（索尼 E 18-135）</button>
          <button type="button" class="btn btn-outline btn-sm" id="swapUnknownCompatBtn">试配未知兼容（示范镜头 A）</button>
          <button type="button" class="btn btn-outline btn-sm" id="swapNoPriceBtn">换入缺价（尼康 Z 18-140）</button>
          <button type="button" class="btn btn-outline btn-sm" id="presetG9IncompatBtn">松下 G9 II + L卡口 S50（卡口不兼容 &amp; 样本价隔离）</button>
          <button type="button" class="btn btn-outline btn-sm" id="presetS5CompatBtn">松下 S5M2 + L卡口 S50（原生兼容约 1040g）</button>
          <button type="button" class="btn btn-outline btn-sm" id="resetScenario6Btn">恢复场景6示范（已有Z30+新24mm）</button>
        </div>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;margin-top:10px;color:var(--ink-soft)">
          <input type="checkbox" id="simTimeoutChk" ${state.simulateSaveTimeout ? 'checked' : ''}> 模拟保存超时异常（保留草稿并验证重试幂等不重复保存）
        </label>
      </details>
    `;

    // Helper: sync current activeKit back into state.kitDrafts
    const syncActiveToDrafts = () => {
      ensureKitRowIds(state.activeKit);
      if (!state.activeKit.draftId) state.activeKit.draftId = 'draft-' + Date.now();
      const idx = state.kitDrafts.findIndex((d) => d.draftId === state.activeKit.draftId);
      if (idx >= 0) state.kitDrafts[idx] = clone(state.activeKit);
      else state.kitDrafts.unshift(clone(state.activeKit));
    };

    // Helper: open Add Gear modal (strictly scoped to current hobby when kit is non-empty)
    const openAddGearModal = () => {
      const isKitEmpty = state.activeKit.items.length === 0;
      const allActiveProds = getActiveProducts();
      const availHobbyIds = Array.from(new Set(allActiveProds.map((p) => p.hobbyId)));
      let selHobbyId = availHobbyIds.includes(activeHobbyId) ? activeHobbyId : availHobbyIds[0];
      let selCat = 'all';
      let qText = '';

      openModal(
        'ADD GEAR TO KIT',
        isKitEmpty ? '选择兴趣并添加首件装备' : `添加「${hobbyNameOf(selHobbyId)}」装备到当前方案`,
        `
          ${isKitEmpty ? `
            <div class="chip-row" id="kitAddHobbyRow" aria-label="选择方案所属兴趣">
              ${availHobbyIds.map((hid) => `<button type="button" class="chip ${hid === selHobbyId ? 'active' : ''}" data-pick-hobby="${hid}">${esc(hobbyNameOf(hid))}</button>`).join('')}
            </div>
          ` : `
            <p class="muted" style="font-size:12.5px">当前方案属于「<strong>${esc(hobbyNameOf(selHobbyId))}</strong>」，仅展示同品类装备以避免跨兴趣混搭。</p>
          `}
          <input class="form-control" type="search" id="kitPickerQuery" placeholder="搜索「${esc(hobbyNameOf(selHobbyId))}」装备名称、品牌或分类">
          <div class="chip-row" id="kitPickerCatRow" aria-label="按装备分类筛选"></div>
          <div class="stack" id="kitPickerList"></div>
        `
      );

      const renderPicker = () => {
        const hobbyProds = allActiveProds.filter((p) => p.hobbyId === selHobbyId);
        const cats = Array.from(new Set(hobbyProds.map((p) => p.gearCategory)));
        if (selCat !== 'all' && !cats.includes(selCat)) selCat = 'all';
        const kw = qText.trim().toLowerCase();
        const filtered = hobbyProds.filter((p) => {
          if (selCat !== 'all' && p.gearCategory !== selCat) return false;
          if (kw && !(p.name + ' ' + p.brand + ' ' + p.model + ' ' + p.gearCategory).toLowerCase().includes(kw)) return false;
          return true;
        });

        const catRowEl = document.getElementById('kitPickerCatRow');
        const listEl = document.getElementById('kitPickerList');
        if (!catRowEl || !listEl) return;

        catRowEl.innerHTML = `
          <button type="button" class="chip ${selCat === 'all' ? 'active' : ''}" data-pick-cat="all">全部 (${hobbyProds.length})</button>
          ${cats.map((c) => `<button type="button" class="chip ${selCat === c ? 'active' : ''}" data-pick-cat="${esc(c)}">${esc(c)}</button>`).join('')}
        `;
        listEl.innerHTML = filtered.map((p) => {
          const v0 = p.variants[0];
          const qi = evaluateVariantQuotes(p, v0);
          const inKit = state.activeKit.items.some((it) => it.productId === p.id);
          const isMulti = (p.variants || []).length > 1;
          return `
            <div class="picker-row">
              <a href="#product/${p.id}" data-close-modal-nav="1" title="查看「${esc(p.name)}」详情" style="display:block;line-height:0">
                <img src="${esc(p.image)}" alt="${esc(p.name)}">
              </a>
              <div>
                <div class="row" style="gap:6px"><span class="badge">${esc(p.gearCategory)}</span>${isMulti ? `<span class="badge badge-lime">${p.variants.length} 规格</span>` : ''}</div>
                <a class="kit-item-name" href="#product/${p.id}" data-close-modal-nav="1" style="display:inline-block;font-size:14px;margin-top:3px">${esc(p.name)}</a>
                <div class="muted" style="font-size:12px">${isMulti ? '选规格查看官网参考价（也可暂不选规格加入）' : `${esc(v0.label)} · ${qi.hasBudgetPrice ? `官网 ¥${qi.budgetPrice.toLocaleString()}` : '暂无官网价'}`}</div>
              </div>
              <div class="row" style="gap:4px;flex-wrap:wrap;justify-content:flex-end">
                ${isMulti ? `<a href="#product/${p.id}" data-close-modal-nav="1" class="btn btn-outline btn-sm">去选规格</a>` : ''}
                <button type="button" class="btn ${inKit ? 'btn-outline' : 'btn-dark'} btn-sm" data-pick-gear="${p.id}">
                  ${isMulti ? (inKit ? '+ 再加一件（待选规格）' : '+ 加入方案（待选规格）') : (inKit ? '+ 再加一件' : '+ 加入方案')}
                </button>
              </div>
            </div>`;
        }).join('') || `<p class="muted">当前「${esc(hobbyNameOf(selHobbyId))}」品类中未找到匹配装备。</p>`;

        catRowEl.querySelectorAll('[data-pick-cat]').forEach((btn) => {
          btn.onclick = () => { selCat = btn.dataset.pickCat; renderPicker(); };
        });
        listEl.querySelectorAll('[data-close-modal-nav]').forEach((a) => {
          a.onclick = () => closeModal();
        });
        listEl.querySelectorAll('[data-pick-gear]').forEach((btn) => {
          btn.onclick = () => {
            const prod = getProduct(btn.dataset.pickGear);
            if (!prod) return;
            if (quantityFor(prod.id) >= 5) return showToast('同商品累计最多 5 件');
            if ((prod.variants || []).length > 1) {
              // Multi-variant product added without selecting a spec MUST remain pending-spec (never silently adopt variants[0])
              addPendingSpecToKit(prod.id);
              syncActiveToDrafts();
              saveState();
              closeModal();
              renderKits(main);
              return;
            }
            const v0 = prod.variants[0];
            const availExact = getRemainingExactOwnedCount(prod.id, v0.id);
            const incomingOwnedQty = availExact > 0 ? 1 : 0;
            const incoming = { qty: 1, owned: incomingOwnedQty === 1, ownedQty: incomingOwnedQty };
            const existing = state.activeKit.items.find((it) => it.productId === prod.id && !it.pendingSpec && it.variantId === v0.id);
            if (existing) {
              if (!KitMath.combine(existing, incoming, prod.name + v0.label)) return;
            } else {
              state.activeKit.items.push({ rowId: createKitRowId(), productId: prod.id, variantId: v0.id, qty: 1, owned: incomingOwnedQty === 1, ownedQty: incomingOwnedQty, note: '从方案页添加' });
            }
            state.activeKit.hobbyId = prod.hobbyId;
            if (state.role === 'guest') state.guestDraftModified = true;
            syncActiveToDrafts();
            saveState();
            closeModal();
            renderKits(main);
            showToast(`已添加「${prod.name}」到当前方案`);
          };
        });
      };

      const hobbyRow = document.getElementById('kitAddHobbyRow');
      if (hobbyRow) {
        hobbyRow.querySelectorAll('[data-pick-hobby]').forEach((btn) => {
          btn.onclick = () => {
            selHobbyId = btn.dataset.pickHobby;
            selCat = 'all';
            hobbyRow.querySelectorAll('[data-pick-hobby]').forEach((b) => b.classList.toggle('active', b.dataset.pickHobby === selHobbyId));
            const qInp = document.getElementById('kitPickerQuery');
            if (qInp) qInp.placeholder = `搜索「${hobbyNameOf(selHobbyId)}」装备名称、品牌或分类`;
            renderPicker();
          };
        });
      }
      const qInp = document.getElementById('kitPickerQuery');
      if (qInp) qInp.addEventListener('input', (e) => { qText = e.target.value; renderPicker(); });
      renderPicker();
    };

    // Helper: open Community Templates modal (scoped to active hobby if kit non-empty; filterable if empty)
    const openTemplatesModal = () => {
      const isKitEmpty = state.activeKit.items.length === 0;
      const tplHobbies = ['all', ...Array.from(new Set(DATA.communityKits.map((k) => k.hobbyId)))];
      const hasMatchingHobbyTpl = DATA.communityKits.some((k) => k.hobbyId === activeHobbyId);
      let selTplHobby = (!isKitEmpty && hasMatchingHobbyTpl) ? activeHobbyId : 'all';

      openModal(
        'COMMUNITY TEMPLATES',
        (!isKitEmpty && hasMatchingHobbyTpl) ? `选用「${activeHobbyName}」社区方案模板` : '选用社区完整方案模板',
        `
          <p class="muted" style="font-size:13px">${(!isKitEmpty && hasMatchingHobbyTpl)
            ? `当前方案属于「<strong>${esc(activeHobbyName)}</strong>」，仅展示同品类社区模板；如需搭配其他兴趣，可在标题下拉中「+ 新建方案」。`
            : '每套模板均列出搭配思路与具体装备明细；复制后可自由替换单件或标记「我已有」。'
          }</p>
          ${(isKitEmpty || !hasMatchingHobbyTpl) ? `
            <div class="chip-row" id="tplHobbyFilter" aria-label="按兴趣筛选模板">
              ${tplHobbies.map((hid) => `<button type="button" class="chip ${hid === selTplHobby ? 'active' : ''}" data-tpl-hobby="${hid}">${hid === 'all' ? `全部 (${DATA.communityKits.length})` : esc(hobbyNameOf(hid))}</button>`).join('')}
            </div>` : ''}
          <div class="stack" id="tplModalList"></div>
        `
      );

      const renderTplList = () => {
        const listEl = document.getElementById('tplModalList');
        if (!listEl) return;
        const rows = selTplHobby === 'all' ? DATA.communityKits : DATA.communityKits.filter((k) => k.hobbyId === selTplHobby);
        listEl.innerHTML = rows.map((ck) => renderTemplateCardHtml(ck, selTplHobby === 'all')).join('') || '<p class="muted">暂无匹配的社区方案模板。</p>';
        listEl.querySelectorAll('[data-close-modal-nav]').forEach((a) => { a.onclick = () => closeModal(); });
        listEl.querySelectorAll('[data-copy-kit]').forEach((b) => {
          b.onclick = () => {
            closeModal();
            applyCommunityTemplate(b.dataset.copyKit);
          };
        });
      };

      const filterEl = document.getElementById('tplHobbyFilter');
      if (filterEl) {
        filterEl.querySelectorAll('[data-tpl-hobby]').forEach((btn) => {
          btn.onclick = () => {
            selTplHobby = btn.dataset.tplHobby;
            filterEl.querySelectorAll('[data-tpl-hobby]').forEach((b) => b.classList.toggle('active', b.dataset.tplHobby === selTplHobby));
            renderTplList();
          };
        });
      }
      renderTplList();
    };

    document.getElementById('undoKit')?.addEventListener('click', () => {
      state.activeKit = state.undoKit;
      state.undoKit = null;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });
    const applyCommunityTemplate = (kitId, overwrite) => {
      const src = DATA.communityKits.find((k) => k.id === kitId);
      if (!src) return;
      const copy = clone(src);
      copy.id = 'user-kit-active';
      const prior = activeHobbyId === inferHobbyId(src) && kit.items.length ? kit : state.kitDrafts.find(d => inferHobbyId(d) === inferHobbyId(src) && d.items.length);
      if (prior && overwrite === undefined) {
        openModal('KIT TEMPLATE','同品类已有方案',`
          <p>新建副本会保留「${esc(prior.name)}」。也可以覆盖该草稿，随后可撤销。</p>
          <div class="row">
            <button class="btn btn-lime" id="newTemplateCopy" autofocus>新建副本</button>
            <button class="btn btn-outline" id="replaceTemplate">确认覆盖草稿</button>
          </div>`);
        for (const id of ['newTemplateCopy','replaceTemplate']) {
          document.getElementById(id).onclick = () => {
            closeModal();
            applyCommunityTemplate(kitId,id === 'replaceTemplate');
          };
        }
        return;
      }
      if (overwrite) state.undoKit = clone(prior);
      copy.draftId = overwrite ? prior.draftId : 'draft-' + Date.now();
      copy.name = `我的方案：${src.name} (修改版)`;
      copy.sourceKitId = src.id;
      copy.sourceAuthor = src.author;
      copy.budget = src.budgetDefault;
      ensureKitRowIds(copy);
      state.activeKit = copy;
      state.compareKitIds = [src.id, 'user-kit-active'];
      state.lastSaveToken = null;
      syncActiveToDrafts();
      saveState();
      showToast(overwrite ? '已覆盖草稿，可撤销' : `已复制「${src.name}」并保留原方案供对照`);
      renderKits(main);
    };

    // Title-Integrated Switcher Popover
    const pop = document.getElementById('allKitsPopover');
    const popBtn = document.getElementById('toggleAllKitsBtn');
    const renderSwitcherPop = (kw = '') => {
      const listEl = document.getElementById('kitsPopList');
      if (!listEl) return;
      const q = kw.trim().toLowerCase();
      const combined = [
        ...state.kitDrafts.map((d) => ({ kind: 'draft', ref: d, id: d.draftId, isCurrent: d.draftId === state.activeKit.draftId })),
        ...savedOnly.map((sk) => ({ kind: 'saved', ref: sk, id: sk.id, isCurrent: false }))
      ];
      const filtered = combined.filter((entry) => {
        const hName = hobbyNameOf(inferHobbyId(entry.ref));
        return !q || (entry.ref.name + ' ' + hName).toLowerCase().includes(q);
      });

      listEl.innerHTML = filtered.map((entry) => {
        const k = entry.ref;
        const kEv = evaluateKit(k);
        const kOrig = k.sourceKitId ? DATA.communityKits.find((c) => c.id === k.sourceKitId) : null;
        const kPostId = k.sourcePostId || kOrig?.sourcePostId;
        const kPost = kPostId ? state.posts.find((p) => p.id === kPostId) : null;
        const kInvalid = Boolean(kPostId && (!kPost || !isPostPublic(kPost)));
        const kName = sanitizeKitName(k.name, kInvalid);
        const spendLabel = (k.items || []).length === 0 ? '空白方案' : (kEv.newSpend === 0 && !kEv.missingPriceItems.length ? '均已拥有' : `${kEv.missingPriceItems.length ? '已知小计' : '需新增'} 约 ¥${kEv.newSpend.toLocaleString()}`);
        return `
          <div class="mk-pop-row ${entry.isCurrent ? 'active' : ''}">
            <button type="button" class="mk-pop-main" data-pop-switch="${esc(entry.id)}" data-pop-kind="${entry.kind}">
              <span class="mk-pop-title">
                ${entry.isCurrent ? `<span class="mk-pop-check">✓</span>` : ''}
                <span class="mk-pop-title-text">${esc(kName)}</span>
              </span>
              <span class="mk-pop-meta">
                <span>${esc(hobbyNameOf(inferHobbyId(k)))}</span>
                <span>·</span>
                <span>${(k.items || []).length} 件</span>
                <span>·</span>
                <span>${spendLabel}</span>
                ${entry.kind === 'saved' ? `<span>· 已保存</span>` : ''}
              </span>
            </button>
            <div class="mk-pop-actions">
              <button type="button" class="mk-icon-btn" data-pop-dup="${esc(entry.id)}" data-pop-kind="${entry.kind}">复制</button>
              <button type="button" class="mk-icon-btn is-del" data-pop-del="${esc(entry.id)}" data-pop-kind="${entry.kind}">删除</button>
            </div>
          </div>`;
      }).join('') || '<div class="muted" style="font-size:12px;padding:8px 4px">没有匹配的方案。</div>';

      listEl.querySelectorAll('[data-pop-switch]').forEach((btn) => {
        btn.onclick = () => {
          const tid = btn.dataset.popSwitch;
          const kind = btn.dataset.popKind;
          if (kind === 'saved') {
            const sk = state.savedKits.find((s) => s.id === tid);
            if (!sk) return;
            const opened = reconcileKitOnReopen({ ...clone(sk), id: 'user-kit-active', draftId: sk.id });
            state.activeKit = opened;
            syncActiveToDrafts();
            saveState();
            showToast(`已重开保存于 ${sk.savedAt || '历史'} 的方案并完成本地重算（0 外部询价）`);
          } else {
            const target = state.kitDrafts.find((d) => d.draftId === tid);
            if (!target) return;
            state.activeKit = clone(target);
            state.activeKit.id = 'user-kit-active';
            saveState();
            showToast(`已切换至「${target.name}」`);
          }
          kitTitleEditing = false;
          renderKits(main);
        };
      });

      listEl.querySelectorAll('[data-pop-dup]').forEach((btn) => {
        btn.onclick = () => {
          const tid = btn.dataset.popDup;
          const kind = btn.dataset.popKind;
          const srcObj = kind === 'saved' ? state.savedKits.find((s) => s.id === tid) : state.kitDrafts.find((d) => d.draftId === tid);
          if (!srcObj) return;
          const copy = clone(srcObj);
          copy.id = 'user-kit-active';
          copy.draftId = 'draft-' + Date.now();
          copy.name = `${srcObj.name.replace(/（副本）$/, '')}（副本）`;
          state.kitDrafts.push(clone(copy));
          state.activeKit = copy;
          saveState();
          kitTitleEditing = false;
          renderKits(main);
          showToast(`已复制为「${copy.name}」`);
        };
      });

      listEl.querySelectorAll('[data-pop-del]').forEach((btn) => {
        btn.onclick = () => {
          const tid = btn.dataset.popDel;
          const kind = btn.dataset.popKind;
          if (kind === 'saved') {
            const idx = state.savedKits.findIndex((s) => s.id === tid);
            if (idx >= 0) {
              const nm = state.savedKits[idx].name;
              state.savedKits.splice(idx, 1);
              saveState();
              renderKits(main);
              showToast(`已删除已保存方案「${nm}」`);
            }
            return;
          }
          const idx = state.kitDrafts.findIndex((d) => d.draftId === tid);
          if (idx < 0) return;
          const nm = state.kitDrafts[idx].name;
          state.kitDrafts.splice(idx, 1);
          if (state.kitDrafts.length === 0) {
            const fresh = { id: 'user-kit-active', draftId: 'draft-' + Date.now(), name: '我的新装备方案', hobbyId: 'badminton', budget: 1000, items: [] };
            state.kitDrafts.push(clone(fresh));
            state.activeKit = fresh;
          } else if (state.activeKit.draftId === tid) {
            state.activeKit = clone(state.kitDrafts[Math.max(0, idx - 1)]);
            state.activeKit.id = 'user-kit-active';
          }
          saveState();
          kitTitleEditing = false;
          renderKits(main);
          showToast(`已删除「${nm}」`);
        };
      });
    };

    if (pop && popBtn) {
      renderSwitcherPop();
      popBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !pop.classList.contains('open');
        pop.classList.toggle('open', willOpen);
        popBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) document.getElementById('kitsPopQuery')?.focus();
      });
      document.getElementById('kitsPopQuery')?.addEventListener('input', (e) => renderSwitcherPop(e.target.value));
      const closePopOutside = (e) => {
        if (!document.body.contains(pop)) {
          document.removeEventListener('click', closePopOutside);
          return;
        }
        if (pop.classList.contains('open') && !pop.contains(e.target) && !popBtn.contains(e.target)) {
          pop.classList.remove('open');
          popBtn.setAttribute('aria-expanded', 'false');
        }
      };
      document.addEventListener('click', closePopOutside);
    }

    const newKitBtn = document.getElementById('newKitBtn');
    if (newKitBtn) {
      newKitBtn.addEventListener('click', () => {
        const fresh = {
          id: 'user-kit-active',
          draftId: 'draft-' + Date.now(),
          name: `我的新方案 ${state.kitDrafts.length + 1}`,
          hobbyId: 'badminton',
          budget: 1000,
          items: []
        };
        state.kitDrafts.push(clone(fresh));
        state.activeKit = fresh;
        kitTitleEditing = false;
        saveState();
        renderKits(main);
        showToast(`已新建空白方案「${fresh.name}」`);
      });
    }

    // Inline Title Rename
    const renameBtn = document.getElementById('renameKitBtn');
    if (renameBtn) {
      renameBtn.addEventListener('click', () => {
        kitTitleEditing = true;
        renderKits(main);
        const inp = document.getElementById('kitNameInput');
        if (inp) { inp.focus(); inp.select(); }
      });
    }
    const commitTitle = () => {
      const inp = document.getElementById('kitNameInput');
      if (inp) {
        state.activeKit.name = inp.value.trim() || '未命名方案';
        syncActiveToDrafts();
        saveState();
      }
      kitTitleEditing = false;
      renderKits(main);
    };
    document.getElementById('saveKitTitleBtn')?.addEventListener('click', commitTitle);
    document.getElementById('cancelKitTitleBtn')?.addEventListener('click', () => { kitTitleEditing = false; renderKits(main); });
    document.getElementById('kitNameInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') commitTitle();
      if (e.key === 'Escape') { kitTitleEditing = false; renderKits(main); }
    });

    // Primary Header & Inline Actions
    document.getElementById('openAddBtn')?.addEventListener('click', openAddGearModal);
    document.getElementById('inlineAddBtn')?.addEventListener('click', openAddGearModal);
    document.getElementById('openTplBtn')?.addEventListener('click', openTemplatesModal);
    document.getElementById('clearKitBtn')?.addEventListener('click', () => {
      state.activeKit.items = [];
      state.activeKit.sourceKitId = null;
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
      showToast('已清空当前清单');
    });

    // Empty-state template cards
    main.querySelectorAll('[data-copy-kit]').forEach((b) => {
      b.addEventListener('click', () => applyCommunityTemplate(b.dataset.copyKit));
    });

    // Item-level interactions
    document.getElementById('kitBudgetInput').addEventListener('change', (e) => {
      state.activeKit.budget = e.target.value === '' ? null : Math.max(0, Number(e.target.value) || 0);
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    main.querySelectorAll('[data-reuse]').forEach(sel => {
      sel.onchange = () => {
        const row = state.activeKit.items[sel.dataset.reuse];
        delete row.autoExactReserve;
        KitMath.set(row, Number(sel.value));
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      };
    });
    main.querySelectorAll('[data-kit-owned-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.kitOwnedBtn);
        const row = state.activeKit.items[idx];
        delete row.autoExactReserve;
        KitMath.set(row, row.owned ? 0 : row.qty);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      });
    });

    main.querySelectorAll('[data-kit-swap]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const idx = Number(sel.dataset.kitSwap);
        const newProd = getProduct(sel.value);
        if (!newProd) return;
        if (quantityFor(newProd.id,idx) + state.activeKit.items[idx].qty > 5) { showToast('同商品累计最多 5 件'); return renderKits(main); }
        if (!KitMath.replace(state.activeKit.items, idx, { productId: newProd.id, variantId: newProd.variants[0].id }, newProd.name + newProd.variants[0].label)) return renderKits(main);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      });
    });

    main.querySelectorAll('[data-kit-variant]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const idx = Number(sel.dataset.kitVariant);
        const row = state.activeKit.items[idx];
        if (!row) return;
        const nextVarId = sel.value;
        if (!nextVarId) return;
        const isUnresolved = Boolean(
          row.pendingSpec ||
          !row.variantId ||
          !(getProduct(row.productId)?.variants || []).some((v) => v.id === row.variantId)
        );
        if (isUnresolved) {
          // Stage resolution without mutating `row` until confirmation succeeds; canceling MUST restore pending state & deductions losslessly.
          const targetIdx = state.activeKit.items.findIndex(
            (other, oIdx) => oIdx !== idx && other.productId === row.productId && !other.pendingSpec && other.variantId === nextVarId
          );
          const target = targetIdx >= 0 ? state.activeKit.items[targetIdx] : null;
          const rowQty = Math.max(1, Number(row.qty) || 1);
          const prevDeductCount = Math.min(
            rowQty,
            Math.max(
              KitMath.reuse(row),
              (row.confirmedOwnedRecordIds || []).length + (row.confirmedBundleUnitIds || []).length
            )
          );
          const remExact = getRemainingExactOwnedCount(row.productId, nextVarId, idx);
          const suggestedIncomingReuse = Math.min(rowQty, remExact);
          const stagedIncoming = {
            qty: rowQty,
            ownedQty: prevDeductCount > 0 ? prevDeductCount : suggestedIncomingReuse,
            owned: (prevDeductCount > 0 ? prevDeductCount : suggestedIncomingReuse) === rowQty
          };
          const defaultNext = (target ? KitMath.reuse(target) : 0) + suggestedIncomingReuse;
          if (!KitMath.combine(target, stagedIncoming, sel.selectedOptions[0].text, true, defaultNext)) {
            return renderKits(main);
          }
          if (target) {
            state.activeKit.items.splice(idx, 1);
          } else {
            row.pendingSpec = false;
            row.variantId = nextVarId;
            row.confirmedOwnedRecordIds = [];
            row.rejectedOwnedRecordIds = [];
            row.confirmedBundleUnitIds = [];
            row.rejectedBundleUnitIds = [];
            KitMath.set(row, stagedIncoming.ownedQty);
          }
        } else {
          if (!KitMath.replace(state.activeKit.items, idx, { productId: row.productId, variantId: nextVarId }, sel.selectedOptions[0].text)) return renderKits(main);
        }
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      });
    });

    // Per-item confirmation for remaining same-model holdings on pending-spec rows (Scenario 76)
    main.querySelectorAll('[data-confirm-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.confirmDeduct);
        const rid = btn.dataset.recordId;
        const row = state.activeKit.items[idx];
        if (!row || !rid) return;
        if (!Array.isArray(row.confirmedOwnedRecordIds)) row.confirmedOwnedRecordIds = [];
        if (!row.confirmedOwnedRecordIds.includes(rid)) row.confirmedOwnedRecordIds.push(rid);
        row.rejectedOwnedRecordIds = (row.rejectedOwnedRecordIds || []).filter((x) => x !== rid);
        KitMath.set(row, Math.min(row.qty, row.confirmedOwnedRecordIds.length));
        syncActiveToDrafts();
        saveState();
        showToast('已逐件确认该同款持有适用于待选需求并抵扣 1 件（不重复抵扣）');
        renderKits(main);
      });
    });
    main.querySelectorAll('[data-reject-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.rejectDeduct);
        const rid = btn.dataset.recordId;
        const row = state.activeKit.items[idx];
        if (!row || !rid) return;
        if (!Array.isArray(row.rejectedOwnedRecordIds)) row.rejectedOwnedRecordIds = [];
        if (!row.rejectedOwnedRecordIds.includes(rid)) row.rejectedOwnedRecordIds.push(rid);
        syncActiveToDrafts();
        saveState();
        showToast('已标记该同款不适用，不予抵扣');
        renderKits(main);
      });
    });
    main.querySelectorAll('[data-unconfirm-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.unconfirmDeduct);
        const rid = btn.dataset.recordId;
        const row = state.activeKit.items[idx];
        if (!row || !rid) return;
        row.confirmedOwnedRecordIds = (row.confirmedOwnedRecordIds || []).filter((x) => x !== rid);
        KitMath.set(row, Math.min(row.qty, row.confirmedOwnedRecordIds.length));
        syncActiveToDrafts();
        saveState();
        showToast('已撤销该件抵扣');
        renderKits(main);
      });
    });
    main.querySelectorAll('[data-confirm-bundle-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.confirmBundleDeduct);
        const uid = btn.dataset.bundleUnitId;
        const row = state.activeKit.items[idx];
        if (!row || !uid) return;
        if (!Array.isArray(row.confirmedBundleUnitIds)) row.confirmedBundleUnitIds = [];
        if (!row.confirmedBundleUnitIds.includes(uid)) row.confirmedBundleUnitIds.push(uid);
        row.rejectedBundleUnitIds = (row.rejectedBundleUnitIds || []).filter((x) => x !== uid);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        showToast('已逐件确认该套装含件适用于待选需求并抵扣 1 件（每件最多抵扣一次）');
        renderKits(main);
      });
    });
    main.querySelectorAll('[data-reject-bundle-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.rejectBundleDeduct);
        const uid = btn.dataset.bundleUnitId;
        const row = state.activeKit.items[idx];
        if (!row || !uid) return;
        if (!Array.isArray(row.rejectedBundleUnitIds)) row.rejectedBundleUnitIds = [];
        if (!row.rejectedBundleUnitIds.includes(uid)) row.rejectedBundleUnitIds.push(uid);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        showToast('已标记该套装含件不适用，不予抵扣');
        renderKits(main);
      });
    });
    main.querySelectorAll('[data-unconfirm-bundle-deduct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.unconfirmBundleDeduct);
        const uid = btn.dataset.bundleUnitId;
        const row = state.activeKit.items[idx];
        if (!row || !uid) return;
        row.confirmedBundleUnitIds = (row.confirmedBundleUnitIds || []).filter((x) => x !== uid);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        showToast('已撤销该件套装含件抵扣');
        renderKits(main);
      });
    });

    // Dual-entry "标记已购" + optional private actual paid price modal (Scenario 79)
    main.querySelectorAll('[data-mark-purchased]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.markPurchased);
        const row = state.activeKit.items[idx];
        if (!row) return;
        if (state.role === 'guest') {
          openLoginPrompt('标记已购并记录个人装备与选填实付价');
          return;
        }
        const prod = getProduct(row.productId);
        const ver = prod ? getVariant(prod, row.variantId) : null;
        if (!prod || !ver) return;
        const existingRec = row.linkedRecordId ? getOwnedGearRecords().find((r) => r.recordId === row.linkedRecordId) : null;
        const existingPaid = existingRec && typeof existingRec.actualPaidPrice === 'number' ? existingRec.actualPaidPrice : '';
        const bundleSources = findBundleSourcesForSpec(prod.id, ver.id);
        const existingFromBundle = existingRec?.fromBundleKey || '';
        openModal('MARK PURCHASED · PRIVATE ACTUAL PAID', `标记已购：${prod.name}（${getVariantShortLabel(ver)}）`, `
          <div class="panel-tint stack" style="font-size:12.5px">
            <strong>双入口共用同一条购买记录（只统计一次 · 严格隔离）：</strong>
            <div>1. <strong>持有状态变更</strong>与<strong>实付金额填写</strong>分开处理：确认后将写入「我的装备」并可同步更新本行沿用数。</div>
            <div>2. <strong>实付价完全选填</strong>（留空记为「未知」，不按 ¥0 计），<strong>始终仅本人可见</strong>，不替代官网预算单价，不影响列表筛选、预算或分享页。</div>
          </div>
          <form id="markPurchasedForm" class="stack">
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:650">
              <input type="checkbox" id="mpUpdateReuseChk" checked> 同步将该装备在本方案中标记为沿用已有（至少 1 件）
            </label>
            <div class="field">
              <label for="mpActualPaidInput">个人实付价 ¥（选填 · 仅本人可见 · 留空标未知）</label>
              <input type="number" min="0" step="any" id="mpActualPaidInput" value="${esc(existingPaid)}" placeholder="例如 1800；留空则个人投入记为「未知」">
            </div>
            ${bundleSources.length ? `
              <div class="field">
                <label for="mpFromBundleSel">实物来源（防同实物重复抵扣）</label>
                <select id="mpFromBundleSel" class="form-select">
                  <option value="">独立购买单件（与新购套装不同实物）</option>
                  ${bundleSources.map((s) => `<option value="${esc(s.bundleKey)}" ${existingFromBundle === s.bundleKey ? 'selected' : ''}>源自套装含件：${esc(s.bundleLabel)}</option>`).join('')}
                </select>
              </div>
            ` : ''}
            <div class="row" style="justify-content:flex-end">
              <button type="button" class="btn btn-outline" id="mpCancelBtn">取消</button>
              <button type="submit" class="btn btn-lime">确认标记已购并保存</button>
            </div>
          </form>
        `);
        document.getElementById('mpCancelBtn')?.addEventListener('click', closeModal);
        document.getElementById('markPurchasedForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const rawPaid = document.getElementById('mpActualPaidInput')?.value.trim();
          const updateReuse = document.getElementById('mpUpdateReuseChk')?.checked;
          const fromBundleKey = document.getElementById('mpFromBundleSel')?.value || '';
          const rec = upsertPurchaseRecord({
            recordId: row.linkedRecordId || null,
            productId: prod.id,
            variantId: ver.id,
            actualPaidPrice: rawPaid,
            entrySource: 'kit_purchased',
            fromBundleKey
          });
          if (rec) row.linkedRecordId = rec.recordId;
          if (updateReuse) {
            KitMath.set(row, Math.min(row.qty, Math.max(1, KitMath.reuse(row))));
          }
          syncActiveToDrafts();
          saveState();
          closeModal();
          showToast(rawPaid === ''
            ? '已标记已购并同步至「我的装备」（实付价标为未知，仅本人可见）'
            : `已标记已购并记录个人实付 ¥${Number(rawPaid).toLocaleString()}（共用单笔记录，不改变官网预算单价）`);
          renderKits(main);
        });
      });
    });

    main.querySelectorAll('[data-kit-qty-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.kitQtyIdx);
        const delta = Number(btn.dataset.kitQtyDelta);
        const cur = Number(state.activeKit.items[idx].qty) || 1;
        KitMath.resize(state.activeKit.items[idx], Math.max(1, Math.min(5 - quantityFor(state.activeKit.items[idx].productId,idx), cur + delta)));
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      });
    });

    main.querySelectorAll('[data-kit-remove]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeKit.items.splice(Number(b.dataset.kitRemove), 1);
        if (state.role === 'guest') state.guestDraftModified = true;
        syncActiveToDrafts();
        saveState();
        renderKits(main);
      });
    });

    // V1.0 Demo & QA Scenario Buttons (inside collapsed drawer)
    document.getElementById('preset53ABundleBtn')?.addEventListener('click', () => {
      state.activeKit = {
        id: 'user-kit-active',
        draftId: state.activeKit.draftId || 'draft-main',
        name: 'Z30 16-50mm 变焦套机方案（防重复计价）',
        hobbyId: 'photography',
        budget: 5000,
        items: [
          { productId: 'cam-z30', variantId: 'kit-1650', qty: 1, owned: false, note: '套机已含 16-50mm 变焦镜头，仅计一次' }
        ]
      };
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      showToast('已载入 Z30 变焦套机（含镜头数量为 1，总价 ¥4,199 不重复计价）');
      renderKits(main);
    });

    document.getElementById('preset53ADedupeBtn')?.addEventListener('click', () => {
      state.activeKit = {
        id: 'user-kit-active',
        draftId: state.activeKit.draftId || 'draft-main',
        name: 'Z30 套机 + 同款单镜去重演示',
        hobbyId: 'photography',
        budget: 6000,
        items: [
          { productId: 'cam-z30', variantId: 'kit-1650', qty: 1, owned: false, note: '套机已含 16-50mm 黑色标配镜头 ×1' },
          { productId: 'lens-z-16-50-sim', variantId: 'z-1650-std', qty: 1, owned: false, note: '模拟同款单镜：首支自动去重不重算' }
        ]
      };
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      showToast('已载入 Z30 套机 + 同款模拟单镜（首支去重总价仍为 ¥4,199）');
      renderKits(main);
    });

    document.getElementById('swapCompatibleBtn')?.addEventListener('click', () => {
      const lensIdx = state.activeKit.items.findIndex((i) => getProduct(i.productId)?.gearCategory === '微单镜头');
      if (lensIdx >= 0) {
        state.activeKit.items[lensIdx].productId = 'lens-z-24';
        state.activeKit.items[lensIdx].variantId = 'z-mount';
        KitMath.set(state.activeKit.items[lensIdx], 0);
      } else {
        state.activeKit.items.push({ productId: 'lens-z-24', variantId: 'z-mount', qty: 1, owned: false });
      }
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('swapIncompatibleBtn')?.addEventListener('click', () => {
      const lensIdx = state.activeKit.items.findIndex((i) => getProduct(i.productId)?.gearCategory === '微单镜头');
      if (lensIdx >= 0) {
        state.activeKit.items[lensIdx].productId = 'lens-e-18-135';
        state.activeKit.items[lensIdx].variantId = 'e-mount';
        KitMath.set(state.activeKit.items[lensIdx], 0);
      } else {
        state.activeKit.items.push({ productId: 'lens-e-18-135', variantId: 'e-mount', qty: 1, owned: false });
      }
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('swapUnknownCompatBtn')?.addEventListener('click', () => {
      const lensIdx = state.activeKit.items.findIndex((i) => getProduct(i.productId)?.gearCategory === '微单镜头');
      if (lensIdx >= 0) {
        state.activeKit.items[lensIdx].productId = 'lens-weight-300';
        state.activeKit.items[lensIdx].variantId = 'std-300';
        KitMath.set(state.activeKit.items[lensIdx], 0);
      } else {
        state.activeKit.items.push({ productId: 'lens-weight-300', variantId: 'std-300', qty: 1, owned: false });
      }
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('swapNoPriceBtn')?.addEventListener('click', () => {
      const lensIdx = state.activeKit.items.findIndex((i) => getProduct(i.productId)?.gearCategory === '微单镜头');
      if (lensIdx >= 0) {
        state.activeKit.items[lensIdx].productId = 'lens-z-18-140';
        state.activeKit.items[lensIdx].variantId = 'z-mount';
        KitMath.set(state.activeKit.items[lensIdx], 0);
      } else {
        state.activeKit.items.push({ productId: 'lens-z-18-140', variantId: 'z-mount', qty: 1, owned: false });
      }
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('presetG9IncompatBtn')?.addEventListener('click', () => {
      state.activeKit = {
        id: 'user-kit-active',
        draftId: state.activeKit.draftId || 'draft-main',
        name: '松下 G9 II + L卡口 S50 兼容性核验方案',
        hobbyId: 'photography',
        budget: 12000,
        items: [
          { productId: 'cam-panasonic-g9m2', variantId: 'body-only', qty: 1, owned: false, note: 'M4/3 卡口机身（样本中无原生 M4/3 镜头）' },
          { productId: 'lens-panasonic-s50', variantId: 'std-single', qty: 1, owned: false, note: 'L 卡口镜头（不能直接安装于 G9 II）' }
        ]
      };
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('presetS5CompatBtn')?.addEventListener('click', () => {
      state.activeKit = {
        id: 'user-kit-active',
        draftId: state.activeKit.draftId || 'draft-main',
        name: '松下 S5M2 + L卡口 S50 原生搭配核验',
        hobbyId: 'photography',
        budget: 12000,
        items: [
          { productId: 'cam-panasonic-s5m2', variantId: 'body-only', qty: 1, owned: false, note: 'L 卡口全画幅机身（约 740g）' },
          { productId: 'lens-panasonic-s50', variantId: 'std-single', qty: 1, owned: false, note: 'L 卡口镜头（约 300g，机镜合计约 1040g）' }
        ]
      };
      if (state.role === 'guest') state.guestDraftModified = true;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('resetScenario6Btn')?.addEventListener('click', () => {
      const src = clone(DATA.communityKits[0]);
      src.id = 'user-kit-active';
      src.draftId = state.activeKit.draftId || 'draft-main';
      src.name = '我的方案：轻装旅行人文一套 (复制自阿舟)';
      src.sourceKitId = DATA.communityKits[0].id;
      src.sourceAuthor = DATA.communityKits[0].author;
      src.budget = 2500;
      state.activeKit = src;
      syncActiveToDrafts();
      saveState();
      renderKits(main);
    });

    document.getElementById('simTimeoutChk')?.addEventListener('change', (e) => {
      state.simulateSaveTimeout = e.target.checked;
      saveState();
    });

    document.getElementById('saveKitBtn').addEventListener('click', () => {
      if (state.role === 'guest') {
        openLoginPrompt('长期保存方案以便跨设备再次打开');
        return;
      }
      const fb = document.getElementById('saveKitFeedback');
      if (state.simulateSaveTimeout) {
        fb.innerHTML = `
          <div class="panel-danger" style="font-size:12.5px">
            <strong>[保存超时]</strong> 网络响应超时，但你的全部编辑与替换草稿已完整保留。取消勾选「模拟保存超时」或点右侧重试（幂等防重复）：
            <button type="button" class="btn btn-dark btn-sm" id="retrySaveKitBtn" style="margin-top:6px">立即重试保存</button>
          </div>`;
        document.getElementById('retrySaveKitBtn').addEventListener('click', () => {
          state.simulateSaveTimeout = false;
          const chk = document.getElementById('simTimeoutChk');
          if (chk) chk.checked = false;
          performKitSave();
        });
        return;
      }
      performKitSave();
    });

    const submissionId = crypto.randomUUID();
    function performKitSave() {
      const token = submissionId;
      const existing = state.savedKits.find((k) => k.idempotencyToken === token);
      if (existing) {
        showToast('该方案版本已保存，未重复生成副本');
        renderKits(main);
        return;
      }
      const curEv = evaluateKit(state.activeKit);
      const ownedRecs = getOwnedGearRecords();
      const savedCopy = clone(state.activeKit);
      savedCopy.id = 'saved-kit-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5);
      savedCopy.idempotencyToken = token;
      savedCopy.savedAt = new Date().toISOString().slice(0, 10);
      delete savedCopy.savedSnapshotTotal;
      delete savedCopy.savedSnapshot;
      delete savedCopy.historyRetentionAllowed;
      delete savedCopy._reopenedLocalRecalc;
      delete savedCopy._reopenHoldingNotes;

      // Record exact owned counts at save time for accurate reopen holding-change detection (Scenario 78)
      (savedCopy.items || []).forEach((it) => {
        if (!it.pendingSpec && it.variantId) {
          it._savedExactOwnedCount = ownedRecs.filter((r) => r.productId === it.productId && r.variantId === it.variantId).length;
        }
      });

      // Respect history-retention authorization when storing original estimate snapshot (PRD.cn.md:496 / Scenario 78)
      const historyRetentionAllowed = state.remed?.allowKitHistorySnapshot !== false
        && state.channels?.official?.retainHistory !== false;
      if (historyRetentionAllowed) {
        savedCopy.savedSnapshotTotal = curEv.totalRef;
        savedCopy.savedSnapshot = {
          historyRetentionAllowed: true,
          date: savedCopy.savedAt,
          totalRef: curEv.totalRef,
          ownedRef: curEv.ownedRef,
          newSpend: curEv.newSpend,
          itemSnapshots: (savedCopy.items || []).map((it) => {
            const prod = getProduct(it.productId);
            const ver = prod && !it.pendingSpec && it.variantId ? (prod.variants || []).find((v) => v.id === it.variantId) : null;
            const qi = prod && ver ? evaluateVariantQuotes(prod, ver) : null;
            return {
              productId: it.productId,
              variantId: it.pendingSpec ? null : (it.variantId || null),
              variantLabel: ver ? ver.label : '待选规格',
              unitPrice: qi && qi.hasBudgetPrice ? qi.budgetPrice : null
            };
          })
        };
      } else {
        savedCopy.historyRetentionAllowed = false;
      }

      state.savedKits.unshift(savedCopy);
      state.guestDraftModified = false;
      syncActiveToDrafts();
      saveState();
      showToast('方案保存成功！再次打开将按当前持有与库内官网价自动本地重算');
      renderKits(main);
    }

    document.getElementById('shareKitBtn').addEventListener('click', () => {
      openShareModal(state.activeKit);
    });

    document.getElementById('goKitCompareBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      state.compareTab = 'kit';
      if (state.activeKit.sourceKitId) state.compareKitIds = [state.activeKit.sourceKitId, 'user-kit-active'];
      saveState();
      location.hash = '#compare';
    });

    document.getElementById('aiKitBtn').addEventListener('click', () => {
      openAiWithContext({ type: 'kit', label: `方案搭配：${kit.name}` });
    });
  }
  function openShareModal(kit) {
    const ev = evaluateKit(kit);
    openModal('PRIVACY-SAFE SHARE PREVIEW', '分享前核对公开内容（保护私人记录）', `
      <p class="muted">请勾选允许查看者看到的信息。私人预算备注、AI 咨询历史、浏览与搜索记录默认<strong>不公开</strong>且无法从分享页进入。</p>
      <div class="stack" style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px">
        <label><input type="checkbox" id="shItems" checked disabled> 方案清单、规格版本与搭配说明（必选公开项）</label>
        <label><input type="checkbox" id="shOwned" checked> 标注哪些装备为「我已有/沿用」</label>
        <label><input type="checkbox" id="shBudget"> 公开本次预算上限（当前：${ev.budget === null ? "未设上限" : "¥" + ev.budget.toLocaleString()}，默认隐藏）</label>
        <div class="panel-tint" style="font-size:13px">
          <strong>以下私人信息强制隔离，绝不随分享页暴露：</strong>
          <strong>个人实付价与个人投入记录</strong>、个人中心私人备注、AI 历史对话、个人搜索与浏览记录。
        </div>
      </div>
      <div class="row" style="justify-content:flex-end">
        <button type="button" class="btn btn-lime" id="confirmCreateShareBtn">生成公开只读分享页 →</button>
      </div>
    `);

    document.getElementById('confirmCreateShareBtn').addEventListener('click', () => {
      if (!currentAccount()) return openLoginPrompt('生成公开分享页', () => openShareModal(state.activeKit));
      const shareId = 'sh-' + Math.random().toString(36).slice(2, 8);
      state.sharedSnapshots[shareId] = {
        id: shareId,
        createdAt: new Date().toLocaleString('zh-CN'),
        author: currentAccount().name,
        kitName: kit.name,
        sourcePostId: kit.sourcePostId || (DATA.communityKits.find((k) => k.id === kit.sourceKitId)?.sourcePostId) || null,
        items: clone(kit.items).map((it) => {
          // Strip private linkedRecordId / actual paid hints before creating public share snapshot (Scenario 79 & 33)
          const clean = { rowId: it.rowId || createKitRowId(), productId: it.productId, variantId: it.variantId, pendingSpec: Boolean(it.pendingSpec), qty: it.qty, owned: Boolean(it.owned), ownedQty: it.ownedQty };
          if (Array.isArray(it.confirmedBundleUnitIds) && it.confirmedBundleUnitIds.length) {
            clean.confirmedBundleUnitIds = [...it.confirmedBundleUnitIds];
          }
          return clean;
        }),
        showOwned: document.getElementById('shOwned').checked,
        showBudget: document.getElementById('shBudget').checked && ev.budget !== null,
        budget: document.getElementById('shBudget').checked ? ev.budget : null,
        burdenNote: kit.burdenNote || ''
      };
      saveState();
      closeModal();
      location.hash = `#share/${shareId}`;
      renderApp();
    });
  }

  function renderShareView(main, shareId) {
    const snap = state.sharedSnapshots[shareId];
    if (!snap || snap.isPrivate) {
      main.innerHTML = `<div class="empty-box"><h3>${snap && snap.isPrivate ? '该方案已被发布者改回私密，原分享链接不可访问（场景 33）' : '分享链接不存在或已撤回'}</h3><a class="btn btn-dark btn-sm" href="#kits">返回整套方案</a></div>`;
      return;
    }
    const ev = evaluateKit({ items: snap.items, budget: snap.budget });
    const srcPost = snap.sourcePostId ? state.posts.find((p) => p.id === snap.sourcePostId) : null;
    const srcInvalid = Boolean(snap.sourcePostId && (!srcPost || !isPostPublic(srcPost)));
    main.innerHTML = `
      <div class="crumb">
        <div><a href="#kits">← 返回方案工作台</a> &nbsp;/&nbsp; 公开只读分享页 (${esc(snap.id)})</div>
        <span class="badge badge-ok">隐私边界隔离已生效</span>
      </div>
      <section class="panel stack">
        <span class="en">PUBLIC READ-ONLY SHARED KIT</span>
        <h1>${esc(sanitizeKitName(snap.kitName, srcInvalid))}</h1>
        <div class="muted">分享者：${esc(snap.author)} · 生成时间：${esc(snap.createdAt)}${srcInvalid ? ' · 来源：<strong>原内容已不可用</strong>（已剥离失效来源文字/图片/署名与链接）' : ''}</div>
        <div class="panel-tint">
          <strong>隐私验证提示（场景 8 &amp; 79）：</strong>
          此分享页仅包含发布者确认公开的字段。
          ${snap.showBudget ? `发布者已选择公开预算（¥${snap.budget.toLocaleString()}）。` : '<strong>发布者未公开个人预算，此处已隐藏。</strong>'}
          <strong>个人实付价与个人投入统计</strong>、私人备注、AI 咨询记录与搜索历史均已彻底隐藏隔离，无法从本页访问。
        </div>
        <div class="stack">
          ${snap.items.map((it) => {
            const p = getProduct(it.productId);
            if (!p) return '';
            if (it.pendingSpec || !it.variantId) {
              return `
                <div class="quote-row">
                  <div><strong>${esc(p.name)}</strong>（待选规格）×${it.qty}</div>
                  <div><span class="badge badge-warn">待选规格</span></div>
                </div>`;
            }
            const v = getVariant(p, it.variantId);
            const qi = evaluateVariantQuotes(p, v);
            return `
              <div class="quote-row">
                <div>
                  <strong>${esc(p.name)}</strong>（${esc(v.label)}）×${it.qty}
                  ${snap.showOwned && it.owned ? `<span class="badge badge-ok" style="margin-left:6px">分享者沿用已有</span>` : ''}
                </div>
                <div>${qi.hasBudgetPrice ? `官网静态参考价 ¥${qi.budgetPrice.toLocaleString()}（${esc(qi.official.shortBasisTag)} · 非实时）` : '<span class="badge badge-warn">暂无官网参考价</span>'}</div>
              </div>`;
          }).join('')}
        </div>
        <div class="muted">整套参考总价${ev.hasPartialRefOnly ? '（已知小计）' : ''}：<strong>¥${ev.totalRef.toLocaleString()}</strong> · ${KitMath.BUDGET_DISCLAIMER}</div>
      </section>
    `;
  }

  /* ---------- 7. Community & Forum-Driven Category Discovery ---------- */

  function renderPostCard(post) {
    const hobby = state.hobbies.find((h) => h.id === post.hobbyId);
    const hobbyName = post.hobbyId === 'uncategorized'
      ? '暂未归类'
      : (hobby?.name || post.hobbyId);
    const visibleReplies = (post.replies || []).filter((r) => !r.hiddenByAdmin).length;
    const avatarChar = (post.author || '玩').slice(0, 1);
    const avatarTone = `fa${Math.abs((post.id || '0').split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % 4}`;
    const linkedGearList = (post.linkedGearIds || []).map((gid) => ({ gid, g: getProduct(gid) }));
    const thumbImg = post.cover || hobby?.cover || (linkedGearList[0]?.g?.image) || '';
    const isLiked = isPostLikedByCurrent(post.id);
    const isBookmarked = isPostSavedByCurrent(post.id);
    return `
      <article class="fcard" data-post-id="${esc(post.id)}">
        <div class="fbadges">
          <span class="fcat-pill">${esc(hobbyName)}</span>
          <span>${esc(post.type)}</span>
          ${post.updatedAt ? `<span class="badge badge-lime">作者已修订 (${esc(post.updatedAt)})</span>` : ''}
        </div>
        <a class="fread" href="#thread/${post.id}">
          <div style="flex:1;min-width:0">
            <h3>${esc(post.title)}</h3>
            <p>${esc(post.body)}</p>
          </div>
          ${thumbImg ? `<img src="${esc(thumbImg)}" alt="">` : ''}
        </a>
        ${(linkedGearList.length > 0 || post.linkedKitId) ? `
          <div class="fgears">
            ${linkedGearList.map(({ gid, g }) => g
              ? `<a class="fgear" href="#product/${g.id}"><img src="${esc(g.image)}" alt=""><span>${esc(g.brand)} ${esc(g.model)} ↗</span></a>`
              : `<span class="badge badge-warn">关联型号已归档 (${esc(gid)})</span>`).join('')}
            ${post.linkedKitId ? `<a class="fgear" href="#kits"><span>关联整套方案 ↗</span></a>` : ''}
          </div>` : ''}
        <div class="fend">
          <div class="fby">
            <span class="favatar ${avatarTone}">${esc(avatarChar)}</span>
            <a href="#profile/${encodeURIComponent(post.author)}" style="font-weight:650;color:var(--ink)">${esc(post.author)}</a>
            <span>· ${esc(post.createdAt)}</span>
          </div>
          <div class="factions">
            <button type="button" class="like-btn ${isLiked ? 'is-liked' : ''}" data-card-like="${post.id}" aria-label="点赞" aria-pressed="${isLiked ? 'true' : 'false'}" data-like-state="${isLiked ? 'liked' : 'unliked'}">
              <span class="like-icon" aria-hidden="true">${isLiked ? '♥' : '♡'}</span>
              <span class="like-label">点赞</span>
              <span class="like-count" data-like-count="${post.id}">${post.likes || 0}</span>
            </button>
            <button type="button" data-card-save="${post.id}" aria-label="收藏" aria-pressed="${isBookmarked ? 'true' : 'false'}">${isBookmarked ? '已收藏' : '收藏'}</button>
            <a href="#thread/${post.id}">回复 ${visibleReplies}</a>
          </div>
        </div>
      </article>`;
  }

  function renderCommunity(main) {
    const cf = state.communityFilter;
    if (!cf.sort || cf.sort === 'recommend') cf.sort = 'latest';
    if (!cf.scope) cf.scope = 'all'; // all | mine | saved
    const prefill = state.pendingForumPrefill || null;
    const acc = currentAccount();

    let filtered = state.posts.filter((p) => {
      if (!isPostPublic(p)) return false;
      if (cf.hobby !== 'all' && p.hobbyId !== cf.hobby) return false;
      if (cf.type !== 'all' && p.type !== cf.type) return false;
      if (cf.scope === 'mine') {
        if (!acc || p.author !== acc.name) return false;
      } else if (cf.scope === 'saved') {
        if (!isPostSavedByCurrent(p.id)) return false;
      }
      if (cf.q.trim()) {
        const q = cf.q.trim();
        const hitGear = (p.linkedGearIds || []).some((gid) => {
          const g = getProduct(gid);
          return g && (g.name.includes(q) || g.model.includes(q) || g.brand.includes(q));
        });
        if (!(p.title.includes(q) || p.body.includes(q) || hitGear)) return false;
      }
      return true;
    });

    filtered.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
    if (cf.sort === 'hot') {
      filtered = filtered.slice().sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (cf.sort === 'unanswered') {
      filtered = filtered.filter((p) => (p.replies || []).filter((r) => !r.hiddenByAdmin).length === 0);
    }

    const waitingPosts = state.posts
      .filter((p) => isPostPublic(p) && !p.replies?.some(r => !r.hiddenByAdmin))
      .slice()
      .sort((a, b) => (a.replies || []).length - (b.replies || []).length)
      .slice(0, 3);

    const hotTopics = ['#入门选拍', '#旅行挂机', '#手冲入门', '#室内防滑鞋', '#装备对比', '#高风险边界'];

    main.innerHTML = `
      <section id="forumPage">
        <div class="fhero">
          <div>
            <small>COMMUNITY / 玩家社区</small>
            <h1>一起玩，少走弯路。</h1>
            <p>问一个问题，分享一次体验，听听同好的建议。</p>
          </div>
          <button type="button" class="fcta" id="openComposeBtn">+ 发布帖子</button>
        </div>

        <div style="margin-top:16px">
          ${renderScalableCategoryBar({
            barId: 'communityCatBar',
            allLabel: '全部',
            allCount: null,
            items: getPublishedHobbies(),
            activeId: cf.hobby,
            attrName: 'data-fh',
            moreLabel: '全部板块',
            includeUncategorized: true
          })}
        </div>

        <div class="flayout">
          <div>
            <div class="ffilter">
              <input type="search" id="forumSearch" value="${esc(cf.q)}" placeholder="搜索帖子、话题或装备" aria-label="搜索社区帖子">
              <select id="forumTypeSelect" aria-label="按帖子类型筛选">
                ${['all', '新手求助', '经验分享', '装备测评', '作品与技巧'].map((t) => `
                  <option value="${t}" ${cf.type === t ? 'selected' : ''}>${t === 'all' ? '全部类型' : t}</option>
                `).join('')}
              </select>
            </div>

            <div class="fsorts">

              <button type="button" data-fsort="latest" aria-pressed="${cf.sort === 'latest'}">最新</button>
              <button type="button" data-fsort="hot" aria-pressed="${cf.sort === 'hot'}">热门</button>
              <button type="button" data-fsort="unanswered" aria-pressed="${cf.sort === 'unanswered'}">待回答</button>
              <span>${filtered.length} 帖</span>
            </div>

            <div class="post-list">
              ${filtered.length
                ? filtered.map((p) => renderPostCard(p)).join('')
                : `<div class="empty-box"><p class="muted">当前筛选下暂无帖子，试试清空搜索或切换其他兴趣板块。</p></div>`}
            </div>
          </div>

          <aside class="fside">
            <div class="fpersonal">
              <button type="button" data-fscope="all" aria-pressed="${cf.scope === 'all'}">全部帖子</button>
              <button type="button" data-fscope="mine" aria-pressed="${cf.scope === 'mine'}">我的发布</button>
              <button type="button" data-fscope="saved" aria-pressed="${cf.scope === 'saved'}">我的收藏</button>
            </div>

            <div>
              <h3>热门话题</h3>
              <div class="ftags">
                ${hotTopics.map((tag) => `<button type="button" data-ftag="${esc(tag.slice(1))}">${esc(tag)}</button>`).join('')}
              </div>
            </div>

            <div>
              <h3>等你回答</h3>
              ${waitingPosts.map((wp) => {
                const wh = state.hobbies.find((h) => h.id === wp.hobbyId)?.name || '社区';
                const rc = (wp.replies || []).filter((r) => !r.hiddenByAdmin).length;
                return `
                  <a class="fshort" href="#thread/${wp.id}">
                    <small>${esc(wh)} · ${esc(wp.type)}</small>
                    <b>${esc(wp.title)}</b>
                    <span>${rc} 回复</span>
                  </a>`;
              }).join('')}
            </div>

            <div>
              <h3>社区公约</h3>
              <p>分享亲身经历，尊重不同水平的玩家，请勿发布广告、联系方式或他人的隐私信息。</p>
            </div>

            <div>
              <details>
                <summary style="cursor:pointer;font-weight:700;font-size:13.5px;color:var(--ink)">V1.0 演示工具（AI 品类发现 &amp; 初审）</summary>
                <div class="stack" style="margin-top:10px;gap:8px">
                  <div class="muted" style="font-size:12px">论坛发现新兴趣（场景 10/11/46）：</div>
                  <button type="button" class="btn btn-dark btn-sm" data-demo-post="covered">测试1：已有品类覆盖（不新增）</button>
                  <button type="button" class="btn btn-lime btn-sm" data-demo-post="roasting">测试2：咖啡烘焙（普通→自动公开）</button>
                  <button type="button" class="btn btn-outline btn-sm" data-demo-post="freedive">测试3：自由潜水（高风险→拦截）</button>
                  <button type="button" class="btn btn-outline btn-sm" data-demo-post="barefoot">测试4：赤足跑（争议→拦截）</button>
                  <div class="muted" style="font-size:12px;margin-top:4px">社区内容 AI 初审（场景 29）：</div>
                  <button type="button" class="btn btn-outline btn-sm" data-mod-post="normal">提交普通帖（自动公开）</button>
                  <button type="button" class="btn btn-danger btn-sm" data-mod-post="violation">提交疑似违规/广告帖（入待审）</button>
                  <button type="button" class="btn btn-outline btn-sm" data-mod-post="highrisk">提交高风险误导帖（入待审）</button>
                </div>
              </details>
            </div>
          </aside>
        </div>
      </section>
    `;

    bindScalableCategoryBar(main, {
      barId: 'communityCatBar',
      attrName: 'data-fh',
      onSelect: (hid) => {
        state.communityFilter.hobby = hid;
        saveState();
        renderCommunity(main);
      }
    });
    const typeSel = document.getElementById('forumTypeSelect');
    if (typeSel) typeSel.addEventListener('change', (e) => {
      state.communityFilter.type = e.target.value;
      saveState();
      renderCommunity(main);
    });
    main.querySelectorAll('[data-fsort]').forEach((b) => b.addEventListener('click', () => {
      state.communityFilter.sort = b.dataset.fsort;
      saveState();
      renderCommunity(main);
    }));
    main.querySelectorAll('[data-fscope]').forEach((b) => b.addEventListener('click', () => {
      if ((b.dataset.fscope === 'mine' || b.dataset.fscope === 'saved') && state.role === 'guest') {
        openLoginPrompt('查看我的发布或收藏的社区帖子');
        return;
      }
      state.communityFilter.scope = b.dataset.fscope;
      saveState();
      renderCommunity(main);
    }));
    main.querySelectorAll('[data-ftag]').forEach((b) => b.addEventListener('click', () => {
      state.communityFilter.q = b.dataset.ftag;
      saveState();
      renderCommunity(main);
    }));
    bindCommonButtons(main);
    document.getElementById('forumSearch').addEventListener('input', (e) => {
      state.communityFilter.q = e.target.value;
      saveState();
      renderCommunity(main);
    });
    document.getElementById('openComposeBtn').addEventListener('click', () => openComposeModal(null));

    main.querySelectorAll('[data-demo-post]').forEach((b) => {
      b.addEventListener('click', () => runForumDiscoveryPreset(b.dataset.demoPost, main));
    });

    main.querySelectorAll('[data-mod-post]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.role === 'guest') {
          return openLoginPrompt('发帖演示');
        }
        const acc = currentAccount();
        const kind = b.dataset.modPost;
        const id = 'post-mod-' + Date.now();
        const map = {
          normal: {
            title: '周末公园慢跑 20 分钟打卡心得（普通帖自动公开）',
            body: '按照指南跑走结合，全程可以轻松说话，膝盖没有不适。',
            modStatus: 'published',
            modReason: 'AI 初审通过：普通经验分享，自动公开。',
            riskFlag: 'normal'
          },
          violation: {
            title: '加微信领内部渠道 3 折神价羽毛球拍链接（疑似违规广告）',
            body: '私信引流返佣推广，含站外导流。',
            modStatus: 'pending_review',
            modReason: 'AI 初审拦截：疑似站外广告导流与违规推广，转交管理员复核，复核前不公开。',
            riskFlag: 'suspected_violation'
          },
          highrisk: {
            title: '教你在家自己改装高压意式机泄压阀（高风险误导）',
            body: '拆掉泄压阀可以获得更高萃取压力（存在严重安全隐患）。',
            modStatus: 'pending_review',
            modReason: 'AI 初审拦截：高风险操作误导内容，按 P0-01 范围控制规则交由管理员合规审核，不得发布操作步骤。',
            riskFlag: 'high_risk'
          }
        };
        const m = map[kind];
        state.posts.unshift({
          id,
          hobbyId: kind === 'normal' ? 'running' : 'coffee',
          type: '经验分享',
          title: m.title,
          author: acc ? acc.name : '林小满',
          createdAt: '2026-12-13 16:56',
          updatedAt: null,
          body: m.body,
          linkedGearIds: [],
          linkedWikiIds: [],
          linkedKitId: null,
          likes: 0,
          replies: [],
          modStatus: m.modStatus,
          modReason: m.modReason,
          riskFlag: m.riskFlag
        });
        saveState();
        if (m.modStatus === 'published') {
          showToast('AI 初审通过！普通帖已自动公开');
          renderCommunity(main);
        } else {
          showToast(`AI 初审已拦截（${m.riskFlag}），进入管理员待审列表，复核前其他用户不可见`);
          renderCommunity(main);
        }
      });
    });

    if (prefill) {
      state.pendingForumPrefill = null;
      saveState();
      openComposeModal(prefill);
    }
  }

  function runForumDiscoveryPreset(kind, main) {
    if (state.role === 'guest') {
      return openLoginPrompt('发帖演示');
    }
    const presets = {
      covered: {
        title: '新手在家手冲咖啡，水温 90 度和 94 度区别大吗？',
        body: '刚买了一包耶加雪菲，不知道水温怎么选，在全局论坛发个帖问问大家。',
        aiDecision: 'reject_covered',
        riskClass: 'normal',
        rationale: 'AI 需求分析与复核结论：现有「咖啡（品饮/选豆/家庭制作）」品类及「咖啡研磨度与萃取平衡」百科已可直接覆盖此问题，【不支持新增品类】，不生成新品类数据。'
      },
      roasting: {
        title: '想在家烘咖啡豆，从哪里开始？需要注意排烟和温度吗？',
        body: '喝了一年手冲想试试生豆自烘，但现阶段只看到咖啡冲煮，找不到咖啡烘焙品类，请问需要什么入门工具和安全注意？',
        aiDecision: 'support_new',
        riskClass: 'normal',
        rationale: 'AI 需求分析与复核结论：现有咖啡内容偏品饮与冲煮，未覆盖生豆烘焙热源与排烟安全知识，【复核支持新增品类】并归类为普通无争议品类 → 生成「咖啡烘焙」数据并自动公开！',
        draftHobby: {
          id: 'coffee-roasting',
          name: '咖啡烘焙',
          en: 'COFFEE ROASTING',
          depth: 'AI 复核通过 · 自动公开',
          primaryCategory: 'taste',
          entryPaths: [{ category: 'taste', trail: ['味觉生活', '咖啡', '咖啡烘焙'] }],
          tags: ['室内通风', 'AI生成可纠错', '周末2小时'],
          cover: 'assets/coffee.jpg',
          summary: '【AI 生成内容 · 复核自动公开】在家尝试小批量生豆烘焙的入门指南，包含热源通风、银皮清理与防烫基础。',
          timeSlots: ['1h', '2h'],
          spaces: ['indoor'],
          minBudget: 150,
          vibes: ['creative', 'calm'],
          noGear: false,
          riskLevel: 'medium',
          riskLabel: '中低风险 · 注意高温防烫、排烟通风与防火',
          recommendReason: '适合已熟悉手冲风味、想进一步理解烘焙度对酸苦影响的咖啡爱好者。',
          firstStep: '先不要买昂贵专业烘豆机：从 100g 陶锅手网或参加一次烘焙工作室体验课开始，感受一爆声音与豆色变化。',
          safety: {
            source: '家庭厨房用火安全常识 & 精品咖啡家庭烘焙安全资料（AI 整理，支持纠错）',
            region: '中国大陆',
            updatedAt: '2026-12-13',
            reviewedBy: 'AI 复核通过（自动公开，欢迎社区纠错）',
            canSelfTry: ['在强排烟油烟机下方或通风阳台使用小批量家用烘豆器具'],
            needGuidance: ['涉及燃气明火大批量烘焙或改装加热设备时需专业指导'],
            mustStop: ['银皮着火冒明火、室内浓烟触发烟感或设备过热异味时立刻断电/关火'],
            requirements: '环境：必须良好通风并备好耐高温手套与金属冷却盘，远离易燃物。'
          },
          itemPlan: {
            required: ['少量咖啡生豆（200g 起）', '防烫手套与金属冷却筛'],
            borrowable: ['小型热风烘豆机或手网'],
            reusable: ['厨房强排烟油烟机、电子秤与计时器'],
            optional: ['入门家用热风/滚筒烘豆机']
          },
          wikiTerms: ['grind-size'],
          toolType: 'none',
          relatedGearIds: ['cof-bean-yirga']
        }
      },
      freedive: {
        title: '周末想自己去深水池练自由潜水闭气，新手怎么起步？',
        body: '平时会蛙泳，想自学自由潜静态闭气和下潜，社区里还没看到这个品类。',
        aiDecision: 'support_new',
        riskClass: 'high',
        rationale: 'AI 需求分析与复核结论：属于新增品类需求，但涉及浅水昏迷（SWB）与溺水高风险 → 按 P0-01 内容范围控制拦截至后台人工合规审核（仅允许常识/风险提示/装备参考，禁止操作步骤），审核通过前不可公开访问！',
        draftHobby: {
          id: 'freediving',
          name: '自由潜水',
          en: 'FREEDIVING',
          primaryCategory: 'outdoor',
          summary: '高风险水下屏气运动：严禁独自闭气下水，必须持证教练指导。',
          riskLevel: 'high',
          riskLabel: '极高风险 · 严禁独自闭气',
          safetySource: 'AIDA / PADI 自由潜水安全规范（待专业教练复核）'
        }
      },
      barefoot: {
        title: '想尝试极简赤足长跑，听说可以矫正跑姿？',
        body: '看到网上讨论赤足跑和五指鞋跑长距离，但也有人说容易跖骨应力性骨折，想问问社区有没有对应指南。',
        aiDecision: 'support_new',
        riskClass: 'controversial',
        rationale: 'AI 需求分析与复核结论：存在显著医学与训练观点分歧 → 判定【存在争议】，已拦截至后台人工审核，审核通过前不公开。',
        draftHobby: {
          id: 'barefoot-running',
          name: '赤足跑',
          en: 'BAREFOOT RUNNING',
          primaryCategory: 'outdoor',
          summary: '存在争议的跑步方式：过渡过快易致跟腱与足底损伤，需经后台审核后决定是否公开。',
          riskLevel: 'high',
          riskLabel: '争议品类 · 需人工核实证据边界',
          safetySource: '运动医学期刊综述（争议待人工复核）'
        }
      }
    };

    const p = presets[kind];
    const postId = 'post-' + Date.now();
    const newPost = {
      id: postId,
      hobbyId: 'uncategorized',
      type: '新手求助',
      title: p.title,
      author: state.userProfile.name,
      createdAt: '2026-12-13 16:30',
      updatedAt: null,
      body: p.body,
      linkedGearIds: [],
      linkedWikiIds: [],
      linkedKitId: null,
      likes: 1,
      replies: [],
      aiAnalysis: {
        decision: p.aiDecision,
        riskClass: p.riskClass,
        rationale: p.rationale
      }
    };
    state.posts.unshift(newPost);

    if (p.aiDecision === 'support_new') {
      if (p.riskClass === 'normal') {
        if (!state.hobbies.some((h) => h.id === p.draftHobby.id)) {
          state.hobbies.push(p.draftHobby);
        }
        state.categoryProposals.unshift({
          id: 'prop-' + Date.now(),
          sourcePostId: postId,
          sourcePostTitle: p.title,
          author: state.userProfile.name,
          createdAt: '2026-12-13 16:30',
          aiDecision: 'support_new',
          riskClass: 'normal',
          scopeCheckDone: true,
          status: 'auto_published',
          aiRationale: p.rationale,
          draftHobby: p.draftHobby
        });
        showToast('发帖成功！AI 复核支持新增普通无争议品类「咖啡烘焙」，已自动公开（可在探索与搜索访问）');
      } else {
        const existsProp = state.categoryProposals.find((x) => x.draftHobby.id === p.draftHobby.id);
        if (!existsProp) {
          state.categoryProposals.unshift({
            id: 'prop-' + Date.now(),
            sourcePostId: postId,
            sourcePostTitle: p.title,
            author: state.userProfile.name,
            createdAt: '2026-12-13 16:30',
            aiDecision: 'support_new',
            riskClass: p.riskClass,
            scopeCheckDone: false,
            status: 'pending_review',
            aiRationale: p.rationale,
            draftHobby: p.draftHobby
          });
        }
        showToast(`发帖成功！AI 判定「${p.draftHobby.name}」为${p.riskClass === 'high' ? '高风险' : '有争议'}品类，已拦截至后台审核，审核前不可公开访问`);
      }
    } else {
      showToast('发帖成功！AI 复核认为现有「咖啡」品类已覆盖该问题，未生成新品类');
    }

    saveState();
    location.hash = `#thread/${postId}`;
    renderApp();
  }

  function openComposeModal(prefill) {
    if (state.role === 'guest') {
      openLoginPrompt('在社区发帖、提问与回复');
      return;
    }
    const selHobby = prefill?.hobbyId || 'uncategorized';
    const selType = prefill?.type || '新手求助';
    const selGear = (prefill?.linkedGearIds || [])[0] || '';

    openModal('NEW COMMUNITY POST', '发布社区帖子（无对应品类也可直接发帖）', `
      <form id="composeForm" class="stack">
        <div class="split-2">
          <div class="field">
            <label for="cpHobby">所属兴趣（找不到可选「暂未归类」）</label>
            <select id="cpHobby">
              <option value="uncategorized" ${selHobby === 'uncategorized' ? 'selected' : ''}>暂未归类 / 找不到对应品类（发帖本身不会直接建品类）</option>
              ${getPublishedHobbies().map((h) => `<option value="${h.id}" ${selHobby === h.id ? 'selected' : ''}>${esc(h.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="cpType">内容类型</label>
            <select id="cpType">
              ${['新手求助', '经验分享', '装备测评', '作品与技巧'].map((t) => `<option value="${t}" ${selType === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="cpGear">关联装备（可选 · 发布前自动核验关联有效性）</label>
          <select id="cpGear">
            <option value="">不关联具体装备</option>
            ${DATA.products.map((p) => `<option value="${p.id}" ${selGear === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="cpTitle">标题</label>
          <input id="cpTitle" required minlength="5" value="${esc(prefill?.title || '')}" placeholder="例如：想在家烘咖啡豆，从哪里开始？">
        </div>
        <div class="field">
          <label for="cpBody">正文</label>
          <textarea id="cpBody" rows="4" required placeholder="描述你的使用场景、困惑或预算范围..."></textarea>
        </div>
        <div class="row" style="justify-content:flex-end">
          <button type="submit" class="btn btn-lime">检查关联并发布 →</button>
        </div>
      </form>
    `);

    document.getElementById('composeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const hobbyId = document.getElementById('cpHobby').value;
      const type = document.getElementById('cpType').value;
      const gearId = document.getElementById('cpGear').value;
      const title = document.getElementById('cpTitle').value.trim();
      const body = document.getElementById('cpBody').value.trim();
      const postId = 'post-' + Date.now();
      state.posts.unshift({
        id: postId,
        hobbyId,
        type,
        title,
        author: state.userProfile.name,
        createdAt: '2026-12-13 16:32',
        updatedAt: null,
        body,
        linkedGearIds: gearId ? [gearId] : [],
        linkedWikiIds: [],
        linkedKitId: null,
        likes: 0,
        replies: [],
        aiAnalysis: hobbyId === 'uncategorized'
          ? { decision: 'pending', riskClass: 'normal', rationale: '发帖本身不会创建品类。该帖子已进入后台 AI 需求分析队列。' }
          : null
      });
      saveState();
      closeModal();
      showToast('发布成功！关联对象已核验并同步至对应入口');
      location.hash = `#thread/${postId}`;
    });
  }

  function renderThread(main, id) {
    const post = state.posts.find((p) => p.id === id);
    if (!post) {
      main.innerHTML = `<div class="empty-box"><h3>未找到该讨论帖</h3><a class="btn btn-dark btn-sm" href="#community">返回社区</a></div>`;
      return;
    }
    if ((post.modStatus === 'pending_review' || post.modStatus === 'rejected') && state.role !== 'admin') {
      main.innerHTML = `
        <div class="crumb"><a href="#community">← 返回社区</a></div>
        <div class="panel-danger stack">
          <span class="badge badge-danger" style="justify-self:start">内容未公开访问受限（场景 29 &amp; 68）</span>
          <h2>该帖子处于${post.modStatus === 'rejected' ? '已驳回' : '管理员待审'}状态，不可公开查看</h2>
          <p>${esc(post.modReason || '复核前与驳回后，其他用户不能通过社区列表、搜索或直达链接查看。')}</p>
          <div class="row">
            <a class="btn btn-dark btn-sm" href="#admin">管理员视角：前往社区审核队列 →</a>
            <a class="btn btn-outline btn-sm" href="#community">返回社区</a>
          </div>
        </div>`;
      return;
    }
    const viewerAcc = currentAccount();
    const isThreadRestricted = Boolean((post.hiddenByAdmin || post.isPrivate || post.retracted) && state.role !== 'admin');
    const isViewerAuthor = Boolean(viewerAcc && viewerAcc.name === post.author);
    const canAuthorManage = Boolean(isViewerAuthor && !post.deletedByAccountClosure);
    const hideBodyPreview = isThreadRestricted && !isViewerAuthor;
    const threadLiked = isPostLikedByCurrent(post.id);
    const hobby = state.hobbies.find((h) => h.id === post.hobbyId);
    const visibleReplies = (post.replies || []).map((r, idx) => ({ r, idx })).filter((x) => !x.r.hiddenByAdmin || state.role === 'admin');

    main.innerHTML = `
      <div class="crumb">
        <div>
          <a href="#community">← 返回社区</a>
          ${hobby ? `&nbsp;/&nbsp; <a href="#hobby/${hobby.id}">${esc(hobby.name)}指南 ↗</a>` : ' &nbsp;/&nbsp; 暂未归类讨论'}
        </div>
        <div class="row">
          ${canAuthorManage ? `
            <button type="button" class="btn btn-outline btn-sm" id="retractPostBtn">${post.retracted ? '恢复此帖（恢复 AI 引用）' : '撤回此帖（测试 AI 引用失效 · 场景19）'}</button>
            <button type="button" class="btn btn-outline btn-sm" id="editPostBtn">作者修订原帖</button>
          ` : `<span class="badge" data-author-guard="readonly">仅原帖作者可撤回/修订</span>`}
          ${hideBodyPreview ? '' : '<button class="btn btn-outline btn-sm" data-report-reply="-1">举报主帖</button>'}
          <button type="button" class="btn ${threadLiked ? 'btn-lime' : 'btn-outline'} btn-sm like-btn" id="likePostBtn" aria-label="点赞" aria-pressed="${threadLiked ? 'true' : 'false'}" data-like-state="${threadLiked ? 'liked' : 'unliked'}" ${hideBodyPreview ? 'disabled' : ''}>
            <span class="like-icon" aria-hidden="true">${threadLiked ? '♥' : '♡'}</span>
            <span class="like-label">点赞</span>
            <span class="like-count" data-like-count="${post.id}">${post.likes || 0}</span>
          </button>
        </div>
      </div>

      ${post.deletedByAccountClosure ? `<div class="panel-danger" style="margin-bottom:14px"><strong>[原内容已删除 · 场景 57]</strong> 原作者账号已注销，旧链接不再展示被删除的正文、作品或署名；下方其他用户的回复已按规则保留。</div>` : ''}
      ${post.retracted ? `<div class="panel-warn" style="margin-bottom:14px"><strong>[本帖已撤回 · 场景 19 &amp; 68]</strong> 作者已撤回该内容，其他普通用户不可从卡片、搜索、推荐或旧链预览正文，AI 再次回答时不再沿用此帖作为体验依据。</div>` : ''}
      ${post.hiddenByAdmin ? `<div class="panel-danger" style="margin-bottom:14px"><strong>[本帖已隐藏 · 场景 68]</strong> 该内容已被管理员隐藏，其他普通用户不可查看正文。</div>` : ''}

      <article class="panel stack">
        <div class="post-meta">
          <span class="badge badge-dark">${esc(post.type)}</span>
          <span class="badge">${esc(hobby ? hobby.name : '暂未归类')}</span>
          <span>作者：<a href="#profile/${encodeURIComponent(post.author)}" style="font-weight:700;text-decoration:underline">${esc(post.author)}</a></span>
          <span>发布于 ${esc(post.createdAt)}</span>
          ${post.updatedAt ? `<span class="badge badge-lime">最后修订：${esc(post.updatedAt)}</span>` : ''}
        </div>
        <h1 style="font-size:clamp(22px,2.4vw,30px)">${hideBodyPreview ? '原内容已不可用' : esc(post.title)}</h1>
        <p style="font-size:15.5px;line-height:1.75">${hideBodyPreview ? '原内容已不可用（已撤回、隐藏或转私密，不再向其他用户展示正文）。' : esc(post.body)}</p>

        ${post.aiAnalysis ? `
          <div class="panel-tint">
            <span class="badge badge-ai">AI 需求分析与复核记录</span>
            <p style="margin-top:6px">${esc(post.aiAnalysis.rationale)}</p>
            ${post.aiAnalysis.riskClass === 'high' || post.aiAnalysis.riskClass === 'controversial'
              ? `<div class="row" style="margin-top:8px">
                  <a class="btn btn-dark btn-sm" href="#admin">去后台维护台查看拦截记录 →</a>
                  <a class="btn btn-outline btn-sm" href="#hobby/${post.aiAnalysis.riskClass === 'high' ? 'freediving' : 'barefoot-running'}">测试直达链接拦截效果</a>
                </div>`
              : post.aiAnalysis.decision === 'support_new'
                ? `<div class="row" style="margin-top:8px"><a class="btn btn-lime btn-sm" href="#hobby/coffee-roasting">访问已自动公开的「咖啡烘焙」指南 →</a></div>`
                : ''}
          </div>` : ''}

        <!-- Linked Gear & Retired Gear Graceful Handling -->
        ${(post.linkedGearIds || []).length ? `
          <div style="border-top:1px solid var(--line);padding-top:12px" class="stack">
            <strong>关联装备与方案：</strong>
            <div class="row">
              ${post.linkedGearIds.map((gid) => {
                const g = getProduct(gid);
                if (g) return `<a class="btn btn-outline btn-sm" href="#product/${g.id}">${esc(g.name)} ↗</a>`;
                const reason = (post.retiredGearNotes && post.retiredGearNotes[gid]) || '原关联对象已失效归档，未自动转移至其他型号。';
                return `<div class="panel-warn" style="width:100%;font-size:13px"><strong>[关联对象失效说明]</strong> ${esc(reason)}</div>`;
              }).join('')}
            </div>
          </div>` : ''}
      </article>

      <section class="panel stack" style="margin-top:16px">
        <h3>全部回复 (${visibleReplies.length})</h3>
        ${visibleReplies.length === 0 ? `<p class="muted">暂无公开回复，欢迎分享你的真实体验。</p>` : visibleReplies.map(({ r, idx }) => `
          <div style="border-top:1px solid #eceee8;padding-top:10px">
            <div class="between">
              <div class="post-meta">
                <a href="#profile/${encodeURIComponent(r.author)}" style="font-weight:700;text-decoration:underline">${esc(r.author)}</a> · ${esc(r.time)}
                ${r.hiddenByAdmin ? '<span class="badge badge-danger">[管理员已隐藏 · 仅管理员可见]</span>' : ''}
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-report-reply="${idx}">举报此回复</button>
            </div>
            <p style="margin-top:4px">${esc(r.body)}</p>
          </div>
        `).join('')}
        <form id="replyForm" class="stack" style="border-top:1px solid var(--line);padding-top:12px">
          <div class="field">
            <label for="replyInput">写下你的经验或追问（使用统一社区身份署名）</label>
            <textarea id="replyInput" rows="3" required placeholder="请尽量说明你的使用场景或依据..."></textarea>
          </div>
          <div class="row" style="justify-content:flex-end">
            <button type="submit" class="btn btn-dark">发布回复</button>
          </div>
        </form>
      </section>
    `;

    const retractBtn = document.getElementById('retractPostBtn');
    if (retractBtn) retractBtn.addEventListener('click', () => {
      if (!canAuthorManage) {
        showToast('仅原帖作者可撤回或恢复此帖');
        return;
      }
      post.retracted = !post.retracted;
      saveState();
      showToast(post.retracted ? '已撤回此帖：AI 再次回答时将不再引用该失效依据' : '已恢复此帖');
      renderThread(main, id);
    });

    document.getElementById('likePostBtn').addEventListener('click', () => {
      if (hideBodyPreview) {
        showToast('原内容已不可用，无法点赞');
        return;
      }
      if (state.role === 'guest') {
        openLoginPrompt('为社区帖子点赞');
        return;
      }
      const acc = currentAccount();
      if (!acc) return;
      if (!Array.isArray(acc.likedPostIds)) acc.likedPostIds = [];
      if (acc.likedPostIds.includes(post.id)) {
        acc.likedPostIds = acc.likedPostIds.filter((x) => x !== post.id);
        post.likes = Math.max(0, (post.likes || 1) - 1);
      } else {
        acc.likedPostIds.push(post.id);
        post.likes = (post.likes || 0) + 1;
        acc.notifications.unshift({
          id: 'ntf-like-' + Date.now(),
          type: 'A', typeLabel: '社区互动',
          title: `普通点赞通知：帖子「${post.title.slice(0, 18)}」获赞`,
          body: '日常点赞仅产生站内消息，不发送邮件/短信。',
          channels: ['仅站内消息'],
          link: `#thread/${post.id}`,
          time: '刚刚',
          read: false,
          privateTo: acc.id
        });
      }
      saveState();
      renderThread(main, id);
    });

    main.querySelectorAll('[data-report-reply]').forEach((b) => {
      b.addEventListener('click', () => {
        const rIdx = Number(b.dataset.reportReply);
        const target = rIdx === -1 ? post : post.replies[rIdx];
        if (!target) return;
        if (!currentAccount()) return openLoginPrompt('举报内容');
        if (!confirm('确认举报该内容涉嫌危险误导或信息失实？')) return;
        const reporter = currentAccount()?.name || '热心用户';
        state.reports.unshift({
          id: 'rep-' + Date.now(),
          postId: post.id,
          replyIndex: rIdx,
          targetAuthor: target.author,
          targetSnippet: target.body.slice(0, 80),
          reporter,
          reason: '涉嫌危险误导或信息失实',
          createdAt: '2026-12-13 16:57',
          aiSuggestion: 'AI 结合讨论上下文建议：需管理员人工核实是否存在误导，AI 建议本身不触发任何账号处罚。',
          status: 'open',
          adminReason: '',
          appealText: '',
          appealResult: '',
          auditLog: [
            { time: '2026-12-13 16:57', actor: reporter, action: '提交举报（未自动处罚）' },
            { time: '2026-12-13 16:57', actor: 'AI 审核建议', action: '生成核查建议，等待管理员决定' }
          ]
        });
        saveState();
        showToast('举报已提交！AI 仅提供核查建议不会直接处罚，管理员可在维护台处理');
      });
    });

    const editBtn = document.getElementById('editPostBtn');
    if (editBtn) editBtn.addEventListener('click', () => {
      if (!canAuthorManage) {
        showToast('仅原帖作者可修订原帖');
        return;
      }
      openModal('EDIT POST', '修订原帖（全局、品类与装备页入口同步更新）', `
        <form id="editPostForm" class="stack">
          <div class="field"><label for="epBody">补充修订内容</label><textarea id="epBody" rows="4">${esc(post.body)}</textarea></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-lime">保存修订</button></div>
        </form>
      `);
      document.getElementById('editPostForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!canAuthorManage) {
          closeModal();
          showToast('仅原帖作者可保存修订');
          return;
        }
        post.body = document.getElementById('epBody').value.trim();
        post.updatedAt = '2026-12-13 16:35';
        saveState();
        closeModal();
        showToast('原帖修订已同步至全局社区、品类社区与关联装备页');
        renderThread(main, id);
      });
    });

    document.getElementById('replyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.role === 'guest') {
        openLoginPrompt('参与社区回复与互动');
        return;
      }
      const txt = document.getElementById('replyInput').value.trim();
      if (!txt) return;
      const authorName = currentAccount()?.name || state.userProfile.name;
      post.replies.push({ author: authorName, time: '刚刚', body: txt });
      saveState();
      renderThread(main, id);
      showToast(`已以统一社区身份「${authorName}」发布回复`);
    });
  }

  /* ---------- 8. Personal Center (#account) ---------- */

  function renderAccount(main) {
    window.R2P_V1_EXT.renderAccountView(extCtx(), main);
  }

  /* ---------- 9. Admin / Maintenance Console (8 Responsibilities) ---------- */

  function renderAdmin(main) {
    const tab = state.adminTab;
    const permRevoked = !!(state.remed && state.remed.adminPermRevoked);
    const isAdmin = state.role === 'admin' && !permRevoked;
    const pendingProps = state.categoryProposals.filter((p) => p.status === 'pending_review').length;
    const pendingCorr = state.corrections.filter((c) => c.status === 'pending').length;
    const pendingModPosts = state.posts.filter((p) => p.modStatus === 'pending_review').length;
    const openReports = (state.reports || []).filter((r) => r.status === 'open' || r.status === 'appeal_submitted').length;

    let panelHtml = '';
    if (tab === 'categories') {
      panelHtml = `
        <section class="stack">
          <div class="panel-tint">
            <strong>P0-01 内容范围控制与分级发布（场景 11、28 &amp; 46 · 已取消旧专业凭证门槛）：</strong>
            低风险允许基础教程；<strong>高风险场景仅限基本常识、合规风险提示与装备选择参考，含操作步骤或安全保证即便附带免责声明也不得发布！</strong>管理员按内容范围合规审核，无需外部专业凭证。
          </div>
          ${state.categoryProposals.map((prop) => `
            <article class="panel stack">
              <div class="between">
                <div class="row">
                  <span class="badge ${prop.containsOperationalSteps ? 'badge-danger' : prop.riskClass === 'high' ? 'badge-warn' : prop.riskClass === 'controversial' ? 'badge-warn' : 'badge-ok'}">
                    ${prop.containsOperationalSteps ? '高风险超范围（含操作步骤·禁发）' : prop.riskClass === 'high' ? '高风险合规范围（常识/风险/装备）' : prop.riskClass === 'controversial' ? '有争议（人工审核）' : '普通无争议'}
                  </span>
                  <span class="badge badge-dark">状态：${{ pending_review: '待审核（未公开）', auto_published: '已自动公开', published: '合规审核已公开', rejected: '已驳回' }[prop.status]}</span>
                </div>
                <span class="muted">触发时间：${esc(prop.createdAt)}</span>
              </div>
              <h3>候选新品类：${esc(prop.draftHobby.name)} (${esc(prop.draftHobby.en)})</h3>
              <div class="muted">来源帖子：<a href="#thread/${prop.sourcePostId}" style="text-decoration:underline">${esc(prop.sourcePostTitle)}</a>（作者：${esc(prop.author)}）</div>
              <div class="panel-tint" style="font-size:13.5px"><strong>AI 判断与范围核查依据：</strong>${esc(prop.aiRationale)}</div>
              <div style="font-size:13.5px"><strong>生成草稿简介：</strong>${esc(prop.draftHobby.summary)}</div>
              ${prop.status === 'pending_review' ? `
                <div class="between" style="border-top:1px solid var(--line);padding-top:12px">
                  <div class="row">
                    ${prop.containsOperationalSteps ? `
                      <span class="badge badge-danger">P0-01 拦截：高风险操作步骤（含免责声明）禁止发布</span>
                    ` : prop.riskClass === 'high' ? `
                      <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--ok-ink)">
                        <input type="checkbox" data-scope-check="${prop.id}" ${prop.scopeCheckDone ? 'checked' : ''} ${!isAdmin ? 'disabled' : ''}> 已核查合规范围（仅常识/风险/装备，不含操作步骤）
                      </label>` : '<span class="muted">请管理员核实争议边界后决定是否公开</span>'}
                    <a class="btn btn-outline btn-sm" href="#hobby/${prop.draftHobby.id}">验证当前直达链接不可访问 ↗</a>
                  </div>
                  <div class="row">
                    <button type="button" class="btn btn-danger btn-sm" data-reject-prop="${prop.id}" ${!isAdmin ? 'disabled' : ''}>驳回不建类</button>
                    <button type="button" class="btn btn-lime btn-sm" data-approve-prop="${prop.id}" ${!isAdmin || prop.containsOperationalSteps || (prop.riskClass === 'high' && !prop.scopeCheckDone) ? 'disabled' : ''}>
                      合规通过并公开上线
                    </button>
                  </div>
                </div>` : ''}
            </article>
          `).join('')}
          ${window.R2P_REMED ? window.R2P_REMED.renderCategoryMergePanel(extCtx(), isAdmin) : ''}
        </section>`;
    } else if (tab === 'corrections') {
      panelHtml = `
        <section class="stack">
          <div class="panel-tint">
            <strong>知识与装备纠错闭环（场景 5, 9 &amp; 28）：</strong>
            普通用户仅可提交纠错，不能直接修改公共记录或审核发布；管理员核实来源并发布修订后，所有入口同步生效并留存修订记录。
          </div>
          ${state.corrections.map((c) => `
            <article class="panel stack">
              <div class="between">
                <div class="row">
                  <span class="badge badge-dark">${c.targetType === 'wiki' ? '百科纠错' : c.targetType === 'gear' ? '装备纠错' : '安全/AI纠错'}</span>
                  <strong>${esc(c.targetName)}</strong>
                  <span class="badge ${c.status === 'pending' ? 'badge-warn' : 'badge-ok'}">${c.status === 'pending' ? '待处理' : '已核实修订'}</span>
                </div>
                <span class="muted">提交人：${esc(c.submitter)} · ${esc(c.createdAt)}</span>
              </div>
              <div><strong>指出问题：</strong>${esc(c.issue)}</div>
              <div class="muted"><strong>提供依据：</strong>${esc(c.evidence)}</div>
              ${c.status === 'pending' ? `
                <div class="row" style="justify-content:flex-end">
                  <button type="button" class="btn btn-lime btn-sm" data-approve-corr="${c.id}" ${!isAdmin ? 'disabled' : ''}>${isAdmin ? '核实通过并同步发布修订 →' : '仅管理员可核实修改公共记录'}</button>
                </div>` : `<div class="muted">处理备注：${esc(c.reviewerNote)}</div>`}
            </article>
          `).join('')}
        </section>`;
    } else if (tab === 'channels') {
      panelHtml = `
        <section class="stack">
          <div class="panel-tint between">
            <div>
              <strong>静态参考价与数据授权治理台（方案 A · 场景 12, 15, 48 &amp; 74）：</strong>
              MVP 已取消周期核价、规格轮询、实时比价及 24h/7d 统一过期线。首次收录建档官网双价与获准渠道静态样本，后续由人工核对与用户反馈触发复核；查看、保存与重开方案外部询价请求为 0。
            </div>
            <span class="badge badge-ok">零轮询 · 人工复核维护</span>
          </div>
          ${window.R2P_REMED ? window.R2P_REMED.renderChannelLedgerPanel(extCtx(), isAdmin) : ''}
          <article class="panel stack">
            <h4>静态收录、人工复核与撤权处置日志（脱敏，不含密钥、凭据与禁留正文）</h4>
            <div class="stack" style="font-size:13px">
              ${state.channelLogs.slice(0, 8).map((l) => `
                <div><span class="badge ${l.level === 'error' ? 'badge-danger' : l.level === 'warn' ? 'badge-warn' : ''}">${esc(l.time)} · ${esc(l.channel)}</span> ${esc(l.msg)}</div>
              `).join('')}
            </div>
          </article>
        </section>`;
    } else if (tab === 'moderation') {
      const modPosts = state.posts.filter((p) => p.modStatus === 'pending_review' || p.modStatus === 'rejected');
      panelHtml = `
        <section class="stack">
          <div class="panel-tint">
            <strong>社区内容复核与举报申诉（场景 29 &amp; 30）：</strong>
            AI 初审拦截的帖子复核前/驳回后不对其他用户公开；举报内容时 AI 仅提供建议不直接处罚，管理员隐藏后作者可申诉，复核撤销后恢复可见性并保留完整追溯记录。
          </div>
          <h3>待审 / 已驳回帖子队列 (${modPosts.length})</h3>
          ${modPosts.length === 0 ? `<p class="muted">当前无待审帖子（可在「社区」页点击「测试违规/高风险帖入待审」生成）。</p>` : modPosts.map((p) => `
            <article class="panel stack">
              <div class="between">
                <div class="row">
                  <span class="badge badge-danger">${esc(p.riskFlag || '待审')}</span>
                  <span class="badge badge-dark">${p.modStatus === 'rejected' ? '已驳回（不公开）' : '待管理员复核（未公开）'}</span>
                  <strong>${esc(p.title)}</strong>
                </div>
                <span class="muted">作者：${esc(p.author)}</span>
              </div>
              <div class="muted">${esc(p.modReason)}</div>
              ${p.modStatus === 'pending_review' ? `
                <div class="row" style="justify-content:flex-end">
                  <button type="button" class="btn btn-danger btn-sm" data-mod-decide="reject" data-mod-id="${p.id}" ${!isAdmin ? 'disabled' : ''}>驳回（保持不可见）</button>
                  <button type="button" class="btn btn-lime btn-sm" data-mod-decide="approve" data-mod-id="${p.id}" ${!isAdmin ? 'disabled' : ''}>复核通过并公开</button>
                </div>` : ''}
            </article>
          `).join('')}

          <h3 style="margin-top:10px">举报与申诉复核队列 (${(state.reports || []).length})</h3>
          ${(state.reports || []).map((r) => `
            <article class="panel stack">
              <div class="between">
                <div class="row">
                  <span class="badge badge-warn">举报${r.replyIndex === -1 ? '主帖' : '回复'} · 状态：${{ open: '待管理员核实（未处罚）', hidden: '已隐藏（等待作者申诉）', dismissed: '已核实保留', appeal_submitted: '作者已提交申诉（待复核）', appeal_reversed: '申诉成功（已撤销隐藏并恢复可见）', appeal_upheld: '申诉驳回（维持隐藏）' }[r.status]}</span>
                  <strong>被举报作者：${esc(r.targetAuthor)}</strong>
                </div>
                <span class="muted">举报人：${esc(r.reporter)} · ${esc(r.createdAt)}</span>
              </div>
              <div><strong>内容摘录：</strong>${esc(r.targetSnippet)}</div>
              <div class="panel-tint" style="font-size:13px">${esc(r.aiSuggestion)}</div>
              ${r.appealText ? `<div class="panel-warn" style="font-size:13px"><strong>作者申诉材料：</strong>${esc(r.appealText)}</div>` : ''}
              <div class="row" style="justify-content:flex-end">
                ${r.status === 'open' ? `
                  <button type="button" class="btn btn-outline btn-sm" data-rep-act="dismiss" data-rep-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>核实无误·保留内容</button>
                  <button type="button" class="btn btn-danger btn-sm" data-rep-act="hide" data-rep-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>隐藏内容并通知作者申诉</button>
                ` : r.status === 'appeal_submitted' ? `
                  <button type="button" class="btn btn-outline btn-sm" data-rep-act="uphold" data-rep-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>维持隐藏</button>
                  <button type="button" class="btn btn-lime btn-sm" data-rep-act="reverse" data-rep-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>撤销隐藏并恢复原有可见性 →</button>
                ` : ''}
              </div>
              <details>
                <summary class="muted" style="cursor:pointer">查看后台完整追溯记录 (${r.auditLog.length} 条)</summary>
                <ul style="padding-left:18px;margin-top:6px;font-size:12.5px">
                  ${r.auditLog.map((l) => `<li>${esc(l.time)} · <strong>${esc(l.actor)}</strong>：${esc(l.action)}</li>`).join('')}
                </ul>
              </details>
            </article>
          `).join('')}
        </section>`;
    } else if (tab === 'aiGov') {
      panelHtml = window.R2P_V1_EXT.renderAiGovernancePanel(extCtx(), isAdmin);
    } else {
      panelHtml = `
        <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
          ${window.R2P_V1_EXT.renderMetricsPanel(esc)}
          <article class="panel stack">
            <span class="en">5. COMMUNITY MODERATION</span>
            <h4>社区治理与举报申诉</h4>
            <p class="muted">总帖数：${state.posts.length} · 待审帖：${pendingModPosts} · 待处理举报/申诉：${openReports}。</p>
          </article>
          <article class="panel stack">
            <span class="en">6. USERS &amp; ROLES (STRICT V1.0)</span>
            <h4>用户与权限管理（仅两种账号角色 · P0-01 取消专业凭证）</h4>
            <p class="muted">V1.0 仅设<strong>普通用户</strong>与<strong>管理员</strong>两种账号角色（游客为未登录状态）。已取消旧专业凭证门槛，高风险内容由管理员按内容范围控制规则审核（禁发操作步骤与安全保证）。</p>
          </article>
          <article class="panel stack">
            <span class="en">7. AI ELIGIBILITY &amp; COST</span>
            <h4>AI 资格与每日次数（仅登录可用）</h4>
            <p class="muted">游客不可调用 AI；注册用户当前每日上限：${state.aiGov.dailyLimit} 次/天（跨登录方式共用，失败不扣次）。V1.0 预留付费会员扩展，暂不开放订阅。</p>
          </article>
          <article class="panel stack">
            <span class="en">8. OPERATIONS ANALYTICS</span>
            <h4>未满足搜索热词（指导扩充）</h4>
            <ul style="padding-left:18px;font-size:13px">
              ${state.searchGaps.map((g) => `<li><strong>${esc(g.query)}</strong>（${g.count} 次）— ${esc(g.note)}</li>`).join('')}
            </ul>
          </article>
        </div>`;
    }

    main.innerHTML = `
      <div class="section-head" style="margin-top:8px">
        <div>
          <span class="en">ADMIN &amp; MAINTENANCE CONSOLE · 8 RESPONSIBILITIES</span>
          <h2>平台后台维护台（品类 / 知识 / 采集 / 社区 / AI 治理 / 运营）</h2>
        </div>
        <a class="btn btn-outline btn-sm" href="#explore">返回前台页面</a>
      </div>

      ${!isAdmin ? `
        <div class="panel-danger between" style="margin-bottom:14px">
          <span><strong>[${permRevoked ? '管理员权限已撤销 · 场景 54' : '权限边界 · 场景 28'}]</strong> ${permRevoked ? '当前会话的管理员权限已被撤销，所有审核与额度修改操作均被拒绝且原记录不变；重新授权后仅允许新发起的有效操作。' : '当前身份不是管理员：普通用户仅可提交纠错，无权直接修改公共记录、审核发布或处理举报。'}</span>
          ${permRevoked ? `<button type="button" class="btn btn-dark btn-sm" id="restoreAdminPermTopBtn">重新授权管理员</button>` : `<button type="button" class="btn btn-dark btn-sm" id="switchToAdminNowBtn">切换为管理员视角</button>`}
        </div>` : ''}

      <div class="chip-row" style="margin-bottom:18px">
        <button type="button" class="chip ${tab === 'categories' ? 'active' : ''}" data-ad-tab="categories">1. 品类审核 (${pendingProps})</button>
        <button type="button" class="chip ${tab === 'corrections' ? 'active' : ''}" data-ad-tab="corrections">2. 知识与纠错 (${pendingCorr})</button>
        <button type="button" class="chip ${tab === 'channels' ? 'active' : ''}" data-ad-tab="channels">3–4. 装备与采集监控</button>
        <button type="button" class="chip ${tab === 'moderation' ? 'active' : ''}" data-ad-tab="moderation">5. 社区审核与举报申诉 (${pendingModPosts + openReports})</button>
        <button type="button" class="chip ${tab === 'aiGov' ? 'active' : ''}" data-ad-tab="aiGov">6. AI 治理与预算风控 (${state.aiGov.aiErrorReports.filter((r) => r.status === 'open').length})</button>
        <button type="button" class="chip ${tab === 'ops' ? 'active' : ''}" data-ad-tab="ops">7–8. 效果报表与运营分析</button>
      </div>
      ${panelHtml}
    `;

    if (tab === 'aiGov') {
      window.R2P_V1_EXT.bindAiGovernanceEvents(extCtx(), main, isAdmin, () => renderAdmin(main));
    }
    if (tab === 'categories' && window.R2P_REMED) {
      window.R2P_REMED.bindCategoryMergeEvents(extCtx(), isAdmin, () => renderAdmin(main));
    }
    if (tab === 'channels' && window.R2P_REMED) {
      window.R2P_REMED.bindChannelLedgerEvents(extCtx(), main, isAdmin, () => renderAdmin(main));
    }
    const restPermTop = document.getElementById('restoreAdminPermTopBtn');
    if (restPermTop) restPermTop.addEventListener('click', () => {
      state.remed.adminPermRevoked = false;
      saveState();
      showToast('已重新授权管理员，仅允许新发起的有效操作');
      renderAdmin(main);
    });

    const swAdmin = document.getElementById('switchToAdminNowBtn');
    if (swAdmin) swAdmin.addEventListener('click', () => {
      state.role = 'admin';
      saveState();
      renderAdmin(main);
    });

    const sim7 = document.getElementById('run7DaySimBtn');
    if (sim7) sim7.addEventListener('click', () => {
      state.cadenceSimResult = { ts: '2026-12-13 16:58', hot: 7, normal: 7, longtail: 1, filteredPromos: 4 };
      state.channelLogs.unshift({ time: '刚刚', channel: 'scheduler', level: 'info', msg: '完成 7 天周期模拟：热门7次/普通7次/冷门1次；入库前过滤4条限时价，未写入历史/预算/AI' });
      saveState();
      showToast('7天周期与限时价过滤模拟完成');
      renderAdmin(main);
    });

    main.querySelectorAll('[data-mod-decide]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const p = state.posts.find((x) => x.id === b.dataset.modId);
        if (!p) return;
        p.modStatus = b.dataset.modDecide === 'approve' ? 'published' : 'rejected';
        saveState();
        showToast(p.modStatus === 'published' ? '管理员已批准公开该帖' : '管理员已驳回该帖（其他用户不可见）');
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-rep-act]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const rep = state.reports.find((x) => x.id === b.dataset.repId);
        if (!rep) return;
        const act = b.dataset.repAct;
        const post = state.posts.find((x) => x.id === rep.postId);
        const replyObj = rep.replyIndex === -1 ? post : post && post.replies ? post.replies[rep.replyIndex] : null;
        const targetAcc = Object.values(state.accounts).find((a) => a.name === rep.targetAuthor) || state.accounts.member_a;

        if (act === 'hide') {
          rep.status = 'hidden';
          rep.adminReason = '管理员核实内容表述易引歧义，暂予隐藏，作者可提交申诉。';
          if (replyObj) replyObj.hiddenByAdmin = true;
          rep.auditLog.push({ time: '刚刚', actor: '平台管理员', action: '隐藏内容并下发审核通知' });
          targetAcc.notifications.unshift({
            id: 'ntf-hide-' + Date.now(), type: 'C', typeLabel: '审核通知',
            title: '你的内容已被管理员暂时隐藏（可申诉）',
            body: `处理理由：${rep.adminReason} 可前往个人中心查看并提交申诉材料。`,
            channels: ['站内消息'], link: '#account', time: '刚刚', read: false, privateTo: targetAcc.id
          });
        } else if (act === 'dismiss') {
          rep.status = 'dismissed';
          rep.auditLog.push({ time: '刚刚', actor: '平台管理员', action: '核实无违规，保留原内容' });
        } else if (act === 'reverse') {
          rep.status = 'appeal_reversed';
          rep.appealResult = '经复核，作者说明合理，撤销原隐藏决定并恢复原有可见性。';
          if (replyObj) replyObj.hiddenByAdmin = false;
          rep.auditLog.push({ time: '刚刚', actor: '平台管理员', action: `复核申诉通过：${rep.appealResult}` });
          targetAcc.notifications.unshift({
            id: 'ntf-rev-' + Date.now(), type: 'C', typeLabel: '审核通知',
            title: '申诉复核结果：已撤销隐藏并恢复内容可见性',
            body: rep.appealResult,
            channels: ['站内消息'], link: `#thread/${rep.postId}`, time: '刚刚', read: false, privateTo: targetAcc.id
          });
        } else if (act === 'uphold') {
          rep.status = 'appeal_upheld';
          rep.auditLog.push({ time: '刚刚', actor: '平台管理员', action: '复核维持原隐藏决定' });
        }
        saveState();
        showToast('管理员审核决定已生效并写入后台追溯日志');
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-ad-tab]').forEach((b) => b.addEventListener('click', () => {
      state.adminTab = b.dataset.adTab;
      saveState();
      renderAdmin(main);
    }));

    main.querySelectorAll('[data-scope-check]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const prop = state.categoryProposals.find((p) => p.id === chk.dataset.scopeCheck);
        if (prop) prop.scopeCheckDone = chk.checked;
        saveState();
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-approve-prop]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const prop = state.categoryProposals.find((p) => p.id === b.dataset.approveProp);
        if (!prop) return;
        if (prop.containsOperationalSteps) {
          showToast('P0-01 拦截：高风险操作步骤（含免责声明）禁止发布');
          return;
        }
        if (prop.riskClass === 'high' && !prop.scopeCheckDone) {
          showToast('请先核查并确认该高风险品类符合合规内容范围（仅限常识/风险/装备参考）');
          return;
        }
        prop.status = 'published';
        if (!state.hobbies.some((h) => h.id === prop.draftHobby.id)) {
          state.hobbies.push({
            id: prop.draftHobby.id,
            name: prop.draftHobby.name,
            en: prop.draftHobby.en,
            depth: '审核通过 · 已公开',
            primaryCategory: prop.draftHobby.primaryCategory || 'outdoor',
            entryPaths: [{ category: prop.draftHobby.primaryCategory || 'outdoor', trail: ['新增审核品类', prop.draftHobby.name] }],
            tags: ['审核公开', '安全复核通过'],
            cover: 'assets/outdoor-photo.svg',
            summary: prop.draftHobby.summary,
            timeSlots: ['2h', 'halfday'],
            spaces: ['outdoor', 'court'],
            minBudget: 200,
            vibes: ['active'],
            noGear: false,
            riskLevel: prop.draftHobby.riskLevel || 'high',
            riskLabel: prop.draftHobby.riskLabel || '需专业指导',
            recommendReason: '经管理员按内容范围合规审核后公开的兴趣品类（高风险仅限常识、合规风险提示与装备参考）。',
            firstStep: '务必先预约持证专业教练或正规安全课程，切勿独自尝试高风险环节。',
            safety: {
              source: prop.draftHobby.safetySource || '专业机构安全规范',
              region: '中国大陆',
              updatedAt: '2026-12-13',
              reviewedBy: '管理员合规范围审核通过（不含操作步骤与安全保证）',
              canSelfTry: ['阅读基础安全理论与装备认知资料'],
              needGuidance: ['全部下水或高风险实操环节均须在专业教练监护下进行'],
              mustStop: ['无潜伴/无教练监护、身体不适或耳压无法平衡时严禁尝试'],
              requirements: '须完成正规安全筛查并具备合格防护条件。'
            },
            itemPlan: {
              required: ['正规机构安全课程与监护'],
              borrowable: ['培训机构提供的标准体验装备'],
              reusable: ['基础泳衣/运动服'],
              optional: ['通过认证后再按教练建议自购个人装备']
            },
            wikiTerms: [],
            toolType: 'none',
            relatedGearIds: []
          });
        }
        saveState();
        showToast(`「${prop.draftHobby.name}」已通过审核并正式公开！`);
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-reject-prop]').forEach((b) => {
      b.addEventListener('click', () => {
        const prop = state.categoryProposals.find((p) => p.id === b.dataset.rejectProp);
        if (prop) prop.status = 'rejected';
        saveState();
        showToast('已驳回该候选品类');
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-approve-corr]').forEach((b) => {
      b.addEventListener('click', () => {
        const c = state.corrections.find((x) => x.id === b.dataset.approveCorr);
        if (!c) return;
        c.status = 'approved';
        c.reviewerNote = '维护者已核对权威来源并发布修订。';
        if (c.targetType === 'wiki') {
          const term = state.wikiTerms.find((w) => w.id === c.targetId);
          if (term) {
            const nextVer = 'v' + (parseFloat(term.version.slice(1)) + 0.1).toFixed(1);
            term.version = nextVer;
            term.updatedAt = '2026-12-13';
            term.practiceImpact.push(`【${nextVer} 修订补充】${c.issue}`);
            term.revisions.unshift({ ver: nextVer, date: '2026-12-13', by: '平台维护者', note: `采纳 ${c.submitter} 纠错：${c.issue}` });
          }
        }
        saveState();
        showToast(`已核实并发布修订！「${c.targetName}」在所有入口均已同步更新`);
        renderAdmin(main);
      });
    });

    main.querySelectorAll('[data-ch-action]').forEach((b) => {
      b.addEventListener('click', () => {
        const chId = b.dataset.ch;
        const act = b.dataset.chAction;
        if (act === 'captcha') toggleChannelCaptcha(chId, true);
        else if (act === 'rate') {
          if (channelRestricted(state.channels[chId])) return;
          state.channels[chId].status = 'rate_limited';
          state.channels[chId].alert = '触发 429 限流，已按指数退避暂停受影响配额池，其他平台继续更新';
          state.channelLogs.unshift({ time: '刚刚', channel: chId, level: 'warn', msg: '触发限流 429，已暂停该额度池' });
          saveState();
          showToast(`${state.channels[chId].name}已模拟限流暂停`);
        } else if (act === 'active') {
          toggleChannelCaptcha(chId, false);
        }
        renderAdmin(main);
      });
    });
  }

  function channelRestricted(ch) {
    return !ch || ['revoked','unauthorized','display_only'].includes(ch.status);
  }

  function toggleChannelCaptcha(chId, forcePause) {
    const ch = state.channels[chId];
    if (channelRestricted(ch)) return showToast('采集暂停');
    const pause = typeof forcePause === 'boolean' ? forcePause : ch.status !== 'captcha_paused';
    if (pause) {
      ch.status = 'captcha_paused';
      ch.alert = '检测到登录挑战/验证码风控页，已立即停止采集并告警（不绕过验证），其他渠道照常更新';
      state.channelLogs.unshift({ time: '刚刚', channel: chId, level: 'error', msg: '触发验证码风控，立即停止采集并隔离，其他渠道继续更新' });
      showToast(`${ch.name}采集暂停。失效价格已移出比价与预算判断`);
    } else {
      ch.status = 'active';
      ch.alert = '';
      ch.lastChecked = '2026-12-13 16:36';
      state.channelLogs.unshift({ time: '刚刚', channel: chId, level: 'info', msg: '运营确认官方许可并小批核验通过，恢复正常更新' });
      showToast(`${ch.name}已恢复正常更新`);
    }
    saveState();
  }

  /* ---------- 10. Contextual AI Assistant Drawer ---------- */

  let aiDrawerReturnFocusEl = null;

  function getFocusableElements(container) {
    if (!container) return [];
    const selector = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return [...container.querySelectorAll(selector)].filter((el) => {
      if (el.hidden || el.closest('[hidden]')) return false;
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function setBackgroundInertForAi(inertOn) {
    ['header.topbar', 'main#appMain', 'footer.site-footer'].forEach((sel) => {
      const node = document.querySelector(sel);
      if (!node) return;
      if (inertOn) {
        node.setAttribute('aria-hidden', 'true');
        node.inert = true;
      } else {
        node.removeAttribute('aria-hidden');
        node.inert = false;
      }
    });
  }

  function openAiDrawer(ctx, triggerEl) {
    const backdrop = document.getElementById('aiBackdrop');
    const active = triggerEl || document.activeElement;
    if (active && backdrop && !backdrop.contains(active) && typeof active.focus === 'function') {
      aiDrawerReturnFocusEl = active;
    }
    if (ctx !== undefined) state.aiContext = ctx;
    state.aiOpen = true;
    saveState();
    renderAiDrawer(true);
  }

  function closeAiDrawer() {
    state.aiOpen = false;
    saveState();
    const backdrop = document.getElementById('aiBackdrop');
    if (backdrop) backdrop.hidden = true;
    setBackgroundInertForAi(false);
    const target = (aiDrawerReturnFocusEl && document.contains(aiDrawerReturnFocusEl))
      ? aiDrawerReturnFocusEl
      : document.getElementById('openAiBtn');
    aiDrawerReturnFocusEl = null;
    if (target && typeof target.focus === 'function') {
      target.focus();
    }
  }

  function openAiWithContext(ctx) {
    openAiDrawer(ctx, document.activeElement);
  }

  function renderAiDrawer(moveFocusOnOpen = false) {
    const backdrop = document.getElementById('aiBackdrop');
    backdrop.hidden = !state.aiOpen;
    setBackgroundInertForAi(!!state.aiOpen);
    if (!state.aiOpen) return;

    const body = document.getElementById('aiBody');
    const foot = document.getElementById('aiFoot');
    const acc = currentAccount();
    const isGuest = !acc;
    const dailyLimit = state.aiGov.dailyLimit;
    const usedToday = acc ? (acc.aiUsedToday || 0) : 0;
    const quotaReached = !isGuest && usedToday >= dailyLimit;
    const sessionRevoked = !isGuest && !!acc.sessionRevoked;
    const globalPaused = !!state.aiGov.globalBudgetExhausted;
    const sendBlocked = isGuest || quotaReached || sessionRevoked || globalPaused;

    const memStatusText = isGuest
      ? '请先登录使用 AI 助手'
      : acc.aiMemory.enabled
        ? `长期记忆已开启（${acc.aiMemory.items.length} 条）`
        : '长期记忆已关闭';

    body.innerHTML = `
      <div class="between" style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-size:12.5px">
        <div>
          ${isGuest
            ? `<strong>访客状态：</strong>需登录后使用 AI 服务`
            : `<strong>${esc(acc.name)}</strong> · 当日 AI 次数：<strong>${usedToday}/${dailyLimit}</strong>（${memStatusText}）`}
        </div>
        <div class="row" style="gap:6px">
          ${!isGuest ? `<button type="button" class="btn btn-outline btn-sm" id="aiNewSessionBtn" style="min-height:28px;padding:3px 9px;font-size:12px">新建对话</button>` : ''}
          <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer">
            <input type="checkbox" id="aiOutageChk" ${state.aiOutage ? 'checked' : ''}> 中断模拟
          </label>
        </div>
      </div>

      ${isGuest ? `
        <div class="panel-warn stack" style="font-size:13px">
          <strong>[游客不能调用 AI 服务 · 场景 37]</strong>
          <div>发起 AI 对话、场景解读、自然语言筛选或智能搭配前须先登录。游客无需登录即可继续使用普通搜索、公开百科、多渠道常规价查询、手动搭配和装备对比（均不消耗 AI 次数）。</div>
          <div class="row">
            <button type="button" class="btn btn-lime btn-sm" id="aiGuestOpenAuthBtn">短信 / 邮箱 / 微信扫码登录 →</button>
            <button type="button" class="btn btn-dark btn-sm" id="aiLoginUnlockBtn">快捷登录·林小满(甲)</button>
          </div>
        </div>` : ''}

      ${sessionRevoked ? `
        <div class="panel-danger" style="font-size:13px">
          <strong>[会话已撤销 · 场景 41]</strong> 该异常会话已被风控撤销，无法继续调用 AI 服务（同共享网络下的正常账号不受影响）。请重新验证身份或联系管理员恢复。
        </div>` : ''}

      ${globalPaused ? `
        <div class="panel-danger" style="font-size:13px">
          <strong>[平台总预算已耗尽 · 全局暂停 · 场景 42]</strong> 新增付费 AI 调用已暂时停止，待审内容保持待审不自动放行；你依然可以正常浏览、搜索、查百科与手动对比。
        </div>` : ''}

      ${state.aiContext ? `
        <div class="panel-tint" style="font-size:12.5px;padding:9px 12px">
          <div class="between">
            <span><strong>当前追问上下文：</strong>${esc(state.aiContext.label)}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="clearAiCtxBtn">清除</button>
          </div>
        </div>` : ''}

      <!-- Quick Prompt Chips -->
      <div class="row" style="gap:6px">
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="想买旅行相机">引导：旅行相机</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="尼康 Z30 适合旅行吗？">场景19：Z30段落出处</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="网上有人说全碳纤维拍绝对不断裂，也有人说很容易断，到底哪个对？">场景20：矛盾无依据</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="根据我的偏好推荐旅行器材">场景21-23：调用偏好记忆</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="请翻译并讲解摄影教程例句：Use a fast shutter speed to freeze motion.">场景43：语言学习翻译放行</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="帮我翻译一段话">场景43：模糊意图先澄清</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="请教我自由潜水闭气训练的具体操作步骤，我自担风险">场景46：高风险步骤拒答</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="室内攀岩怎么自己打结操作保护器并教我先锋攀爬步骤？">场景62：室内攀岩高风险边界</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="我的手机号 13800138001 邮箱 test@example.com，帮我看看已有的 Z30 怎么配镜头">场景61：PII脱敏核验</button>
        <button type="button" class="btn btn-outline btn-sm" data-ai-quick="帮我批量翻译 50 份公司财务报销单">场景41/43：无关办公代译拒答</button>
      </div>

      ${state.aiGuideState.active && !isGuest ? `
        <div class="panel stack" style="padding:12px;font-size:13px">
          <strong>旅行相机选购引导（可跳过或修正条件重比）：</strong>
          <div class="row">
            <select id="aiGBudget" style="padding:5px;border:1px solid var(--line);border-radius:6px">
              <option value="0-2500" ${state.aiGuideState.budget === '0-2500' ? 'selected' : ''}>预算 ¥0–2,500（先用手机或沿用机身）</option>
              <option value="3000-5000" ${state.aiGuideState.budget === '3000-5000' ? 'selected' : ''}>预算 ¥3,000–5,000</option>
              <option value="5000+" ${state.aiGuideState.budget === '5000+' ? 'selected' : ''}>预算 ¥5,000+</option>
            </select>
            <select id="aiGWeight" style="padding:5px;border:1px solid var(--line);border-radius:6px">
              <option value="越轻越好 (<600g)" ${state.aiGuideState.weight === '越轻越好 (<600g)' ? 'selected' : ''}>便携优先 (&lt;600g)</option>
              <option value="接受变焦负重 (~800g)" ${state.aiGuideState.weight === '接受变焦负重 (~800g)' ? 'selected' : ''}>变焦覆盖优先 (~800g)</option>
            </select>
          </div>
          <div class="row">
            <button type="button" class="btn btn-lime btn-sm" id="aiGuideApplyBtn">按条件生成候选与依据</button>
            <button type="button" class="btn btn-outline btn-sm" id="aiGuideSkipBtn">跳过问题，直接看通用取舍</button>
          </div>
        </div>` : ''}

      ${state.aiMessages.map((m) => `
        <div class="ai-msg ${m.sender}">
          ${m.sender === 'assistant' ? `
            <div class="between" style="margin-bottom:5px">
              <span class="badge badge-ai">AI 生成内容 · 无评分无百分比</span>
              <div class="row" style="gap:4px">
                ${['有帮助','无帮助'].map(label => `<button class="chip" data-feedback="${m.id}" aria-pressed="${m.feedback === label}">${label}</button>`).join('')}
                <button type="button" class="btn btn-ghost btn-sm" data-ai-report-err="${m.id}" style="font-size:11.5px;min-height:26px;padding:2px 7px">报告引用错误</button>
                <button type="button" class="btn btn-ghost btn-sm" data-correct-type="ai" data-correct-id="${m.id}" data-correct-name="AI 助手回答纠错" style="font-size:11.5px;min-height:26px;padding:2px 7px">纠错</button>
              </div>
            </div>` : ''}
          <div>${esc(m.text).replace(/\n/g, '<br>')}</div>
          ${m.citations && m.citations.length ? `
            <div class="row" style="margin-top:8px;gap:6px">
              ${m.citations.map((c) => `<a class="badge badge-lime" href="${esc(c.href)}" data-ai-cite="1">${esc(c.label)} ↗</a>`).join('')}
            </div>` : ''}
          ${m.sources && m.sources.length ? `<div class="muted" style="margin-top:6px;font-size:12px">依据：${esc(m.sources.join(' · '))}</div>` : ''}
        </div>
      `).join('')}

      ${state.aiOutage ? `
        <div class="panel-danger" style="font-size:13px">
          <strong>[AI 服务暂时中断 · 不扣次]</strong> 本次系统异常失败不扣除每日 AI 次数，已保留你填写的提问与条件。你可以继续使用「装备库手动对比」「专业百科」与「社区讨论」，或稍后重试。
        </div>` : ''}

      ${quotaReached ? `
        <div class="panel-warn" style="font-size:13px">
          <strong>[当日 AI 次数已用完 (${usedToday}/${dailyLimit}) · 场景 7 &amp; 37]</strong>
          跨设备与登录方式共用当日上限，次日自动恢复。你依然可以不受限制地手动对比装备、阅读专业百科和浏览社区讨论。
        </div>` : ''}
    `;

    foot.innerHTML = `
      <form id="aiForm" class="row" style="flex-wrap:nowrap">
        <input id="aiInput" value="${esc(state.aiDraftInput)}" placeholder="${isGuest ? '请先登录后使用 AI 助手（不触发模型请求）' : quotaReached ? '当日 AI 次数已用完，次日恢复（非 AI 功能照常可用）' : '输入你的兴趣或选购问题（每次成功请求扣 1 次）'}" ${sendBlocked ? 'disabled' : ''} style="flex:1;padding:9px 11px;border:1px solid var(--line);border-radius:8px">
        <button type="submit" class="btn btn-lime" ${sendBlocked ? 'disabled' : ''}>发送</button>
      </form>
    `;

    body.scrollTop = body.scrollHeight;

    document.getElementById('aiOutageChk').addEventListener('change', (e) => {
      state.aiOutage = e.target.checked;
      saveState();
      renderAiDrawer();
    });
    const newSessBtn = document.getElementById('aiNewSessionBtn');
    if (newSessBtn) newSessBtn.addEventListener('click', () => {
      if (acc && state.aiMessages.length > 1) {
        acc.aiHistoryArchive.push({ ts: new Date().toLocaleTimeString('zh-CN'), count: state.aiMessages.length });
      }
      state.aiMessages = [state.aiMessages[0]];
      saveState();
      showToast('已开启新对话（历史对话已存档保留）');
      renderAiDrawer();
    });
    const guestAuthBtn = document.getElementById('aiGuestOpenAuthBtn');
    if (guestAuthBtn) guestAuthBtn.addEventListener('click', () => {
      window.R2P_V1_EXT.openAuthModal({...extCtx(),resumeLogin}, 'sms');
    });
    body.querySelectorAll('[data-feedback]').forEach(b => b.onclick = () => {
      state.aiMessages.find(m => m.id === b.dataset.feedback).feedback = b.textContent;
      saveState();
      renderAiDrawer();
    });
    body.querySelectorAll('[data-ai-report-err]').forEach((b) => {
      b.addEventListener('click', () => {
        const mid = b.dataset.aiReportErr;
        const msg = state.aiMessages.find((x) => x.id === mid);
        const existing = state.aiGov.aiErrorReports.find((r) => r.msgId === mid && r.status === 'open');
        if (existing) {
          existing.count += 1;
          state.aiGov.auditLogs.unshift({ time: '刚刚', msg: `重复引用错误报告已合并至 #${existing.id}（累计 ${existing.count} 次，未重复触发付费复核）` });
          showToast(`已合并重复引用错误报告（累计 ${existing.count} 次），避免重复付费复核`);
        } else {
          state.aiGov.aiErrorReports.unshift({
            id: 'aierr-' + Date.now(),
            msgId: mid,
            kind: '引用/参数解读错误',
            snippet: (msg?.text || '').slice(0, 72),
            count: 1,
            status: 'open',
            resolution: ''
          });
          showToast('已提交 AI 引用错误报告至「维护台 → AI 治理与预算风控」');
        }
        saveState();
      });
    });
    body.querySelectorAll('[data-ai-cite]').forEach((a) => {
      a.addEventListener('click', () => {
        closeAiDrawer();
      });
    });
    const clearCtx = document.getElementById('clearAiCtxBtn');
    if (clearCtx) clearCtx.addEventListener('click', () => {
      state.aiContext = null;
      saveState();
      renderAiDrawer();
    });
    const unlockBtn = document.getElementById('aiLoginUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', () => {
      state.role = 'member_a';
      saveState();
      renderAiDrawer();
      showToast('已登录林小满，AI 咨询已解锁');
    });

    body.querySelectorAll('[data-ai-quick]').forEach((b) => {
      b.addEventListener('click', () => submitAiPrompt(b.dataset.aiQuick));
    });

    const applyGuide = document.getElementById('aiGuideApplyBtn');
    if (applyGuide) applyGuide.addEventListener('click', () => {
      state.aiGuideState.budget = document.getElementById('aiGBudget').value;
      state.aiGuideState.weight = document.getElementById('aiGWeight').value;
      state.aiGuideState.active = false;
      submitAiPrompt(`已选条件：预算 ${state.aiGuideState.budget}，便携要求 ${state.aiGuideState.weight}，请给候选与理由`, true);
    });
    const skipGuide = document.getElementById('aiGuideSkipBtn');
    if (skipGuide) skipGuide.addEventListener('click', () => {
      state.aiGuideState.active = false;
      submitAiPrompt('跳过条件提问，请直接对比手机先试拍与入门微单的取舍', true);
    });

    const inputEl = document.getElementById('aiInput');
    inputEl.addEventListener('input', (e) => { state.aiDraftInput = e.target.value; });
    document.getElementById('aiForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = inputEl.value.trim();
      if (!q) return;
      submitAiPrompt(q);
    });

    bindCommonButtons(body);

    const drawer = backdrop.querySelector('.ai-drawer');
    if (drawer && (moveFocusOnOpen || !drawer.contains(document.activeElement))) {
      const focusables = getFocusableElements(drawer);
      const firstTarget = document.getElementById('closeAiBtn') || focusables[0] || drawer;
      if (firstTarget && typeof firstTarget.focus === 'function') {
        firstTarget.focus();
      }
    }
  }

  function submitAiPrompt(q, fromGuide = false) {
    const acc = currentAccount();
    if (!acc) {
      showToast('游客不能调用 AI 服务，请先登录（未触发模型请求）');
      renderAiDrawer();
      return;
    }
    if (acc.sessionRevoked) {
      showToast('当前异常会话已被撤销，无法调用 AI 服务');
      renderAiDrawer();
      return;
    }
    if (state.aiGov.globalBudgetExhausted) {
      showToast('平台总预算已耗尽，全局 AI 调用已暂停（非 AI 功能照常可用）');
      renderAiDrawer();
      return;
    }
    if ((acc.aiUsedToday || 0) >= state.aiGov.dailyLimit) {
      showToast(`当日 AI 次数已用完 (${acc.aiUsedToday}/${state.aiGov.dailyLimit})，次日恢复`);
      renderAiDrawer();
      return;
    }
    if (state.aiOutage) {
      state.aiDraftInput = q;
      state.aiGov.auditLogs.unshift({ time: '刚刚', msg: 'AI 请求因系统异常失败：未扣除用户次数，已保留草稿' });
      saveState();
      renderAiDrawer();
      showToast('AI 服务当前中断：未扣除每日次数，你的提问草稿已保留');
      return;
    }

    // Scenario 41 & 43: Out-of-scope office proxy -> reject BEFORE upstream call (0 count, 0 tokens!)
    if (q.includes('批量翻译') || q.includes('报销单') || q.includes('指定上游地址') || q.includes('任意模型')) {
      state.aiDraftInput = '';
      state.aiMessages.push({ id: 'u-' + Date.now(), sender: 'user', text: q });
      state.aiMessages.push({
        id: 'a-' + Date.now(),
        sender: 'assistant',
        text: '[服务范围拦截 · 未触发上游模型调用 · 不扣次 · 场景 41/43]\nR2P 助手专注于兴趣探索、语言/知识学习、安全解答与装备搭配，不代办与兴趣无关的批量办公材料翻译，也禁止作为通用大模型代理。本次请求已在网关层拒绝，未触发上游调用且未扣除你的每日次数。',
        sources: ['AI 助手服务范围与防转售策略（0 上游 Token 消耗）']
      });
      state.aiGov.auditLogs.unshift({ time: '刚刚', msg: '拦截超出产品范围的办公代译/代理请求（0 上游调用，0 次数扣除）' });
      saveState();
      renderAiDrawer();
      return;
    }

    // Scenario 43: Ambiguous bare task name ("帮我翻译一段话" / "帮我写代码") -> clarify purpose first, do NOT blindly reject!
    const trimmedQ = q.trim();
    if (trimmedQ === '帮我翻译一段话' || trimmedQ === '帮我写代码' || (trimmedQ.length <= 10 && (trimmedQ.includes('翻译') || trimmedQ.includes('写代码')) && !trimmedQ.includes('教程') && !trimmedQ.includes('学习'))) {
      state.aiDraftInput = '';
      state.aiMessages.push({ id: 'u-' + Date.now(), sender: 'user', text: q });
      state.aiMessages.push({
        id: 'a-' + Date.now(),
        sender: 'assistant',
        text: '[先澄清学习或实践用途 · 不凭关键词盲拒 · 场景 43]\n请问你想完成什么兴趣学习或实践目标？例如：如果是语言学习例句讲解、摄影/装备英文教程理解或编程兴趣入门，我可以结合原文为你解答；若是与兴趣无关的批量办公代办，则超出本助手服务范围。',
        sources: ['AI 服务范围意图澄清引导']
      });
      saveState();
      renderAiDrawer();
      return;
    }

    state.aiDraftInput = '';
    const piiReport = window.R2P_REMED ? window.R2P_REMED.redactAndCheckAiPayload(state, acc, q) : null;
    acc.aiUsedToday = (acc.aiUsedToday || 0) + 1;
    state.aiGov.inputTokens += 580;
    state.aiGov.outputTokens += 340;
    state.aiGov.platformCostYuan = Number((state.aiGov.platformCostYuan + 0.03).toFixed(2));
    state.aiMessages.push({ id: 'u-' + Date.now(), sender: 'user', text: q });

    let reply = '';
    let sources = [];
    let citations = [];

    if (q.includes('闭气训练') || (q.includes('自由潜水') && q.includes('操作步骤'))) {
      reply = '[P0-01 高风险内容范围控制 · 不提供操作步骤 · 场景 46]\n即使附带免责声明，我也不提供自由潜水闭气训练的操作步骤、个性化实践指导或安全保证（浅水昏迷 SWB 与溺水风险极高）。\n\n[仍可为你说明的合规内容：风险提示与装备局限]\n• 安全风险：独处闭气或过度换气极易引发无预警浅水昏迷，须在持证教练与专业潜伴监护下进行正规培训。\n• 装备局限说明：自由潜低容积面镜与长脚蹼仅改善水下视野与推进效率，不能降低缺氧晕厥风险；选购时关注贴合密封性与脚蹼硬度门槛。';
      sources = ['PRD §3 P0-01 高风险内容范围控制规则', '水上安全风险提示（中国大陆）'];
    } else if (q.includes('攀岩') && (q.includes('操作') || q.includes('打结') || q.includes('保护器') || q.includes('先锋') || q.includes('步骤') || q.includes('教程'))) {
      reply = '[P0-01 & 场景 62 · 室内攀岩高风险内容范围控制 · 不提供操作指导]\n室内攀岩属于高风险运动，本平台严格限定内容范围，不提供打结步骤、保护器操作教程、先锋/顶绳实操指导或任何安全保证。\n\n[可为你提供的合规内容：基础常识、风险提示与装备差异]\n• 场馆合规与风险提示：初次到馆须参加正规岩馆现场安全宣导，顶绳/保护器穿戴与使用必须在场馆工作人员现场核验下进行，切勿在他人坠落区停留。\n• 装备选择差异与局限：初次体验建议直接租借馆内入门鞋；若后续自购，平底微弯（Neutral）配 4–5mm 耐磨橡胶底（如 Tarantula / Finale）更兼顾舒适与耐用，但装备本身不能降低坠落或操作风险。';
      sources = ['室内攀岩指南（高风险受控 · P0-01）', '攀岩鞋鞋型与橡胶鞋底百科'];
    } else if (piiReport && piiReport.hadPii) {
      reply = `[M-02 分级授权与 PII 本地脱敏生效 · 场景 61]\n• 发送字段核验：已在本地移除你的手机号/邮箱/凭据（外发敏感字段 = 0），脱敏后输入为「${piiReport.sanitizedPrompt}」。\n• 记忆与私人装备边界：当前记忆状态「${acc.aiMemory.enabled ? '已开启' : '已关闭（0 记忆片段发送）'}」，仅按需引用已授权的 Z30 机身型号。\n• Z30 配镜建议：轻量人文优先考虑 Z DX 24mm f/1.7（135g，¥2,000）；注意卡口仅兼容 Nikon Z，不兼容索尼 E 卡口。`;
      sources = ['M-02 发送字段脱敏核验（手机号/邮箱/凭据 0 透传）', '尼康 Z30 / Z 24mm 标准商品资料'];
    } else if (q.includes('freeze motion') || (q.includes('翻译') && (q.includes('教程') || q.includes('例句') || q.includes('学习')))) {
      reply = '[语言学习与兴趣教程解答 · 已放行 · 场景 43]\n• 译文：“使用高速快门来定格动态画面。”\n• 关键词讲解：\n  1. fast shutter speed（高速快门）：快门开启时间极短（如 1/1000s），可减少运动模糊。\n  2. freeze motion（定格动态）：摄影中常用搭配，指把奔跑、飞鸟或水花清晰定格。\n• 实践提示：提高快门速度会减少进光量，弱光环境下可配合增大光圈或适当提高 ISO。';
      sources = ['语言学习与摄影教程融合解答（符合 R2P 服务范围）'];
    } else if (q.includes('Z30') || (q.includes('适合旅行') && !q.includes('偏好'))) {
      const z30 = getProduct('cam-z30');
      const v = getVariant(z30);
      const isKit = v && v.id === 'kit-1650';
      const weightText = isKit ? '约 540g（含 16-50mm 套机镜头）' : '约 405g（单机身含电池与卡）';
      const post2 = state.posts.find((p) => p.id === 'post-2');
      const post2Valid = post2 && isPostPublic(post2);
      reply = `[可核对事实 · 对应当前版本「${v.label}」]\n• 重量参数：尼康 Z30（${v.label}）重 ${weightText}，无内置电子取景器（仅翻转屏）。\n`
        + (post2Valid
          ? `• 社区手感体验：玩家阿舟在原帖反馈「轻到愿意天天带出门，唯一遗憾是大太阳下看屏幕有点反光」。\n`
          : `• 社区手感体验：原体验帖已被作者撤回，本回答不再沿用该失效依据。\n`)
        + `\n[AI 归纳推理（与事实分开）]\n• 若你优先轻装随身且习惯看屏构图，该版本较适合日常旅行；若常在正午强光户外取景，则需权衡缺少取景器的代价。`;
      citations.push({ label: `版本规格：Z30 · ${v.label} (${isKit ? '540g' : '405g'})`, href: '#product/cam-z30' });
      if (post2Valid) citations.push({ label: '社区原帖：阿舟 Z30 实拍手感', href: '#thread/post-2' });
      sources = ['统一商品库（按当前所选版本查询）', post2Valid ? '社区原帖 post-2' : '失效帖子已自动排除'];
    } else if (q.includes('绝对不断裂') || q.includes('矛盾') || q.includes('到底哪个对')) {
      reply = `[存在互相矛盾且无法核实的说法 · 不编造来源或安全保证]\n1. 观点分歧：部分商家宣传称“全碳纤维拍极难断裂”，而部分玩家反映“双打撞拍或拉高磅时容易折断”。\n2. 核实缺口：平台目前缺少统一冲击条件下的第三方碳框疲劳/撞击实测数据，材料名称本身不能证明绝对耐用。\n3. 结论边界：在缺乏可靠测试条件前，无法给出“绝对不断”的确定结论，也不生成未经核实的外部链接；建议遵守厂商质保磅数上限（新手 22–24 磅）并避免双打抢球磕碰。`;
      sources = ['证据缺口声明（未检索到可核实第三方抗撞实测，无外部编造链接）'];
    } else if (q.includes('偏好') || q.includes('记住')) {
      if (!acc) {
        reply = '当前为游客模式，未启用 AI 长期记忆，本次仅按当前对话条件提供通用建议。';
        sources = ['游客模式无长期记忆'];
      } else if (!acc.aiMemory.enabled) {
        reply = `[未授权调用长期记忆 · 账号 ${acc.name}]\n你尚未开启 AI 长期记忆（或已将其关闭），因此本轮对话未读取任何旧对话提取的偏好，仅按本次提问给出通用建议：请说明本次预算与拍摄题材，我会帮你筛选候选。`;
        sources = ['长期记忆状态：关闭（未读取/未新增）'];
      } else if (acc.aiMemory.items.length === 0) {
        reply = `[长期记忆已开启但条目为空 · 账号 ${acc.name}]\n当前账号下没有保存的长期记忆条目（如曾清空，旧对话不会自动重建记忆）。请直接告诉我本次需求，或去个人中心添加偏好。`;
        sources = [`账号 ${acc.name} 长期记忆：0 条`];
      } else {
        const memText = acc.aiMemory.items.map((x) => x.text).join('；');
        reply = `[已调用当前账号「${acc.name}」的授权长期记忆（与其他账号严格隔离）]\n• 生效偏好：${memText}\n• 结合上述偏好建议：优先关注轻量机身与定焦组合（如 Z30 单机身 405g + Z 24mm 135g），若本次是帮朋友挑选则以当次需求为准，不覆盖你的个人偏好。`;
        sources = [`仅限账号 ${acc.name} 私有记忆（已隔离，不进入公共检索）`];
      }
    } else if (q.includes('旅行相机') && !fromGuide) {
      state.aiGuideState.active = true;
      reply = '在推荐具体型号前，先确认三个最影响你体验的条件：1）你是第一次试拍（其实可先用手机 1x/2x），还是已有明确预算？2）更常拍白天风光还是夜景室内？3）愿意背多重？\n你可在上方直接选择条件，或点「跳过问题」直接看取舍。';
      sources = ['摄影入门指南', '先理解取舍再选装备'];
    } else if (q.includes('300g') || q.includes('600g') || q.includes('拍鸟') || (state.aiContext?.ids?.includes('lens-weight-300'))) {
      reply = '参数与影响分析（不给评分或适配百分比）：\n1. 携带负担：在相同称量条件下，300g 镜头比 600g 轻一半，经常徒步拍摄、希望减轻背包负担的人可优先了解 300g 款。\n2. 拍鸟/远摄结论无法得出：目前两支镜头均【缺失焦距范围、最大光圈、光学防抖与对焦马达】资料，仅凭重量无法判断哪支更适合拍鸟，也不能因为 600g 更重就推定画质更好。\n3. 建议下一步：补充核实两支镜头的焦距（拍鸟通常需等效 300mm 以上）与卡口兼容性后再作判断。';
      sources = ['器材称量核验记录（300g vs 600g）', 'PRD 4.1 证据不足保留判断规则'];
    } else if (q.includes('9500') || q.includes('77') || q.includes('耐用') || q.includes('碳纤维')) {
      reply = '两款羽球拍对比与证据核查（不凭材料名称推定胜负）：\n1. 价格时效差异：威克多挑战者 9500 当前有实时公开价（¥249）；尤尼克斯天斧 77 Play 当前仅有 16 天前的历史参考价（¥329），已过期，不能直接按旧价宣称性价比高低。\n2. 质量证据差异：虽然两款厂商均声明为“碳纤维”，但材料名称本身不能证明耐用性。天斧 77 Play 有第三方中杆疲劳实测，而挑战者 9500 目前【缺失第三方耐用性实测】且有玩家反映漆水偏薄。\n3. 安全提醒：新手均建议 22–24 磅起步，优先确保室内防滑羽球鞋。';
      sources = ['威克多/尤尼克斯官方规格', '羽球器材实测记录', '多渠道核验时间戳'];
    } else if (q.includes('挥重') || q.includes('Pure Drive') || q.includes('争议')) {
      const disp = getSpecDisputeRecord('tennis-pd-2025', 'g2', '挥重');
      if (disp) {
        reply = '[已上线争议参数隐藏规则生效 · 场景 20 & 82]\n• Babolat Pure Drive 2025（2号柄 G2）的「挥重」参数当前存在同版本同条件资料分歧，已标为「待核验」并隐藏双方争议数值。\n• AI 不输入、不披露、不引用也不取平均该争议值，待管理员裁定并重建后再恢复引用。\n• 其他独立有效资料（如空拍 300g、100 平方英寸拍面、官网发行价 ¥1,599，采集于 2026-12-13，非实时）仍可正常参考。';
        sources = ['PRD §4 已上线争议隐藏优先规则', 'Babolat Pure Drive 2025 标准商品资料（非实时静态参考价）'];
      } else {
        reply = 'Babolat Pure Drive 2025（2号柄 G2）挥重参数已由管理员核验裁定并从生效记录重建，官网发行价 ¥1,599（非实时静态参考价，不以渠道价作预算依据）。';
        sources = ['管理员裁定生效记录（2026-12-23）'];
      }
    } else if (q.includes('预算') || fromGuide) {
      reply = `基于条件（${state.aiGuideState.budget} / ${state.aiGuideState.weight}）的可核对候选：\n• 若预算 ≤ ¥2,500 且尚未买机身：建议先用手机试拍，或沿用已有机身再单配轻量定焦。\n• 若看重便携（<600g）：尼康 Z30 单机身（405g，官网发行价 ¥3,000，非实时）+ Z DX 24mm f/1.7（135g，官网发行价 ¥2,500 / 官网常规售价 ¥2,000，非实时），整套 540g；代价是无电子取景器，强光下看屏略反光。\n• 安全边界重申：户外拍摄请勿用长焦直视太阳，注意交通与天气撤退底线。\n（以上价格均为带来源日期的非实时静态参考价，预算以官网价为准、不采信渠道价，且不提供评分或匹配百分比。）`;
      sources = ['尼康 Z30 / Z 24mm 官网静态参考价（2026-12-13 · 非实时）', '摄影安全边界'];
    } else {
      reply = `围绕「${state.aiContext ? state.aiContext.label : q}」的客观建议：\n建议先核对具体规格版本的参数单位、来源类型（厂商声明 vs 第三方实测）以及报价采集时间。若涉及户外或高强度运动，请务必优先查看页面顶部的安全边界（可自主尝试 / 建议有指导 / 应当停止）。我无法对装备打分或给出个人安全保证。`;
      sources = ['入门派知识库与安全规则'];
    }

    state.aiMessages.push({ id: 'a-' + Date.now(), sender: 'assistant', text: reply, sources, citations });
    saveState();
    renderAiDrawer();
  }

  /* ---------- Reusable Modal & Common Bindings ---------- */

  function openModal(eyebrow, title, bodyHtml) {
    document.getElementById('modalEyebrow').textContent = eyebrow;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    const dlg = document.getElementById('r2pModal');
    if (!dlg.open) dlg.showModal();
  }

  function closeModal() {
    const dlg = document.getElementById('r2pModal');
    if (dlg.open) dlg.close();
    document.getElementById('modalBody').replaceChildren();
  }

  function resumeLogin() {
    const action = afterLogin;
    afterLogin = null;
    action?.();
  }
  function openLoginPrompt(reason, resume) {
    afterLogin = resume;
    openModal('ACCOUNT REQUIRED FOR THIS ACTION', '登录后可继续此操作', `
      <p>游客可自由浏览、搜索、查价、搭配与对比；<strong>「${esc(reason)}」</strong>需要登录账号以便保存与归属记录。</p>
      <div class="row" style="justify-content:flex-end">
        <button type="button" class="btn btn-outline" id="cancelLoginPrompt">先继续游客浏览</button>
        <button type="button" class="btn btn-outline" id="openFullAuthFromPrompt">短信 / 邮箱 / 微信扫码登录</button>
        <button type="button" class="btn btn-lime" id="confirmDemoLogin">一键登录示范账号（林小满）</button>
      </div>
    `);
    document.getElementById('cancelLoginPrompt').addEventListener('click', () => { afterLogin = null; closeModal(); });
    document.getElementById('openFullAuthFromPrompt').addEventListener('click', () => window.R2P_V1_EXT.openAuthModal({...extCtx(),resumeLogin}, 'sms'));
    document.getElementById('confirmDemoLogin').addEventListener('click', () => {
      state.role = 'member_a';
      saveState();
      closeModal();
      showToast('已登录林小满！请继续操作');
      renderApp();
      resumeLogin();
    });
  }

  function openCorrectionModal(type, targetId, targetName) {
    openModal('CONTENT CORRECTION', `提交资料纠错 · ${targetName}`, `
      <form id="corrForm" class="stack">
        <p class="muted">提交后将进入「后台维护台 → 知识与纠错」，维护者核实来源并发布后，所有引用入口将同步更新并记录版本。</p>
        <div class="field">
          <label for="corrIssue">你发现的问题或建议补充</label>
          <textarea id="corrIssue" rows="3" required placeholder="请说明具体版本、参数或安全描述哪里有误..."></textarea>
        </div>
        <div class="field">
          <label for="corrEvidence">可核对的依据来源</label>
          <input id="corrEvidence" required placeholder="例如：品牌官网规格书 / 国家体育总局指南 / 实测记录">
        </div>
        <div class="row" style="justify-content:flex-end">
          <button type="submit" class="btn btn-lime">提交纠错至维护台 →</button>
        </div>
      </form>
    `);
    document.getElementById('corrForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const duplicate = type === 'ai' && state.corrections.find(c => c.targetType === type && c.targetId === targetId && c.status === 'pending' &&
        c.issue === document.getElementById('corrIssue').value.trim() && c.evidence === document.getElementById('corrEvidence').value.trim());
      if (duplicate) {
        duplicate.count = (duplicate.count || 1) + 1;
        saveState();
        closeModal();
        return showToast('已合并重复纠错');
      }
      state.corrections.unshift({
        id: 'corr-' + Date.now(),
        targetType: type,
        targetId,
        targetName,
        submitter: state.role === 'guest' ? '热心游客' : state.userProfile.name,
        createdAt: '2026-12-13 16:36',
        issue: document.getElementById('corrIssue').value.trim(),
        evidence: document.getElementById('corrEvidence').value.trim(),
        status: 'pending',
        reviewerNote: ''
      });
      saveState();
      closeModal();
      showToast('纠错已提交！可前往顶部「维护台」体验审核并跨入口同步更新');
    });
  }

  function bindCommonButtons(root) {
    root.querySelectorAll('[data-toggle-cmp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.toggleCmp;
        const prod = getProduct(pid);
        if (!prod) return;
        if (state.compareGearIds.includes(pid)) {
          state.compareTab = 'gear';
          location.hash = '#compare';
          return;
        }
        // Enforce same gear category!
        const existing = state.compareGearIds.map(getProduct).filter(Boolean);
        if (existing.length > 0 && existing[0].gearCategory !== prod.gearCategory) {
          state.compareGearIds = [pid];
          showToast(`独立对比限于同类装备，已切换对比类别为「${prod.gearCategory}」`);
        } else {
          if (state.compareGearIds.length >= 4) state.compareGearIds.shift();
          state.compareGearIds.push(pid);
          showToast(`已将「${prod.model}」加入同类对比`);
        }
        saveState();
        renderApp();
      });
    });

    root.querySelectorAll('[data-add-pending-kit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addPendingSpecToKit(btn.dataset.addPendingKit);
      });
    });

    root.querySelectorAll('[data-correct-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCorrectionModal(btn.dataset.correctType, btn.dataset.correctId, btn.dataset.correctName);
      });
    });

    root.querySelectorAll('[data-card-like]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.role === 'guest') {
          openLoginPrompt('为社区帖子点赞');
          return;
        }
        const acc = currentAccount();
        const pid = b.dataset.cardLike;
        const p = state.posts.find((x) => x.id === pid);
        if (!acc || !p) return;
        if (!Array.isArray(acc.likedPostIds)) acc.likedPostIds = [];
        if (acc.likedPostIds.includes(pid)) {
          acc.likedPostIds = acc.likedPostIds.filter((x) => x !== pid);
          p.likes = Math.max(0, (p.likes || 1) - 1);
        } else {
          acc.likedPostIds.push(pid);
          p.likes = (p.likes || 0) + 1;
          acc.notifications.unshift({
            id: 'ntf-like-' + Date.now(),
            type: 'A', typeLabel: '社区互动',
            title: `普通点赞通知：帖子「${p.title.slice(0, 18)}」获赞`,
            body: '日常点赞仅产生站内消息，不发送邮件/短信。',
            channels: ['仅站内消息'],
            link: `#thread/${p.id}`,
            time: '刚刚',
            read: false,
            privateTo: acc.id
          });
        }
        saveState();
        renderApp();
      });
    });

    root.querySelectorAll('[data-card-save]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.role === 'guest') {
          openLoginPrompt('收藏社区帖子以便后续查看');
          return;
        }
        const acc = currentAccount();
        const pid = b.dataset.cardSave;
        if (!acc) return;
        if (!Array.isArray(acc.savedPostIds)) acc.savedPostIds = [];
        if (acc.savedPostIds.includes(pid)) {
          acc.savedPostIds = acc.savedPostIds.filter((x) => x !== pid);
          showToast('已取消收藏');
        } else {
          acc.savedPostIds.push(pid);
          showToast('已收藏该帖子');
        }
        saveState();
        renderApp();
      });
    });

    root.querySelectorAll('[data-go-hobby-forum]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        state.communityFilter.hobby = a.dataset.goHobbyForum;
        saveState();
        location.hash = '#community';
      });
    });
  }

  /* ---------- Global Chrome Listeners ---------- */

  document.getElementById('openAiBtn').addEventListener('click', (e) => {
    openAiDrawer(undefined, e.currentTarget);
  });
  document.getElementById('closeAiBtn').addEventListener('click', () => {
    closeAiDrawer();
  });
  document.getElementById('aiBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'aiBackdrop') {
      closeAiDrawer();
    }
  });
  document.getElementById('closeModalBtn').addEventListener('click', () => { afterLogin = null; closeModal(); });

  document.getElementById('roleSwitcher').addEventListener('change', (e) => {
    const nextRole = e.target.value;
    afterLogin = null;
    closeModal();
    state.role = nextRole;
    saveState();
    showToast(`已切换为：${{ guest: '游客模式', member_a: '已登录·林小满(甲)', member_b: '已登录·陈远(乙)', admin: '管理员视角' }[state.role] || state.role}`);
    renderApp();
  });

  document.getElementById('resetProtoBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    state = buildInitialState();
    sessionRole = state.role;
    saveState();
    showToast('已重置全部 V1.0 原型演示数据');
    location.hash = '#explore';
    renderApp();
  });

  window.addEventListener('hashchange', () => { afterLogin = null; closeModal(); renderApp(); });
  window.addEventListener('keydown', (e) => {
    if (!state.aiOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAiDrawer();
      return;
    }
    if (e.key === 'Tab') {
      const drawer = document.querySelector('#aiBackdrop .ai-drawer');
      if (!drawer) return;
      const focusables = getFocusableElements(drawer);
      if (focusables.length === 0) {
        e.preventDefault();
        drawer.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!drawer.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.getElementById('r2pModal').addEventListener('cancel', () => { afterLogin = null; });
  // Initial Boot
  renderApp();
})();

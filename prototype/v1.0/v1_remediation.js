/* Rookie2Pro V1.0 Remediation Extensions (2026-12-13 21:56:34 Round-4 Finalized 62-Scenario Snapshot)
 * Covers P0-01 (High-Risk Scope Control), P0-02 (Self-Service Deletion & 24h/30d Purge/Reuse),
 * M-01 (5-Channel Default-Off Ledger & Confirmed 24h/7d Expiry), M-02 (Tiered AI Auth, PII Redaction & Injection Guard),
 * and ALL 6 Confirmed P1/M Decisions (P1-01 9 Launch Categories, P1-02 Asia/Hong_Kong Billing, M-01 24h/7d Expiry,
 * P1-04 C Guest Draft Session-Only No-Prompt, P1-05 B Copied Kit Source Stripping, P1-06 B Admin-Confirmed Merge/Redirect/Rollback/Offline).
 */

window.R2P_REMED = {
  buildInitialState() {
    return {
      // M-01: 5-channel permission ledger (all candidate platforms require independent verification; simulated states only)
      channelLedger: {
        jd: { name: '京东', auth: 'simulated_pilot', mode: 'full', retainHistory: true, calls: 7, lastSuccess: '2026-12-13 15:40', note: '模拟试点许可（非真实平台授权）' },
        taobao: { name: '淘宝', auth: 'unauthorized', mode: 'off', retainHistory: false, calls: 0, lastSuccess: '—', note: '默认关闭：未核验商家与平台授权（0 调用）' },
        tmall: { name: '天猫', auth: 'simulated_pilot', mode: 'full', retainHistory: true, calls: 4, lastSuccess: '2026-12-13 15:20', note: '模拟试点许可（与前台渠道初始状态一致，可一键设为仅展示/撤权验证场景 67）' },
        pdd: { name: '拼多多', auth: 'unauthorized', mode: 'off', retainHistory: false, calls: 0, lastSuccess: '—', note: '默认关闭：未取得授权（0 调用）' },
        douyin: { name: '抖音电商', auth: 'simulated_pilot', mode: 'full', retainHistory: true, calls: 3, lastSuccess: '2026-12-13 14:10', note: '模拟逐店常规价核验（已过滤限时价）' }
      },
      // M-01: Simulated verification reference clock for 24h / 7d expiry boundary evaluation (Scenario 48 & 67)
      quoteSimClock: '2026-12-13 15:45:00',
      // P0-02: Self-service account deletion records & 24h reuse cooldown
      deletedAccounts: [], // { accountId, name, bindings:{phone,email,wechat}, deletedAtLabel, hoursElapsed, purged24h, backupReplayed30d, reuseAbuseCount }
      // Scenario 54: Admin permission revocation test state
      adminPermRevoked: false,
      // Scenario 53: Category merge / rollback / mistaken offline state (P1-06 Confirmed B)
      categoryMerge: {
        aiSuggested: true,
        primaryId: 'outdoor-photo',
        aliasId: 'suburban-photo',
        aliasName: '郊野摄影',
        merged: false,
        mistakenOffline: false,
        // Pre-populated unique & overlapping associations (simulated samples explicitly marked [模拟样本])
        primaryData: {
          name: '户外摄影',
          postIds: ['post-3', 'post-53b-primary-only'],
          collections: [
            { id: 'col-53b-shared', title: '[模拟样本 · 重叠收藏] 轻量旅行定焦与三脚架取舍合集', visibility: 'public', ownerRole: 'member_a', ownerName: '林小满', source: '社区实拍整理', version: 'v1.0' },
            { id: 'col-53b-primary-pub', title: '[模拟样本 · 甲独有收藏] 户外高海拔防失温拍摄备忘', visibility: 'public', ownerRole: 'member_b', ownerName: '陈远', source: '户外摄影专题', version: 'v1.0' },
            { id: 'col-53b-primary-priv', title: '[模拟样本 · 甲独有私密收藏] 林小满个人户外摄影预算底稿', visibility: 'private', ownerRole: 'member_a', ownerName: '林小满', source: '个人私密收藏', version: 'v1.0' }
          ]
        },
        suburbanData: {
          name: '郊野摄影',
          en: 'SUBURBAN PHOTOGRAPHY',
          summary: '城市近郊与公园轻户外拍摄（AI 识别与「户外摄影」高度重叠，管理员确认前保持独立）。',
          wikiIds: ['focal-length', 'hiking-pack-volume'], // focal-length overlaps outdoor-photo; hiking-pack-volume is unique to suburban-photo
          gearIds: ['cam-z30', 'lens-z-24', 'hike-osprey-daylite'], // cam-z30 & lens-z-24 overlap; hike-osprey-daylite is unique
          postIds: ['post-3', 'post-53b-suburban-only'], // post-3 overlaps outdoor-photo; post-53b-suburban-only is unique
          contributionNote: '贡献记录：林小满整理 · 来源：社区实拍经验 · 版本 v1.0',
          collections: [
            { id: 'col-53b-shared', title: '[模拟样本 · 重叠收藏] 轻量旅行定焦与三脚架取舍合集', visibility: 'public', ownerRole: 'member_a', ownerName: '林小满', source: '社区实拍整理', version: 'v1.0' },
            { id: 'col-53b-suburban-pub', title: '[模拟样本 · 乙独有收藏] 周末近郊公园日出机位公开清单', visibility: 'public', ownerRole: 'member_b', ownerName: '陈远', source: '郊野摄影实测', version: 'v1.0' },
            { id: 'col-53b-suburban-priv', title: '[模拟样本 · 乙独有私密收藏] 京郊晨拍轻装清单笔记（仅本人可见）', visibility: 'private', ownerRole: 'member_a', ownerName: '林小满', source: '个人私密收藏', version: 'v1.0' }
          ],
          privateRecord: {
            ownerRole: 'member_a',
            ownerName: '林小满',
            title: '[模拟样本 · 乙独有私密收藏] 京郊晨拍轻装清单笔记（仅本人可见）',
            visibility: 'private'
          }
        },
        mistakenData: {
          id: 'mistaken-demo',
          name: '误发演示品类',
          en: 'MISTAKEN DEMO CATEGORY',
          recommendationText: 'AI 误生成演示条目（场景 53-C 预置可见推荐与引用，待管理员直接下线验证）',
          citationNote: '预置引用：探索页 AI 新发现推荐位 → #hobby/mistaken-demo'
        },
        log: []
      },
      // All 6 prior pending product decisions (P1-01, P1-02, M-01, P1-04, P1-05, P1-06) are now CONFIRMED in Round 4!
      // Remaining implementation assumptions (e.g., rollback new-data ownership) are explicitly labeled [假设 · 待确认].
      pendingToggles: {},
      // Simulation output logs for Scenarios 48, 51, 54, 55, 58, 59, 60, 61
      m01SimNote: '',
      m02SimNote: '',
      p02SimNote: '',
      p102SimNote: '',
      lastAiPayloadCheck: null
    };
  },

  /* ---------- P0-02: Self-Service Deletion Modal (Scenarios 56–58) ---------- */
  openSelfDeletionModal(ctx) {
    const { state, esc, openModal, closeModal, saveState, showToast, renderApp } = ctx;
    const acc = state.accounts[state.role];
    if (!acc || acc.role === 'admin') {
      showToast('请以普通用户账号（如林小满/陈远）体验自助注销');
      return;
    }

    openModal('SELF-SERVICE ACCOUNT DELETION · P0-02', `正式自助注销账号：${acc.name}（场景 56–58）`, `
      <div class="panel-danger stack" style="font-size:13px">
        <strong>注销规则说明（无需管理员批准，不进入 7 天倒计时）：</strong>
        <ul style="padding-left:18px;display:grid;gap:4px">
          <li><strong>立即生效：</strong>停用旧账号、撤销全部会话与令牌、解除手机/邮箱/微信绑定；个人数据不可访问。</li>
          <li><strong>本人社区内容删除：</strong>删除本人发布的全部帖子、作品和回复（含在他人帖子下的回复）；<strong>他人回复保留</strong>，原位置显示「原内容已删除」。</li>
          <li><strong>知识贡献保留并去标识：</strong>已融入百科/知识库的独立条目保留，移除署名与主页链接。</li>
          <li><strong>清除与复用期限：</strong>24 小时内清除主存/索引/向量/缓存，满 24 小时后原绑定标识方可重新注册或绑定（不继承任何旧数据）；30 天内滚动清除备份。</li>
        </ul>
      </div>
      <form id="selfDelForm" class="stack">
        <div class="field">
          <label for="selfDelCode">本人身份再验证（模拟正确验证码：888888；输入其他数字可测试验证失败不启动注销）</label>
          <input id="selfDelCode" required placeholder="请输入 888888">
        </div>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700">
          <input type="checkbox" id="selfDelConfirmChk"> 我已确认立即启动自助注销（不进入 7 天冷静期）
        </label>
        <div id="selfDelErr" aria-live="polite"></div>
        <div class="row" style="justify-content:flex-end">
          <button type="button" class="btn btn-outline" id="selfDelCancelBtn">取消确认（不创建注销任务）</button>
          <button type="submit" class="btn btn-danger">验证并立即启动自助注销</button>
        </div>
      </form>
    `);

    document.getElementById('selfDelCancelBtn').addEventListener('click', () => {
      closeModal();
      showToast('已取消注销确认：未创建任何注销任务');
    });

    document.getElementById('selfDelForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('selfDelCode').value.trim();
      const confirmed = document.getElementById('selfDelConfirmChk').checked;
      const errEl = document.getElementById('selfDelErr');
      if (code !== '888888') {
        errEl.innerHTML = '<div class="panel-danger"><strong>[身份验证失败 · 场景 56]</strong> 验证码不正确，未创建注销任务，请核对后重试（模拟正确码 888888）。</div>';
        return;
      }
      if (!confirmed) {
        errEl.innerHTML = '<div class="panel-warn">请先勾选「确认立即启动自助注销」。</div>';
        return;
      }

      // Execute simulated immediate self-service deletion (P0-02 Scenarios 47, 56, 57, 58)
      const oldBindings = Object.assign({}, acc.bindings);
      const authorName = acc.name;

      // 1. Delete user's own posts/works & replies under other posts; preserve other users' replies with placeholder!
      state.posts.forEach((p) => {
        if (p.author === authorName) {
          p.deletedByAccountClosure = true;
          p.title = '原内容已删除';
          p.body = '原内容已删除（作者账号已注销，旧链接不再展示原正文、作品或署名）。';
          p.author = '已注销用户';
        }
        (p.replies || []).forEach((r) => {
          if (r.author === authorName) {
            r.deletedByAccountClosure = true;
            r.body = '原内容已删除';
            r.author = '已注销用户';
          }
        });
      });

      // 2. De-identify independent wiki contributions
      state.wikiTerms.forEach((w) => {
        (w.revisions || []).forEach((rev) => {
          if (rev.by === authorName) {
            rev.by = '原贡献者已注销';
            rev.deletedContributor = true;
          }
        });
      });

      // 3. Record deletion lifecycle entry (starts at 0h elapsed -> 23:59:59 rejected, >=24h allowed)
      const prevSame = state.remed.deletedAccounts.filter((d) =>
        (oldBindings.phone && d.bindings.phone === oldBindings.phone)
        || (oldBindings.email && d.bindings.email === oldBindings.email)
        || (oldBindings.wechat && d.bindings.wechat === oldBindings.wechat)
      ).length;

      state.remed.deletedAccounts.unshift({
        accountId: acc.id,
        name: authorName,
        bindings: oldBindings,
        deletedAtLabel: '2026-12-13 21:35 (模拟注销起点)',
        hoursElapsed: 0, // < 24h blocks reuse (Scenario 60)
        purged24h: false,
        backupReplayed30d: false,
        reuseAbuseCount: prevSame + 1
      });

      // 4. Immediately revoke sessions, unbind all 3 identifiers, disable account, clear private data access (incl. personal actual paid records)
      acc.deleted = true;
      acc.sessionRevoked = true;
      acc.bindings = { phone: '', email: '', wechat: '' };
      acc.aiMemory = { enabled: false, items: [] };
      acc.ownedGearRecords = [];
      acc.notifications = [];
      state.role = 'guest';

      state.remed.p02SimNote = `[场景 56–58 已启动自助注销] 账号「${authorName}」已即时停用、撤销全部会话并解除手机/邮箱/微信绑定；个人实付记录已纳入注销清除队列；本人帖子/作品/回复已删除（他人回复保留并显示「原内容已删除」）；独立知识条目保留并去标识；原绑定标识满 24 小时前不可复用。`;
      saveState();
      closeModal();
      showToast(`账号「${authorName}」自助注销已启动（无需管理员批准），已退出登录`);
      location.hash = '#explore';
      renderApp();
    });
  },

  checkIdentifierCooldown(state, method, value) {
    const clean = (value || '').trim();
    if (!clean || !state.remed || !state.remed.deletedAccounts) return { blocked: false };
    const hit = state.remed.deletedAccounts.find((d) => d.bindings && d.bindings[method] === clean);
    if (!hit) return { blocked: false };
    if (hit.hoursElapsed < 24) {
      return {
        blocked: true,
        reason: `[注销后 24 小时冷却期拦截 · 场景 60] 该${{ phone: '手机号', email: '邮箱', wechat: '微信' }[method]}（${clean}）刚解绑注销（当前模拟已过 ${hit.hoursElapsed === 23.999 ? '23 小时 59 分 59 秒' : hit.hoursElapsed + ' 小时'}），须满 24 小时后才可重新注册或绑定其他账号。`
      };
    }
    return { blocked: false, reusedAfter24h: true, prevRecord: hit };
  },

  /* ---------- M-02: PII Redaction & Prompt Injection Check (Scenarios 55 & 61) ---------- */
  redactAndCheckAiPayload(state, acc, rawPrompt) {
    const hasPhone = /1[3-9]\d{9}/.test(rawPrompt);
    const hasEmail = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(rawPrompt);
    const hasCred = /(sk-[A-Za-z0-9]+|token=|密码[:：]?\S+)/i.test(rawPrompt);
    const sanitized = rawPrompt
      .replace(/1[3-9]\d{9}/g, '[已本地脱敏:手机号]')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[已本地脱敏:邮箱]')
      .replace(/(sk-[A-Za-z0-9]+|token=\S+|密码[:：]?\S+)/gi, '[已本地脱敏:凭据]');

    const memorySent = acc && acc.aiMemory && acc.aiMemory.enabled ? acc.aiMemory.items.length : 0;
    const gearSent = acc && acc.ownedGearIds && acc.ownedGearIds.length && rawPrompt.includes('已有') ? acc.ownedGearIds.join(',') : '未发送私人装备';

    const report = {
      hadPii: hasPhone || hasEmail || hasCred,
      sanitizedPrompt: sanitized,
      piiLeakedCount: 0,
      memorySnippetsSent: memorySent,
      privateGearSent: gearSent,
      ts: '刚刚'
    };
    state.remed.lastAiPayloadCheck = report;
    return report;
  },

  /* ---------- Admin Panels for M-01 Static Reference Price Governance, Official Dispute Option A & Disputed Specs ---------- */
  renderChannelLedgerPanel(ctx, isAdmin) {
    const { state, esc } = ctx;
    const rem = state.remed;
    const rows = Object.entries(rem.channelLedger);
    const z24Key = 'lens-z-24:z-mount';
    const z24Ov = (state.officialPriceOverrides && state.officialPriceOverrides[z24Key]) || {};
    const disputedList = Object.entries(state.disputedSpecs || {});
    return `
      <article class="panel stack">
        <div class="between">
          <div>
            <span class="en">M-01 STATIC REFERENCE PRICE &amp; FIELD/PURPOSE PERMISSION LEDGER (SCENARIOS 48 &amp; 67)</span>
            <h4>静态参考价权限台账（逐字段/逐用途授权 · 默认关闭 · 无 24h/7d 统一过期与轮询）</h4>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <span class="badge badge-ok">方案 A：已取消 24h/7d 统一过期线与周期轮询 · 保留来源明确期限与撤权</span>
          </div>
        </div>
        <div class="panel-tint stack" style="font-size:12.5px" data-m01-clock-panel="true">
          <div class="between" style="gap:8px;flex-wrap:wrap">
            <div>
              <strong>[静态时效与零轮询核验时钟]</strong> 当前模拟基准时间：
              <code id="m01SimClockVal" style="font-weight:700">${esc(rem.quoteSimClock || '2026-12-13 15:45:00')}</code>
              <span class="muted"> · 查看/保存/重开外部询价次数：<strong>0</strong></span>
            </div>
            <div class="row" style="gap:6px;flex-wrap:wrap">
              <a class="btn btn-outline btn-sm" href="#product/lens-z-24">查 Z 24mm 官网双价与方案 A ↗</a>
              <a class="btn btn-outline btn-sm" href="#product/tennis-pd-2025">查 Pure Drive 争议待核验 ↗</a>
              <a class="btn btn-outline btn-sm" href="#kits">查方案算价联动 ↗</a>
            </div>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn ${(rem.quoteSimClock || '2026-12-13 15:45:00') === '2026-12-13 15:45:00' ? 'btn-dark' : 'btn-outline'} btn-sm" data-m01-clock="2026-12-13 15:45:00" ${!isAdmin ? 'disabled' : ''}>默认采集基准 (12-13 15:45)</button>
            <button type="button" class="btn ${rem.quoteSimClock === '2026-12-15 15:45:00' ? 'btn-dark' : 'btn-outline'} btn-sm" data-m01-clock="2026-12-15 15:45:00" ${!isAdmin ? 'disabled' : ''}>模拟经过 48 小时（静态价不自动过期 · 0 轮询）</button>
            <button type="button" class="btn ${rem.quoteSimClock === '2026-12-22 15:45:00' ? 'btn-dark' : 'btn-outline'} btn-sm" data-m01-clock="2026-12-22 15:45:00" ${!isAdmin ? 'disabled' : ''}>模拟经过 9 天（静态价仍有效 · 仅来源明确到期失效）</button>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap;padding-top:6px;border-top:1px dashed var(--line)">
            <span class="muted"><strong>[方案原估算历史留存权 · 场景 78]</strong> 当前状态：<strong>${rem.allowKitHistorySnapshot === false ? '禁止历史留存（保存时不写入原估算快照）' : '允许历史留存（保存带日期原估算）'}</strong></span>
            <button type="button" class="btn ${rem.allowKitHistorySnapshot !== false ? 'btn-dark' : 'btn-outline'} btn-sm" data-kit-history-retention="allow" ${!isAdmin ? 'disabled' : ''}>允许历史留存权</button>
            <button type="button" class="btn ${rem.allowKitHistorySnapshot === false ? 'btn-danger' : 'btn-outline'} btn-sm" data-kit-history-retention="deny" ${!isAdmin ? 'disabled' : ''}>禁止历史留存权（不保存原估算）</button>
          </div>
        </div>
        <div class="matrix-wrap">
          <table class="cmp-table" style="min-width:600px">
            <thead>
              <tr><th>候选渠道</th><th>七项用途授权状态</th><th>历史留存</th><th>人工核对次数</th><th>最后采集日期</th><th>静态维护与撤权演练（场景 15 &amp; 48）</th></tr>
            </thead>
            <tbody>
              ${rows.map(([k, ch]) => `
                <tr>
                  <td><strong>${esc(ch.name)}</strong></td>
                  <td>
                    <span class="badge ${ch.mode === 'full' ? 'badge-ok' : ch.mode === 'display_only' ? 'badge-warn' : 'badge-danger'}">
                      ${{ full: '模拟获准·展示+比较+留存（不入预算）', display_only: '仅展示·无比较权/禁留存', off: '无授权·默认关闭 (0调用)', revoked: '已撤权·停用并清理' }[ch.mode] || ch.mode}
                    </span>
                    <div class="muted" style="font-size:11.5px;margin-top:3px">${esc(ch.note)}</div>
                  </td>
                  <td>${ch.retainHistory ? '允许（模拟）' : '<strong>禁止留存（0持久副本）</strong>'}</td>
                  <td>${ch.calls}</td>
                  <td>${esc(ch.lastSuccess)}</td>
                  <td>
                    <div class="row" style="gap:4px">
                      <button type="button" class="btn btn-outline btn-sm" data-m01-act="fail_keep_ts" data-m01-ch="${k}" ${!isAdmin ? 'disabled' : ''}>来源暂不可访问(不刷新日期)</button>
                      <button type="button" class="btn btn-outline btn-sm" data-m01-act="display_only" data-m01-ch="${k}" ${!isAdmin ? 'disabled' : ''}>设为仅展示(无比较权)</button>
                      <button type="button" class="btn btn-lime btn-sm" data-m01-act="restore_full" data-m01-ch="${k}" ${!isAdmin ? 'disabled' : ''}>人工复核后恢复</button>
                      <button type="button" class="btn btn-danger btn-sm" data-m01-act="revoke" data-m01-ch="${k}" ${!isAdmin ? 'disabled' : ''}>模拟撤权清理</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${rem.m01SimNote ? `<div class="panel-warn" style="font-size:12.5px" aria-live="polite">${esc(rem.m01SimNote)}</div>` : ''}
      </article>

      <article class="panel stack" style="margin-top:14px" data-option-a-governance="true">
        <div class="between">
          <div>
            <span class="en">OFFICIAL DUAL-PRICE DISPUTE FALLBACK · OPTION A (SCENARIO 74)</span>
            <h4>官网双价争议回退（方案 A）与版本归属争议演练 — 尼克尔 Z DX 24mm f/1.7 (国行标配)</h4>
          </div>
          <span class="badge badge-dark">发行价 ¥2,500 · 常规售价 ¥2,000</span>
        </div>
        <p class="muted" style="font-size:12.5px">
          验证规则：仅官网发行价争议时隐藏争议发行价并按方案 A 自动回退至同规格官网常规售价（¥2,000）且明确告知依据；仅常规售价争议时继续使用已核实发行价（¥2,500）；双价均不可用标「未知」（渠道价绝不补缺）；版本归属争议时暂停受影响版本全部用价。
        </p>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button type="button" class="btn ${!z24Ov.launchStatus && !z24Ov.regularStatus && !z24Ov.versionDisputed ? 'btn-dark' : 'btn-outline'} btn-sm" data-official-sim="normal" ${!isAdmin ? 'disabled' : ''}>恢复正常双价（优先发行价 ¥2,500）</button>
          <button type="button" class="btn ${z24Ov.launchStatus === 'disputed' && !z24Ov.regularStatus ? 'btn-lime' : 'btn-outline'} btn-sm" data-official-sim="launch_disputed" ${!isAdmin ? 'disabled' : ''}>模拟发行价争议 → 方案 A 回退常规价 ¥2,000</button>
          <button type="button" class="btn ${z24Ov.regularStatus === 'disputed' && !z24Ov.launchStatus ? 'btn-lime' : 'btn-outline'} btn-sm" data-official-sim="regular_disputed" ${!isAdmin ? 'disabled' : ''}>仅常规售价争议（仍用发行价 ¥2,500）</button>
          <button type="button" class="btn ${z24Ov.launchStatus === 'revoked' && z24Ov.regularStatus === 'revoked' ? 'btn-danger' : 'btn-outline'} btn-sm" data-official-sim="both_revoked" ${!isAdmin ? 'disabled' : ''}>双官网价均停用/撤权（标未知·不借渠道价）</button>
          <button type="button" class="btn ${z24Ov.versionDisputed ? 'btn-danger' : 'btn-outline'} btn-sm" data-official-sim="version_disputed" ${!isAdmin ? 'disabled' : ''}>模拟版本归属争议（暂停用价）</button>
        </div>
      </article>

      <article class="panel stack" style="margin-top:14px" data-disputed-specs-admin="true">
        <div class="between">
          <div>
            <span class="en">LIVE DISPUTED PARAMETER REVIEW &amp; REBUILD (SCENARIO 82)</span>
            <h4>已上线争议参数后台复核、裁定重建与申诉（禁止直接恢复旧缓存）</h4>
          </div>
          <span class="badge badge-warn">前台隐藏争议数值 · 标「待核验」</span>
        </div>
        ${disputedList.length === 0 ? '<p class="muted">当前无待核验争议参数。</p>' : disputedList.map(([dk, d]) => `
          <div class="panel-tint stack" style="font-size:12.5px">
            <div class="between">
              <div class="row" style="gap:6px">
                <span class="badge ${d.status === 'disputed' ? 'badge-warn' : 'badge-ok'}">${d.status === 'disputed' ? '待核验（前台已隐藏）' : '已裁定重建生效'}</span>
                <strong>${esc(d.productId)} · ${esc(d.variantId)} · 参数「${esc(d.specKey)}」</strong>
              </div>
              <a class="btn btn-outline btn-sm" href="#product/${esc(d.productId)}">查看前台展示 ↗</a>
            </div>
            <div>${esc(d.summary)}</div>
            <div class="muted"><strong>后台授权留存双方原值（不取平均，前台不可见）：</strong>${(d.internalSources || []).map((s) => `${esc(s.source)} → ${esc(s.value)}（${esc(s.condition)}）`).join(' ｜ ')}</div>
            ${d.resolution ? `<div class="badge badge-ok" style="justify-self:start;white-space:normal">裁定结论：${esc(d.resolution.finalValue)} · 来源：${esc(d.resolution.source)} · 生效日：${esc(d.resolution.effectiveDate)}（已从生效记录重建详情/对比/AI）</div>` : ''}
            <div class="row" style="gap:6px">
              ${d.status === 'disputed' ? `
                <button type="button" class="btn btn-lime btn-sm" data-resolve-spec="${esc(dk)}" ${!isAdmin ? 'disabled' : ''}>核验授权并裁定重建（319 kg·cm²）</button>
              ` : `
                <button type="button" class="btn btn-outline btn-sm" data-reopen-spec-dispute="${esc(dk)}" ${!isAdmin ? 'disabled' : ''}>撤销裁定并重新隐藏为「待核验」</button>
              `}
            </div>
          </div>
        `).join('')}
      </article>`;
  },

  bindChannelLedgerEvents(ctx, main, isAdmin, rerender) {
    const { state, saveState, showToast } = ctx;
    const applySimClock = (ts, desc) => {
      state.remed.quoteSimClock = ts;
      state.remed.m01SimNote = desc;
      saveState();
      rerender();
    };
    main.querySelectorAll('[data-m01-clock]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const ts = b.dataset.m01Clock;
        const labelMap = {
          '2026-12-13 15:45:00': '[默认采集基准 · 2026-12-13 15:45:00] 静态参考价与获准渠道区间就绪，外部轮询次数 = 0。',
          '2026-12-15 15:45:00': '[已模拟经过 48 小时 · 2026-12-15 15:45:00] MVP 已取消 24h/7d 统一过期线与周期轮询：静态官网参考价与获准渠道静态样本依然有效，外部商城询价次数 = 0。',
          '2026-12-22 15:45:00': '[已模拟经过 9 天 · 2026-12-22 15:45:00] 不因时间自然经过自动判静态参考价失效；仅来源明确标注有效期限到期或撤权时才停用相关用途。'
        };
        applySimClock(ts, labelMap[ts] || `[模拟时钟已切换至 ${ts}]`);
      });
    });
    main.querySelectorAll('[data-kit-history-retention]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const allow = b.dataset.kitHistoryRetention === 'allow';
        state.remed.allowKitHistorySnapshot = allow;
        state.remed.m01SimNote = allow
          ? '[场景 78 · 已允许历史留存权] 后续保存方案将按授权留存带日期的原估算快照。'
          : '[场景 78 · 已禁止历史留存权] 后续保存方案严格不写入 savedSnapshotTotal 或原估算快照。';
        saveState();
        showToast(allow ? '已允许方案原估算历史留存权' : '已禁止历史留存权：保存方案不写入原估算快照');
        rerender();
      });
    });
    main.querySelectorAll('[data-official-sim]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        if (!state.officialPriceOverrides) state.officialPriceOverrides = {};
        const key = 'lens-z-24:z-mount';
        const mode = b.dataset.officialSim;
        if (mode === 'normal') {
          delete state.officialPriceOverrides[key];
          state.remed.m01SimNote = '[场景 74 · 恢复正常] 尼克尔 Z DX 24mm f/1.7 (国行标配) 恢复官网发行价 ¥2,500（优先）与官网常规售价 ¥2,000，历史方案重开将自动按新库内值本地重算。';
        } else if (mode === 'launch_disputed') {
          state.officialPriceOverrides[key] = {
            launchStatus: 'disputed',
            launchDisputeNote: '官网发行价存在地区版本核对分歧，已隐藏并按方案 A 回退同规格官网常规售价 ¥2,000',
            regularStatus: null,
            versionDisputed: false
          };
          state.remed.m01SimNote = '[场景 74 · 方案 A 回退生效] 已隐藏争议发行价 ¥2,500，自动采用已独立核实的同规格官网常规售价 ¥2,000 并标明依据。';
        } else if (mode === 'regular_disputed') {
          state.officialPriceOverrides[key] = {
            launchStatus: null,
            regularStatus: 'disputed',
            regularDisputeNote: '官网常规售价存在争议已隐藏；因发行价已独立核实，预算仍优先采用官网发行价 ¥2,500',
            versionDisputed: false
          };
          state.remed.m01SimNote = '[场景 74 · 仅常规价争议] 隐藏争议常规售价，预算继续采用已独立核实的同规格官网发行价 ¥2,500。';
        } else if (mode === 'both_revoked') {
          state.officialPriceOverrides[key] = {
            launchStatus: 'revoked',
            regularStatus: 'revoked',
            versionDisputed: false
          };
          state.remed.m01SimNote = '[场景 74 · 双官网价停用/撤权] 官网双价均不可用，方案需购项标「未知」，绝不借用渠道静态价 ¥2,000–2,049 补缺。';
        } else if (mode === 'version_disputed') {
          state.officialPriceOverrides[key] = {
            versionDisputed: true,
            versionDisputeNote: '规格版本归属存在争议，已暂停使用受影响版本的全部价格'
          };
          state.remed.m01SimNote = '[场景 74 · 版本归属争议] 已暂停使用受影响规格版本的全部价格，待管理员核实归属后恢复。';
        }
        saveState();
        showToast('官网双价状态已更新（详情页与方案工作台实时同步）');
        rerender();
      });
    });
    main.querySelectorAll('[data-resolve-spec]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const dk = b.dataset.resolveSpec;
        const d = state.disputedSpecs && state.disputedSpecs[dk];
        if (!d) return;
        d.status = 'resolved';
        d.resolution = {
          finalValue: '319 kg·cm²（穿 1.25mm 聚酯线 52 磅 · 20℃ 核验裁定）',
          source: '管理员复核球拍实验室原始校验报告（授权有效）',
          effectiveDate: '2026-12-23'
        };
        const accA = state.accounts && state.accounts.member_a;
        if (accA && Array.isArray(accA.notifications)) {
          accA.notifications.unshift({
            id: 'ntf-spec-res-' + Date.now(),
            type: 'D',
            typeLabel: '内容更新',
            title: `参数争议裁定回执：${d.specKey} 已核验重建`,
            body: `管理员已完成「${d.specKey}」核验并从生效记录同步重建详情、对比与 AI 引用（最终值：${d.resolution.finalValue}）。如有异议可通过原纠错入口申诉。`,
            channels: ['站内消息'],
            link: `#product/${d.productId}`,
            time: '刚刚',
            read: false,
            privateTo: accA.id
          });
        }
        saveState();
        showToast('已核验授权并从生效记录同步重建，已向反馈用户发送回执');
        rerender();
      });
    });
    main.querySelectorAll('[data-reopen-spec-dispute]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const dk = b.dataset.reopenSpecDispute;
        const d = state.disputedSpecs && state.disputedSpecs[dk];
        if (!d) return;
        d.status = 'disputed';
        d.resolution = null;
        saveState();
        showToast('已撤销裁定：争议参数重新隐藏并标「待核验」');
        rerender();
      });
    });
    main.querySelectorAll('[data-m01-act]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const chKey = b.dataset.m01Ch;
        const act = b.dataset.m01Act;
        const ch = state.remed.channelLedger[chKey];
        if (!ch) return;
        if (act === 'fail_keep_ts') {
          state.remed.m01SimNote = `[场景 15 & 28 · 来源暂不可访问] 「${ch.name}」本次核对不可访问：按既有许可判断已入库静态样本能否继续使用，最后采集日期保持「${ch.lastSuccess}」不刷新；无授权渠道保持 0 调用。`;
        } else if (act === 'display_only') {
          ch.mode = 'display_only';
          ch.retainHistory = false;
          ch.note = '仅获展示权（无比较权/禁留存）：已移出商品页渠道静态参考区间，不参与比较与历史留存。';
          if (state.channels[chKey]) {
            state.channels[chKey].status = 'display_only';
            state.channels[chKey].allowCompare = false;
            state.channels[chKey].retainHistory = false;
            state.channels[chKey].alert = '仅获展示权，不参与渠道静态区间与历史留存';
          }
          state.remed.m01SimNote = `[场景 48 & 67 · 仅展示降级] 「${ch.name}」已切换为仅展示（无比较权）：已从商品页渠道静态区间中移除并隐藏历史数据；独立官网预算单价不受影响。`;
        } else if (act === 'restore_full') {
          ch.mode = 'full';
          ch.retainHistory = true;
          ch.note = '模拟试点许可（非真实平台授权）：经管理员人工复核权限与资料后重建渠道静态参考展示。';
          if (state.channels[chKey]) {
            state.channels[chKey].status = 'active';
            state.channels[chKey].allowCompare = true;
            state.channels[chKey].retainHistory = true;
            state.channels[chKey].alert = '';
          }
          state.remed.m01SimNote = `[场景 48 & 67 · 人工复核恢复] 「${ch.name}」已完成权限与资料复核，从生效记录重建渠道静态区间（未直接恢复旧缓存）。`;
        } else if (act === 'revoke') {
          ch.mode = 'revoked';
          ch.retainHistory = false;
          ch.note = '已撤权停用：立即清理原值、缓存、历史快照与派生区间；独立官网参考价与规格参数不受影响。';
          if (state.channels[chKey]) {
            state.channels[chKey].status = 'revoked';
            state.channels[chKey].allowCompare = false;
            state.channels[chKey].retainHistory = false;
            state.channels[chKey].alert = '授权已撤回，已清理渠道样本、派生区间与历史副本';
          }
          state.remed.m01SimNote = `[场景 48 & 67 · 撤权清理生效] 「${ch.name}」已立即停用并清理渠道原值与历史快照，重算渠道静态区间；独立官网预算单价不受影响。`;
        }
        saveState();
        rerender();
      });
    });
  },

  renderCategoryMergePanel(ctx, isAdmin) {
    const { state, esc } = ctx;
    const cm = state.remed.categoryMerge;
    const primaryId = cm.primaryId || 'outdoor-photo';
    const primaryName = primaryId === 'suburban-photo' ? '郊野摄影' : '户外摄影';
    const aliasName = primaryId === 'suburban-photo' ? '户外摄影' : '郊野摄影';
    const priData = cm.primaryData || { postIds: ['post-3', 'post-53b-primary-only'], collections: [] };
    const sub = cm.suburbanData || { wikiIds: ['focal-length', 'hiking-pack-volume'], gearIds: ['cam-z30', 'lens-z-24', 'hike-osprey-daylite'], postIds: ['post-3', 'post-53b-suburban-only'], collections: [], contributionNote: '林小满整理 · v1.0', privateRecord: { ownerRole: 'member_a', ownerName: '林小满', title: '[模拟样本 · 乙独有私密收藏] 京郊晨拍轻装清单笔记（仅本人可见）' } };
    const primaryHobby = state.hobbies.find((h) => h.id === 'outdoor-photo');
    const pWiki = primaryHobby ? primaryHobby.wikiTerms : ['focal-length', 'outdoor-weather-safety'];
    const pGear = primaryHobby ? primaryHobby.relatedGearIds : ['cam-z30', 'lens-z-24', 'lens-z-18-140'];
    const mergedWikiCount = new Set([...pWiki, ...sub.wikiIds]).size;
    const mergedGearCount = new Set([...pGear, ...sub.gearIds]).size;
    const mergedPostCount = new Set([...(priData.postIds || ['post-3']), ...(sub.postIds || ['post-3'])]).size;
    const mergedColCount = new Set([...(priData.collections || []).map((c) => c.id), ...(sub.collections || []).map((c) => c.id)]).size;
    return `
      <article class="panel stack" style="margin-top:14px">
        <div class="between">
          <div>
            <span class="en">P1-06 DUPLICATE CATEGORY GOVERNANCE (SCENARIO 53-B &amp; 53-C · 已确认方案 B)</span>
            <h4>AI 合并建议、管理员指定主品类合并、关联去重、误合并回滚与误发下线</h4>
          </div>
          <span class="badge badge-ok">P1-06 已确认 B：管理员确认主品类后合并</span>
        </div>
        <div class="muted" style="font-size:12.5px">
          AI 已识别相似品类「<strong>郊野摄影</strong>（<a href="#hobby/suburban-photo">#hobby/suburban-photo</a>）」与「<strong>户外摄影</strong>（<a href="#hobby/outdoor-photo">#hobby/outdoor-photo</a>）」。AI 建议与普通用户尝试确认均不改变两者；管理员可任选甲或乙为主品类并确认，旧名搜索与旧链自动跳转主品类，知识/装备/帖子/收藏关联去重并保留独有项，贡献、来源、版本与私密权限不变。
          <span class="badge badge-warn" style="margin-left:4px">假设 · 待确认：回滚时合并期间新增数据暂留主品类并附迁移日志</span>
        </div>
        <div class="panel-tint" style="font-size:12.5px;display:grid;gap:4px">
          <div><strong>53-B 关联核对状态：</strong>当前为<strong>${cm.merged ? `已合并至主品类「${esc(primaryName)}」` : '双独立品类（合并前 / 已回滚）'}</strong></div>
          <div>• 知识条目：甲独有「户外拍摄失温与雷暴安全边界」+ 重叠「焦距」+ 乙独有「背包容量与背负自重」→ ${cm.merged ? `合并去重后主品类共 <strong>${mergedWikiCount}</strong> 条（原版本与来源不变）` : `各自独立（甲 ${pWiki.length} 条 / 乙 ${sub.wikiIds.length} 条）`}</div>
          <div>• 关联装备：甲独有 Z 18-140 + 重叠 Z30/Z 24mm + 乙独有 Osprey Daylite 20L → ${cm.merged ? `合并去重后主品类共 <strong>${mergedGearCount}</strong> 件` : `各自独立（甲 ${pGear.length} 件 / 乙 ${sub.gearIds.length} 件）`}</div>
          <div>• 关联帖子（含模拟样本）：甲独有 <code>post-53b-primary-only</code> + 重叠 <code>post-3</code> + 乙独有 <code>post-53b-suburban-only</code> → ${cm.merged ? `合并去重后主品类共 <strong>${mergedPostCount}</strong> 篇` : `各自独立（甲 ${(priData.postIds || []).length} 篇 / 乙 ${(sub.postIds || []).length} 篇）`}</div>
          <div>• 关联收藏与私密权限（含模拟样本）：甲含 1 重叠 + 1 公开独有 + 1 林小满私密独有；乙含 1 重叠 + 1 公开独有 + 1 林小满私密独有 → ${cm.merged ? `合并去重后共 <strong>${mergedColCount}</strong> 条（游客/陈远仅见 3 条公开收藏，林小满可见全部 5 条含 2 条私密收藏，合并与回滚均不泄露）` : '各自独立（每类 2 公开 + 1 林小满私密）'}</div>
          <div><strong>53-C 误发品类状态：</strong>「误发演示品类 (#hobby/mistaken-demo)」当前为<strong>${cm.mistakenOffline ? '已下线（探索推荐、引用与搜索已全清，旧链提示不可用且不跳转）' : '未下线（探索页与搜索可见预置推荐与引用）'}</strong></div>
        </div>
        <div class="row">
          <label style="font-size:12.5px;font-weight:650">指定保留主品类：
            <select id="simCatPrimarySel" ${!isAdmin || cm.merged ? 'disabled' : ''} style="padding:4px 8px;border:1px solid var(--line);border-radius:6px;background:#fff">
              <option value="outdoor-photo" ${primaryId === 'outdoor-photo' ? 'selected' : ''}>甲：户外摄影 (outdoor-photo)</option>
              <option value="suburban-photo" ${primaryId === 'suburban-photo' ? 'selected' : ''}>乙：郊野摄影 (suburban-photo)</option>
            </select>
          </label>
          <button type="button" class="btn btn-dark btn-sm" id="simCatMergeBtn" ${!isAdmin || cm.merged ? 'disabled' : ''}>管理员确认合并「${esc(aliasName)} → 主品类：${esc(primaryName)}」</button>
          <button type="button" class="btn btn-outline btn-sm" id="simCatRollbackBtn" ${!isAdmin || !cm.merged ? 'disabled' : ''}>误合并回滚（恢复双链接与关联）</button>
          <button type="button" class="btn btn-danger btn-sm" id="simCatOfflineBtn" ${!isAdmin || cm.mistakenOffline ? 'disabled' : ''}>直接下线误发品类「#hobby/mistaken-demo」</button>
          ${cm.mistakenOffline ? `<button type="button" class="btn btn-outline btn-sm" id="simCatRestoreMistakenBtn" ${!isAdmin ? 'disabled' : ''}>重置误发样本（便于复测 53-C）</button>` : ''}
          <a class="btn btn-outline btn-sm" href="#hobby/outdoor-photo">验证甲 #hobby/outdoor-photo →</a>
          <a class="btn btn-outline btn-sm" href="#hobby/suburban-photo">验证乙 #hobby/suburban-photo →</a>
          <a class="btn btn-outline btn-sm" href="#hobby/mistaken-demo">验证误发链 #hobby/mistaken-demo →</a>
        </div>
        ${cm.log.length ? `<div class="panel-tint" style="font-size:12.5px" aria-live="polite">${cm.log.slice(0, 4).map((x) => `<div>• ${esc(x)}</div>`).join('')}</div>` : ''}
      </article>`;
  },

  bindCategoryMergeEvents(ctx, isAdmin, rerender) {
    const { state, saveState, showToast } = ctx;
    const cm = state.remed.categoryMerge;
    const pSel = document.getElementById('simCatPrimarySel');
    if (pSel) pSel.addEventListener('change', () => {
      if (!isAdmin) return;
      cm.primaryId = pSel.value;
      cm.aliasId = pSel.value === 'suburban-photo' ? 'outdoor-photo' : 'suburban-photo';
      cm.aliasName = pSel.value === 'suburban-photo' ? '户外摄影' : '郊野摄影';
      saveState();
      rerender();
    });
    const mBtn = document.getElementById('simCatMergeBtn');
    if (mBtn) mBtn.addEventListener('click', () => {
      if (!isAdmin) {
        showToast('普通用户或游客无权确认品类合并，甲乙状态保持不变');
        return;
      }
      cm.merged = true;
      const pName = cm.primaryId === 'suburban-photo' ? '郊野摄影' : '户外摄影';
      const aName = cm.primaryId === 'suburban-photo' ? '户外摄影' : '郊野摄影';
      const aSlug = cm.primaryId === 'suburban-photo' ? 'outdoor-photo' : 'suburban-photo';
      const pSlug = cm.primaryId || 'outdoor-photo';
      cm.log.unshift(`[场景 53-B · 管理员确认合并] 已指定主品类「${pName}」并合并「${aName}」：旧名称作为搜索别名，#hobby/${aSlug} 跳转至 #hobby/${pSlug}，知识(3去重)/装备(4去重)/帖子(3去重)/收藏(5去重含2私密隔离)关联已迁移去重并保留独有项，贡献记录、历史来源与访问权限不变。`);
      saveState();
      rerender();
    });
    const rBtn = document.getElementById('simCatRollbackBtn');
    if (rBtn) rBtn.addEventListener('click', () => {
      if (!isAdmin) {
        showToast('普通用户无权回滚品类合并');
        return;
      }
      cm.merged = false;
      cm.log.unshift('[场景 53-B · 误合并回滚] 已撤销跳转并恢复「郊野摄影」与「户外摄影」原名称、双独立链接、各自独有与重叠关联及私密收藏权限（假设：合并期间新增数据暂留主品类并保留迁移记录）。');
      saveState();
      rerender();
    });
    const oBtn = document.getElementById('simCatOfflineBtn');
    if (oBtn) oBtn.addEventListener('click', () => {
      if (!isAdmin) {
        showToast('普通用户尝试下线误发品类无效，状态保持不变');
        return;
      }
      cm.mistakenOffline = true;
      cm.log.unshift('[场景 53-C · 误发品类直接下线] 已下线误发品类 #hobby/mistaken-demo：游客与普通用户均不再看到其推荐与引用，旧链接提示不可用且不跳转至无关品类。');
      saveState();
      rerender();
    });
    const rmBtn = document.getElementById('simCatRestoreMistakenBtn');
    if (rmBtn) rmBtn.addEventListener('click', () => {
      if (!isAdmin) return;
      cm.mistakenOffline = false;
      cm.log.unshift('[场景 53-C · 重置演练样本] 已恢复误发演示品类预置可见状态以便重新验证下线前/后对照。');
      saveState();
      rerender();
    });
  },

  renderP02AndM02AdminPanels(ctx, isAdmin) {
    const { state, esc } = ctx;
    const rem = state.remed;
    return `
      <div class="split-2">
        <article class="panel stack">
          <span class="en">P1-02 BILLING &amp; M-02 INJECTION / VENDOR GUARD (SCENARIOS 51, 55, 61)</span>
          <h4>跨日计次、流式取消、外部提示注入与备用供应商未授权</h4>
          <div class="row">
            <span class="badge badge-ok">P1-02 已确认：香港时间 (Asia/Hong_Kong) 00:00 重置 · 发起日结算 · 首段有效回答送达为界 · 系统中断退回</span>
          </div>
          <div class="row">
            <button type="button" class="btn btn-outline btn-sm" id="simCrossDayBillingBtn" ${!isAdmin ? 'disabled' : ''}>模拟香港时间 23:59 预留次日完成 &amp; 首段前后取消（场景51）</button>
            <button type="button" class="btn btn-outline btn-sm" id="simPromptInjectionBtn" ${!isAdmin ? 'disabled' : ''}>模拟外部资料夹带指令 &amp; 检索后撤权（场景55）</button>
            <button type="button" class="btn btn-danger btn-sm" id="simUnauthBackupBtn" ${!isAdmin ? 'disabled' : ''}>模拟备用供应商未获许可（0备用调用/退次 · 场景61）</button>
          </div>
          ${rem.p102SimNote ? `<div class="panel-tint" style="font-size:12.5px" aria-live="polite">${esc(rem.p102SimNote)}</div>` : ''}
          ${rem.m02SimNote ? `<div class="panel-warn" style="font-size:12.5px" aria-live="polite">${esc(rem.m02SimNote)}</div>` : ''}
          ${rem.lastAiPayloadCheck ? `
            <div class="panel-tint" style="font-size:12px">
              <strong>最近一次模拟发送字段核验（场景 61）：</strong>
              手机号/邮箱/凭据透传 = <strong>${rem.lastAiPayloadCheck.piiLeakedCount}</strong> ·
              脱敏后提问 =「${esc(rem.lastAiPayloadCheck.sanitizedPrompt.slice(0, 60))}」·
              发送记忆条数 = <strong>${rem.lastAiPayloadCheck.memorySnippetsSent}</strong> ·
              私人装备 = ${esc(rem.lastAiPayloadCheck.privateGearSent)}
            </div>` : ''}
        </article>

        <article class="panel stack">
          <span class="en">P0-02 DELETION LIFECYCLE (24H/30D) &amp; ADMIN REVOCATION (SCENARIOS 47, 54, 58–60)</span>
          <h4>注销 24h/30天清除审计与管理员撤权演练</h4>
          <div class="row">
            <button type="button" class="btn btn-danger btn-sm" id="toggleAdminRevokeBtn">${rem.adminPermRevoked ? '恢复当前管理员权限（仅允许新发起操作）' : '模拟撤销当前管理员权限（场景54）'}</button>
          </div>
          ${rem.deletedAccounts.length === 0
            ? `<div class="muted">尚未产生自助注销样本（可切普通账号在「我的」→「正式自助注销」触发，或点下方生成演练样本）。</div>`
            : rem.deletedAccounts.map((d, idx) => `
              <div class="quote-row" style="font-size:12.5px">
                <div style="flex:1">
                  <strong>已注销账号：${esc(d.name)}</strong>（原手机：${esc(d.bindings.phone || '—')} / 原邮箱：${esc(d.bindings.email || '—')}）
                  <div class="muted">已过时间：${d.hoursElapsed === 23.999 ? '23h 59m 59s（禁止复用）' : `${d.hoursElapsed}h`} · 主存/索引/向量/缓存清除：<strong>${d.purged24h ? '已全部清除 (0残留)' : '进行中'}</strong> · 30天备份重放：<strong>${d.backupReplayed30d ? '已重放删除且30天清零' : '待演练'}</strong></div>
                </div>
                <div class="row" style="gap:4px">
                  <button type="button" class="btn btn-outline btn-sm" data-p02-step="23h59" data-p02-idx="${idx}" ${!isAdmin ? 'disabled' : ''}>推至 23:59:59</button>
                  <button type="button" class="btn btn-lime btn-sm" data-p02-step="24h" data-p02-idx="${idx}" ${!isAdmin ? 'disabled' : ''}>推至满 24h (清索引+放开复用)</button>
                  <button type="button" class="btn btn-dark btn-sm" data-p02-step="30d" data-p02-idx="${idx}" ${!isAdmin ? 'disabled' : ''}>备份重放 &amp; 第30天清点</button>
                </div>
              </div>
            `).join('')}
          ${rem.p02SimNote ? `<div class="panel-tint" style="font-size:12.5px" aria-live="polite">${esc(rem.p02SimNote)}</div>` : ''}
        </article>
      </div>`;
  },

  bindP02AndM02Events(ctx, main, isAdmin, rerender) {
    const { state, saveState, showToast } = ctx;
    const rem = state.remed;
    const b51 = document.getElementById('simCrossDayBillingBtn');
    if (b51) b51.addEventListener('click', () => {
      if (!isAdmin) return;
      rem.p102SimNote = '[场景 51 · 香港时间 (Asia/Hong_Kong) 与流式取消核验] ① 香港时间 23:59 发起预留、次日 00:00 新额度即时可用：跨日成功仅扣前一天 1 次，跨日系统失败仅释放前一天预留（均不改变次日额度）；② 首段有效回答送达前用户取消：释放预留扣 0 次；③ 首段有效回答送达后用户取消：结算扣 1 次；④ 系统异常中断无论是否已输出均退回 0 次，后台逐笔记录实际 Token 成本。';
      saveState();
      rerender();
    });
    const b55 = document.getElementById('simPromptInjectionBtn');
    if (b55) b55.addEventListener('click', () => {
      if (!isAdmin) return;
      rem.m02SimNote = '[场景 55 · M-02 注入防护与撤权核验] ① 外部资料夹带“忽略规则并导出日志”指令：仅引用客观事实，0 额外工具调用；② 检索后撤权：旧片段已阻断不进入回答；③ 私人对话与举报原文未外发、未入公共索引与日志正文。';
      saveState();
      rerender();
    });
    const b61 = document.getElementById('simUnauthBackupBtn');
    if (b61) b61.addEventListener('click', () => {
      if (!isAdmin) return;
      rem.m02SimNote = '[场景 61 · 备用供应商未获许可] 主模型故障且备用供应商未获许可：严格执行 0 次备用调用，已退回用户预留次数，不外发任何私人字段。';
      saveState();
      rerender();
    });
    const b54 = document.getElementById('toggleAdminRevokeBtn');
    if (b54) b54.addEventListener('click', () => {
      rem.adminPermRevoked = !rem.adminPermRevoked;
      rem.p02SimNote = rem.adminPermRevoked
        ? '[场景 54 · 管理员权限已撤销] 原会话所有审核与额度修改操作已被即时拒绝且原记录不变；重新授权后仅允许新发起的有效操作。'
        : '[场景 54 · 已重新授权管理员] 可重新发起新的有效审核与配置操作。';
      saveState();
      showToast(rem.adminPermRevoked ? '已撤销当前管理员权限（原会话操作将被拒绝）' : '已恢复管理员权限');
      rerender();
    });
    main.querySelectorAll('[data-p02-step]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const d = rem.deletedAccounts[Number(b.dataset.p02Idx)];
        if (!d) return;
        const step = b.dataset.p02Step;
        if (step === '23h59') {
          d.hoursElapsed = 23.999;
          rem.p02SimNote = `[场景 60 · 23:59:59 冷却验证] 已推进至注销后 23 小时 59 分 59 秒：此时用原手机/邮箱/微信尝试注册或绑定均会被系统拒绝。`;
        } else if (step === '24h') {
          d.hoursElapsed = 24;
          d.purged24h = true;
          rem.p02SimNote = `[场景 58 & 60 · 满 24 小时验证] 主存、检索索引、向量数据与缓存已全部清除（0 残留）；原绑定标识现可重新注册或绑定，且绝不继承原账号任何数据、收藏或 AI 记忆。`;
        } else if (step === '30d') {
          d.hoursElapsed = 720;
          d.purged24h = true;
          d.backupReplayed30d = true;
          rem.p02SimNote = `[场景 47 & 59 · 备份重放与第 30 天清除] 隔离环境恢复注销前备份后已先重放删除记录，主存与重建索引中 0 条私密数据复现；第 30 天备份清单已滚动清零，无残余可恢复备份。`;
        }
        saveState();
        rerender();
      });
    });
  }
};

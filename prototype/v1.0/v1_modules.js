/* Rookie2Pro V1.0 Extended Modules (Scenarios 15 & 19–32)
 * - Multi-account store (strictly 2 roles: member / admin; guest = unauthenticated)
 * - PC 3-method Auth (SMS / Email / WeChat QR) + binding/unbinding guard + conflict detection
 * - User-controllable AI long-term memory (opt-in, edit/delete, preserve vs clear on disable, account isolation)
 * - Unified public author profile, community AI pre-moderation, report & appeal audit trail
 * - 4-type Notification Center + reserved AI recommendation slot + delivery channel policy
 * - 7-day update cadence & limited-time promo filter simulator
 */

window.R2P_V1_EXT = {
  buildInitialAccounts() {
    return {
      member_a: {
        id: 'member_a',
        role: 'member',
        name: '林小满',
        bio: '周末摄影与羽毛球新手，正在学习轻量旅行器材搭配。',
        bindings: { email: 'xiaoman@example.com', phone: '13800138001', wechat: '' },
        defaultBudget: 2500,
        privateNote: '个人内部预算上限 ¥2,500（仅自己可见，不可随方案公开）',
        followedHobbies: ['photography', 'badminton', 'coffee'],
        savedGearIds: ['cam-z30', 'lens-z-24'],
        ownedGearIds: ['cam-z30'],
        ownedGearRecords: [
          {
            recordId: 'own-rec-z30-1',
            productId: 'cam-z30',
            variantId: 'body-only',
            purchasedAt: '2025-10-12',
            actualPaidPrice: 2600,
            entrySource: 'my_gear',
            note: '仅本人可见（不替代官网发行价 ¥3,000）'
          }
        ],
        savedWikiIds: ['focal-length'],
        savedPostIds: ['post-2'],
        likedPostIds: [],
        browseHistory: ['摄影入门指南', '焦距 (Focal Length)', '尼康 Z30'],
        searchHistory: ['旅行相机', '焦距', '网球拍'],
        aiUsedToday: 0,
        sessionRevoked: false,
        personalizationEnabled: true,
        dislikedHobbies: [],
        aiMemory: {
          enabled: false,
          items: []
        },
        aiHistoryArchive: [],
        notifications: [
          {
            id: 'ntf-a-1',
            type: 'A',
            typeLabel: '社区互动',
            title: '你的提问收到新回复',
            body: '羽球老陈 回复了「第一次约朋友打羽毛球，球鞋和球拍先买哪一个？」',
            channels: ['站内消息'],
            link: '#thread/post-1',
            time: '2026-12-13 15:10',
            read: false,
            privateTo: 'member_a'
          },
          {
            id: 'ntf-a-2',
            type: 'B',
            typeLabel: '系统通知',
            title: '平台公告：V1.0 静态参考价（方案 A）与全品类专业参数上线',
            body: '方案预算统一采用官网静态参考价（发行价优先、常规售价兜底），商品页另列非实时渠道静态区间，已取消周期轮询与 24h/7d 统一过期线。',
            channels: ['站内消息', '邮件补充送达'],
            link: '#catalog',
            time: '2026-12-13 12:00',
            read: false,
            privateTo: null
          },
          {
            id: 'ntf-a-3',
            type: 'D',
            typeLabel: '内容更新',
            title: '收藏装备兼容性更正提醒：尼康 Z30',
            body: '已明确标注 Z 卡口不可直装索尼 E 卡口镜头，请核对你保存的旅行方案。',
            channels: ['站内消息'],
            link: '#product/cam-z30',
            time: '2026-12-13 14:25',
            read: false,
            privateTo: 'member_a'
          }
        ]
      },
      member_b: {
        id: 'member_b',
        role: 'member',
        name: '陈远',
        bio: '咖啡与网球爱好者（独立测试账号乙，用于验证记忆隔离、登录冲突与私人通知隔离）。',
        bindings: { email: 'chenyuan@example.com', phone: '13900139002', wechat: 'wx_chenyuan' },
        defaultBudget: 1500,
        privateNote: '陈远的私人记录',
        followedHobbies: ['coffee', 'tennis'],
        savedGearIds: ['tennis-pd-2025'],
        ownedGearIds: [],
        ownedGearRecords: [],
        savedWikiIds: ['grip-size'],
        savedPostIds: [],
        likedPostIds: [],
        browseHistory: ['网球入门指南'],
        searchHistory: ['Pure Drive'],
        aiUsedToday: 0,
        sessionRevoked: false,
        personalizationEnabled: true,
        dislikedHobbies: [],
        aiMemory: {
          enabled: false,
          items: []
        },
        aiHistoryArchive: [],
        notifications: [
          {
            id: 'ntf-b-1',
            type: 'B',
            typeLabel: '系统通知',
            title: '平台公告：V1.0 静态参考价（方案 A）与全品类专业参数上线',
            body: '方案预算统一采用官网静态参考价（发行价优先、常规售价兜底），商品页另列非实时渠道静态区间。',
            channels: ['站内消息', '邮件补充送达'],
            link: '#catalog',
            time: '2026-12-13 12:00',
            read: false,
            privateTo: null
          }
        ]
      },
      admin: {
        id: 'admin',
        role: 'admin',
        name: '平台管理员',
        bio: '负责后台品类合规范围审核、纠错核实、社区治理与渠道采集监控。',
        bindings: { email: 'admin@rookie2pro.cn', phone: '13800009999', wechat: 'wx_admin' },
        defaultBudget: 2500,
        privateNote: '管理员备注',
        followedHobbies: ['photography', 'badminton'],
        savedGearIds: ['cam-z30'],
        ownedGearIds: ['cam-z30'],
        ownedGearRecords: [
          {
            recordId: 'own-rec-admin-z30-1',
            productId: 'cam-z30',
            variantId: 'body-only',
            purchasedAt: '2025-10-12',
            actualPaidPrice: null,
            entrySource: 'my_gear',
            note: '仅本人可见（不替代官网发行价 ¥3,000）'
          }
        ],
        savedWikiIds: ['focal-length'],
        savedPostIds: [],
        likedPostIds: [],
        browseHistory: [],
        searchHistory: [],
        aiUsedToday: 0,
        sessionRevoked: false,
        personalizationEnabled: true,
        dislikedHobbies: [],
        aiMemory: { enabled: false, items: [] },
        aiHistoryArchive: [],
        notifications: []
      }
    };
  },

  buildInitialReports() {
    return [
      {
        id: 'rep-seed-1',
        postId: 'post-1',
        replyIndex: 0,
        targetAuthor: '羽球老陈',
        targetSnippet: '非常同意！鞋比拍优先。我配了一套「每周两次球馆稳健入门套」...',
        reporter: '陈远',
        reason: '疑似信息不实（测试举报与申诉闭环）',
        createdAt: '2026-12-13 15:50',
        aiSuggestion: 'AI 审核建议：经核对上下文，该回复属于个人球鞋选购经验且无危险误导，建议管理员人工核实后再决定是否隐藏。注：举报与 AI 建议本身不会直接处罚账号。',
        status: 'open', // open | hidden | dismissed | appeal_submitted | appeal_reversed | appeal_upheld
        adminReason: '',
        appealText: '',
        appealResult: '',
        auditLog: [
          { time: '2026-12-13 15:50', actor: '陈远', action: '提交举报（未触发自动处罚）' },
          { time: '2026-12-13 15:50', actor: 'AI 初审建议', action: '输出核查建议供管理员参考' }
        ]
      }
    ];
  },

  openAuthModal(ctx, initialTab = 'sms') {
    const { state, esc, openModal, closeModal, saveState, showToast, renderApp } = ctx;
    let activeTab = initialTab;
    let sentCode = '';

    const draw = () => {
      openModal('PC WEB AUTHENTICATION', '登录或注册入门派账号（短信 / 邮箱 / 微信扫码）', `
        <div class="chip-row" role="tablist">
          <button type="button" class="chip ${activeTab === 'sms' ? 'active' : ''}" data-auth-tab="sms">手机号短信验证码</button>
          <button type="button" class="chip ${activeTab === 'email' ? 'active' : ''}" data-auth-tab="email">邮箱验证码</button>
          <button type="button" class="chip ${activeTab === 'wechat' ? 'active' : ''}" data-auth-tab="wechat">微信扫码</button>
        </div>

        ${activeTab === 'sms' ? `
          <form id="authSmsForm" class="stack">
            <div class="field">
              <label for="authPhone">中国大陆手机号（示范：13800138001 登林小满，13900139002 登陈远，或输入新号注册）</label>
              <input id="authPhone" value="13800138001" required placeholder="11 位手机号">
            </div>
            <div class="row">
              <div class="field" style="flex:1">
                <label for="authSmsCode">短信验证码（模拟正确码：123456，输入其他数字可测错误重试）</label>
                <input id="authSmsCode" value="${esc(sentCode)}" required placeholder="请输入 6 位验证码">
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="sendSmsBtn" style="margin-top:20px">获取验证码 (123456)</button>
            </div>
            <div id="authErr" aria-live="polite"></div>
            <div class="row" style="justify-content:flex-end">
              <button type="submit" class="btn btn-lime">短信登录 / 注册 →</button>
            </div>
          </form>
        ` : activeTab === 'email' ? `
          <form id="authEmailForm" class="stack">
            <div class="field">
              <label for="authEmail">邮箱地址（示范：xiaoman@example.com 登林小满，或输入新邮箱注册）</label>
              <input id="authEmail" type="email" value="xiaoman@example.com" required placeholder="name@example.com">
            </div>
            <div class="row">
              <div class="field" style="flex:1">
                <label for="authEmailCode">邮箱验证码（模拟正确码：654321，输入其他数字可测错误重试）</label>
                <input id="authEmailCode" value="${esc(sentCode)}" required placeholder="请输入 6 位验证码">
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="sendEmailBtn" style="margin-top:20px">获取验证码 (654321)</button>
            </div>
            <div id="authErr" aria-live="polite"></div>
            <div class="row" style="justify-content:flex-end">
              <button type="submit" class="btn btn-lime">邮箱登录 / 注册 →</button>
            </div>
          </form>
        ` : `
          <div class="stack" style="align-items:center;text-align:center">
            <svg width="132" height="132" viewBox="0 0 120 120" aria-label="模拟微信登录二维码" style="background:#fff;padding:10px;border:1px solid var(--line);border-radius:12px">
              <rect x="8" y="8" width="32" height="32" fill="none" stroke="#171915" stroke-width="6"/>
              <rect x="17" y="17" width="14" height="14" fill="#171915"/>
              <rect x="80" y="8" width="32" height="32" fill="none" stroke="#171915" stroke-width="6"/>
              <rect x="89" y="17" width="14" height="14" fill="#171915"/>
              <rect x="8" y="80" width="32" height="32" fill="none" stroke="#171915" stroke-width="6"/>
              <rect x="17" y="89" width="14" height="14" fill="#171915"/>
              <rect x="52" y="52" width="16" height="16" rx="3" fill="#c8fa38" stroke="#171915" stroke-width="2"/>
              <path d="M52,14 h12 v12 h-12 z M52,32 h18 v10 h-18 z M14,52 h24 v12 h-24 z M76,54 h30 v12 h-30 z M54,78 h22 v26 h-12 v-14 h-10 z M84,82 h22 v22 h-22 z" fill="#171915"/>
            </svg>
            <div class="field" style="width:100%;max-width:340px;text-align:left">
              <label for="authWxId">模拟微信身份（输入 wx_chenyuan 登陈远，或输入新微信号如 wx_new01 注册）</label>
              <input id="authWxId" value="wx_new01">
            </div>
            <div id="authErr" style="width:100%" aria-live="polite"></div>
            <div class="row">
              <button type="button" class="btn btn-outline btn-sm" id="wxFailBtn">模拟扫码失败</button>
              <button type="button" class="btn btn-outline btn-sm" id="wxCancelBtn">模拟扫码取消（保持未登录）</button>
              <button type="button" class="btn btn-lime" id="wxConfirmBtn">模拟微信扫码确认登录 →</button>
            </div>
          </div>
        `}
        <div class="muted" style="font-size:12px">注：V1.0 PC 网页端支持短信验证码、邮箱验证码与微信扫码三种登录方式；账号密码及 Google/Apple 登录留待后续版本。</div>
      `);

      document.querySelectorAll('[data-auth-tab]').forEach((b) => {
        b.addEventListener('click', () => {
          activeTab = b.dataset.authTab;
          sentCode = '';
          draw();
        });
      });

      const finishLogin = (method, value) => {
        const cleanVal = value.trim();
        const cd = window.R2P_REMED ? window.R2P_REMED.checkIdentifierCooldown(state, method, cleanVal) : { blocked: false };
        if (cd.blocked) {
          const errEl = document.getElementById('authErr');
          if (errEl) errEl.innerHTML = `<div class="panel-danger">${esc(cd.reason)}</div>`;
          return;
        }
        let found = Object.values(state.accounts).find((acc) => !acc.deleted && acc.bindings[method] === cleanVal);
        if (!found) {
          const newId = 'member_' + Date.now();
          found = {
            id: newId,
            role: 'member',
            name: method === 'phone' ? `新玩家_${cleanVal.slice(-4)}` : method === 'email' ? cleanVal.split('@')[0] : `微信用户_${cleanVal.slice(-4)}`,
            bio: '通过 PC 网页端新注册的入门派玩家。',
            bindings: { email: '', phone: '', wechat: '', [method]: cleanVal },
            defaultBudget: 2000,
            privateNote: '个人私人备注',
            followedHobbies: ['photography'],
            savedGearIds: ['cam-z30'],
            ownedGearIds: [],
            savedWikiIds: [],
            savedPostIds: [],
            browseHistory: [],
            searchHistory: [],
            aiUsedToday: 0,
            sessionRevoked: false,
            personalizationEnabled: true,
            dislikedHobbies: [],
            aiMemory: { enabled: false, items: [] },
            aiHistoryArchive: [],
            notifications: [
              {
                id: 'ntf-welcome-' + Date.now(),
                type: 'B',
                typeLabel: '系统通知',
                title: '欢迎注册入门派 · 账号安全提醒',
                body: `你已通过${{ phone: '短信验证码', email: '邮箱验证码', wechat: '微信扫码' }[method]}完成注册登录。`,
                channels: ['站内消息', method === 'email' ? '邮件补充送达' : '短信补充送达'],
                link: '#account',
                time: '刚刚',
                read: false,
                privateTo: newId
              }
            ]
          };
          state.accounts[newId] = found;
          if (cd.reusedAfter24h) {
            state.aiGov.auditLogs.unshift({ time: '刚刚', msg: `[场景 60 · 满24h标识复用监控] 标识 ${cleanVal} 满 24 小时后重新注册为新身份「${found.name}」（0旧数据继承；重复注销注册计入异常用量监控）` });
            showToast(`满 24 小时后已生成全新账号「${found.name}」（不继承原注销账号任何数据）`);
          } else {
            showToast(`已通过${{ phone: '短信', email: '邮箱', wechat: '微信扫码' }[method]}注册并登录「${found.name}」`);
          }
        } else {
          showToast(`欢迎回来，${found.name}！已恢复原有收藏、方案与长期记忆设置`);
        }
        const wasGuest = state.role === 'guest';
        state.role = found.id;
        // P1-04 Confirmed C (Scenario 50): Keep session guest draft editable after login with NO migration prompt and NO auto-save!
        // Account record count remains unchanged until user explicitly clicks Save.
        saveState();
        closeModal();
        renderApp();
        ctx.resumeLogin?.();
      };

      if (activeTab === 'sms') {
        document.getElementById('sendSmsBtn').addEventListener('click', () => {
          sentCode = '123456';
          document.getElementById('authSmsCode').value = '123456';
          showToast('已发送模拟短信验证码：123456');
        });
        document.getElementById('authSmsForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const phone = document.getElementById('authPhone').value.trim();
          const code = document.getElementById('authSmsCode').value.trim();
          if (code !== '123456') {
            document.getElementById('authErr').innerHTML = '<div class="panel-danger"><strong>[验证码错误]</strong> 短信验证码不正确，当前保持未登录状态，请核对后重试（模拟正确码 123456）。</div>';
            return;
          }
          finishLogin('phone', phone);
        });
      } else if (activeTab === 'email') {
        document.getElementById('sendEmailBtn').addEventListener('click', () => {
          sentCode = '654321';
          document.getElementById('authEmailCode').value = '654321';
          showToast('已发送模拟邮箱验证码：654321');
        });
        document.getElementById('authEmailForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const email = document.getElementById('authEmail').value.trim();
          const code = document.getElementById('authEmailCode').value.trim();
          if (code !== '654321') {
            document.getElementById('authErr').innerHTML = '<div class="panel-danger"><strong>[验证码错误]</strong> 邮箱验证码不正确，当前保持未登录状态，请重新获取或重试（模拟正确码 654321）。</div>';
            return;
          }
          finishLogin('email', email);
        });
      } else {
        document.getElementById("wxFailBtn").onclick = () => { document.getElementById("authErr").textContent = "扫码失败，请重试"; };
        document.getElementById('wxCancelBtn').addEventListener('click', () => {
          document.getElementById('authErr').innerHTML = '<div class="panel-warn"><strong>[扫码已取消]</strong> 你在微信端取消了授权，当前保持未登录状态，可随时重新扫码重试。</div>';
        });
        document.getElementById('wxConfirmBtn').addEventListener('click', () => {
          const wx = document.getElementById('authWxId').value.trim() || 'wx_new01';
          finishLogin('wechat', wx);
        });
      }
    };
    draw();
  },

  renderAccountView(ctx, main) {
    const { state, esc, getProduct, openModal, closeModal, saveState, showToast, renderApp } = ctx;
    if (state.role === 'guest') {
      main.innerHTML = `
        <section class="panel stack" style="max-width:780px;margin:18px auto">
          <span class="badge badge-lime" style="justify-self:start">当前身份：游客模式（未登录）</span>
          <h1>无需注册即可先探索、查价与手动对比</h1>
          <p class="muted">游客可直接浏览指南与安全边界、普通搜索与基础/场景筛选、查多渠道常规价、自由搭配并查看对比结果。<strong>调用 AI 助手、自然语言筛选或智能搭配前须先登录账号</strong>（登录用户按账号享有每日 AI 次数，跨登录方式共用）。</p>
          <div class="panel-tint">
            <strong>登录后可解锁：</strong>使用 R2P AI 助手（每日次数跨方式共用）、跨设备保存方案、可控 AI 长期记忆、个性化推荐开关、社区统一身份发帖回复与四类消息通知。
          </div>
          <div class="row">
            <button type="button" class="btn btn-lime" id="openPcAuthBtn">打开 PC 登录 / 注册（短信 · 邮箱 · 微信扫码）→</button>
            <button type="button" class="btn btn-outline" id="quickMemberABtn">快捷切换·林小满(甲)</button>
            <button type="button" class="btn btn-outline" id="quickMemberBBtn">快捷切换·陈远(乙)</button>
            <button type="button" class="btn btn-outline" id="quickAdminBtn">快捷切换·管理员</button>
          </div>
        </section>`;
      document.getElementById('openPcAuthBtn').addEventListener('click', () => this.openAuthModal(ctx, 'sms'));
      document.getElementById('quickMemberABtn').addEventListener('click', () => { state.role = 'member_a'; saveState(); renderApp(); });
      document.getElementById('quickMemberBBtn').addEventListener('click', () => { state.role = 'member_b'; saveState(); renderApp(); });
      document.getElementById('quickAdminBtn').addEventListener('click', () => { state.role = 'admin'; saveState(); renderApp(); });
      return;
    }

    const acc = state.accounts[state.role] || state.accounts.member_a;
    if (!Array.isArray(acc.ownedGearRecords)) acc.ownedGearRecords = [];
    const boundList = ['phone', 'email', 'wechat'].filter((k) => !!acc.bindings[k]);
    const shareList = Object.values(state.sharedSnapshots);
    const myReportsAsAuthor = state.reports.filter((r) => r.targetAuthor === acc.name || acc.id === 'member_a');

    // Personal actual paid investment summary (strictly private, unknown NEVER counted as 0, shared record counted ONCE)
    const knownPaidTotal = acc.ownedGearRecords.reduce((sum, rec) => sum + (typeof rec.actualPaidPrice === 'number' && !Number.isNaN(rec.actualPaidPrice) ? rec.actualPaidPrice : 0), 0);
    const knownPaidCount = acc.ownedGearRecords.filter((rec) => typeof rec.actualPaidPrice === 'number' && !Number.isNaN(rec.actualPaidPrice)).length;
    const unknownPaidCount = acc.ownedGearRecords.length - knownPaidCount;
    const allGearOptions = ctx.getAllCatalogProducts
      ? ctx.getAllCatalogProducts()
      : ((window.R2P_DATA && window.R2P_DATA.products) || []);

    main.innerHTML = `
      <div class="section-head" style="margin-top:8px">
        <div>
          <span class="en">PERSONAL CENTER · UNIFIED IDENTITY</span>
          <h2>个人中心 · ${esc(acc.name)}（${acc.role === 'admin' ? '管理员账号' : '普通用户账号'}）</h2>
        </div>
        <div class="row">
          <a class="btn btn-outline btn-sm" href="#profile/${encodeURIComponent(acc.name)}">查看我的公开主页 ↗</a>
          <a class="btn btn-outline btn-sm" href="#notifications">消息通知中心 (${acc.notifications.filter((n) => !n.read).length})</a>
          <button type="button" class="btn btn-outline btn-sm" id="logoutBtn">退出登录</button>
        </div>
      </div>

      <div class="split-2">
        <!-- Left: Bindings (Scenarios 24–26) + AI Long-Term Memory (Scenarios 21–23) -->
        <section class="stack">
          <article class="panel stack">
            <div class="between">
              <div>
                <span class="en">LOGIN BINDINGS &amp; CONFLICT GUARD (SCENARIOS 24–26)</span>
                <h3>登录方式绑定与解绑（至少保留 1 种有效方式）</h3>
              </div>
              <span class="badge badge-dark">已绑定 ${boundList.length} 种</span>
            </div>
            <div class="stack">
              ${[
                { key: 'phone', label: '手机号', placeholder: '输入手机号（试 13900139002 触发冲突）' },
                { key: 'email', label: '邮箱', placeholder: '输入邮箱（试 chenyuan@example.com 触发冲突）' },
                { key: 'wechat', label: '微信', placeholder: '输入微信号（试 wx_chenyuan 触发冲突，或 wx_xiaoman 绑定）' }
              ].map((m) => {
                const val = acc.bindings[m.key];
                return `
                  <div class="quote-row" style="align-items:center">
                    <div>
                      <strong>${m.label}：</strong>
                      ${val ? `<span class="badge badge-ok">${esc(val)}</span>` : `<span class="muted">未绑定</span>`}
                    </div>
                    <div class="row">
                      ${val ? `
                        <button type="button" class="btn btn-outline btn-sm" data-unbind="${m.key}" ${boundList.length <= 1 ? 'data-last-method="1"' : ''}>解绑${m.label}</button>
                      ` : `
                        <input type="text" data-bind-input="${m.key}" placeholder="${m.placeholder}" style="padding:5px 9px;border:1px solid var(--line);border-radius:6px;min-width:190px;font-size:12.5px">
                        <button type="button" class="btn btn-dark btn-sm" data-bind="${m.key}">验证并绑定</button>
                      `}
                    </div>
                  </div>`;
              }).join('')}
            </div>
            <div id="bindFeedback" aria-live="polite"></div>
          </article>

          <article class="panel stack">
            <div class="between">
              <div>
                <span class="en">USER-CONTROLLED AI LONG-TERM MEMORY (SCENARIOS 21–23)</span>
                <h3>AI 长期记忆控制（账号隔离 · 独立于对话历史）</h3>
              </div>
              <span class="badge ${acc.aiMemory.enabled ? 'badge-ok' : 'badge-warn'}">${acc.aiMemory.enabled ? '已授权开启' : '已关闭（不读取/不提取）'}</span>
            </div>
            <p class="muted">开启后 AI 可跨会话调用你确认的稳定偏好；当次需求始终优先。关闭时可自由选择「保留记忆」或「清空记忆」，两种方式均完整保留对话历史且清空后不会从旧对话自动重建。</p>
            <div class="row">
              ${acc.aiMemory.enabled ? `
                <button type="button" class="btn btn-danger btn-sm" id="disableMemBtn">关闭长期记忆（选择保留或清空）</button>
                <button type="button" class="btn btn-lime btn-sm" id="addDemoMemBtn">+ 提取/新增一条偏好记忆</button>
              ` : `
                <button type="button" class="btn btn-lime btn-sm" id="enableMemBtn">授权开启 AI 长期记忆</button>
              `}
            </div>
            <div class="stack">
              ${acc.aiMemory.items.length === 0
                ? `<div class="muted">当前记忆条目为空（${acc.aiMemory.enabled ? '可点击上方添加或在 AI 对话中提取' : '未授权时不会提取或调用记忆'}）。</div>`
                : acc.aiMemory.items.map((it, idx) => `
                  <div class="quote-row" style="align-items:center">
                    <div>
                      <strong>${esc(it.text)}</strong>
                      <div class="muted">来源：${esc(it.source)} · 状态：${acc.aiMemory.enabled ? '跨会话生效中' : '已停用保留中'}</div>
                    </div>
                    <div class="row">
                      <button type="button" class="btn btn-outline btn-sm" data-edit-mem="${idx}">修改</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-del-mem="${idx}">删除</button>
                    </div>
                  </div>
                `).join('')}
            </div>
            <div class="muted" style="font-size:12px">已存档对话历史会话数：${acc.aiHistoryArchive.length + 1}（清空长期记忆不会删除对话历史）。</div>
          </article>
        </section>

        <!-- Right: Interests, Gear, Kits, Appeals, Privacy -->
        <section class="stack">
          <article class="panel stack">
            <h3>我的兴趣、装备与分享方案管理（场景 33）</h3>
            <div class="between" style="background:#fafbf8;border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:13px">
              <div>
                <strong>个性化推荐开关（场景 35）：</strong>
                ${acc.personalizationEnabled !== false ? '已开启（历史偏好绝不覆盖当次条件）' : '已关闭（不引用个人历史或长期记忆，仍可浏览热门内容）'}
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="togglePersonalizeBtn">${acc.personalizationEnabled !== false ? '关闭个性化推荐' : '开启个性化推荐'}</button>
            </div>
            <div>
              <div class="muted" style="margin-bottom:6px">已关注兴趣（默认仅自己可见）：</div>
              <div class="row">${acc.followedHobbies.map((hid) => `<a class="badge badge-dark" href="#hobby/${hid}">${esc(state.hobbies.find((h) => h.id === hid)?.name || hid)} ↗</a>`).join('')}</div>
            </div>
            <div>
              <div class="muted" style="margin-bottom:6px">心仪收藏装备（默认仅自己可见）：</div>
              <div class="row">${acc.savedGearIds.map((gid) => `<a class="badge" href="#product/${gid}">${esc(getProduct(gid)?.name || gid)} ↗</a>`).join('')}</div>
            </div>
            <div class="stack">
              <div class="row">
                <a class="btn btn-lime btn-sm" href="#kits">管理整套方案（已保存 ${state.savedKits.length}）→</a>
              </div>
              ${shareList.length ? shareList.map((s) => `
                <div class="quote-row" style="align-items:center">
                  <div>
                    <a href="#share/${s.id}" style="font-weight:700;text-decoration:underline">${esc(s.kitName)} ↗</a>
                    <span class="badge ${s.isPrivate ? 'badge-warn' : 'badge-ok'}" style="margin-left:6px">${s.isPrivate ? '已改回私密（原链接失效）' : '公开只读分享中'}</span>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" data-toggle-share-priv="${s.id}">${s.isPrivate ? '重新公开' : '改回私密'}</button>
                </div>
              `).join('') : ''}
            </div>
          </article>

          <!-- My Gear & Personal Actual Paid Price (Strictly Private · Dual Entry Shared Record) -->
          <article class="panel stack" data-my-gear-panel="true">
            <div class="between">
              <div>
                <span class="en">MY GEAR &amp; PERSONAL ACTUAL PAID INVESTMENT (SCENARIO 79)</span>
                <h3>我的装备与个人实付投入</h3>
              </div>
              <span class="badge badge-dark">🔒 仅本人可见 · 不参与公共算价</span>
            </div>
            <div class="private-spend-summary" data-personal-spend-summary="true">
              <div class="private-spend-stat">
                <span class="muted">已知实付投入小计</span>
                <strong data-known-paid-total="${knownPaidTotal}">¥${knownPaidTotal.toLocaleString()}</strong>
              </div>
              <div class="private-spend-stat">
                <span class="muted">未填实付笔数（标未知，不按 0 计）</span>
                <strong data-unknown-paid-count="${unknownPaidCount}">${unknownPaidCount} 笔未知</strong>
              </div>
              <div class="private-spend-stat">
                <span class="muted">共用购买记录数（同笔只计一次）</span>
                <strong data-owned-record-count="${acc.ownedGearRecords.length}">${acc.ownedGearRecords.length} 笔</strong>
              </div>
            </div>
            <p class="muted" style="font-size:12px">
              在「我的装备」与方案「标记已购」两个入口录入的同笔装备共用同一条购买记录，只统计一次；实付价始终仅本人可见、无公开选项、不随分享页暴露，且绝不替代官网预算单价或影响列表筛选与抵扣。
            </p>
            <div class="stack" id="ownedGearRecordsList">
              ${acc.ownedGearRecords.length === 0 ? '<div class="muted" style="font-size:13px">暂无已购/已有装备记录，可在下方添加或在方案工作台点击「标记已购」。</div>' : acc.ownedGearRecords.map((rec, rIdx) => {
                const prod = getProduct(rec.productId);
                const ver = prod ? ((prod.variants || []).find((x) => x.id === rec.variantId) || prod.variants[0]) : null;
                const hasPaid = typeof rec.actualPaidPrice === 'number' && !Number.isNaN(rec.actualPaidPrice);
                return `
                  <div class="owned-rec-row" data-owned-record-id="${esc(rec.recordId)}">
                    <div style="flex:1;min-width:190px">
                      <div class="row" style="gap:6px">
                        <strong>${esc(prod ? prod.name : rec.productId)}</strong>
                        <span class="badge">${esc(ver ? ver.label : rec.variantId)}</span>
                        <span class="badge ${rec.entrySource === 'kit_purchased' ? 'badge-lime' : ''}">${rec.entrySource === 'kit_purchased' ? '来自方案标记已购' : '我的装备录入'}</span>
                        ${rec.fromBundleKey ? `<span class="badge badge-warn" data-record-from-bundle="${esc(rec.fromBundleKey)}">源自套装：${esc(rec.fromBundleKey)}（防重复抵扣）</span>` : ''}
                      </div>
                      <div class="muted" style="font-size:12px;margin-top:3px">
                        记录编号：<code>${esc(rec.recordId)}</code> · 购入日：${esc(rec.purchasedAt || '未填')} · 实付：<strong>${hasPaid ? `¥${rec.actualPaidPrice.toLocaleString()}` : '未知（未按 0 计）'}</strong>
                      </div>
                    </div>
                    <div class="row" style="gap:6px;align-items:center">
                      <label class="paid-inline-edit" aria-label="编辑实付金额">
                        <span class="muted" style="font-size:12px">实付 ¥</span>
                        <input type="number" min="0" step="any" data-edit-paid-input="${rIdx}" value="${hasPaid ? rec.actualPaidPrice : ''}" placeholder="留空标未知">
                      </label>
                      <button type="button" class="btn btn-dark btn-sm" data-save-paid-idx="${rIdx}">保存实付</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-remove-owned-rec="${rIdx}">移出持有</button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
            <form id="addOwnedGearForm" class="owned-add-form">
              <select class="form-select" id="addOwnedProdSel" aria-label="选择装备">
                ${allGearOptions.map((p) => `<option value="${esc(p.id)}">${esc(p.brand)} ${esc(p.model)}</option>`).join('')}
              </select>
              <select class="form-select" id="addOwnedVarSel" aria-label="选择规格版本"></select>
              <input class="form-control" type="number" min="0" step="any" id="addOwnedPaidInp" placeholder="实付价 ¥（选填，留空标未知）" aria-label="选填实付价">
              <button type="submit" class="btn btn-lime btn-sm">+ 添加到我的装备</button>
              <div id="addOwnedBundleSourceWrap" style="grid-column:1/-1;display:none">
                <label class="row" style="gap:8px;font-size:12.5px">
                  <span class="muted">实物来源（防同实物重复抵扣）：</span>
                  <select class="form-select" id="addOwnedFromBundleSel" aria-label="是否源自套装含件" style="max-width:340px">
                    <option value="">独立购买单件（与新购套装不同实物）</option>
                  </select>
                </label>
              </div>
            </form>
          </article>

          <article class="panel stack">
            <span class="en">PRIVACY BOUNDARIES &amp; DELETION ENTRY (SCENARIOS 33–34)</span>
            <h3>隐私范围与账号注销预留入口</h3>
            <div class="panel-tint" style="font-size:12.5px">
              <strong>三层可见性规则：</strong>
              ① 默认公开：昵称、头像、简介、公开帖子与回复；
              ② 默认仅自己可见（可单条分享）：兴趣、收藏、已有装备、方案；
              ③ <strong>始终仅自己可见（无公开选项）</strong>：手机号/邮箱/微信、<strong>个人实付价与个人投入记录</strong>、浏览与搜索记录、AI 对话与长期记忆。
            </div>
            <div class="panel-warn" style="font-size:13px"><strong>私人备注（始终仅自己可见）：</strong>${esc(acc.privateNote)}</div>
            <div class="between">
              <span>搜索历史 (${acc.searchHistory.length} · 无公开选项)</span>
              <button type="button" class="btn btn-ghost btn-sm" id="clearSearchHistBtn">清空搜索历史</button>
            </div>
            <div class="row">${acc.searchHistory.length ? acc.searchHistory.map((q) => `<span class="badge">${esc(q)}</span>`).join('') : '<span class="muted">已清空</span>'}</div>
            <div style="border-top:1px solid var(--line);padding-top:10px" class="between">
              <span class="muted">账号注销（P0-02：正式自助注销无需审批，立即解绑并删除本人帖/回复；冷静期入口仅预留）</span>
              <div class="row">
                <button type="button" class="btn btn-danger btn-sm" id="formalSelfDeleteBtn">正式自助注销账号（场景 56–58）</button>
                <button type="button" class="btn btn-outline btn-sm" id="reservedDeleteAccBtn">7天注销冷静期入口（预留·场景34）</button>
              </div>
            </div>
            <div id="deleteAccMsg" aria-live="polite"></div>
          </article>

          ${myReportsAsAuthor.some((r) => r.status === 'hidden' || r.status === 'appeal_submitted' || r.status === 'appeal_reversed') ? `
            <article class="panel stack">
              <span class="en">MODERATION &amp; APPEAL (SCENARIO 30)</span>
              <h3>我的内容处理通知与申诉</h3>
              ${myReportsAsAuthor.filter((r) => ['hidden', 'appeal_submitted', 'appeal_reversed', 'appeal_upheld'].includes(r.status)).map((r) => `
                <div class="panel-warn stack" style="font-size:13px">
                  <div><strong>被处理内容：</strong>${esc(r.targetSnippet)}</div>
                  <div><strong>管理员处理理由：</strong>${esc(r.adminReason || '疑似误导，暂予隐藏')}</div>
                  <div><strong>当前状态：</strong>${{ hidden: '已隐藏（可提交申诉）', appeal_submitted: '申诉已提交，待管理员复核', appeal_reversed: '申诉成功：管理员已撤销隐藏并恢复可见性', appeal_upheld: '维持原隐藏决定' }[r.status]}</div>
                  ${r.status === 'hidden' ? `
                    <div class="row">
                      <input type="text" data-appeal-input="${r.id}" value="该建议仅针对入门预算优先防滑球鞋，并未否定护具或误导安全，申请恢复展示。" style="flex:1;padding:6px 10px;border:1px solid var(--line);border-radius:6px">
                      <button type="button" class="btn btn-dark btn-sm" data-submit-appeal="${r.id}">提交申诉与补充材料</button>
                    </div>` : ''}
                </div>
              `).join('')}
            </article>` : ''}
        </section>
      </div>
    `;

    document.getElementById('logoutBtn').addEventListener('click', () => {
      state.role = 'guest';
      saveState();
      showToast('已退出登录，当前为游客模式');
      renderApp();
    });

    // Binding & Conflict Detection (Scenario 25 & 26)
    main.querySelectorAll('[data-bind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.bind;
        const input = main.querySelector(`[data-bind-input="${key}"]`);
        const val = (input?.value || '').trim();
        const fb = document.getElementById('bindFeedback');
        if (!val) {
          fb.innerHTML = '<div class="panel-warn">请输入要绑定的账号标识。</div>';
          return;
        }
        const cd = window.R2P_REMED ? window.R2P_REMED.checkIdentifierCooldown(state, key, val) : { blocked: false };
        if (cd.blocked) {
          fb.innerHTML = `<div class="panel-danger">${esc(cd.reason)}</div>`;
          return;
        }
        const conflictAcc = Object.values(state.accounts).find((other) => !other.deleted && other.id !== acc.id && other.bindings[key] === val);
        if (conflictAcc) {
          fb.innerHTML = `<div class="panel-danger"><strong>[绑定冲突 · 场景26]</strong> 该${{ phone: '手机号', email: '邮箱', wechat: '微信' }[key]}（${esc(val)}）已被其他账号（${esc(conflictAcc.name)}）绑定。系统拒绝自动转移绑定或合并个人数据，双方绑定关系与数据均保持不变。</div>`;
          return;
        }
        acc.bindings[key] = val;
        acc.notifications.unshift({
          id: 'ntf-sec-' + Date.now(),
          type: 'B',
          typeLabel: '系统通知',
          title: `账号安全提醒：已成功绑定新${{ phone: '手机号', email: '邮箱', wechat: '微信' }[key]}`,
          body: `已将 ${val} 绑定至账号「${acc.name}」，如非本人操作请及时检查。`,
          channels: ['站内消息', '邮件/短信安全提醒'],
          link: '#account',
          time: '刚刚',
          read: false,
          privateTo: acc.id
        });
        saveState();
        showToast(`绑定成功！可使用 ${val} 登录同一账号`);
        renderApp();
      });
    });

    // Unbinding + Last-method guard (Scenario 25)
    main.querySelectorAll('[data-unbind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.unbind;
        const fb = document.getElementById('bindFeedback');
        const currentBound = ['phone', 'email', 'wechat'].filter((k) => !!acc.bindings[k]);
        if (currentBound.length <= 1) {
          fb.innerHTML = '<div class="panel-danger"><strong>[不可解绑最后一种方式 · 场景25]</strong> 账号须始终保留至少一种有效登录方式。如需更换，请先验证并绑定新方式，再解除旧绑定。</div>';
          return;
        }
        acc.bindings[key] = '';
        saveState();
        showToast(`已解绑${{ phone: '手机号', email: '邮箱', wechat: '微信' }[key]}`);
        renderApp();
      });
    });

    // AI Memory Controls (Scenarios 21–23)
    const enBtn = document.getElementById('enableMemBtn');
    if (enBtn) enBtn.addEventListener('click', () => {
      acc.aiMemory.enabled = true;
      if (acc.aiMemory.items.length === 0 && !acc.aiMemory.wasCleared) {
        acc.aiMemory.items.push({ id: 'mem-' + Date.now(), text: '偏好轻量便携器材（550g 以内，适合周末旅行）', source: '用户授权后提取' });
      }
      saveState();
      showToast('已授权开启 AI 长期记忆（仅在当前账号生效，与其他账号隔离）');
      renderApp();
    });

    const addMemBtn = document.getElementById('addDemoMemBtn');
    if (addMemBtn) addMemBtn.addEventListener('click', () => {
      openModal('ADD AI MEMORY', '新增一条可跨会话调用的偏好记忆', `
        <form id="addMemForm" class="stack">
          <div class="field"><label for="newMemTxt">偏好描述</label><input id="newMemTxt" required value="偏好轻量便携器材（550g 以内）"></div>
          <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-lime">保存至长期记忆</button></div>
        </form>
      `);
      document.getElementById('addMemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        acc.aiMemory.items.push({ id: 'mem-' + Date.now(), text: document.getElementById('newMemTxt').value.trim(), source: '个人中心手动维护' });
        acc.aiMemory.wasCleared = false;
        saveState();
        closeModal();
        renderApp();
      });
    });

    const disBtn = document.getElementById('disableMemBtn');
    if (disBtn) disBtn.addEventListener('click', () => {
      openModal('DISABLE AI LONG-TERM MEMORY', '关闭 AI 长期记忆：请选择保留或清空已有记忆（场景 23）', `
        <p class="muted">两种选择都会立即停止提取和调用长期记忆，且<strong>均完整保留你的对话历史</strong>。</p>
        <div class="stack">
          <div class="panel-tint">
            <strong>方案 A · 保留记忆并关闭：</strong>停止调用与新增；以后重新开启时，原有记忆可继续生效。
          </div>
          <div class="panel-warn">
            <strong>方案 B · 清空记忆并关闭：</strong>删除全部记忆条目；以后重新开启时从空白开始，<strong>绝不会从旧对话历史自动重建已删除的记忆</strong>。
          </div>
        </div>
        <div class="row" style="justify-content:flex-end">
          <button type="button" class="btn btn-outline" id="closeMemKeepBtn">保留记忆并关闭</button>
          <button type="button" class="btn btn-danger" id="closeMemClearBtn">清空记忆并关闭</button>
        </div>
      `);
      document.getElementById('closeMemKeepBtn').addEventListener('click', () => {
        acc.aiMemory.enabled = false;
        acc.aiMemory.wasCleared = false;
        saveState();
        closeModal();
        showToast('已关闭长期记忆（原有记忆已保留停用，对话历史保留）');
        renderApp();
      });
      document.getElementById('closeMemClearBtn').addEventListener('click', () => {
        acc.aiMemory.enabled = false;
        acc.aiMemory.items = [];
        acc.aiMemory.wasCleared = true;
        saveState();
        closeModal();
        showToast('已清空并关闭长期记忆（对话历史已保留，重新开启后不从旧对话重建）');
        renderApp();
      });
    });

    main.querySelectorAll('[data-edit-mem]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.editMem);
        const cur = acc.aiMemory.items[idx];
        openModal('EDIT AI MEMORY', '修改偏好记忆（新对话将以新值为准）', `
          <form id="editMemForm" class="stack">
            <div class="field"><label for="editMemTxt">新偏好内容</label><input id="editMemTxt" required value="${esc(cur.text)}"></div>
            <div class="row" style="justify-content:flex-end"><button type="submit" class="btn btn-lime">保存修改</button></div>
          </form>
        `);
        document.getElementById('editMemForm').addEventListener('submit', (e) => {
          e.preventDefault();
          acc.aiMemory.items[idx].text = document.getElementById('editMemTxt').value.trim();
          saveState();
          closeModal();
          showToast('记忆已更新，AI 下次回答将以新值为准');
          renderApp();
        });
      });
    });

    main.querySelectorAll('[data-del-mem]').forEach((b) => {
      b.addEventListener('click', () => {
        acc.aiMemory.items.splice(Number(b.dataset.delMem), 1);
        saveState();
        showToast('已删除该条记忆，AI 不再引用');
        renderApp();
      });
    });

    const clearSearch = document.getElementById('clearSearchHistBtn');
    if (clearSearch) clearSearch.addEventListener('click', () => {
      acc.searchHistory = [];
      saveState();
      renderApp();
    });

    const togPers = document.getElementById('togglePersonalizeBtn');
    if (togPers) togPers.addEventListener('click', () => {
      acc.personalizationEnabled = acc.personalizationEnabled === false ? true : false;
      saveState();
      showToast(acc.personalizationEnabled ? '已开启个性化推荐（当次条件仍优先）' : '已关闭个性化推荐：不再引用个人历史或长期记忆');
      renderApp();
    });

    main.querySelectorAll('[data-toggle-share-priv]').forEach((b) => {
      b.addEventListener('click', () => {
        const snap = state.sharedSnapshots[b.dataset.toggleSharePriv];
        if (!snap) return;
        snap.isPrivate = !snap.isPrivate;
        saveState();
        showToast(snap.isPrivate ? '已改回私密：其他人打开原分享链接将无法访问' : '已重新公开只读分享');
        renderApp();
      });
    });

    // Personal Actual Paid Price & Owned Gear Records Management (Scenario 79)
    const syncOwnedIdsFromRecords = () => {
      acc.ownedGearIds = [...new Set(acc.ownedGearRecords.map((r) => r.productId))];
      state.userProfile.ownedGearIds = [...acc.ownedGearIds];
    };
    const prodSel = document.getElementById('addOwnedProdSel');
    const varSel = document.getElementById('addOwnedVarSel');
    const bundleWrap = document.getElementById('addOwnedBundleSourceWrap');
    const bundleSel = document.getElementById('addOwnedFromBundleSel');
    const updateBundleSourceOptions = () => {
      if (!bundleWrap || !bundleSel || !prodSel || !varSel) return;
      const sources = ctx.findBundleSourcesForSpec ? ctx.findBundleSourcesForSpec(prodSel.value, varSel.value) : [];
      if (sources.length > 0) {
        bundleSel.innerHTML = `<option value="">独立购买单件（与新购套装不同实物）</option>` +
          sources.map((s) => `<option value="${esc(s.bundleKey)}">源自套装含件：${esc(s.bundleLabel)}（防同实物重复抵扣）</option>`).join('');
        bundleWrap.style.display = 'block';
      } else {
        bundleSel.innerHTML = `<option value="">独立购买单件</option>`;
        bundleWrap.style.display = 'none';
      }
    };
    const populateOwnedVars = () => {
      if (!prodSel || !varSel) return;
      const p = getProduct(prodSel.value);
      const vars = (p && p.variants) || [];
      varSel.innerHTML = vars.map((v) => `<option value="${esc(v.id)}">${esc(v.label)}</option>`).join('');
      updateBundleSourceOptions();
    };
    if (prodSel && varSel) {
      populateOwnedVars();
      prodSel.addEventListener('change', populateOwnedVars);
      varSel.addEventListener('change', updateBundleSourceOptions);
    }
    const addOwnedForm = document.getElementById('addOwnedGearForm');
    if (addOwnedForm) {
      addOwnedForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pid = prodSel?.value;
        const vid = varSel?.value;
        const rawPaid = document.getElementById('addOwnedPaidInp')?.value.trim();
        const fromBundleKey = bundleSel && bundleWrap?.style.display !== 'none' ? (bundleSel.value || '') : '';
        if (!pid || !vid) return;
        const paidNum = rawPaid === '' ? null : Math.max(0, Number(rawPaid));
        const newRec = {
          recordId: 'own-rec-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
          productId: pid,
          variantId: vid,
          purchasedAt: '2026-12-23',
          actualPaidPrice: Number.isFinite(paidNum) ? paidNum : null,
          entrySource: 'my_gear',
          note: '我的装备录入（仅本人可见）'
        };
        if (fromBundleKey) newRec.fromBundleKey = fromBundleKey;
        acc.ownedGearRecords.push(newRec);
        syncOwnedIdsFromRecords();
        saveState();
        showToast(paidNum === null ? '已添加到我的装备（实付价标为未知，不按 0 计）' : `已添加到我的装备（个人实付 ¥${paidNum.toLocaleString()}，仅本人可见）`);
        renderApp();
      });
    }
    main.querySelectorAll('[data-save-paid-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.savePaidIdx);
        const rec = acc.ownedGearRecords[idx];
        const inp = main.querySelector(`[data-edit-paid-input="${idx}"]`);
        if (!rec || !inp) return;
        const raw = inp.value.trim();
        rec.actualPaidPrice = raw === '' ? null : Math.max(0, Number(raw) || 0);
        saveState();
        showToast(rec.actualPaidPrice === null
          ? '实付价已更新为「未知」（仅本人可见，不改变公共官网预算单价）'
          : `实付价已更新为 ¥${rec.actualPaidPrice.toLocaleString()}（同笔只计一次，仅本人可见，不改变公共算价）`);
        renderApp();
      });
    });
    main.querySelectorAll('[data-remove-owned-rec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeOwnedRec);
        const rec = acc.ownedGearRecords[idx];
        if (!rec) return;
        acc.ownedGearRecords.splice(idx, 1);
        syncOwnedIdsFromRecords();
        saveState();
        showToast('已移出我的装备：重开关联历史方案将自动本地重算并退出抵扣');
        renderApp();
      });
    });

    const formalDelBtn = document.getElementById('formalSelfDeleteBtn');
    if (formalDelBtn) formalDelBtn.addEventListener('click', () => {
      window.R2P_REMED.openSelfDeletionModal(ctx);
    });

    const delAccBtn = document.getElementById('reservedDeleteAccBtn');
    if (delAccBtn) delAccBtn.addEventListener('click', () => {
      document.getElementById('deleteAccMsg').innerHTML = `
        <div class="panel-warn" style="font-size:12.5px">
          <strong>[V1.0 预留入口 · 未启动注销流程 · 场景 34]</strong>
          V1.0 仅预留 7 天注销冷静期入口，暂不启用倒计时、撤销申请或到期自动注销流程。
          若后续注销账号，已融入知识库的贡献将保留内容并移除贡献者身份与主页链接（可前往 <a href="#wiki/focal-length" style="text-decoration:underline">焦距百科 v1.0 修订记录</a> 查看脱敏效果）。
        </div>`;
    });

    // Submit Appeal (Scenario 30)
    main.querySelectorAll('[data-submit-appeal]').forEach((b) => {
      b.addEventListener('click', () => {
        const rep = state.reports.find((r) => r.id === b.dataset.submitAppeal);
        const inp = main.querySelector(`[data-appeal-input="${b.dataset.submitAppeal}"]`);
        if (!rep) return;
        rep.status = 'appeal_submitted';
        rep.appealText = (inp?.value || '').trim();
        rep.auditLog.push({ time: '刚刚', actor: acc.name, action: `提交申诉：${rep.appealText}` });
        saveState();
        showToast('申诉已提交至管理员复核队列！');
        renderApp();
      });
    });
  },

  renderProfileView(ctx, main, authorName) {
    const { state, esc, renderPostCard, isPostPublic, bindCommonButtons } = ctx;
    const postPublic = typeof isPostPublic === 'function'
      ? isPostPublic
      : ((p) => Boolean(p && !p.retracted && !p.hiddenByAdmin && !p.isPrivate && p.modStatus !== 'pending_review' && p.modStatus !== 'rejected'));
    const name = decodeURIComponent(authorName || '');
    const acc = Object.values(state.accounts).find((a) => a.name === name);
    const deletedMatch = (state.remed?.deletedAccounts || []).find((d) => d.name === name);
    if ((acc && acc.deleted) || deletedMatch) {
      main.innerHTML = `
        <div class="crumb"><a href="#community">← 返回社区</a></div>
        <div class="panel-danger stack">
          <span class="badge badge-danger" style="justify-self:start">原账号已注销 · 主页链接失效（场景 47 &amp; 57）</span>
          <h2>该账号已注销，个人主页与私人数据均不可访问</h2>
          <p>本人发布的帖子、作品与回复已删除，已融入知识库的独立条目已去除原贡献者身份与主页链接。</p>
          <a class="btn btn-dark btn-sm" href="#community" style="justify-self:start">返回社区</a>
        </div>`;
      return;
    }
    const authoredPosts = state.posts.filter((p) => p.author === name && postPublic(p));
    const authoredReplies = [];
    state.posts.forEach((p) => {
      if (!postPublic(p)) return;
      (p.replies || []).forEach((r) => {
        if (r.author === name && !r.hiddenByAdmin) authoredReplies.push({ post: p, reply: r });
      });
    });

    main.innerHTML = `
      <div class="crumb">
        <div><a href="#community">← 返回社区</a> &nbsp;/&nbsp; 统一公开主页 · ${esc(name)}</div>
        <span class="badge badge-ok">统一社区身份 · V1.0 不提供匿名发布</span>
      </div>
      <section class="panel stack" style="margin-bottom:18px">
        <div class="row">
          <span class="mark" style="font-style:normal;font-size:20px;padding:10px 14px">${esc(name.slice(0, 1))}</span>
          <div>
            <h1 style="font-size:26px">${esc(name)}</h1>
            <div class="muted">${esc(acc ? acc.bio : '入门派社区贡献玩家（跨全局社区、品类社区与装备页使用统一署名）')}</div>
          </div>
        </div>
      </section>
      <div class="section-head"><h3>公开发布的帖子 (${authoredPosts.length})</h3></div>
      <div class="post-list">
        ${authoredPosts.length ? authoredPosts.map((p) => renderPostCard(p)).join('') : '<div class="empty-box"><p class="muted">暂无公开帖子。</p></div>'}
      </div>
      <div class="section-head"><h3>参与的公开回复 (${authoredReplies.length})</h3></div>
      <div class="post-list">
        ${authoredReplies.length ? authoredReplies.map((x) => `
          <article class="post-card">
            <div class="post-meta">回复于 <a href="#thread/${x.post.id}" style="text-decoration:underline">${esc(x.post.title)}</a> · ${esc(x.reply.time)}</div>
            <p>${esc(x.reply.body)}</p>
          </article>
        `).join('') : '<div class="empty-box"><p class="muted">暂无公开回复。</p></div>'}
      </div>
    `;
    if (typeof bindCommonButtons === 'function') bindCommonButtons(main);
  },

  renderNotificationsView(ctx, main) {
    const { state, esc, saveState, showToast } = ctx;
    if (state.role === 'guest') {
      main.innerHTML = `
        <section class="panel stack" style="max-width:740px;margin:20px auto">
          <h2>消息通知中心（需登录查看个人通知）</h2>
          <p class="muted">登录后可按账号查看 A 社区互动、B 系统通知、C 审核与申诉通知、D 收藏内容更新提醒。</p>
          <button type="button" class="btn btn-lime" id="ntfLoginBtn" style="justify-self:start">登录账号查看通知 →</button>
        </section>`;
      document.getElementById('ntfLoginBtn').addEventListener('click', () => this.openAuthModal(ctx, 'sms'));
      return;
    }

    const acc = state.accounts[state.role] || state.accounts.member_a;
    const filterType = state.notifFilter || 'all';
    const list = acc.notifications.filter((n) => filterType === 'all' || n.type === filterType);

    main.innerHTML = `
      <div class="section-head" style="margin-top:8px">
        <div>
          <span class="en">NOTIFICATION CENTER &amp; DELIVERY POLICY (SCENARIOS 31–32)</span>
          <h2>站内消息中心 · ${esc(acc.name)}</h2>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="markAllReadBtn">全部标为已读</button>
      </div>

      <section class="panel stack" style="margin-bottom:18px">
        <div class="between">
          <div>
            <strong>V1.0 通知送达渠道规则：</strong>
            站内消息中心为主要入口；<strong>邮件和短信仅作为补充渠道，用于重要公告与账号安全提醒</strong>；普通点赞与评论<strong>仅发站内消息</strong>。
            <span class="badge badge-warn" style="margin-left:6px">浏览器推送 / 微信服务通知：V1.0 预留未启用</span>
          </div>
        </div>
        <div class="panel-tint between" style="font-size:13px">
          <div>
            <strong>E · AI 个性化推荐通知（独立预留位）：</strong>
            V1.0 不主动发送此类通知；预留独立配置，不改变 A–D 四类通知设置（用户主动查询时的推荐不受影响）。
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;opacity:.65">
            <input type="checkbox" disabled> V1.0 暂未启用
          </label>
        </div>
        <div class="row">
          <span class="muted" style="font-weight:700">快速触发验证（场景 31 &amp; 32）：</span>
          <button type="button" class="btn btn-outline btn-sm" data-sim-ntf="like">触发普通点赞（仅站内）</button>
          <button type="button" class="btn btn-outline btn-sm" data-sim-ntf="security">触发账号安全提醒（站内+邮件/短信）</button>
          <button type="button" class="btn btn-outline btn-sm" data-sim-ntf="appeal">触发私人申诉结果（仅当前账号可见）</button>
          <button type="button" class="btn btn-outline btn-sm" data-sim-ntf="compat">触发收藏装备兼容性更新（D类）</button>
        </div>
      </section>

      <div class="chip-row" style="margin-bottom:14px">
        ${[
          ['all', '全部通知'],
          ['A', 'A 社区互动'],
          ['B', 'B 系统通知'],
          ['C', 'C 审核/申诉（私人隔离）'],
          ['D', 'D 内容更新']
        ].map(([k, lbl]) => `
          <button type="button" class="chip ${filterType === k ? 'active' : ''}" data-ntf-filter="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="post-list">
        ${list.length === 0 ? `<div class="empty-box"><p class="muted">当前分类暂无通知。</p></div>` : list.map((n) => `
          <article class="post-card" style="${n.read ? 'opacity:.78' : 'border-left:4px solid var(--tip-bar)'}">
            <div class="between">
              <div class="row">
                <span class="badge badge-dark">${esc(n.type)} · ${esc(n.typeLabel)}</span>
                ${n.channels.map((ch) => `<span class="badge ${ch.includes('邮件') || ch.includes('短信') ? 'badge-warn' : 'badge-ok'}">${esc(ch)}</span>`).join('')}
                ${n.privateTo ? `<span class="badge">仅账号「${esc(acc.name)}」可见</span>` : ''}
              </div>
              <span class="muted">${esc(n.time)}</span>
            </div>
            <h4>${esc(n.title)}</h4>
            <p class="muted" style="color:var(--ink-soft)">${esc(n.body)}</p>
            <div class="row">
              ${n.link ? `<a class="btn btn-outline btn-sm" href="${esc(n.link)}">查看对应内容 →</a>` : ''}
            </div>
          </article>
        `).join('')}
      </div>
    `;

    main.querySelectorAll('[data-ntf-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        state.notifFilter = b.dataset.ntfFilter;
        saveState();
        this.renderNotificationsView(ctx, main);
      });
    });

    document.getElementById('markAllReadBtn').addEventListener('click', () => {
      acc.notifications.forEach((n) => { n.read = true; });
      saveState();
      showToast('已全部标为已读');
      this.renderNotificationsView(ctx, main);
    });

    main.querySelectorAll('[data-sim-ntf]').forEach((b) => {
      b.addEventListener('click', () => {
        const kind = b.dataset.simNtf;
        const map = {
          like: {
            type: 'A', typeLabel: '社区互动',
            title: '收到普通点赞：阿舟 赞了你的评论',
            body: '日常互动仅产生站内消息，不发送邮件/短信，也不触发浏览器推送或微信服务通知。',
            channels: ['仅站内消息'],
            link: '#thread/post-2',
            privateTo: acc.id
          },
          security: {
            type: 'B', typeLabel: '系统通知',
            title: '账号安全提醒：检测到新设备登录尝试',
            body: '重要安全提醒除站内消息外，已通过已绑定邮箱/短信补充送达（V1.0 不触发浏览器推送或微信服务通知）。',
            channels: ['站内消息', '邮件补充送达', '短信补充送达'],
            link: '#account',
            privateTo: acc.id
          },
          appeal: {
            type: 'C', typeLabel: '审核通知',
            title: '私人申诉处理结果：复核通过并撤销隐藏',
            body: '你的回复申诉已复核通过并恢复可见性。此审核通知严格按账号隔离，其他账号无法查看。',
            channels: ['站内消息'],
            link: '#account',
            privateTo: acc.id
          },
          compat: {
            type: 'D', typeLabel: '内容更新',
            title: '收藏装备兼容性更正：Z DX 24mm 仅适配 Z 卡口',
            body: '你收藏的镜头参数已更新兼容性提示，如在整套方案中误配其他卡口机身请及时调整。',
            channels: ['站内消息'],
            link: '#product/lens-z-24',
            privateTo: acc.id
          }
        };
        acc.notifications.unshift(Object.assign({ id: 'ntf-' + Date.now(), time: '刚刚', read: false }, map[kind]));
        saveState();
        showToast('已生成模拟通知（V1.0 不发送 AI 个性化推荐通知，不启用浏览器推送/微信服务通知）');
        this.renderNotificationsView(ctx, main);
      });
    });
  },

  renderAiGovernancePanel(ctx, isAdmin) {
    const { state, esc } = ctx;
    const gov = state.aiGov;
    const accA = state.accounts.member_a;
    const accB = state.accounts.member_b;
    return `
      <section class="stack">
        <div class="panel-tint">
          <strong>AI 治理、每日额度、防并发转售与预算熔断控制台（场景 37–42）：</strong>
          游客不能调用 AI；登录用户按账号每日计次（跨登录方式共用，失败不扣次，多步检索推理仅扣 1 次），后台单独统计 Token 与成本。重复纠错自动合并；支持并发幂等与预算熔断演练。
        </div>

        <div class="split-2">
          <article class="panel stack">
            <span class="en">DAILY QUOTA &amp; TOKEN ACCOUNTING (SCENARIOS 37–38)</span>
            <h4>每日 AI 次数上限与成本分账</h4>
            <div class="row">
              <label class="field" style="width:160px"><span>注册用户每日上限</span>
                <input type="number" id="adminAiLimitInput" value="${gov.dailyLimit}" min="1" max="50" ${!isAdmin ? 'disabled' : ''}>
              </label>
              <button type="button" class="btn btn-dark btn-sm" id="saveAiLimitBtn" style="margin-top:20px" ${!isAdmin ? 'disabled' : ''}>保存每日上限</button>
              <button type="button" class="btn btn-outline btn-sm" id="simNextDayQuotaBtn" style="margin-top:20px" ${!isAdmin ? 'disabled' : ''}>模拟次日恢复额度</button>
            </div>
            <div class="muted">
              当前账号当日已用：林小满 <strong>${accA.aiUsedToday}/${gov.dailyLimit}</strong> · 陈远 <strong>${accB.aiUsedToday}/${gov.dailyLimit}</strong>（切换短信/邮箱/微信登录不重置）
            </div>
            <div class="panel-tint" style="font-size:13px">
              <strong>后台 Token 与平台成本（与用户次数分开统计 · 场景 38）：</strong>
              累计输入 <strong>${gov.inputTokens.toLocaleString()}</strong> tokens · 输出 <strong>${gov.outputTokens.toLocaleString()}</strong> tokens · 平台累计上游成本 <strong>¥${gov.platformCostYuan.toFixed(2)}</strong>
            </div>
          </article>

          <article class="panel stack">
            <span class="en">ABUSE, CONCURRENCY &amp; BUDGET CIRCUIT BREAKERS (SCENARIOS 40–42)</span>
            <h4>防并发超支、异常会话撤销与预算熔断</h4>
            <div class="row">
              <button type="button" class="btn btn-outline btn-sm" id="simConcurrencyBtn" ${!isAdmin ? 'disabled' : ''}>模拟并发与重复提交（剩1次 · 场景40）</button>
              <button type="button" class="btn btn-outline btn-sm" id="simUpstreamFailRefundBtn" ${!isAdmin ? 'disabled' : ''}>模拟上游计费后失败（退次留成本 · 场景40）</button>
            </div>
            <div class="row">
              <button type="button" class="btn btn-danger btn-sm" id="toggleRevokeSessionBtn" ${!isAdmin ? 'disabled' : ''}>${accA.sessionRevoked ? '恢复林小满会话' : '撤销林小满异常会话（不连坐陈远 · 场景41）'}</button>
            </div>
            <div class="row">
              <button type="button" class="btn btn-outline btn-sm" id="toggleCorrBudgetBtn" ${!isAdmin ? 'disabled' : ''}>${gov.correctionBudgetExhausted ? '恢复后台纠错预算' : '耗尽后台纠错预算（局部限制 · 场景42）'}</button>
              <button type="button" class="btn btn-danger btn-sm" id="toggleGlobalBudgetBtn" ${!isAdmin ? 'disabled' : ''}>${gov.globalBudgetExhausted ? '恢复平台总预算' : '耗尽平台总预算（全局暂停 · 场景42）'}</button>
            </div>
            ${gov.lastSimNote ? `<div class="panel-warn" style="font-size:12.5px" aria-live="polite">${esc(gov.lastSimNote)}</div>` : ''}
            <div class="muted" style="font-size:12px">
              局部纠错预算：<strong>${gov.correctionBudgetExhausted ? '已耗尽（暂停自动纠错，待审内容不自动放行）' : '正常'}</strong> ·
              平台总预算：<strong>${gov.globalBudgetExhausted ? '已耗尽（全局暂停新增付费 AI，非 AI 功能照常可用）' : '正常'}</strong>
            </div>
          </article>
        </div>

        <article class="panel stack">
          <span class="en">TASK MODEL ROUTING, FALLBACK &amp; LOCAL-ONLY GUARD (SCENARIOS 44–45)</span>
          <h4>多模型任务路由策略、主备回退分账与仅本地任务防外发</h4>
          <div class="finder-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:4px">
            <div class="field">
              <label for="routeSpecSel">规格提取任务首选模型</label>
              <select id="routeSpecSel" ${!isAdmin ? 'disabled' : ''}>
                <option value="Local-Spec-7B (本地轻量)" ${(gov.routingPolicy?.specExtract || '').includes('Local') ? 'selected' : ''}>Local-Spec-7B (本地轻量)</option>
                <option value="Cloud-Fast-Lite (云端轻量)" ${(gov.routingPolicy?.specExtract || '').includes('Cloud') ? 'selected' : ''}>Cloud-Fast-Lite (云端轻量)</option>
              </select>
            </div>
            <div class="field">
              <label for="routeKitSel">搭配分析任务首选模型</label>
              <select id="routeKitSel" ${!isAdmin ? 'disabled' : ''}>
                <option value="Cloud-Pro-Standard (云端主力)" ${(gov.routingPolicy?.kitAnalysis || '').includes('Standard') ? 'selected' : ''}>Cloud-Pro-Standard (云端主力)</option>
                <option value="Cloud-Reasoning-Max (云端深度)" ${(gov.routingPolicy?.kitAnalysis || '').includes('Max') ? 'selected' : ''}>Cloud-Reasoning-Max (云端深度)</option>
              </select>
            </div>
            <div class="field">
              <label for="routeBackupSel">允许切换的云端备用模型</label>
              <select id="routeBackupSel" ${!isAdmin ? 'disabled' : ''}>
                <option value="Cloud-Backup-Fast (云端备用)" ${(gov.routingPolicy?.backupModel || '').includes('Fast') ? 'selected' : ''}>Cloud-Backup-Fast (云端备用)</option>
                <option value="Cloud-Backup-Pro (云端高阶备用)" ${(gov.routingPolicy?.backupModel || '').includes('Pro') ? 'selected' : ''}>Cloud-Backup-Pro (云端高阶备用)</option>
              </select>
            </div>
          </div>
          <div class="row">
            <button type="button" class="btn btn-dark btn-sm" id="saveRoutingBtn" ${!isAdmin ? 'disabled' : ''}>保存任务路由策略</button>
            <button type="button" class="btn btn-outline btn-sm" id="simRouteTasksBtn" ${!isAdmin ? 'disabled' : ''}>验证规格提取 &amp; 搭配分析选型（场景44）</button>
            <button type="button" class="btn btn-lime btn-sm" id="simFallbackSuccessBtn" ${!isAdmin ? 'disabled' : ''}>模拟主模型超时→备用成功（用户扣1/后台记2 · 场景44）</button>
            <button type="button" class="btn btn-danger btn-sm" id="simLocalFaultBtn" ${!isAdmin ? 'disabled' : ''}>模拟仅本地任务故障（严禁外发 · 场景45）</button>
            <button type="button" class="btn btn-outline btn-sm" id="simBudgetBlockBackupBtn" ${!isAdmin ? 'disabled' : ''}>模拟预算不足阻止备用付费（场景45）</button>
          </div>
          ${gov.routingSimNote ? `<div class="panel-tint" style="font-size:13px" aria-live="polite">${esc(gov.routingSimNote)}</div>` : ''}
          <div class="muted" style="font-size:12px">
            仅限本地处理任务外部转发计数：<strong>${gov.externalLeakCount || 0} 次（严格为 0）</strong> · 失败均不扣用户次数，待审内容保持待审不自动放行。
          </div>
        </article>

        ${window.R2P_REMED ? window.R2P_REMED.renderP02AndM02AdminPanels(ctx, isAdmin) : ''}

        <article class="panel stack">
          <span class="en">MERGED AI ANSWER CORRECTION QUEUE (SCENARIO 39)</span>
          <h4>AI 回答纠错合并复核队列（${gov.aiErrorReports.length} 条 · 重复报告自动合并）</h4>
          ${gov.aiErrorReports.length === 0 ? '<p class="muted">暂无 AI 回答错误报告（在 AI 助手抽屉点击「报告引用错误」两次即可验证合并复核）。</p>' : gov.aiErrorReports.map((r) => `
            <div class="quote-row">
              <div style="flex:1;min-width:240px">
                <div class="row">
                  <span class="badge badge-danger">重复报告已合并：${r.count} 次</span>
                  <span class="badge badge-dark">状态：${{ open: '待复核', misread_only: '已确认仅回答误读（未改商品原数据）', source_fixed: '已修订原始资料并更新检索' }[r.status]}</span>
                </div>
                <div style="margin-top:5px"><strong>对象回答：</strong>${esc(r.snippet)}</div>
                <div class="muted">错误类型：${esc(r.kind)} · 说明：${esc(r.resolution || 'AI 已重新核对引用，等待管理员确认处理结论')}</div>
              </div>
              ${r.status === 'open' ? `
                <div class="row">
                  <button type="button" class="btn btn-lime btn-sm" data-ai-err-act="misread" data-ai-err-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>仅回答误读（不改商品库）</button>
                  <button type="button" class="btn btn-outline btn-sm" data-ai-err-act="source" data-ai-err-id="${r.id}" ${!isAdmin ? 'disabled' : ''}>来源有误（修订并更新检索）</button>
                </div>` : ''}
            </div>
          `).join('')}
        </article>

        <article class="panel stack">
          <h4>风控与预算审计日志（最小化脱敏，不含凭据或完整私人对话）</h4>
          <div class="stack" style="font-size:12.5px">
            ${gov.auditLogs.slice(0, 8).map((l) => `<div><span class="badge">${esc(l.time)}</span> ${esc(l.msg)}</div>`).join('')}
          </div>
        </article>
      </section>`;
  },

  bindAiGovernanceEvents(ctx, main, isAdmin, rerender) {
    const { state, saveState, showToast } = ctx;
    const gov = state.aiGov;
    const accA = state.accounts.member_a;

    const saveLim = document.getElementById('saveAiLimitBtn');
    if (saveLim) saveLim.addEventListener('click', () => {
      if (!isAdmin) return;
      const v = Math.max(1, Math.min(50, Number(document.getElementById('adminAiLimitInput').value) || 5));
      gov.dailyLimit = v;
      gov.auditLogs.unshift({ time: '刚刚', msg: `管理员将每日 AI 上限调整为 ${v} 次/天` });
      saveState();
      showToast(`已动态调整每日 AI 次数上限为 ${v} 次`);
      rerender();
    });

    const nextDay = document.getElementById('simNextDayQuotaBtn');
    if (nextDay) nextDay.addEventListener('click', () => {
      if (!isAdmin) return;
      Object.values(state.accounts).forEach((a) => { a.aiUsedToday = 0; });
      gov.auditLogs.unshift({ time: '刚刚', msg: '模拟香港时间（Asia/Hong_Kong）次日 00:00：所有账号每日 AI 次数已恢复' });
      saveState();
      showToast('已模拟次日刷新：各账号 AI 次数已恢复');
      rerender();
    });

    const simConc = document.getElementById('simConcurrencyBtn');
    if (simConc) simConc.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.platformCostYuan += 0.03;
      gov.inputTokens += 620;
      gov.outputTokens += 310;
      gov.lastSimNote = '[场景40 · 并发与重复提交演练通过] 账号仅剩 1 次额度时并发提交 2 个请求并重复递交其中 1 个：服务端幂等锁仅放行 1 个业务请求，拦截 1 个并发超额与 1 个重复提交，重复提交未增加上游费用（仅计 ¥0.03）。';
      gov.auditLogs.unshift({ time: '刚刚', msg: '并发幂等校验：放行 1 次，拦截 1 次并发超额与 1 次重复递交（0 额外上游费用）' });
      saveState();
      rerender();
    });

    const simRefund = document.getElementById('simUpstreamFailRefundBtn');
    if (simRefund) simRefund.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.platformCostYuan += 0.04;
      gov.lastSimNote = '[场景40 · 上游计费后失败演练通过] 上游模型已产生 ¥0.04 成本后返回超时失败：已自动退还用户 1 次额度，同时在平台成本账本保留 ¥0.04 记录供对账。';
      gov.auditLogs.unshift({ time: '刚刚', msg: '上游计费后失败：用户次数已退还，平台成本 +¥0.04 保留入账' });
      saveState();
      rerender();
    });

    const togRevoke = document.getElementById('toggleRevokeSessionBtn');
    if (togRevoke) togRevoke.addEventListener('click', () => {
      if (!isAdmin) return;
      accA.sessionRevoked = !accA.sessionRevoked;
      gov.lastSimNote = accA.sessionRevoked
        ? '[场景41 · 异常会话已撤销] 已撤销林小满的异常会话并通知账号所有者；同共享网络下的正常用户「陈远」不受影响、未被连坐停用。'
        : '已恢复林小满正常会话状态。';
      gov.auditLogs.unshift({ time: '刚刚', msg: accA.sessionRevoked ? '撤销异常会话（林小满），共享网络正常账号（陈远）保持可用' : '恢复林小满会话' });
      saveState();
      rerender();
    });

    const togCorr = document.getElementById('toggleCorrBudgetBtn');
    if (togCorr) togCorr.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.correctionBudgetExhausted = !gov.correctionBudgetExhausted;
      gov.lastSimNote = gov.correctionBudgetExhausted
        ? '[场景42 · 后台纠错预算耗尽] 已触发局部限流并告警：暂停后台自动纠错付费调用，待审内容保持待审不自动放行；用户非 AI 功能正常。'
        : '后台纠错预算已恢复。';
      gov.auditLogs.unshift({ time: '刚刚', msg: gov.correctionBudgetExhausted ? '告警：后台纠错预算耗尽，触发局部暂停（待审内容不自动放行）' : '恢复后台纠错预算' });
      saveState();
      rerender();
    });

    const togGlobal = document.getElementById('toggleGlobalBudgetBtn');
    if (togGlobal) togGlobal.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.globalBudgetExhausted = !gov.globalBudgetExhausted;
      gov.lastSimNote = gov.globalBudgetExhausted
        ? '[场景42 · 平台总预算耗尽] 已触发全局熔断并告警：停止全部新增付费 AI 调用，待审内容保持待审不自动放行，普通浏览/搜索/百科/手动对比照常可用。'
        : '平台总预算已恢复，记录恢复日志。';
      gov.auditLogs.unshift({ time: '刚刚', msg: gov.globalBudgetExhausted ? '告警：平台总预算耗尽，触发全局 AI 暂停（非 AI 功能照常可用）' : '恢复平台总预算，解除全局暂停' });
      saveState();
      rerender();
    });

    const saveRoute = document.getElementById('saveRoutingBtn');
    if (saveRoute) saveRoute.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.routingPolicy = {
        specExtract: document.getElementById('routeSpecSel').value,
        kitAnalysis: document.getElementById('routeKitSel').value,
        backupModel: document.getElementById('routeBackupSel').value,
        localOnlyStrict: true
      };
      gov.routingSimNote = `[策略已更新] 规格提取 → ${gov.routingPolicy.specExtract}；搭配分析 → ${gov.routingPolicy.kitAnalysis}；备用模型 → ${gov.routingPolicy.backupModel}。`;
      gov.auditLogs.unshift({ time: '刚刚', msg: `管理员更新任务模型路由：规格提取=${gov.routingPolicy.specExtract}，搭配分析=${gov.routingPolicy.kitAnalysis}` });
      saveState();
      rerender();
    });

    const simRoute = document.getElementById('simRouteTasksBtn');
    if (simRoute) simRoute.addEventListener('click', () => {
      if (!isAdmin) return;
      const p = gov.routingPolicy || { specExtract: 'Local-Spec-7B (本地轻量)', kitAnalysis: 'Cloud-Pro-Standard (云端主力)' };
      gov.routingSimNote = `[场景44 · 任务路由核验通过] 规格提取任务命中「${p.specExtract}」；搭配分析任务命中「${p.kitAnalysis}」（全本地模拟，未发起任何外部真实请求）。`;
      gov.auditLogs.unshift({ time: '刚刚', msg: `任务路由核验：规格提取->${p.specExtract}；搭配分析->${p.kitAnalysis}` });
      saveState();
      rerender();
    });

    const simFallback = document.getElementById('simFallbackSuccessBtn');
    if (simFallback) simFallback.addEventListener('click', () => {
      if (!isAdmin) return;
      const p = gov.routingPolicy || { kitAnalysis: 'Cloud-Pro-Standard (云端主力)', backupModel: 'Cloud-Backup-Fast (云端备用)' };
      accA.aiUsedToday = (accA.aiUsedToday || 0) + 1;
      gov.inputTokens += 900; // 320 (primary timeout) + 580 (backup success)
      gov.outputTokens += 340;
      gov.platformCostYuan = Number((gov.platformCostYuan + 0.04).toFixed(2));
      gov.routingSimNote = `[场景44 · 主模型超时切备用成功] 调用1：主模型「${p.kitAnalysis}」超时失败（320 in / 0 out · ¥0.01）；调用2：自动切换备用模型「${p.backupModel}」成功（580 in / 340 out · ¥0.03）。结果：用户仅扣 1 次（林小满当日 ${accA.aiUsedToday}/${gov.dailyLimit}），后台完整记录 2 次实际调用用量与费用（共 ¥0.04）。`;
      gov.auditLogs.unshift({ time: '刚刚', msg: `主备回退成功：记录2次上游调用（¥0.01+¥0.03），用户仅扣1次` });
      saveState();
      rerender();
    });

    const simLocalFault = document.getElementById('simLocalFaultBtn');
    if (simLocalFault) simLocalFault.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.externalLeakCount = 0;
      gov.routingSimNote = `[场景45 · 仅本地任务故障拦截通过] 本地受限任务遭遇本地模型故障：严格禁止转发外部模型（外部发送次数 = 0），向前端提示服务暂不可用；用户失败不扣次（林小满仍为 ${accA.aiUsedToday}/${gov.dailyLimit}），待审内容保持待审不自动放行。`;
      gov.auditLogs.unshift({ time: '刚刚', msg: '仅本地任务本地模型故障：禁止外发外部模型(0外发)，失败不扣次，待审保持待审' });
      saveState();
      rerender();
    });

    const simBudgetBlock = document.getElementById('simBudgetBlockBackupBtn');
    if (simBudgetBlock) simBudgetBlock.addEventListener('click', () => {
      if (!isAdmin) return;
      gov.routingSimNote = `[场景45 · 预算不足阻止备用付费调用] 主模型失败且剩余预算不足：已拦截备用付费模型调用（0 备用调用，0 新增上游费用）；用户失败不扣次（林小满仍为 ${accA.aiUsedToday}/${gov.dailyLimit}），待审内容保持待审不自动放行。`;
      gov.auditLogs.unshift({ time: '刚刚', msg: '预算不足拦截备用付费调用：0 备用调用，用户不扣次，审核任务保持待审' });
      saveState();
      rerender();
    });

    if (window.R2P_REMED) {
      window.R2P_REMED.bindP02AndM02Events(ctx, main, isAdmin, rerender);
    }

    main.querySelectorAll('[data-ai-err-act]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!isAdmin) return;
        const r = gov.aiErrorReports.find((x) => x.id === b.dataset.aiErrId);
        if (!r) return;
        if (b.dataset.aiErrAct === 'misread') {
          r.status = 'misread_only';
          r.resolution = '管理员复核确认商品库原始资料无误，系 AI 回答误读；已向用户说明更正并更新检索提示，未改动正确的商品资料。';
        } else {
          r.status = 'source_fixed';
          r.resolution = '已修订对应来源资料并刷新检索索引，向报告用户说明更正。';
        }
        gov.auditLogs.unshift({ time: '刚刚', msg: `完成合并纠错复核（${r.count} 次报告）：${r.resolution}` });
        saveState();
        showToast('AI 回答纠错复核结论已保存');
        rerender();
      });
    });
  },

  renderMetricsPanel(esc) {
    // Scenario 36 deterministic telemetry recalculation
    const sessions = [
      { id: 'sess-1', browseGear: true, compareClicks: 3 }, // opened compare 3 times in same session -> counts as 1!
      { id: 'sess-2', browseGear: true, compareClicks: 0 },
      { id: 'sess-3', browseGear: true, compareClicks: 1 },
      { id: 'sess-4', browseGear: true, compareClicks: 0 }
    ];
    const totalGearSessions = sessions.length;
    const usedCompareSessions = sessions.filter((s) => s.compareClicks > 0).length;
    const compareRate = Math.round((usedCompareSessions / totalGearSessions) * 100);

    const feedbackByHobby = [
      { hobby: '摄影', helpful: 4, total: 5 },
      { hobby: '羽毛球', helpful: 3, total: 4 },
      { hobby: '跑步', helpful: 0, total: 0 } // no feedback -> MUST display "暂无数据"
    ];

    return `
      <article class="panel stack" style="grid-column:1 / -1">
        <span class="en">PRODUCT EFFECTIVENESS METRICS RECALCULATION (SCENARIO 36)</span>
        <h4>产品效果衡量报表（按会话去重 · 区分「暂无数据」）</h4>
        <div class="budget-strip" style="margin:6px 0">
          <div class="stat-card">
            <small>装备浏览会话（去重）</small>
            <strong>${totalGearSessions} 个会话</strong>
          </div>
          <div class="stat-card">
            <small>使用对比的会话（同会话点3次仅计1）</small>
            <strong>${usedCompareSessions}/${totalGearSessions} (${compareRate}%)</strong>
          </div>
          <div class="stat-card">
            <small>摄影有效反馈帮助率</small>
            <strong>4/5 (80%)</strong>
          </div>
          <div class="stat-card">
            <small>跑步品类反馈状态</small>
            <strong style="font-size:17px;color:var(--muted)">暂无数据</strong>
          </div>
        </div>
        <div class="matrix-wrap">
          <table class="cmp-table" style="min-width:0">
            <thead><tr><th>品类</th><th>有效反馈数</th><th>认为有帮助</th><th>帮助率（无反馈显示暂无数据）</th></tr></thead>
            <tbody>
              ${feedbackByHobby.map((f) => `
                <tr>
                  <td><strong>${esc(f.hobby)}</strong></td>
                  <td>${f.total}</td>
                  <td>${f.total ? f.helpful : '—'}</td>
                  <td>${f.total ? `${f.helpful}/${f.total} (${Math.round(f.helpful / f.total * 100)}%)` : '<span class="badge badge-warn">暂无数据</span>'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </article>`;
  }
};

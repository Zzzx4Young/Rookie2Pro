# Rookie2Pro V1.0 多文件交互原型

## 2026-12-19 当前说明

解压后直接打开根目录的 [index.html](index.html)。联网请求不是演示前提。运行 `node verify_v1_regression.js --mode both` 检查桌面源码和移动端解压包，需 Node、Playwright、Chromium 与 Python 3。单独解压后可用 `--mode desktop` 或传入原始 `--zip` 路径。

- 当前示例包括羽毛球、网球、摄影、咖啡、跑步、骑行、徒步和室内攀岩。户外摄影演示跨分类入口。正式版品类数量未定，按实际启用清单逐类验收。临时测试品类只在回归浏览器内存中构造。
- 探索保留分类、搜索和快捷入口。登录后可调整推荐。兴趣详情移除风险标签，其他场景保留各自安全规则。
- 装备卡无规格下拉。详情用按钮切换版本，未选规格定价仍待确认。渠道状态在用户页统一为采集暂停，后台可查原因。渠道明确期限和通用期限取较早者。
- 装备对比按所选版本显示详情参数，显式不适用字段可由 inapplicableSpecs 声明。登录后可同名另存。方案同规格合并，不同规格分行，暂按商品合计 5 件，口径待确认。留空预算不限，零预算禁止新增支出，缺少新增支出价格时不判断达标。
- 套用同品类模板默认新建副本，确认覆盖可撤销。已保存方案可用 `#kits/保存记录ID` 回看。登录不自动保存，退出或切换账号清空临时方案。分享需登录及再次确认。游客可浏览社区。
- 登录、举报、AI 反馈和治理均为本地演示。使用新版本浏览器存储键，保留旧版存储，不迁移无账号归属的旧数据。同浏览器的本地数据可被开发者工具读取，真实权限隔离与服务端行为须另验。
- 工具条、暂停按钮、预览与抽屉仅供审查。历史截图、文件哈希及旧验收计数仅对应下方旧版记录，不代表本轮结果。

---

## 历史记录（截至 2026-12-16）

# Rookie2Pro V1.0 多文件交互原型说明、69 场景偏差修复与离线验收报告

- **原型入口（绝对路径）**：`/home/zzzx47/orca/workspaces/Rookie2Pro/cownose/prototype/v1.0/index.html`（[`index.html`](index.html)）
- **离线交付压缩包（绝对路径）**：`/home/zzzx47/orca/workspaces/Rookie2Pro/cownose/prototype/v1.0/rookie2pro-v1.0-prototype.zip`（含全部 67 个原型文件、23 张代表性截图与可重跑离线回归脚本 `verify_v1_regression.js`，已解压至独立临时目录并用无头 Chromium `file://` 离线直开验证通过）
- **原型说明文档（绝对路径）**：`/home/zzzx47/orca/workspaces/Rookie2Pro/cownose/prototype/v1.0/PROTOTYPE-NOTES.md`
- **隔离边界与数据声明**：所有修改严格位于 `/home/zzzx47/orca/workspaces/Rookie2Pro/cownose/prototype/v1.0/`（`git status -sb` 仅 `?? prototype/`）。**完整保留 2026-12-15 最新手改布局与视觉样式，未回退至旧包**；`data.js` 逐字节未改（`93e8ff095dc4150163e887b757daead6373b6b9d1a5722146d03d2c2add9f40e`），**未添加不存在的真实商品或渠道数据**；未修改其他工作树、单文件 `rookie2pro.html` 或 `/home/zzzx47/Rookie2Pro` 文档，未提交、推送、开 PR 或部署。

---

## 1. 只读需求对照指纹（`/home/zzzx47/Rookie2Pro` 69 场景快照）

对 `/home/zzzx47/Rookie2Pro` 下需求与设计文档仅作只读核对，当前实测 SHA-256：

| 文档 | SHA-256 | 说明 |
| --- | --- | --- |
| `docs/PRD.cn.md` | `a7718fa6455f711863fb494a4d5ffd340546c2420ce42325ca56d7b3ca32a522` | 69 场景（含 53-A/B/C、63–69） |
| `docs/PRD.md` | `735ecef4fa2b565baebdb5c453ac6886732fc2ebd89d03ebcc23516bca636fa4` | 对应英文 69 场景 |
| `docs/PRD-REMEDIATION.md` | `7825fb9591db5b84d2a36152574f43d0b2ab4ee00bf0932a2f9a420347b24709` | 整改清单 |
| `docs/CATALOG-RESEARCH.cn.md` | `dbd2b35c01734ce6c36ebdaa3054faa4505ee291dfed8109a75f21671356b37b` | 九大首发品类调研 |
| `docs/ECOMMERCE-DATA.cn.md` | `017af32592cd59f61146c17d833a826c0a874d9e12fe7bb37566abe775052e5a` | 渠道权限与卡片/详情同口径规则 |
| `docs/PROTOTYPE-V1-CHANGES.cn.md` | `ec6820729cbb22d36ebe82256d6f9f6b9ecb4fa28e1b1228b9d274f07415d6bf` | 变更与差异核对记录 |
| `README.cn.md` | `535cc23823648eea9824fe3a786186fbffb7613ab1bc46168c2039fd837a5f5c` | 中文首页 |
| `README.md` | `77dc01ff829fd4509dfa217e11f93918abad0e07bd17466e7c85ebd1d127b731` | 英文首页 |
| **七文档组合指纹** | `5b8f0776d68bcce63fdc9ba88987602183170a2caaf0f1d25c87eb34446c70a4` | 按原顺序 `sha256sum \| sha256sum` |

---

## 2. 本轮核实与修复的关键偏差（保护 12-15 手改前提下）

### 2.1 完整型号与已确认别名精确匹配、相关型号分离（PRD §4 & 场景 69）
- **统一匹配引擎**：在 `app.js` 新增 `getProductCanonicalModelKeys`、`isFullModelQuery`、`matchProductsByQuery`，统一接入 `#explore`（探索装备结果）、`#hobby/{id}`（兴趣装备列表）、`#catalog`（装备库）全部三个装备搜索入口，并按标准商品 `p.id` 去重。
- **防冒充边界**：标准型号与已确认别名仅从既有标准商品元数据提取（如 `Pure Drive 2025`、`CHA-9500`、`AX77-PL`、`ILCE-6400`、`Z30`、`PE3899`、`RC100`），**绝不检索渠道 SKU `rawTitle`、报价/限时备注或商品描述**。
- **相关项分离与零命中提示**：相似型号（如 `Z30X`、`CHA-9500X`、`Pure Drive 2021`）或已撤下型号（`state.withdrawnProductIds`）精确命中严格为 `0` 并显示明确未找到提示；相似候选单列为「相关型号（不计入精确命中数）」，绝不混入精确结果或命中计数。
- **搜索缺口与快捷直达修复**：`#explore` 搜索缺口统计改与同区精确命中一致；`网球拍` 快捷入口点击时清零残留筛选并精确定位至 `hobby='tennis', category='网球拍'`。

### 2.2 同规格同包装常规价聚合、预算边界与未选规格策略（PRD §4 & 场景 66–67）
- **卡片与详情同口径**：重构 `evaluateVariantQuotes` 与 `getProductPriceDisplay`，卡片（`#catalog`、`#hobby`、`#wiki`）与详情（`#product/{id}`）严格共享同一单规格、同包装、同套装口径；仅纳入允许比价（`active`）、有效未过期、有货且为常规公开/套装价的报价。
- **严格排除项与端点核对**：历史过期价、限时/促销价、会员专享价（如 Pure Drive G2 PLUS ¥1,410）、来源不明价、缺货价、仅展示无比价权（`display_only`）、暂停/撤权渠道及跨版本价均不得进入型号区间与预算。单值或同价显示「约 ¥金额」，多条异价显示「约 ¥最低价–最高价」且详情页标出两端点渠道（如 G2 `约 ¥1,480–1,520`，切换 G3 后即时更新为 `约 ¥1,540`）。
- **缺价与预算边界**：无合格价时不显示零价或以旧价填充，显示具体缺价原因；仅在渠道允许留存与展示时单列带核验日期的历史参考（按最新日期排序）；装备库预算筛选与整套方案预算核算均坚持「缺价不判预算符合」。
- **保留未选规格界面策略选择余地**：在 `#catalog` 提供「未选规格：默认主规格 / 按规格分列」策略切换器（`state.unselectedSpecPolicy`），两种策略均**严禁**将单机身（¥3,000–3,099）与套机（¥4,199）或 200g（¥58）与 500g（¥118）混成同一区间。
- **M-01 渠道权限联动**：在后台维护台渠道权限台账新增「设为仅展示（无比价权）」「恢复模拟比价」「模拟撤权清理」联动至 `state.channels`，支持端到端验证场景 67。

### 2.3 点赞控件语义与场景 68 游客登录及全入口可见性
- **稳定点赞控件**：`renderPostCard` 与 `#thread/{id}` 的 `#likePostBtn` 统一采用稳定无障碍名称 `aria-label="点赞"`、明确状态 `aria-pressed="true|false"` 与 `data-like-state="liked|unliked"`、独立计数节点 `.like-count`；按登录账号隔离 `likedPostIds` 与 `savedPostIds`。
- **游客登录门禁**：在 `bindCommonButtons` 与 `renderThread` 统一拦截游客点赞、收藏与回复，弹出登录提示；取消登录不改变计数或个人记录。
- **全入口可见性一致**：扩展 `isPostPublic` 拦截 `retracted / hiddenByAdmin / isPrivate / pending_review / rejected`，同步补齐 `#hobby/{id}`、`#product/{id}`、`#profile/{name}`（含公开回复）与 `#thread/{id}` 正文屏蔽，确保非公开帖子在全局社区、兴趣详情、商品详情、搜索与个人主页均不泄露正文。

### 2.4 场景 53（53-A 套装、53-B 合并回滚、53-C 误发下线）交互缺口补齐
- **53-A 套装计价与三态兼容性**：在 `#kits` 新增规格版本切换下拉、`BUNDLE_MANIFESTS` 可展开套机清单（如 Z30 16-50mm 套机展开后镜头数量为 `×1`、不重复计价、总价保持 `¥4,199`），并在 `evaluateKit` 与 `#compare` 中将兼容性拆分为「已确认兼容」「不兼容」「未知」三态独立呈现，存在不兼容或未知项时明确标注「不得标整套可用」并提供一键演练入口。
- **53-B 重复品类合并与回滚**：为独立样本 `#hobby/suburban-photo`（郊野摄影）配置与主品类 `#hobby/outdoor-photo`（户外摄影）重叠及独有的既有知识、装备、帖子、贡献记录与林小满本人私密收藏；非管理员尝试确认合并被拦截且状态不变；管理员指定主品类确认合并后旧链跳转、别名搜索命中、知识（3 去重）与装备（4 去重）保留独有项且私密收藏权限仅本人可见（不泄露给游客或陈远）；回滚后原名称、独立链接、各自关联与权限全部恢复。
- **53-C 误发品类直接下线**：下线前在 `#explore` 预置可见推荐/引用与搜索入口；普通用户/游客尝试下线被拦截且状态不变；管理员直接下线后，游客与普通用户均看不到推荐、引用或搜索命中，直达 `#hobby/mistaken-demo` 保持在原链接提示不可用且不跳转无关品类。

### 2.5 PR #2 独立审查七项（2×P1 + 5×P2）定点修复（2026-12-16）
- **P1-1（场景 68 · 作者权限）**：`#thread/{id}` 严格校验 `canAuthorManage = isViewerAuthor && !post.deletedByAccountClosure`，非作者（含游客、其他普通账号及非作者管理员）不再渲染撤回/恢复/修订按钮且事件处理函数同步鉴权；已撤回/隐藏帖对非作者屏蔽正文并禁用点赞，杜绝通过修订弹窗读取已撤回原文或变更他人帖子状态。
- **P1-2（场景 67 · 仅展示/撤权历史报价与默认授权一致）**：`v1_remediation.js` 台账与 `app.js` 渠道初始化统一以 `tmall: full / retainHistory: true` 保持一致（同时保障场景 66 G2 `约 ¥1,480–1,520` 与 G3 `约 ¥1,540`）；详情页历史趋势图按 `canRetainChHistory` 逐渠道过滤，报价列表在 `entry.isExpired && !entry.canRetainHistory` 时隐藏金额并提示无历史留存权限，确保天猫设仅展示、京东撤权后派生历史报价同步消失。
- **P2-3（场景 67 · 24h/7d 真实时效边界联动预算）**：新增模拟核验基准时钟 `state.remed.quoteSimClock`（默认 `2026-12-13 15:45:00`），`evaluateVariantQuotes` 基于 `observedAt` 与 `quoteSimClock` 真实判定热门/普通 24 小时与冷门 7 天时效边界；后台台账提供一键切换 `24h 到期前 1 秒 / 到期时刻`（Escape 2）与 `7 天到期前 1 秒 / 到期时刻`（Finale），实时联动详情区间、装备库预算筛选与方案预算结论；并修复 `renderProduct` 对扩展商品可选字段的兼容保护。
- **P2-4（场景 53-A · 同款镜头版本与数量防重算）**：新增明确标注 `[模拟样本]` 的单镜样本 `lens-z-16-50-sim`（含同套机黑色标配与不同版本银色限定两规格），`evaluateKit` 升级为按 `productId:variantId` 与数量防重算：套机+同款单镜 ×1 保持 `¥4,199`，增至 ×2 时仅对额外 1 支计费（`¥5,398`），切换银色不同版本独立计费（`¥5,498`）；方案页新增数量输入与「53-A：套机+同款单镜模拟去重」演练入口。
- **P2-5（场景 53-B · 独有与重叠帖子/收藏合并、权限隔离与双向回滚）**：补充明确标注 `[模拟样本]` 的甲/乙独有帖子（`post-53b-primary-only` / `post-53b-suburban-only`）与重叠帖 `post-3`，以及甲/乙各自独有与重叠的公开/私密收藏集合；后台支持指定甲（`outdoor-photo`）或乙（`suburban-photo`）为主品类合并，去重保留独有项且严格隔离林小满私密收藏不向游客/陈远泄露，回滚后原名称、独立链接、帖子与收藏关联及权限全部恢复。
- **P2-6（AI 模态抽屉键盘焦点管理）**：`openAiDrawer` 打开抽屉时记录触发源、对背景设置 `inert`/`aria-hidden` 并将焦点移入抽屉内；全局 `keydown` 捕获 `Tab`/`Shift+Tab` 限制焦点在抽屉内循环；`Escape`/关闭按钮/遮罩关闭统一经 `closeAiDrawer` 恢复背景交互并将焦点返回原触发按钮（`#openAiBtn`）。
- **P2-7（装备库品牌与用途场景独立筛选）**：在 `#catalog` 工具栏新增游客直接可用的 `#catBrandSelect`（按品牌筛选）与 `#catScenarioSelect`（按用途场景筛选，随所选兴趣/类别自适应更新并在切换兴趣时清理不适用条件），同时保留 12-15 视觉布局与移动端 `0` 横向溢出。

---

## 3. 桌面/手机离线验收与可复核文件指纹

- **可重跑离线回归脚本**：`node prototype/v1.0/verify_v1_regression.js --mode both`（使用无头 Chromium `file://` 并屏蔽全部 `http/https` 请求）。
  - 桌面源码 `1440×900` **35/35 项断言全部通过** + 手机解压 ZIP `390×844` **35/35 项断言全部通过**（合计 **70/70 通过**，`0 console error`、`0 page error`、`0 broken image`、双端全路由 `0` 横向溢出）。
  - 覆盖：PR #2 全部 7 项正反回归（作者撤回/修订权限、仅展示/撤权历史报价清除与默认授权一致、24h/7d 到期前 1 秒与到期时刻预算联动、53-A 同款单镜版本/数量防重算与三态兼容、53-B 独有/重叠帖子与收藏合并权限及双向回滚、AI 模态抽屉 Enter/Tab/Shift+Tab/Escape 焦点闭环、装备库品牌与类别自适应场景独立筛选）。
- **离线 ZIP 一致性与解压直开复核**：重打包 `rookie2pro-v1.0-prototype.zip`（67 个非目录成员），校验全部成员 CRC 正常并与源码树逐字节 SHA-256 一致，解压至独立临时目录后完成手机端 `390×844` 全量离线回归。

### 核心源码与静态文件 SHA-256 指纹（可随时执行 `sha256sum` 复核）

| 文件（相对 `prototype/v1.0/`） | SHA-256 | 变更说明 |
| --- | --- | --- |
| `index.html` | `e2126629019270c2b2d93454c4b705f599af3e6d13eab28ae1cb51fcc9a29c3e` | AI 模态抽屉新增 `tabindex="-1"` 焦点兜底 |
| `data.js` | `93e8ff095dc4150163e887b757daead6373b6b9d1a5722146d03d2c2add9f40e` | 未改动（未添加不存在的真实数据） |
| `app.js` | `3ae538efee9871b23bd969cf627308cdd230e9eb62c828f980ceb09fd2b61ea3` | 修复 PR #2 全 7 项（作者鉴权、历史报价过滤、24h/7d 时效、53-A、53-B、AI 焦点、品牌/场景筛选） |
| `styles.css` | `4d4a6e7a83c48eb8fbb76d663506fc7369088f04a85b9d20d2d922f2386d35c6` | 移动端 `.form-select` 增加 `max-width:100%` 防溢出 |
| `v1_modules.js` | `b919348ebc4c31a024d3b98692207bce1a3d1b29843b3689f6a93017a9d7ccfb` | 清理文末空行（`git diff --check` 零告警） |
| `v1_remediation.js` | `9e495821075f377fc7d51bbc3d54239ed9eefce4475956215ff33b56f51973ba` | 天猫默认授权对齐、24h/7d 模拟时钟控件、53-B 独有/重叠收藏与双向主品类选择 |
| `verify_v1_regression.js` | `cf6b033dafc1ac4b1526e1d675d0f6f1534104ff9bde39e826827b405100cd9d` | 可重跑桌面源码 + 手机解压 ZIP 离线正反回归与截图脚本 |

---

## 4. 代表性截图清单（共 23 张）

均位于 `/home/zzzx47/orca/workspaces/Rookie2Pro/cownose/prototype/v1.0/screenshots/`：
- **本轮新增/刷新重点截图**：
  - 场景 69 完整型号精确匹配 0 命中与「相关型号」分离：[22-scenario69-model-match-desktop.png](screenshots/22-scenario69-model-match-desktop.png)
  - 场景 66–67 同规格同包装常规价与「未选规格：按规格分列」策略：[23-scenario66-67-pricing-policy-desktop.png](screenshots/23-scenario66-67-pricing-policy-desktop.png)
  - 场景 66 详情页同口径区间端点核对与会员价排除：[03-product-unified-desktop.png](screenshots/03-product-unified-desktop.png)
  - 场景 53-A 套机展开清单防重算与未知兼容性隔离：[05-kits-budget-desktop.png](screenshots/05-kits-budget-desktop.png)
  - 场景 68 社区稳定点赞控件（`点赞 18`）与游客登录门禁：[06-community-ai-desktop.png](screenshots/06-community-ai-desktop.png)
  - 场景 53-B/53-C 重复品类合并去重、回滚与误发下线台账：[17-remed-p001-scope-desktop.png](screenshots/17-remed-p001-scope-desktop.png)
  - 桌面探索页（含 53-C 预置样本与精确检索）：[01-explore-desktop.png](screenshots/01-explore-desktop.png)
  - 手机端探索页与商品详情（390×844，0 溢出）：[08-explore-mobile.png](screenshots/08-explore-mobile.png)、[09-product-mobile.png](screenshots/09-product-mobile.png)
  - 场景 62 室内攀岩（高风险受控）：[20-scenario62-climbing-desktop.png](screenshots/20-scenario62-climbing-desktop.png)
- **其余保留截图（13 张）**：[02-hobby-safety-desktop.png](screenshots/02-hobby-safety-desktop.png)、[04-compare-noscore-desktop.png](screenshots/04-compare-noscore-desktop.png)、[07-admin-console-desktop.png](screenshots/07-admin-console-desktop.png)、[10-auth-memory-desktop.png](screenshots/10-auth-memory-desktop.png)、[11-notifications-desktop.png](screenshots/11-notifications-desktop.png)、[12-ai-citations-desktop.png](screenshots/12-ai-citations-desktop.png)、[13-account-mobile.png](screenshots/13-account-mobile.png)、[14-ai-login-gate-desktop.png](screenshots/14-ai-login-gate-desktop.png)、[15-admin-aigov-metrics-desktop.png](screenshots/15-admin-aigov-metrics-desktop.png)、[16-ai-scope-clarify-desktop.png](screenshots/16-ai-scope-clarify-desktop.png)、[18-remed-m01-ledger-desktop.png](screenshots/18-remed-m01-ledger-desktop.png)、[19-remed-p002-deletion-desktop.png](screenshots/19-remed-p002-deletion-desktop.png)、[21-remed-p105-share-desktop.png](screenshots/21-remed-p105-share-desktop.png)

---

## 5. 未覆盖项与模拟局限

1. **纯前端本地模拟**：不涉及真实服务端数据库、真实检索索引/向量库、真实电商平台接口授权取证、真实大模型调用或跨设备同步；所有渠道状态与报价均为前端模拟数据。
2. **场景 69 抽象样本映射**：PRD 场景 69 中的 `H4006 / TEST-06 / H4002 / H4006X` 为文档抽象测试代号；为遵守「不添加不存在的真实数据」，本原型以既有真实/示范标准商品及已确认别名（如 `Z30`、`Pure Drive 2025`、`CHA-9500`、`ILCE-6400`、`AX77-PL`）与相似反例（`Z30X`、`CHA-9500X`、`Pure Drive 2021`）、报价备注反例（`2899`、`手胶`）及动态撤下机制完整验证等价行为；未在 `data.js` 中编造虚构商品。
3. **场景 53-A 样本金额映射**：PRD 53-A 中的 `3000 元机身套装 + 800 元镜头` 为文档测试数值；本原型复用既有 `cam-z30` `kit-1650` 变焦套机（¥4,199）并额外提供明确标注 `[模拟样本]` 的单镜样本 `lens-z-16-50-sim`（含同套机黑色标配与银色不同版本）验证按版本与数量防重算及三态兼容隔离，未修改 `data.js`。
4. **界面评审待决项**：未选规格时默认展示主规格还是按规格分列已保留切换器交由界面评审定案；探索页 12-15 精简后的旧条件探索控件（时间/空间/预算/偏好）未回退旧包，装备库已补齐独立品牌与场景筛选；回滚时合并期间新增数据归属继续显式标为 `[假设 · 待确认]`。

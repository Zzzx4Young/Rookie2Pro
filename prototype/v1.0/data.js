/* Rookie2Pro v1.0 Prototype Mock Data
 * Requirements Snapshot: 2026-12-13 (PRD.cn.md, CATALOG-RESEARCH.cn.md, ECOMMERCE-DATA.cn.md)
 * Currency: CNY (RMB) · Mainland China · Simulation data only
 */

window.R2P_DATA = {
  snapshotMeta: {
    version: 'V1.0 需求原型',
    date: '2026-12-13',
    region: '中国大陆 · 简体中文 · 人民币 (¥)',
    disclaimer: '本原型用于验证 Rookie2Pro V1.0 核心用户路径。所有商品报价、渠道状态、AI 推理与社区互动均为本地模拟数据，不构成真实交易、医疗或专业安全保证。'
  },

  categories: [
    { id: 'all', name: '全部兴趣', en: 'ALL INTERESTS' },
    { id: 'racket', name: '球拍运动', en: 'RACKET SPORTS' },
    { id: 'creative', name: '艺术与创作', en: 'ART & CREATION' },
    { id: 'taste', name: '味觉生活', en: 'TASTE & CRAFT' },
    { id: 'outdoor', name: '户外与体能', en: 'OUTDOOR & FITNESS' },

  ],

  hobbies: [
    {
      id: 'badminton',
      name: '羽毛球',
      en: 'BADMINTON',
      depth: '重点一 · 深度建设',
      primaryCategory: 'racket',
      entryPaths: [
        { category: 'racket', trail: ['球拍运动', '羽毛球'] }
      ],
      tags: ['室内球馆', '双人/多人', '可借拍体验', '周末2小时'],
      cover: 'assets/badminton.svg',
      summary: '第一次约球不用急着买拍，先确认场馆能否租拍、穿双防滑平底室内鞋就能体验。',
      timeSlots: ['2h', 'halfday'],
      spaces: ['court'],
      minBudget: 0,
      vibes: ['active', 'social'],
      noGear: false,
      riskLevel: 'medium',
      riskLabel: '中低风险 · 需注意热身与急停扭伤',
      recommendReason: '两小时足够完成热身、半场拉高远球与两局双打；国内球馆普遍支持借拍或租拍，首次支出几乎只有场地AA与羽毛球耗材。',
      firstStep: '约 1–3 位朋友订 1–2 小时室内场，借一支 4U 平衡拍，穿无黑底印的室内防滑鞋，先练 15 分钟发球与轻挡。',
      safety: {
        source: '国家体育总局《全民健身指南》及中国羽毛球协会大众锻炼安全提示',
        region: '中国大陆',
        updatedAt: '2026-08-15',
        reviewedBy: '运动康复顾问复核',
        canSelfTry: ['在正规木地板或塑胶场地进行慢节奏对拉与低强度双打', '充分动态热身（肩、腕、踝关节 8–10 分钟）后开始'],
        needGuidance: ['学习大力杀球、跨步救球和后场起跳动作时，建议请教练或资深球友纠正发力与落地姿态'],
        mustStop: ['场地反光积水打滑、穿高底慢跑鞋出现崴脚趋势时立刻停场', '膝关节锐痛、跟腱发紧或头晕胸闷时立即停止并冰敷就医'],
        requirements: '身体：无急性踝/膝/肩损伤；环境：干燥防滑室内场地；防护：非黑底防滑羽球鞋（勿用厚底慢跑鞋急停）。'
      },
      itemPlan: {
        required: ['室内防滑运动鞋（优先防侧翻平底）', '球场预约与同行球友'],
        borrowable: ['入门 4U 碳纤维球拍（球馆前台通常 ¥10–20/次，或借球友备用拍）'],
        reusable: ['速干运动 T 恤与短裤', '现有运动水壶与毛巾'],
        optional: ['自购首支 4U 平衡拍（每周固定打 1 次后再考虑）', '手胶与羽球包']
      },
      wikiTerms: ['racket-weight'],
      toolType: 'badminton-picker',
      relatedGearIds: ['bad-victor-9500', 'bad-yonex-77play', 'bad-rsl-5', 'bad-shoe-a670']
    },
    {
      id: 'photography',
      name: '摄影',
      en: 'PHOTOGRAPHY',
      depth: '重点二 · 深度建设',
      primaryCategory: 'creative',
      entryPaths: [
        { category: 'creative', trail: ['艺术与创作', '摄影'] }
      ],
      tags: ['手机先试', '室内外皆可', '周末2小时', '创作记录'],
      cover: 'assets/camera.jpg',
      summary: '不必先花几千买相机。先用手机自带 1x/2x/3x 焦段拍一组城市散步，搞清自己想拍什么，再算相机的预算与负重。',
      timeSlots: ['1h', '2h', 'halfday'],
      spaces: ['indoor', 'outdoor'],
      minBudget: 0,
      vibes: ['creative', 'calm'],
      noGear: false,
      riskLevel: 'low',
      riskLabel: '低风险 · 留意肖像权、隐私与交通环境',
      recommendReason: '打开手里的手机就能立刻开始；室内窗边静物或两小时城市散步都成立，先理解构图与焦距，再决定是否升级微单。',
      firstStep: '本周用手机固定在 2x（约等效 50mm）焦段，不缩放拍 10 张有明确主体与光影的照片，复盘手机在哪种场景下真的不够用。',
      safety: {
        source: '中国摄影家协会公共拍摄礼仪倡议 & 民法典肖像权条款整理',
        region: '中国大陆',
        updatedAt: '2026-10-01',
        reviewedBy: '内容编辑与法务合规复核',
        canSelfTry: ['公共空间风光、建筑、静物与经同意的亲友肖像练习', '在安全人行道与公园内尝试不同焦段构图'],
        needGuidance: ['涉及夜间弱光人像补光、商业场地或特殊展馆拍摄前，先确认场馆规定与器材许可'],
        mustStop: ['切勿在机动车道中线、铁路沿线、未设护栏的悬崖或雷雨制高点停留取景', '未经许可不要拍摄军事禁区、安检口或明确拒绝入镜的陌生人'],
        requirements: '环境：遵守场所禁拍标识与交通规则；器材：勿用长焦镜头直视太阳（防灼伤眼睛与传感器）。'
      },
      itemPlan: {
        required: ['一部能正常拍照的手机（或现有相机）'],
        borrowable: ['朋友闲置的入门微单，先借一周末体验重量与体积'],
        reusable: ['日常通勤双肩包（放软内胆即可）', '现有手机与修图 App'],
        optional: ['APS-C 微单单机身 + 轻量定焦镜头', '备用电池与高速存储卡']
      },
      wikiTerms: ['focal-length'],
      toolType: 'photo-trial',
      relatedGearIds: [
        'cam-z30', 'cam-a6400', 'lens-z-24', 'lens-e-18-135', 'lens-z-18-140', 'lens-weight-300', 'lens-weight-600',
        'cam-sony-a7m4', 'cam-sony-a7cm2', 'cam-canon-r6ii', 'cam-canon-r8', 'cam-nikon-z6iii', 'cam-nikon-z5ii',
        'cam-fuji-xt5', 'cam-fuji-xs20', 'cam-panasonic-s5m2', 'cam-panasonic-g9m2',
        'lens-sony-2470gm2', 'lens-canon-rf50f18', 'lens-nikon-z40f2', 'lens-fuji-xf35f2', 'lens-panasonic-s50',
        'acc-dji-rs4mini', 'acc-dji-mic2', 'acc-godox-v1pros', 'acc-sony-sfg128t', 'acc-sony-npfz100'
      ],
      childLinks: ['outdoor-photo']
    },
    {
      id: 'outdoor-photo',
      name: '户外摄影',
      en: 'OUTDOOR PHOTOGRAPHY',
      depth: '跨分类共享示例',
      primaryCategory: 'creative',
      entryPaths: [
        { category: 'creative', trail: ['艺术与创作', '摄影', '户外摄影'] },
        { category: 'outdoor', trail: ['户外与体能', '徒步相关', '户外摄影'] }
      ],
      tags: ['多入口共享', '风光记录', '负重取舍', '半天以上'],
      cover: 'assets/outdoor-photo.svg',
      summary: '从“摄影”和“徒步相关”两个入口都能进入同一个户外摄影空间，共享同一套百科、装备资料与社区讨论。',
      timeSlots: ['2h', 'halfday'],
      spaces: ['outdoor'],
      minBudget: 0,
      vibes: ['creative', 'active'],
      noGear: false,
      riskLevel: 'high',
      riskLabel: '中高风险 · 涉及野外天气、失温与路况判断',
      recommendReason: '把城市近郊步道和记录光影结合起来；核心难点不是像素，而是背着器材走完爬升后的体力与天气撤退判断。',
      firstStep: '选一条成熟公园步道或有明确路标的城市郊野环线，只带手机或一机一镜（总重控制在 800g 内），练习日出后一小时侧光。',
      safety: {
        source: '国家体育总局山地户外运动安全指引 & 中国气象局雷暴/低温预警规范',
        region: '中国大陆',
        updatedAt: '2026-11-20',
        reviewedBy: '户外安全专员复核',
        canSelfTry: ['成熟景区步道、城市郊野公园白天晴朗时段轻装拍摄'],
        needGuidance: ['高海拔、夜间星空露营、涉水或无信号野路拍摄必须随正规领队或结伴并报备行程'],
        mustStop: ['出现雷暴预警、浓雾能见度低于 30 米、明显失温征兆或日落前无法安全下撤时，立即放弃拍摄按原路撤回'],
        requirements: '身体：具备基础步行耐力；装备：防风保暖层、头灯、离线地图、足够饮水；禁止为等待机位耽误天黑前下山。'
      },
      itemPlan: {
        required: ['防滑徒步鞋、饮水、防风外套与满电手机（含离线地图）'],
        borrowable: ['轻量碳纤维三脚架（若需长曝光，先借用确认自己是否愿意背负）'],
        reusable: ['现有双肩包 + 防水防撞内胆', '已有微单机身（沿用机身只补广角或轻量镜头）'],
        optional: ['轻量旅游变焦镜头', '快挂背带与相机防雨罩']
      },
      wikiTerms: ['focal-length', 'outdoor-weather-safety'],
      toolType: 'none',
      relatedGearIds: ['cam-z30', 'lens-z-24', 'lens-z-18-140']
    },
    {
      id: 'coffee',
      name: '咖啡',
      en: 'COFFEE',
      depth: '重点三 · 深度建设',
      primaryCategory: 'taste',
      entryPaths: [
        { category: 'taste', trail: ['味觉生活', '咖啡（品饮 / 选豆 / 家庭制作）'] }
      ],
      tags: ['室内友好', '品饮选豆', '手冲与意式', '周末2小时'],
      cover: 'assets/coffee.jpg',
      summary: '从分辨自己喜欢酸甜花果还是焦糖坚果开始，算清一次性器具投入与每杯耗材成本，再决定手冲还是意式。',
      timeSlots: ['1h', '2h'],
      spaces: ['indoor'],
      minBudget: 0,
      vibes: ['calm', 'creative'],
      noGear: false,
      riskLevel: 'low',
      riskLabel: '低风险 · 注意高温防烫与咖啡因摄入上限',
      recommendReason: '在家桌面只需 20 分钟就能完成一杯手冲；想先零器具入门，也可以去独立咖啡馆对比点一杯浅烘手冲和一杯深烘美式。',
      firstStep: '先不买咖啡机：用一杯挂耳包（约 ¥5）或去附近咖啡馆分别尝一口埃塞浅烘与拼配深烘，记录你更喜欢哪种风味。',
      safety: {
        source: '中国营养学会《中国居民膳食指南》咖啡因摄入参考 & 家用高温器具操作常识',
        region: '中国大陆',
        updatedAt: '2026-09-10',
        reviewedBy: '生活安全编辑复核',
        canSelfTry: ['手冲滤杯冲煮、挂耳冲泡与常规常温冷萃', '成年健康人群每日咖啡因摄入一般建议不超过 400mg（约 2–3 杯常规美式）'],
        needGuidance: ['孕期/哺乳期、心律不齐、胃食管反流或对咖啡因敏感者，建议咨询医生或选择低因豆', '首次使用家用高压意式机蒸汽棒前，仔细阅读泄压与防烫说明'],
        mustStop: ['饮用后出现明显心悸、手抖、胃痛或失眠加重时应减量或暂停', '意式机冲煮头未泄压前切勿强行拧下粉碗手柄'],
        requirements: '环境：平稳防滑操作台面，远离儿童触及；设备：注意 90°C 以上热水与高温蒸汽烫伤。'
      },
      itemPlan: {
        required: ['可食用热水与耐热杯', '新鲜烘焙咖啡豆或挂耳包'],
        borrowable: ['手冲壶（早期可用家里能稳定倒细水流的普通水壶代替，或借朋友的细口壶试用）'],
        reusable: ['厨房电子秤（精度 0.1g–1g 即可）', '手机计时器'],
        optional: ['V60 滤杯与滤纸', '手摇磨豆机 / 家用温控壶 / 意式咖啡机']
      },
      wikiTerms: ['grind-size'],
      toolType: 'coffee-calc',
      relatedGearIds: ['cof-bean-yirga', 'cof-grinder-c3', 'cof-v60', 'cof-kettle', 'cof-espresso']
    },
    {
      id: 'tennis',
      name: '网球',
      en: 'TENNIS',
      depth: '基础建设 · 统一商品库试点',
      primaryCategory: 'racket',
      entryPaths: [
        { category: 'racket', trail: ['球拍运动', '网球'] }
      ],
      tags: ['室外/球馆', '先租拍试打', '周末2小时', '握柄试点'],
      cover: 'assets/tennis.svg',
      summary: '第一次去网球场不必急着买千元球拍。先确认球馆租拍与体验课，搞懂拍面大小、空拍重量和握柄号（G2/G3）再选购。',
      timeSlots: ['2h', 'halfday'],
      spaces: ['court', 'outdoor'],
      minBudget: 0,
      vibes: ['active', 'social'],
      noGear: false,
      riskLevel: 'medium',
      riskLabel: '中低风险 · 留意网球肘劳损与户外防晒补水',
      recommendReason: '城市网球馆多提供 60–90 分钟体验课并免费借拍；先用体验课感受挥拍节奏和握柄粗细，避免买错重量伤手腕。',
      firstStep: '预约一节 1 小时新手体验课（含借拍与球），重点感受 270g–300g 拍重和 2 号柄/3 号柄的握持舒适度。',
      safety: {
        source: '中国网球协会大众网球入门指引 & 运动医学上肢劳损防护建议',
        region: '中国大陆',
        updatedAt: '2026-09-25',
        reviewedBy: '运动安全顾问复核',
        canSelfTry: ['对墙轻击、球馆发球机低速喂球与低强度底线对拉'],
        needGuidance: ['发球过顶动作与反手挥拍建议由教练带练 2–3 次，避免长期屈腕发力引发肱骨外上髁炎（网球肘）'],
        mustStop: ['肘关节外侧持续酸痛、肩袖弹响疼痛，或室外高温闷热出现头晕恶心时立即停打'],
        requirements: '场地：切勿穿黑底或光滑平底鞋在硬地球场急停；室外日照强时备帽子与电解质水。'
      },
      itemPlan: {
        required: ['硬地防滑运动鞋', '饮用水与毛巾'],
        borrowable: ['入门测试拍（球馆/教练普遍免费借用，切勿盲买职业重拍）'],
        reusable: ['有口袋可装网球的运动短裤/短裙'],
        optional: ['适合自身手型的 2 号柄/3 号柄网球拍', '吸汗手胶与压力网球']
      },
      wikiTerms: ['grip-size'],
      toolType: 'none',
      relatedGearIds: ['tennis-pd-2025', 'tennis-lite-275']
    },
    {
      id: 'running',
      name: '跑步',
      en: 'RUNNING',
      depth: '基础建设 · 低投入安全范例',
      primaryCategory: 'outdoor',
      entryPaths: [
        { category: 'outdoor', trail: ['户外与体能', '跑步'] }
      ],
      tags: ['低投入', '户外/操场', '1小时内', '无需先买新装备'],
      cover: 'assets/running.svg',
      summary: '不需要先买碳板跑鞋或运动手表。穿上一双合脚的现有运动鞋，从“跑走结合 20 分钟”和能正常说话的轻松配速开始。',
      timeSlots: ['1h', '2h'],
      spaces: ['outdoor'],
      minBudget: 0,
      vibes: ['active', 'calm'],
      noGear: false,
      riskLevel: 'high',
      riskLabel: '需关注心肺与关节边界 · 循序渐进',
      recommendReason: '零门槛、随时可出发；重点是守住心肺安全与跑量增速，不要一开始就追求配速或盲目买碳板竞速鞋。',
      firstStep: '选平坦塑胶跑道或公园绿道，采用“慢跑 2 分钟 + 快走 2 分钟”重复 5 组，全程保持能完整说出一句话的呼吸强度。',
      safety: {
        source: '中国田径协会《大众科学健身跑步指南》& 国家体育总局运动风险筛查建议',
        region: '中国大陆',
        updatedAt: '2026-10-18',
        reviewedBy: '运动医学与体能教练双复核',
        canSelfTry: ['无基础心肺疾病者在平坦路面以“谈话测试”轻松强度进行 15–25 分钟跑走结合'],
        needGuidance: ['有高血压、心脏病史、明显超重（BMI≥28）或既往膝踝手术史者，开始前应先咨询医生并评估心肺负荷'],
        mustStop: ['出现胸痛胸闷、眼前发黑、心率异常飙升不回落、膝盖/胫骨前侧尖锐痛感时，立即减速停止并求助'],
        requirements: '环境：避开重度雾霾、雷雨、结冰路面及无路灯机动车道；高温高湿天气大幅降速并及时补水。说明：本指南为运动科普，不替代个体化医疗诊断。'
      },
      itemPlan: {
        required: ['合脚、足跟稳定的运动鞋', '透气衣物'],
        borrowable: ['无需借用任何专项器械'],
        reusable: ['家里已有的缓震运动鞋与手机（记录时间即可）'],
        optional: ['稳定跑满 1 个月后再考虑日常缓震训练跑鞋（新手慎选厚底全掌碳板鞋）']
      },
      wikiTerms: ['running-pace-hr'],
      toolType: 'none',
      relatedGearIds: ['run-shoe-peg']
    },
    {
      id: 'cycling',
      name: '骑行',
      en: 'CYCLING',
      depth: '原型示例 · 代表性演示',
      primaryCategory: 'outdoor',
      entryPaths: [
        { category: 'outdoor', trail: ['户外与体能', '骑行'] }
      ],
      tags: ['城市绿道', '周末2小时', '先租后买', '装备清晰'],
      cover: 'assets/cycling.svg',
      summary: '城市通勤与周末休闲绿道骑行，先通过共享单车或车店试骑确认骑姿与车架尺码，再决定是否购入平把通勤车或入门公路车。',
      timeSlots: ['1h', '2h', 'halfday'],
      spaces: ['outdoor'],
      minBudget: 0,
      vibes: ['active', 'social', 'solo'],
      noGear: false,
      riskLevel: 'low',
      riskLabel: '中低风险 · 佩戴头盔并遵守非机动车道规则',
      recommendReason: '覆盖车型尺码、车架/轮径专属参数与整套通勤安全配置对比。',
      firstStep: '先选封闭绿道或非机动车道试骑 5–10 公里，重点感受跨高与坐垫高度是否舒适，务必全程佩戴合格骑行头盔。',
      safety: {
        source: '中国自行车运动协会大众安全骑行提示与道路交通安全法',
        region: '中国大陆',
        updatedAt: '2026-12-13',
        reviewedBy: '管理员合规审核',
        canSelfTry: ['在封闭公园绿道或独立非机动车道进行低速休闲试骑'],
        needGuidance: ['首次调节锁踏或长距离坡道下坡前建议由车店技师调校刹车与坐姿'],
        mustStop: ['严禁逆行、闯红灯、夜间无前后车灯骑行或不戴头盔高速下坡'],
        requirements: '核对当地非机动车通行与上牌/停放规则；车架尺码须按身高与跨高匹配。'
      },
      itemPlan: {
        required: ['合格骑行头盔（建议带 MIPS 或国家 3C 认证）、基础前后警示灯'],
        borrowable: ['车店试骑车或城市公共绿道租车'],
        reusable: ['普通透气运动衣裤、防滑运动鞋、随身水壶'],
        optional: ['平把通勤车 / 入门公路车、便携打气筒与水壶架']
      },
      wikiTerms: ['cycling-frame-fit'],
      relatedGearIds: ['cyc-giant-escape', 'cyc-decathlon-rc100']
    },
    {
      id: 'hiking',
      name: '徒步',
      en: 'HIKING',
      depth: '原型示例 · 代表性演示',
      primaryCategory: 'outdoor',
      entryPaths: [
        { category: 'outdoor', trail: ['户外与体能', '徒步'] }
      ],
      tags: ['轻装一日', '郊野公园', '半天起步', '安全边界清晰'],
      cover: 'assets/hiking.svg',
      summary: '从成熟步道与郊野公园一日轻装徒步开始，重点理解路线难度、天气变化与鞋服/背包容量和自重对比，不盲目进入未开发野路。',
      timeSlots: ['2h', 'halfday'],
      spaces: ['outdoor'],
      minBudget: 0,
      vibes: ['active', 'calm', 'social'],
      noGear: false,
      riskLevel: 'low',
      riskLabel: '中低风险 · 远离未开发野路与极端天气',
      recommendReason: '提供难度认知、风险提示与背包容量/背负自重对比，并与「户外摄影」互通共享。',
      firstStep: '选择有明确路标与补给的城市郊野成熟步道（往返 5–8 公里、爬升 <300m），提前查好天气预报并告知亲友行程。',
      safety: {
        source: '国家体育总局登山运动管理中心安全登山徒步提示',
        region: '中国大陆',
        updatedAt: '2026-12-13',
        reviewedBy: '管理员合规审核',
        canSelfTry: ['白天晴好天气下在开放景区或成熟郊野步道结伴轻装徒步'],
        needGuidance: ['涉及高海拔、重装过夜或复杂地形路线须由正规领队组织'],
        mustStop: ['严禁独闯未开发野山、暴雨雷电强风天气进山或在日落前未预留撤离时间'],
        requirements: '具体地点、天气和临时封山管控变化快，出发前须以当地最新公告为准。'
      },
      itemPlan: {
        required: ['1L 以上饮用水、防滑抓地徒步鞋/越野鞋、基础防风保暖层'],
        borrowable: ['登山杖、基础 20L 日用双肩包（可先借用体验）'],
        reusable: ['速干运动 T 恤、防晒帽、充电宝与手机离线地图'],
        optional: ['20–25L 轻量化透气背负徒步包、防泼水软壳']
      },
      wikiTerms: ['hiking-pack-volume', 'outdoor-weather-safety'],
      relatedGearIds: ['hike-osprey-daylite', 'hike-decathlon-mh500']
    },
    {
      id: 'climbing',
      name: '室内攀岩',
      detailDepth: '原型示例 · 场馆体验',
      detailSummary: '先了解场馆规则、体验课和租赁服务，再比较攀岩鞋的鞋型与材料。',
      en: 'INDOOR CLIMBING',
      depth: '原型示例 · 高风险范围受控（仅常识/风险/装备）',
      primaryCategory: 'outdoor',
      entryPaths: [
        { category: 'outdoor', trail: ['户外与体能', '室内攀岩'] }
      ],
      tags: ['高风险受控', '到馆先租', '场馆规范', '不提供实操教程'],
      cover: 'assets/climbing.svg',
      summary: '室内攀岩属于高风险运动，本指南严格按 P0-01 内容范围控制，仅提供基础常识、场馆合规与风险提示、攀岩鞋鞋型与材料差异参考，不提供任何攀爬动作或保护器操作教程。',
      timeSlots: ['1h', '2h'],
      spaces: ['indoor'],
      minBudget: 80,
      vibes: ['active', 'social'],
      noGear: false,
      riskLevel: 'high',
      riskLabel: '高风险受控 · 仅限常识/合规风险提示/装备参考（不提供操作指导）',
      recommendReason: '原型示例高风险范围控制示范！初次到馆可租借攀岩鞋与镁粉袋，站内只讲场馆规则、风险边界与鞋型差异，绝不提供操作步骤。',
      firstStep: '初次到馆务必参加正规攀岩馆现场安全宣导并遵守教练/工作人员指引，首次体验直接租借馆内攀岩鞋即可，切勿自行模仿网络教学操作高空保护装备。',
      safety: {
        source: '中国登山协会室内攀岩场所安全管理常识（P0-01 高风险受控）',
        region: '中国大陆',
        updatedAt: '2026-12-13',
        reviewedBy: '管理员按 P0-01 合规范围审核',
        canSelfTry: ['了解场馆分区常识、坠落区避让规则与鞋型贴合度差异（不含实操教程）'],
        needGuidance: ['全部抱石落地规范、顶绳/自动保护器穿戴与使用均须在场馆教练现场核验下进行'],
        mustStop: ['严禁在他人下方停留、严禁未经场馆考核自行操作顶绳或先锋保护设备、严禁带伤或无安全宣导上墙'],
        requirements: '【P0-01 内容边界声明】本平台不提供任何室内攀岩操作步骤、发力技巧教学或安全保证；装备选择参考不能替代正规场馆现场培训。'
      },
      itemPlan: {
        required: ['贴身无勾挂风险的运动服、修剪指甲、遵守场馆安全规则'],
        borrowable: ['初次到馆优先租借馆内入门攀岩鞋、镁粉袋与安全带'],
        reusable: ['普通运动长裤/短裤、毛巾与饮用水'],
        optional: ['常去岩馆后再对比自购入门平底舒适款攀岩鞋（对比鞋底橡胶与闭合方式）']
      },
      wikiTerms: ['climbing-shoe-fit'],
      relatedGearIds: ['climb-shoe-tarantula', 'climb-shoe-finale']
    }
  ],

  wikiTerms: [
    {
      id: 'focal-length',
      title: '焦距 (Focal Length)',
      en: 'OPTICS · PHOTOGRAPHY',
      hobbyIds: ['photography', 'outdoor-photo'],
      summary: '镜头光学中心到传感器的距离（单位 mm）。数值越小拍得越宽，数值越大把远处拉得越近。',
      plainExplain: '对新手来说，不必先背光学公式。可以把“等效全画幅焦距”当成你的取景框：24mm 像一眼看清整个房间和街道；35–50mm 接近人眼自然观察视角，最适合日常扫街与旅行人文；85mm 以上适合把远处山峰或人像背景虚化压缩。',
      practiceImpact: [
        '手机主摄通常约等效 24–26mm，2x 裁切约 48–50mm——这就是为什么你可以直接用手机 1x / 2x 提前体验不同焦段！',
        'APS-C 画幅相机（如尼康 Z30、索尼 A6400）有约 1.5 倍裁切系数：一颗 24mm 镜头装上去实际视角约等于 36mm（经典人文焦段）。',
        '大变焦镜头（如 18-140mm）覆盖广角到中长焦，省去换镜头麻烦，但体积重量增加且暗光光圈较小。'
      ],
      misconceptions: '误区：“焦距越大镜头越高级”。事实：不同焦距决定视角与空间透视感，24mm/35mm 定焦同样可以非常专业且轻便。',
      safetyNote: '使用长焦镜头户外拍摄时，切勿透过取景器直视太阳，以免强光聚焦灼伤视网膜或相机传感器。',
      sources: [
        { name: 'CIPA 镜头规格术语标准', type: '行业标准', date: '2026-02' },
        { name: '尼康 / 索尼官方镜头基础知识库', type: '厂商官方资料', date: '2026-06' }
      ],
      version: 'v1.2',
      updatedAt: '2026-12-10',
      revisions: [
        { ver: 'v1.2', date: '2026-12-10', by: '器材百科编辑', note: '补充 APS-C 1.5x 等效换算与手机 1x/2x 对照说明' },
        { ver: 'v1.1', date: '2026-11-04', by: '安全复核组', note: '新增严禁长焦直视太阳提示' },
        { ver: 'v1.0', date: '2026-10-15', by: '原贡献者已注销', deletedContributor: true, note: '补充 24mm/35mm/50mm 视角对照示例（账号注销后保留知识内容，已移除个人身份与主页链接）' }
      ],
      relatedGearIds: ['cam-z30', 'lens-z-24', 'lens-z-18-140']
    },
    {
      id: 'outdoor-weather-safety',
      title: '户外拍摄失温与雷暴安全边界',
      en: 'SAFETY · OUTDOOR PHOTOGRAPHY',
      hobbyIds: ['outdoor-photo', 'photography'],
      summary: '山野与郊外拍摄常需在日出日落静止等待机位，体感降温远快于正常徒步，必须提前预设撤退底线。',
      plainExplain: '徒步时身体持续产热，一旦停在山脊或水边支脚架等光线，汗湿衣物遇风会在 15 分钟内迅速带走体温。日落前后气温骤降且下山能见度变差，拍照本身绝不能压过安全返程。',
      practiceImpact: [
        '只要停下取景超过 5 分钟，立即穿上防风保暖层，不要等发抖再穿衣。',
        '听到雷声或看到积雨云快速聚集时，立刻收起金属/碳纤维三脚架，远离山脊、孤树与水体。',
        '计算返程时间时预留 30% 冗余，并在手机存好离线轨迹与备用电源。'
      ],
      misconceptions: '误区：“夏天去郊区拍日落不会失温”。事实：海拔每升高 1000 米降温约 6°C，淋雨加大风在夏季山顶同样会引发失温。',
      safetyNote: '遇到气象橙色及以上预警、失温发抖或同伴身体不适时，必须无条件中止拍摄并下撤。',
      sources: [
        { name: '国家体育总局山地户外运动安全风险提示', type: '专业机构规范', date: '2026-05' },
        { name: '中国气象局雷电防御指南', type: '国家气象标准', date: '2026-03' }
      ],
      version: 'v1.0',
      updatedAt: '2026-11-20',
      revisions: [
        { ver: 'v1.0', date: '2026-11-20', by: '户外安全专员', note: '首版发布，由摄影与徒步相关双入口共享维护' }
      ],
      relatedGearIds: ['cam-z30', 'lens-z-18-140']
    },
    {
      id: 'racket-weight',
      title: '羽毛球拍重 (4U/3U) 与平衡点',
      en: 'SPEC · BADMINTON',
      hobbyIds: ['badminton'],
      summary: 'U 数越大拍身越轻（4U 约 80–84g，3U 约 85–89g）；平衡点越高说明重量越靠拍头，杀球更借力但挥速更累。',
      plainExplain: '很多新手只看品牌型号，忽略了同一型号可能有 3U 和 4U 两个版本。对绝大多数刚入门的成年人而言，4U（约 82g）配合适中平衡点（290–298mm）最不容易打完半小时就手腕酸痛。',
      practiceImpact: [
        '空拍重量不包含拍线（约 4g）和手胶（约 6–8g），实际拿在手里的上手重量会比标称重 10g 左右。',
        '力量偏小或双打平抽挡多：优先 4U 均衡或略轻头拍；不要一上来买 3U 重头进攻拍。',
        '注意核对商品版本是“空拍”还是“已穿线”：已穿线版本通常默认 23–24 磅，省心但线材品质参差。'
      ],
      misconceptions: '误区：“拍子越轻越好打”。事实：过轻的 5U/6U 拍缺乏击球借力，新手发力不熟反而容易甩伤手腕。',
      safetyNote: '球拍过重或磅数过高（新手超过 25 磅）会明显增大手腕和小臂震动负担。',
      sources: [
        { name: '威克多 / 尤尼克斯官方规格口径说明', type: '厂商官方资料', date: '2026-07' }
      ],
      version: 'v1.1',
      updatedAt: '2026-12-08',
      revisions: [
        { ver: 'v1.1', date: '2026-12-08', by: '球拍器材编辑', note: '补充空拍与已穿线上手重量差异说明' }
      ],
      relatedGearIds: ['bad-victor-9500', 'bad-yonex-77play']
    },
    {
      id: 'grip-size',
      title: '网球拍握柄尺寸 (G2 / G3)',
      en: 'FIT · TENNIS',
      hobbyIds: ['tennis'],
      summary: '指球拍手柄周长规格。国内常见 2 号柄（4 1/4 英寸，G2）适合多数亚洲成年人，3 号柄（4 3/8 英寸，G3）适合手掌偏大者。',
      plainExplain: '同型号网球拍不同握柄号属于不同规格版本，手感差异非常直接。握紧球拍时，无名指指尖和手掌鱼际之间刚好能塞进一根食指，就是合适的握柄粗细。',
      practiceImpact: [
        '握柄太细：击球瞬间拍面容易转动，手腕会不自觉攥太紧，增加网球肘风险。',
        '握柄太粗：手腕难以灵活发力，且买粗了无法变细；略细半号则可以通过多缠一层手胶微调。',
        '在统一商品库比价时，必须先选定 G2 或 G3 版本再看各店铺报价——不同握柄的库存和价格可能完全不同。'
      ],
      misconceptions: '误区：“同型号网球拍全网搜最低价直接买就行”。事实：很多特价链接只剩偏大或偏小的冷门握柄号。',
      safetyNote: '长期使用明显不合手型的握柄尺寸会加重前臂与肘外侧劳损。',
      sources: [
        { name: 'ITF / 品牌球拍握柄尺寸对照规范', type: '行业标准', date: '2026-04' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-12',
      revisions: [
        { ver: 'v1.0', date: '2026-12-12', by: '球拍品类维护组', note: '首版上线，配合网球拍多握柄比价试点' }
      ],
      relatedGearIds: ['tennis-pd-2025', 'tennis-lite-275']
    },
    {
      id: 'grind-size',
      title: '咖啡研磨度与萃取平衡',
      en: 'BREWING · COFFEE',
      hobbyIds: ['coffee'],
      summary: '咖啡粉颗粒粗细决定水流通过的速度与表面积：手冲常用中细白砂糖颗粒，意式则需要极细面粉状。',
      plainExplain: '同一包咖啡豆，磨太细会水流堵塞、喝起来焦苦发涩（过萃）；磨太粗会水流太快、喝起来酸尖水感（萃取不足）。这也是为什么家庭咖啡预算里，磨豆机的重要性往往高于滤杯。',
      practiceImpact: [
        '如果只是刚开始尝鲜，可以先让靠谱烘焙商按“手冲中细研磨”代磨小包装（200g），1–2 周内喝完即可。',
        '打算长期每天自制时，再投资一把刻度稳定的手摇或电动磨豆机。',
        '比较咖啡豆价格时请同时看净重（200g vs 500g）和单杯耗豆量（常规 15g/杯）。'
      ],
      misconceptions: '误区：“贵的滤杯决定味道”。事实：豆子新鲜度、研磨均匀度与水温对风味的影响远大于滤杯材质。',
      safetyNote: '清理磨豆机刀盘前务必断电（电动款），冲煮时留意热水防烫。',
      sources: [
        { name: 'SCA 咖啡萃取基础教程口径整理', type: '行业通用参考', date: '2026-05' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-01',
      revisions: [
        { ver: 'v1.0', date: '2026-12-01', by: '咖啡内容编辑', note: '首版建立' }
      ],
      relatedGearIds: ['cof-bean-yirga', 'cof-v60', 'cof-kettle']
    },
    {
      id: 'running-pace-hr',
      title: '配速与有氧心率区间',
      en: 'SAFETY · RUNNING',
      hobbyIds: ['running'],
      summary: '配速是每公里耗时（如 7\'00"/km），有氧轻松跑无需盯表，用“能完整说出短句”判断更安全。',
      plainExplain: '新手最容易犯的错是起步跑太快，喘不过气导致 5 分钟就放弃甚至心肺过载。前期把配速放慢到接近快走，让心肺、肌腱和韧带用 4–6 周逐步适应冲击。',
      practiceImpact: [
        '没有运动手表也能控制强度：跑动时尝试说一句 10 个字的话，若断断续续说不完，说明速度太快，立刻降速转走。',
        '单周总跑量增幅一般不宜超过上一周的 10%–15%，并保证每周至少 2–3 天休息日。'
      ],
      misconceptions: '误区：“越累越喘才算锻炼有效”。事实：长期低强度有氧才是建立耐力基础、降低受伤率的核心。',
      safetyNote: '任何心率公式（如 220-年龄）都存在较大个体误差，绝不可当作医疗安全保证；出现胸闷头晕立即停止。',
      sources: [
        { name: '中国田径协会《大众科学健身跑步指南》', type: '专业机构规范', date: '2026-10' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-05',
      revisions: [
        { ver: 'v1.0', date: '2026-12-05', by: '平台合规审核组', note: '按内容范围控制核对权威风险来源发布' }
      ],
      relatedGearIds: ['run-shoe-peg']
    },
    {
      id: 'cycling-frame-fit',
      title: '车架尺码与跨高 (Frame Size & Standover)',
      en: 'GEOMETRY · CYCLING',
      hobbyIds: ['cycling'],
      summary: '不同品牌车架标注的 S/M/L 对应几何不同，选车应结合身高与跨高核对立管与上管长度，避免买大导致腰颈疲劳。',
      plainExplain: '城市通勤与周末绿道新手应先核对官方尺码表中的身高区间与跨高余量（站立跨在车架上管时留出 2–5cm 安全余量）。同时注意胎宽与配件安装孔位（挡泥板、货架、水壶架）的兼容性。',
      practiceImpact: [
        '车架过大时前倾拉伸过度，30 分钟以上易引起肩颈与手腕发麻。',
        '同一品牌平把通勤车与弯把公路车的 M 码上管长度并不相同，须对照具体车型几何表。'
      ],
      misconceptions: '误区：只按“175cm 买 M 码”盲买，忽略不同品牌平把车与弯把车几何差异。',
      safetyNote: '跨高余量不足在紧急停车下马时存在磕碰风险，首次调车建议由车店技师协助检查刹车与坐垫高度。',
      sources: [
        { name: '中国自行车运动协会大众安全骑行资料参考', type: '行业公开资料', date: '2026-12' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-13',
      revisions: [
        { ver: 'v1.0', date: '2026-12-13', by: '骑行品类编辑', note: '原型示例骑行百科条目首版' }
      ],
      relatedGearIds: ['cyc-giant-escape', 'cyc-decathlon-rc100']
    },
    {
      id: 'hiking-pack-volume',
      title: '背包容量与背负自重 (Pack Volume & Weight)',
      en: 'LOAD · HIKING',
      hobbyIds: ['hiking'],
      summary: '一日轻装徒步通常 18–25L 足够，盲目选 40L 以上大包只会增加无谓自重与摇晃负担。',
      plainExplain: '徒步包容量按升（L）计量，一日成熟步道装入 1.5L 水、防风衣、路餐与急救小包约占 15–22L。对比时应同时看空包自重（如 590g vs 1060g）与背板透气结构，结合个人出行时长选择。',
      practiceImpact: [
        '软背板日用包自重更轻且兼容城市通勤，但负重超过 6kg 时肩部承压上升。',
        '镂空网面悬浮背负夏季排汗更优，但空包自重通常比软背板重 400–500g。'
      ],
      misconceptions: '误区：觉得容量越大越“专业”，结果装不满导致重心下坠、背负不贴合。',
      safetyNote: '合理控制一日徒步总背负重量，预留足量饮水、保暖层与应急通信电源，切勿独闯未开发野路。',
      sources: [
        { name: '国家体育总局登山运动管理中心徒步常识参考', type: '权威公开资料', date: '2026-12' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-13',
      revisions: [
        { ver: 'v1.0', date: '2026-12-13', by: '徒步品类编辑', note: '原型示例徒步百科条目首版' }
      ],
      relatedGearIds: ['hike-osprey-daylite', 'hike-decathlon-mh500']
    },
    {
      id: 'climbing-shoe-fit',
      title: '攀岩鞋鞋型与橡胶鞋底 (Last & Rubber · 仅装备常识)',
      en: 'GEAR BASICS · INDOOR CLIMBING',
      hobbyIds: ['climbing'],
      summary: '入门室内攀岩鞋以平底微弯（Neutral）和较厚耐磨橡胶为主，兼顾脚趾贴合与长时间穿着舒适度；不涉及攀爬操作教学。',
      plainExplain: '【P0-01 范围说明】本条目仅介绍装备结构差异与局限：魔术贴闭合穿脱快、系带款包裹调节细；4mm–5mm 橡胶鞋底更耐磨但脚感偏钝，薄底更敏感但磨损快。装备选择不能降低坠落风险，上墙安全须严格遵循场馆教练指导。',
      practiceImpact: [
        '初次到馆优先租借馆内入门鞋体验，确认常去岩馆后再线下试穿对比自购款。',
        '平底微弯鞋型配 4–5mm 耐磨底更适合入门长时间穿着，激进下弯竞技鞋对脚趾压迫强。'
      ],
      misconceptions: '误区：新手一开始就买激进下弯弓型竞技鞋并强行小买两码，导致脚部剧痛难以坚持。',
      safetyNote: '【P0-01 高风险范围边界】本平台不提供任何室内攀岩操作步骤、保护器打结教学或安全保证，一切上墙活动须严格听从正规场馆教练现场指引。',
      sources: [
        { name: '中国登山协会室内攀岩场所安全管理常识', type: '行业公开资料', date: '2026-12' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-13',
      revisions: [
        { ver: 'v1.0', date: '2026-12-13', by: '管理员按 P0-01 合规范围审核', note: '原型示例室内攀岩高风险受控装备常识首版' }
      ],
      relatedGearIds: ['climb-shoe-tarantula', 'climb-shoe-finale']
    }
  ],

  channels: {
    jd: {
      id: 'jd',
      name: '京东',
      status: 'active', // active | rate_limited | captcha_paused | unauthorized
      cadence: '热门/普通每日 1 次 · 冷门每 7 天 1 次',
      authNote: '模拟试点授权 · 仅采集常规价与长期会员价（入库前过滤限时优惠）',
      lastChecked: '2026-12-13 15:40',
      alert: ''
    },
    tmall: {
      id: 'tmall',
      name: '淘宝 / 天猫',
      status: 'active',
      cadence: '热门/普通每日 1 次 · 冷门每 7 天 1 次',
      authNote: '模拟品牌旗舰店授权 · 常规公开价与长期会员价分列，过滤限时秒杀价',
      lastChecked: '2026-12-13 15:20',
      alert: ''
    },
    pdd: {
      id: 'pdd',
      name: '拼多多',
      status: 'unauthorized',
      cadence: '暂停接入',
      authNote: '尚未完成开放平台数据授权核实，前台如实标注缺席',
      lastChecked: '—',
      alert: '未获准自动采集授权，不展示拼多多报价'
    },
    douyin: {
      id: 'douyin',
      name: '抖音电商',
      status: 'active',
      cadence: '合作店铺每日 1 次（仅常规价）',
      authNote: '仅限合作商家常规价导出，直播间限时优惠已在入库前自动过滤',
      lastChecked: '2026-12-13 14:10',
      alert: ''
    }
  },

  photographySampleGuide: {
    title: '摄影装备样本｜2026-12-22（阅读与搭配）',
    notes: [
      { key: '范围', text: '5个品牌各2台机身（共10台）；周边选5支镜头及5件支持器材（稳定器、无线麦克风、闪光灯、存储卡、电池），共20件新增样本。' },
      { key: '价格（严格隔离）', text: '32条记录均为人民币历史观察值（含历史特价、促销、补贴、发布价、过期优惠及历史用户记录）。区间是收录记录的极值，可能跨日期、渠道、地区、补贴条件；单点只代表单次记录；库存、保修、发票及公开比价权未核实，严禁作为实时报价或当前预算依据。' },
      { key: '来源与待核口径', text: '品牌资料为型号级来源，含官网、发布稿及规格页。部分字段依据搜索摘要整理，未逐项实测（标注待核）。价格明细相对时间来自检索索引，非实际核价日期。选购说明为分析。' },
      { key: '机身口径', text: '重量通常含电池及一张卡，不含镜头；尺寸及重量为约值。常规ISO不含扩展，部分模式范围收窄。卡槽 A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽。' },
      { key: '性能条件', text: '连拍为特定设置上限，受对焦、格式、缓存、快门和电量影响。防抖为厂商指定条件，不能直接排名。不同品牌的点、区与可选位置不能按数量排名。' },
      { key: '视频条件', text: '帧率按标称值简写，60p可对应59.94p。所列是代表模式，画幅随防抖及记录设置变化。高码率须核对说明书、卡与固件。' },
      { key: '镜头与搭配重量', text: '按本表原生画幅估算35mm等效视角。最近对焦从成像面计算。下方搭配合计仅含工作机身和镜头，非完整上机负载。' }
    ],
    nativePairings: [
      { bodyId: 'cam-sony-a7m4', body: 'α7 IV · ILCE-7M4', lensId: 'lens-sony-2470gm2', lens: 'FE 24–70mm F2.8 GM II · SEL2470GM2', weightText: '约 1353 g', compatible: true },
      { bodyId: 'cam-sony-a7cm2', body: 'α7C II · ILCE-7CM2', lensId: 'lens-sony-2470gm2', lens: 'FE 24–70mm F2.8 GM II · SEL2470GM2', weightText: '约 1209 g', compatible: true },
      { bodyId: 'cam-canon-r6ii', body: 'EOS R6 Mark II', lensId: 'lens-canon-rf50f18', lens: 'RF50mm F1.8 STM', weightText: '约 830 g', compatible: true },
      { bodyId: 'cam-canon-r8', body: 'EOS R8', lensId: 'lens-canon-rf50f18', lens: 'RF50mm F1.8 STM', weightText: '约 621 g（注意R8与该镜均无光学防抖）', compatible: true },
      { bodyId: 'cam-nikon-z6iii', body: 'Z6III', lensId: 'lens-nikon-z40f2', lens: 'NIKKOR Z 40mm f/2 普通版', weightText: '约 930 g', compatible: true },
      { bodyId: 'cam-nikon-z5ii', body: 'Z5II', lensId: 'lens-nikon-z40f2', lens: 'NIKKOR Z 40mm f/2 普通版', weightText: '约 870 g', compatible: true },
      { bodyId: 'cam-fuji-xt5', body: 'X-T5', lensId: 'lens-fuji-xf35f2', lens: 'XF35mmF2 R WR', weightText: '约 727 g', compatible: true },
      { bodyId: 'cam-fuji-xs20', body: 'X-S20', lensId: 'lens-fuji-xf35f2', lens: 'XF35mmF2 R WR', weightText: '约 661 g', compatible: true },
      { bodyId: 'cam-panasonic-s5m2', body: 'LUMIX DC-S5M2', lensId: 'lens-panasonic-s50', lens: 'LUMIX S 50mm F1.8 · S-S50', weightText: '约 1040 g', compatible: true },
      { bodyId: 'cam-panasonic-g9m2', body: 'LUMIX DC-G9M2', lensId: null, lens: '样本中没有原生 M4/3 镜头，须另配（不能直接装 L 卡口 S-S50）', weightText: '不可直装 L 卡口', compatible: false }
    ]
  },

  categoryScenarios: {
    all: ['全部场景'],
    网球拍: ['休闲打球', '俱乐部比赛', '新手初学'],
    羽毛球拍: ['双打平抽', '单打拉吊', '新手初学'],
    微单机身: ['旅行轻装', '活动拍摄', '视频创作', '日常扫街', '人像追焦', '户外远景'],
    微单镜头: ['旅行轻装', '日常扫街', '人像虚化', '活动拍摄', '户外远景', '视频创作'],
    稳定器: ['视频创作', '旅行轻装'],
    无线麦克风: ['视频创作', '双人访谈'],
    闪光灯: ['活动拍摄', '人像虚化'],
    存储卡: ['活动拍摄', '视频创作'],
    电池: ['旅行轻装', '活动拍摄', '视频创作'],
    咖啡磨豆机: ['手冲中细研磨', '意式极细微调'],
    手冲器具: ['日常单人手冲', '控温进阶'],
    咖啡豆: ['果酸花香手冲', '家庭日常口粮'],
    城市通勤车: ['城市绿道', '日常通勤', '新手初学'],
    徒步背包: ['一日轻装', '郊野步道', '新手初学'],
    室内攀岩鞋: ['初次自购', '舒适平底', '场馆常客']
  },

  categorySchemas: {
    微单机身: [
      { key: '传感器', explain: '决定画幅大小、像素与读出速度（常规ISO不含扩展，部分模式范围收窄）' },
      { key: '镜头卡口', explain: '决定可直接安装的原生镜头系统（不同卡口如 M4/3 与 L 卡口不可直接互装）' },
      { key: '机身重量', explain: '通常含电池及一张卡、不含镜头，为约值；整机负重须加计镜头与配件' },
      { key: '卡槽规格', explain: 'A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽；高码率视频须核卡速' },
      { key: '适配电池', explain: '不同品牌/系列电池不通用，备用电池须按机身对应型号选配' }
    ],
    稳定器: [
      { key: '型号版本', explain: '区分标准版与套装版，核对配件清单' },
      { key: '测试负载', explain: '仅代表重量区间；合格仍须实核镜头长度、伸缩重心、轴臂间隙、控制线与固件' },
      { key: '接口与规格', explain: '决定快装扩展与相机控制线匹配方式' }
    ],
    无线麦克风: [
      { key: '型号版本', explain: '区分一发一收与两发一收含充电盒等版本' },
      { key: '机内存储与内录', explain: '发射器内录 32 位浮点不等于相机模拟输入录音效果' },
      { key: '接口与规格', explain: '核对接收器 3.5mm TRS / USB-C 与机身的接入方式' }
    ],
    闪光灯: [
      { key: '型号版本', explain: '热靴版按相机品牌严格区分（如 S 版仅限索尼热靴）' },
      { key: '功率与变焦范围', explain: '结合回电与高速同步上限判断补光能力，高速同步依机身支持' },
      { key: '接口与规格', explain: '确认热靴 TTL 协议与无线引闪系统兼容' }
    ],
    存储卡: [
      { key: '型号版本', explain: '区分容量与系列版本，标称最高读写速度为厂商测试上限' },
      { key: '持续写入等级', explain: '视频录制应核对 V90 等持续写入等级与机身编码要求，不可顶替强制 CFexpress 模式' },
      { key: '接口与规格', explain: '确认 SD 全尺寸 UHS-II 槽位兼容性' }
    ],
    电池: [
      { key: '型号版本', explain: '区分原厂单颗、双电或副厂版本' },
      { key: '标称容量', explain: '标称电压/mAh/Wh 仅反映电芯规格，不能直接推算拍摄张数' },
      { key: '适用与限制', explain: '严格核对适配机身型号清单' }
    ],
    城市通勤车: [
      { key: '车架材质', explain: '铝合金车架兼顾轻量化与耐锈蚀，适合日常通勤与周末绿道' },
      { key: '轮径与胎宽', explain: '700C×32–38C 兼顾滚阻与滤震，比窄胎更容错' },
      { key: '整车重量', explain: '影响搬运上下楼与爬坡体感，对比时核对是否含脚踏' },
      { key: '刹车类型', explain: '圈刹维护简单、碟刹雨天制动力更稳定，须定期检查刹车块/来令片' }
    ],
    徒步背包: [
      { key: '标称容量', explain: '一日轻装通常 18–25L 足够，容量过大反而增加自重' },
      { key: '空包自重', explain: '直接影响全天肩背负荷，需在轻量化与背负支撑间权衡' },
      { key: '背负结构', explain: '网面悬浮背负更透气，贴合软背板更轻便易收纳' }
    ],
    室内攀岩鞋: [
      { key: '鞋型弯曲度', explain: '平底微弯（Neutral）更适合入门长时间穿着；大下弯竞技鞋对脚趾压迫强' },
      { key: '鞋底橡胶厚度', explain: '4–5mm 耐磨度高，适合新手高频磨脚点；仅说明装备差异，不替代安全规范' },
      { key: '闭合方式', explain: '双魔术贴穿脱便捷，系带款可针对脚背宽窄精细调节' }
    ],
    网球拍: [
      { key: '拍面大小', explain: '拍面越大容错率越高、甜区更大；常规新手选 100 平方英寸更友好' },
      { key: '空拍重量', explain: '穿线前静态重量；穿线与手胶通常会再增加约 16–20g' },
      { key: '平衡点', explain: '决定重量偏向拍头还是拍柄，影响挥拍敏捷度与借力感' },
      { key: '挥重', explain: '描述挥动时改变球拍转动状态的难易；静态重量相同的两支拍挥起来也可能不同（缺失时不以静态重量代填）' }
    ],
    咖啡磨豆机: [
      { key: '刀盘材质', explain: '常见不锈钢与陶瓷；精加工不锈钢刀盘切割更均匀、细粉更少' },
      { key: '刀盘尺寸', explain: '刀盘直径影响研磨效率与发热控制' },
      { key: '调节方式', explain: '决定能否在两次冲煮间做精细刻度微调（有级格数 vs 无级微调）' }
    ],
    微单镜头: [
      { key: '焦距', explain: '决定画面视角宽窄与远景拉近能力，APS-C 需乘约 1.5x 等效系数' },
      { key: '最大光圈', explain: 'f 值越小暗光进光越多、背景虚化越强' },
      { key: '镜头卡口', explain: '决定能直接安装在哪个品牌的机身上' },
      { key: '重量', explain: '直接影响单手握持与整天旅行背包的携带负担' }
    ],
    羽毛球拍: [
      { key: '拍重规格', explain: '4U 约 80–84g 适合大多数新手，3U 偏重更吃发力', impact: '直接影响连续挥拍速度与手腕疲劳度', standard: '空拍未穿线标称', requiredConditions: '称重状态（空拍/穿线）与室温' },
      { key: '中杆软硬', explain: '偏软更易借力打高远球，偏硬需要更集中发力', impact: '决定出球弹性与发力门槛', standard: '各品牌独立标尺（非跨品牌等价）', requiredConditions: '测试标准与加载点位' },
      { key: '质保磅数', explain: '厂商标称上限；新手建议拉 22–24 磅即可', impact: '超出上限拉线会失去质保并增加塌陷断框风险', standard: '厂商质保规范', requiredConditions: '穿线方式与球拍版本' }
    ],
    羽毛球: [
      { key: '毛片材质', explain: '区分鹅毛、鸭毛与人造尼龙毛片', impact: '影响耐打度、飞行稳定性与单场耗材成本', standard: '厂商材质标称', requiredConditions: '含水率/是否熏蒸' },
      { key: '球头', explain: '全软木、双拼软木或复合软木球头', impact: '决定击球扎实感与飞行轨迹一致性', standard: '厂商结构标称', requiredConditions: '室温与湿度' },
      { key: '球速建议', explain: '76/77/78 速对应不同温度与海拔空气密度', impact: '选错球速会导致球飞过底线或打不到后场', standard: '通用球速编号', requiredConditions: '测试室温与海拔' },
      { key: '包装规格', explain: '单筒装球数量（通常 12 只/筒）', impact: '用于核算单只耗材成本，不同装量不混算', standard: '包装计数', requiredConditions: '计价单位' }
    ],
    羽毛球鞋: [
      { key: '鞋底材质', explain: '无痕生胶/防滑橡胶大底，专为木地板与塑胶场设计', impact: '决定急停抓地力与是否被球馆允许入场', standard: '室内球馆无痕规范', requiredConditions: '干燥木地板/PVC 场地' },
      { key: '防侧翻设计', explain: '外侧加宽防扭片与抗扭碳板/TPU 结构', impact: '降低跨步救球时踝关节内翻扭伤风险', standard: '结构配置核验', requiredConditions: '尺码与鞋楦宽度' },
      { key: '单只重量', explain: '常规参考码（如 42 码）单只鞋重', impact: '在启动敏捷度与缓震保护间取舍', standard: '同尺码单只称重', requiredConditions: '参考尺码' }
    ],
    咖啡豆: [
      { key: '烘焙度', explain: '浅烘突出花果酸甜，深烘突出焦糖可可苦韵', impact: '决定风味走向与适用冲煮方式（手冲 vs 意式）', standard: 'Agtron 色值/烘焙商分级', requiredConditions: '烘焙批次与养豆天数' },
      { key: '处理法', explain: '水洗更干净明亮，日晒与蜜处理更甜厚带发酵感', impact: '直接影响口感干净度与香气层次', standard: '产区处理法标注', requiredConditions: '产地与品种' },
      { key: '净重与包装', explain: '常见 200g 尝鲜装与 500g 家庭装', impact: '不同净重严格分开比价，开封后需尽快饮完防氧化', standard: '净含量克重', requiredConditions: '单包净重与排气阀包装' }
    ],
    手冲器具: [
      { key: '滤杯结构与流速', explain: '肋骨导流槽与底部孔径决定下水快慢', impact: '流速快风味更干净，流速慢萃取更醇厚但也更易过萃', standard: '几何结构实测', requiredConditions: '配用滤纸型号与粉量' },
      { key: '材质与保温性', explain: '树脂轻便导热慢、陶瓷保温稳、金属升温快', impact: '影响萃取水温稳定度与清洗耐用度', standard: '厂商材质标称', requiredConditions: '预热条件与室温' },
      { key: '适用容量/规格', explain: '01 号约 1–2 人份，02 号约 2–4 人份；手冲壶看额定容量', impact: '避免小滤杯硬冲大粉量导致溢出与萃取不均', standard: '公称容量', requiredConditions: '粉水比范围' }
    ],
    意式咖啡机: [
      { key: '冲煮头规格', explain: '58mm 商用兼容规格或 51/54mm 家用规格', impact: '决定粉碗、压粉锤、布粉器等配件通用性', standard: '手柄内径毫米', requiredConditions: '粉碗尺寸' },
      { key: '温控与加热方式', explain: 'PID 控温锅炉、子母锅炉或加热块结构', impact: '决定连续出杯水温稳定性与预热等待时间', standard: '实验室出水温度实测', requiredConditions: '室温与连续出杯间隔' },
      { key: '泵压与泄压结构', explain: '标称 9 Bar 萃取压力与三通电磁阀泄压', impact: '影响油脂萃取稳定度与取下手柄防烫安全性', standard: '冲煮头压力实测', requiredConditions: '实测点位（泵端 vs 冲煮头）' }
    ],
    慢跑鞋: [
      { key: '中底类型', explain: '无碳板缓震泡棉 vs 嵌入式尼龙/碳板', impact: '决定缓震容错度与对小腿/足底肌力要求', standard: '厂商中底结构标称', requiredConditions: '跑者体重与配速区间' },
      { key: '前后掌落差', explain: '后跟与前掌中底厚度差（Drop，单位 mm）', impact: '8–10mm 对后跟落地新手更友好，低落差更吃跟腱力量', standard: '同尺码静态栈高差', requiredConditions: '测量尺码（如 US 9 / EU 42.5）' },
      { key: '单只重量', explain: '标准测试码单只鞋重', impact: '影响长距离抬腿负担与缓震材料厚度取舍', standard: '同尺码单只称重', requiredConditions: '参考尺码' }
    ]
  },

  /* 4-Layer Unified Product Catalog:
   * Standard Product -> Variants (versions) -> Store SKUs (original titles) -> Quotes (normal/member/kit/live + timestamps + history)
   */
  products: [
    {
      id: 'tennis-pd-2025',
      hobbyId: 'tennis',
      gearCategory: '网球拍',
      brand: 'Babolat 百保力',
      model: 'Pure Drive 2025',
      name: 'Babolat Pure Drive 2025 网球拍',
      demandLevel: '进阶 / 通用主力',
      upgradeNote: '相比 ¥400 入门铝碳复合拍，全碳素框架减震与甜区回弹显著提升；代价是预算增至 ¥1,480+ 且空拍需另配穿线（约 ¥80–120）。',
      image: 'assets/prod-tennis-pd.svg',
      summary: '统一商品库多握柄试点款：100 拍面、300g 空拍。两家店铺标题写法不同，已归一到同一标准商品，请先选择握柄尺寸（G2/G3）再比价。',
      safetyReminder: '300g 空拍穿线后约 318g，若为首次接触网球且力量偏小，建议先在球馆试打或优先考虑 270–285g 轻量版本，避免手腕负担。',
      wikiTerms: ['grip-size'],
      commonSpecs: {
        拍面大小: '100 平方英寸（厂商官方参数）',
        空拍重量: '300g ± 7g（穿线前静态重量，不含线与手胶）',
        平衡点: '320mm（7 pts 头轻，厂商标称）',
        挥重: '319（穿线后第三方实验室实测，样本 3 支）',
        拍长: '27 英寸标准长',
        线床密度: '16 × 19（偏旋转与借力）',
        材质说明: '高模量碳纤维（仅厂商声明，材质名不直接等同耐用性）',
        刀盘材质: '不适用（非磨豆机品类）'
      },
      scenarios: ['俱乐部比赛', '休闲打球'],
      weightGrams: 300,
      updateTier: '热门商品（每日核验 1 次）',
      evidence: [
        { sourceType: '厂商官方声明', label: '拍面 100 sq.in / 空拍 300g / 16×19 线床', detail: 'Babolat 2025 官网规格书', date: '2026-03' },
        { sourceType: '第三方实测', label: '挥重实测 319（穿线后），硬度 RA 71 偏脆弹', detail: '球拍实验室实测均值（样本 3 支）', date: '2026-06' },
        { sourceType: '玩家反馈（保留分歧）', label: '多数称赞底线借力轻松；部分手臂敏感玩家反馈偏硬震手，建议配柔软多纤维线', detail: '汇总 42 条社区评价', date: '2026-12' }
      ],
      compareTraits: {
        weight: '300g 空拍（穿线约 318g）',
        material: '全碳纤维（厂商声明）',
        durability: '实测拍框抗扭稳定；偏硬震手存分歧',
        compatibility: '需另购网球线；按手型选 G2/G3 握柄',
        fitFor: '每周打球 ≥1 次、希望底线省力借力的成年人',
        valueNote: '预算 ¥1,500 档经典常青款；仅偶尔体验先租拍更划算'
      },
      variants: [
        {
          id: 'g2',
          label: '2号柄 (G2 · 4 1/4 · 空拍)',
          scopeNote: '仅适用于 G2 握柄（适合多数亚洲成年手型）；两家店铺有货',
          variantSpecs: { 握柄尺寸: '2号柄 (4 1/4 英寸 · G2)', 穿线状态: '空拍（不含线）' },
          skus: [
            {
              skuId: 'jd-pd-g2',
              channel: 'jd',
              store: '京东自营运动专营店',
              rawTitle: '【自营】百保力纯驱动 Pure Drive 2025款 300g 2号柄 专业网球拍空拍',
              shipping: '满 ¥99 包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 1480, condition: '无门槛公开可购', observedAt: '2026-12-13 15:35', expired: false },
                { kind: 'member', label: 'PLUS 会员价', price: 1410, condition: '需开通京东 PLUS 会员，不计入无门槛最低价', observedAt: '2026-12-13 15:35', expired: false }
              ]
            },
            {
              skuId: 'tm-pd-g2',
              channel: 'tmall',
              store: 'Babolat 天猫官方旗舰店',
              rawTitle: 'Babolat百保力2025新款PureDrive职业碳素网球拍 4 1/4 300克单拍',
              shipping: '运费未知（以店铺结算页为准）',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 1520, condition: '无门槛公开可购', observedAt: '2026-12-13 15:18', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 1560, tmall: 1580 },
            { date: '11-25', jd: 1499, tmall: 1540 },
            { date: '12-05', jd: 1490, tmall: 1520 },
            { date: '12-13', jd: 1480, tmall: 1520 }
          ]
        },
        {
          id: 'g3',
          label: '3号柄 (G3 · 4 3/8 · 空拍)',
          scopeNote: '仅适用于 G3 大握柄；当前仅天猫官方旗舰店有可核实报价（京东无此规格 SKU）',
          variantSpecs: { 握柄尺寸: '3号柄 (4 3/8 英寸 · G3)', 穿线状态: '空拍（不含线）' },
          skus: [
            {
              skuId: 'tm-pd-g3',
              channel: 'tmall',
              store: 'Babolat 天猫官方旗舰店',
              rawTitle: 'Babolat百保力2025新款PureDrive职业碳素网球拍 4 3/8 大握柄空拍',
              shipping: '运费未知（以店铺结算页为准）',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 1540, condition: '无门槛公开可购', observedAt: '2026-12-13 15:18', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', tmall: 1590 },
            { date: '11-25', tmall: 1560 },
            { date: '12-05', tmall: 1540 },
            { date: '12-13', tmall: 1540 }
          ]
        }
      ]
    },

    {
      id: 'bad-victor-9500',
      hobbyId: 'badminton',
      gearCategory: '羽毛球拍',
      brand: 'VICTOR 威克多',
      model: '挑战者 9500 (CHA-9500)',
      name: '威克多 挑战者 9500 羽毛球拍',
      demandLevel: '入门主力',
      upgradeNote: '相比场馆 ¥60 铁铝拍，全碳素减重约 15–20g，连续打 1 小时手腕明显更轻松；但碰撞双打球拍时碳框比铁拍更怕磕碰。',
      image: 'assets/prod-badminton-a.svg',
      summary: '高口碑全碳素入门平衡拍，4U/G5 好上手。有实时公开报价，但目前缺少第三方长期耐用性实测数据。',
      safetyReminder: '新手建议穿线 22–24 磅即可，切勿盲目拉高磅以免震伤手腕或打框折拍。',
      wikiTerms: ['racket-weight'],
      commonSpecs: {
        拍重规格: '4U（约 80–84g 空拍）',
        握柄规格: 'G5（常规偏细，易缠手胶）',
        中杆软硬: '偏软（对新手发力友好）',
        质保磅数: '≤ 26 磅（厂商标称）',
        材质说明: '全碳纤维（厂商声明）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '4U/G5 全碳素平衡拍，最高质保 26 磅', detail: 'VICTOR 官方产品手册', date: '2026-05' },
        { sourceType: '第三方实测（缺失）', label: '暂无第三方长期耐用性/撞拍疲劳实测数据', detail: '资料缺失：请勿仅凭“全碳纤维”名称推定更耐撞', date: '—' },
        { sourceType: '玩家反馈（保留分歧）', label: '高远球轻松易借力；有玩家反映后场重杀略飘、漆水易磕掉', detail: '汇总 86 条玩家反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '4U (约 82g 空拍) · 平衡点 292mm',
        material: '全碳纤维（厂商声明）',
        durability: '[缺失] 无第三方耐用性实测；玩家反映漆水较薄',
        compatibility: '可选空拍或穿线版；兼容常规 0.66–0.70mm 羽线',
        fitFor: '第一次买自用拍、练基本功与轻松双打的新手',
        valueNote: '¥249 公开可购，新手试错成本低；但长期耐撞证据不足，保留耐用性判断'
      },
      variants: [
        {
          id: '4u-unstrung',
          label: '4U/G5 空拍',
          scopeNote: '不含拍线，需另付 ¥30–50 穿线费（推荐选自己喜欢的线与 23 磅）',
          variantSpecs: { 穿线状态: '空拍', 推荐穿线磅数: '22–24 磅' },
          skus: [
            {
              skuId: 'jd-9500-u',
              channel: 'jd',
              store: '威克多京东自营旗舰店',
              rawTitle: 'VICTOR威克多 挑战者9500 全碳素羽毛球拍 4U G5 进攻防守平衡 空拍',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 249, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            },
            {
              skuId: 'tm-9500-u',
              channel: 'tmall',
              store: 'VICTOR 天猫官方旗舰店',
              rawTitle: '威克多挑战者9500羽毛球拍单支全碳素男女入门4U空拍',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 259, condition: '无门槛公开可购', observedAt: '2026-12-13 15:10', expired: false },
                { kind: 'member', label: '店铺会员价', price: 239, condition: '需加入品牌店铺会员并领券', observedAt: '2026-12-13 15:10', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 259, tmall: 269 },
            { date: '11-28', jd: 249, tmall: 259 },
            { date: '12-13', jd: 249, tmall: 259 }
          ]
        },
        {
          id: '4u-strung',
          label: '4U/G5 已穿线版 (24磅)',
          scopeNote: '拆箱即打，含官方基础线与手胶；无法定制磅数',
          variantSpecs: { 穿线状态: '已穿 24 磅官方基础线', 附加配件: '赠入门手胶 1 条' },
          skus: [
            {
              skuId: 'jd-9500-s',
              channel: 'jd',
              store: '威克多京东自营旗舰店',
              rawTitle: 'VICTOR威克多 挑战者9500 全碳素羽毛球拍 4U G5 已穿线24磅 含手胶',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 289, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 299 },
            { date: '12-13', jd: 289 }
          ]
        }
      ]
    },

    {
      id: 'bad-yonex-77play',
      hobbyId: 'badminton',
      gearCategory: '羽毛球拍',
      brand: 'YONEX 尤尼克斯',
      model: '天斧 77 Play (AX77-PL)',
      name: '尤尼克斯 天斧 77 Play 羽毛球拍',
      demandLevel: '入门偏进攻',
      upgradeNote: '相比挑战者 9500 拍头略沉一点，下压感更明显；但当前仅存 16 天前历史旧价，性价比结论须以最新实价核对。',
      image: 'assets/prod-badminton-b.svg',
      summary: '【场景3对比示范款】有第三方中杆疲劳实测记录，但当前各渠道仅留存 16 天前的过期历史参考价，不参与当前预算判定。',
      safetyReminder: '略带头重感，发力未定型时连续杀球易引起肩部疲劳，注意控制单次时长。',
      wikiTerms: ['racket-weight'],
      commonSpecs: {
        拍重规格: '4U（约 83g 空拍）',
        握柄规格: 'G5',
        中杆软硬: '适中',
        质保磅数: '≤ 28 磅（厂商标称）',
        材质说明: '碳素纤维（厂商声明）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '4U/G5，最高建议拉线 28 磅', detail: 'YONEX 中国官网规格表', date: '2026-06' },
        { sourceType: '第三方实测', label: '中杆弯折 5,000 次回弹衰减 < 2.1%，拍框抗扭优于同价位均值', detail: '羽球器材测评室实测', date: '2026-09' },
        { sourceType: '玩家反馈（保留分歧）', label: '后场下压比纯平衡拍扎实；新手觉得防守平抽略慢半拍', detail: '汇总 51 条玩家反馈', date: '2026-11' }
      ],
      compareTraits: {
        weight: '4U (约 83g 空拍) · 平衡点 298mm（微头重）',
        material: '碳素纤维（厂商声明）',
        durability: '[已实测] 有第三方中杆疲劳实测（回弹衰减 < 2.1%）',
        compatibility: '仅展示空拍版本；兼容常规羽线',
        fitFor: '喜欢后场进攻下压、有一定挥拍基础的新手',
        valueNote: '[历史旧价] 当前仅有 16 天前历史参考价（¥329），暂无实时可购报价，不作性价比胜负结论'
      },
      variants: [
        {
          id: '4u-unstrung',
          label: '4U/G5 空拍',
          scopeNote: '当前仅有过期历史参考价（采集于 16 天前），不参与实时比价与预算判断',
          variantSpecs: { 穿线状态: '空拍' },
          skus: [
            {
              skuId: 'tm-77play-u',
              channel: 'tmall',
              store: 'YONEX 授权专卖店（历史记录）',
              rawTitle: '尤尼克斯天斧77Play羽毛球拍4U G5碳素单拍',
              shipping: '运费未知',
              inStock: false,
              quotes: [
                { kind: 'public', label: '历史参考价（已过期）', price: 329, condition: '采集于 16 天前，当前核验失效，仅作历史参考', observedAt: '2026-11-27 10:15', expired: true }
              ]
            }
          ],
          history: [
            { date: '11-01', tmall: 339 },
            { date: '11-15', tmall: 329 },
            { date: '11-27', tmall: 329 }
          ]
        }
      ]
    },

    {
      id: 'bad-rsl-5',
      hobbyId: 'badminton',
      gearCategory: '羽毛球',
      brand: 'RSL 亚狮龙',
      model: 'No.5 5号球 (77速)',
      name: '亚狮龙 RSL 5号 鸭毛羽毛球 (12只装)',
      demandLevel: '入门常用耗材',
      upgradeNote: '相比 ¥45 低价练习球飞行更稳、不易炸毛，单只约 ¥7.4；双打一场约消耗 2–3 只。',
      image: 'assets/prod-shuttle.svg',
      summary: '国内球馆高频流通训练/双打用球，单筒 12 只装，折合单只约 ¥7.42。',
      safetyReminder: '北方干燥冬季建议打前轻微熏蒸增湿，减少断毛飞溅。',
      wikiTerms: [],
      commonSpecs: {
        毛片材质: '精选鸭毛（厂商声明）',
        球头: '复合软木',
        包装规格: '12 只 / 筒',
        球速建议: '77速（多数常温室内球馆适用）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '12 只/筒，复合软木球头', detail: 'RSL 产品包装信息', date: '2026-08' },
        { sourceType: '玩家反馈（保留分歧）', label: '飞行稳定耐打；不同批次耐打度存在轻微波动', detail: '汇总 120+ 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '单只约 5.0g（77速）',
        material: '鸭毛 + 复合软木',
        durability: '玩家反馈双打平均 1.5 局/只',
        compatibility: '通用羽毛球，按季节室温选 76/77 速',
        fitFor: '日常约球 AA 分摊的主力耗材',
        valueNote: '单筒 ¥89，折合 ¥7.42/只'
      },
      variants: [
        {
          id: 'tube-12',
          label: '77速 · 12只装 (1筒)',
          scopeNote: '单筒装，折合约 ¥7.42/只',
          variantSpecs: { 包装数量: '12 只', 单位参考价: '约 ¥7.42 / 只' },
          skus: [
            {
              skuId: 'jd-rsl5-12',
              channel: 'jd',
              store: '京东体育自营专区',
              rawTitle: '亚狮龙RSL 5号羽毛球 77速 12只装 耐打鸭毛比赛训练球',
              shipping: '满 ¥99 包邮（单买运费 ¥6）',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 89, condition: '无门槛公开可购', observedAt: '2026-12-13 15:25', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 92 },
            { date: '12-01', jd: 89 },
            { date: '12-13', jd: 89 }
          ]
        }
      ]
    },

    {
      id: 'bad-shoe-a670',
      hobbyId: 'badminton',
      gearCategory: '羽毛球鞋',
      brand: 'VICTOR 威克多',
      model: 'A670 室内球鞋',
      name: '威克多 A670 室内防滑羽毛球鞋',
      demandLevel: '入门必备防护',
      upgradeNote: '相比普通慢跑鞋，大底更贴地防侧翻且不留黑印，能显著降低急停救球崴脚风险。',
      image: 'assets/shoe1.jpg',
      summary: '防侧翻生胶大底，入门室内羽球鞋代表款；优先于买高端球拍配置。',
      safetyReminder: '室内羽球鞋仅限室内塑胶/木地板穿着，穿去室外水泥地会迅速磨损防滑纹路。',
      wikiTerms: [],
      commonSpecs: {
        鞋底材质: '无痕防滑橡胶底（VSR）',
        鞋楦: '宽楦 3E（适合多数亚洲脚型）',
        重量: '约 305g（42 码单只）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '无痕橡胶防滑底 + 侧向稳定片', detail: 'VICTOR 2026 鞋履规格', date: '2026-04' },
        { sourceType: '玩家反馈', label: '包裹稳、不磨脚；透气性中规中矩', detail: '汇总 64 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 305g / 只',
        material: '超纤合成革 + 无痕橡胶底',
        durability: '正常室内频率约 1–1.5 年',
        compatibility: '按正常运动鞋尺码选，脚背高可大半码',
        fitFor: '每周打球 ≥1 次，想保护脚踝的新手',
        valueNote: '¥319 属于安全优先投入，比先买昂贵球拍更值得'
      },
      variants: [
        {
          id: 'std-42',
          label: '常规尺码 (36–45 码)',
          scopeNote: '全尺码常规公开价',
          variantSpecs: { 适用场地: '室内塑胶 / 木地板' },
          skus: [
            {
              skuId: 'jd-a670',
              channel: 'jd',
              store: '威克多京东自营旗舰店',
              rawTitle: 'VICTOR威克多 A670 专业羽毛球鞋 防滑防侧翻宽楦室内运动鞋',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 319, condition: '无门槛公开可购', observedAt: '2026-12-13 15:25', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 339 },
            { date: '12-13', jd: 319 }
          ]
        }
      ]
    },

    {
      id: 'cam-z30',
      hobbyId: 'photography',
      gearCategory: '微单机身',
      brand: 'Nikon 尼康',
      model: 'Z30 (APS-C)',
      name: '尼康 Z30 APS-C 微单相机',
      demandLevel: '入门便携机身',
      upgradeNote: '相比手机获得更大传感器进光量与可换镜头景深；代价是额外携带 405g 机身（含电池）且无电子取景器（仅翻转屏）。',
      image: 'assets/photo0.webp',
      summary: '轻巧无军舰头设计，Z 卡口入门热门机身。分别展示单机身公开价、附条件会员价与独立套机版本，避免误算。',
      safetyReminder: '无内置防抖且无取景器，强阳光户外构图需调高屏幕亮度；注意搭配 Z 卡口镜头。',
      wikiTerms: ['focal-length'],
      mount: 'Nikon-Z',
      commonSpecs: {
        传感器: 'APS-C (2090 万像素 · 1.5x 裁切)',
        镜头卡口: '尼康 Z 卡口（仅直接兼容 Z 卡口镜头）',
        机身重量: '约 405g（含电池与存储卡）',
        取景器: '无 EVF（配备 3 英寸侧翻触摸屏）',
        机身防抖: '无（需依赖镜头 VR 防抖或安全快门）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: 'APS-C CMOS，含电池 405g，Z 卡口', detail: '尼康中国官网参数页', date: '2026-01' },
        { sourceType: '第三方实测', label: '高感 ISO 3200 可用；大太阳下纯屏幕取景反光较明显', detail: '影像评测室实测', date: '2026-07' },
        { sourceType: '玩家反馈（保留分歧）', label: '轻便握感好适合旅行；部分习惯目镜取景的用户介意缺少 EVF', detail: '汇总 138 条用户反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '405g（含电池，同级较轻）',
        material: '工程塑料 + 局部金属骨架（厂商声明）',
        durability: '无官方防尘防滴溅密封，雨天需防护罩',
        compatibility: 'Nikon Z 卡口（不可直装索尼 E 卡口镜头）',
        fitFor: '看重轻量随身、习惯看屏构图的旅行/Vlog 新手',
        valueNote: '单机身参考价 ¥3,000；若已有机身，整套升级时无需重复计入新增支出'
      },
      variants: [
        {
          id: 'body-only',
          label: '单机身 (Z卡口 · 不含镜头)',
          scopeNote: '不含镜头，需另配 Z 卡口镜头；普通公开价与会员价严格分列',
          variantSpecs: { 套装内容: '仅单机身（含原装电池与肩带）', 卡口: 'Nikon Z' },
          skus: [
            {
              skuId: 'jd-z30-body',
              channel: 'jd',
              store: '尼康京东自营官方旗舰店',
              rawTitle: '尼康 Nikon Z30 APS-C画幅微单相机 单机身 轻便旅行Vlog相机',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 3000, condition: '无门槛公开可购', observedAt: '2026-12-13 15:40', expired: false },
                { kind: 'member', label: 'PLUS 会员价', price: 2880, condition: '需 PLUS 会员专享券，不计入人人可得最低价', observedAt: '2026-12-13 15:40', expired: false }
              ]
            },
            {
              skuId: 'tm-z30-body',
              channel: 'tmall',
              store: '尼康天猫官方旗舰店',
              rawTitle: 'Nikon/尼康 Z30 半画幅数码微单相机 单机身 Z卡口',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 3099, condition: '无门槛公开可购', observedAt: '2026-12-13 15:20', expired: false }
              ]
            },
            {
              skuId: 'dy-z30-body',
              channel: 'douyin',
              store: '尼康授权合作数码店（抖音）',
              rawTitle: '尼康Z30微单单机身 常规标配版',
              shipping: '包邮',
              inStock: true,
              filteredPromoNote: '已于入库前过滤 1 条直播限时优惠价（¥2,899），V1.0 不采集限时优惠且不进入历史、预算或 AI 建议',
              quotes: [
                { kind: 'public', label: '常规公开价', price: 3050, condition: '无门槛日常公开可购', observedAt: '2026-12-13 14:10', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 3199, tmall: 3250 },
            { date: '11-28', jd: 3050, tmall: 3150 },
            { date: '12-13', jd: 3000, tmall: 3099 }
          ]
        },
        {
          id: 'kit-1650',
          label: '16-50mm 变焦套机 (含镜头)',
          scopeNote: '独立套机版本（已包含 16-50mm VR 镜头），切勿再重复购买同焦段套头',
          variantSpecs: { 套装内容: 'Z30 机身 + Z DX 16-50mm f/3.5-6.3 VR 镜头', 整机重量: '约 540g' },
          skus: [
            {
              skuId: 'jd-z30-kit',
              channel: 'jd',
              store: '尼康京东自营官方旗舰店',
              rawTitle: '尼康 Nikon Z30 16-50mm VR 标准变焦微单套机',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'kit', label: '套机公开价', price: 4199, condition: '含 16-50mm 镜头套装，与单机身分开比价', observedAt: '2026-12-13 15:40', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 4399 },
            { date: '12-13', jd: 4199 }
          ]
        }
      ]
    },

    {
      id: 'cam-a6400',
      hobbyId: 'photography',
      gearCategory: '微单机身',
      brand: 'SONY 索尼',
      model: 'Alpha 6400 (ILCE-6400)',
      name: '索尼 Alpha 6400 APS-C 微单相机',
      demandLevel: '进阶 / 追焦强项',
      upgradeNote: '相比 Z30 多了电子取景器（强光下更好构图）、金属镁合金机身和更丰富 E 卡口副厂镜头；代价是单机身预算高出约 ¥1,999 且无侧翻屏。',
      image: 'assets/photo2.webp',
      summary: '带电子取景器与强悍眼部对焦的经典 E 卡口微单，镜头群选择极广。',
      safetyReminder: '需搭配索尼 E 卡口镜头，不兼容尼康 Z 卡口。',
      wikiTerms: ['focal-length'],
      mount: 'Sony-E',
      commonSpecs: {
        传感器: 'APS-C (2420 万像素 · 1.5x 裁切)',
        镜头卡口: '索尼 E 卡口',
        机身重量: '约 403g（含电池与存储卡）',
        取景器: '有 236 万点 OLED 电子取景器',
        机身防抖: '无'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '镁合金机身、2420万像素、实时眼部对焦', detail: '索尼中国官网', date: '2026-02' },
        { sourceType: '第三方实测', label: '连续追焦命中率领先同级；4K30p 存在轻微果冻效应', detail: '影像评测室实测', date: '2026-05' },
        { sourceType: '玩家反馈', label: '拍照追焦省心、镜头选择多；菜单偏旧、仅支持上翻屏', detail: '汇总 210+ 条评价', date: '2026-12' }
      ],
      compareTraits: {
        weight: '403g（含电池）',
        material: '镁合金机身框架（厂商声明）',
        durability: '玩家反馈机身扎实耐用；基础防尘防潮设计',
        compatibility: 'Sony E 卡口（副厂镜头极丰富，不兼容 Z 卡口）',
        fitFor: '拍人像/宠物需要强追焦、习惯目镜取景的玩家',
        valueNote: '单机身 ¥4,999，贵出 ¥1,999 换来 EVF 与成熟 E 卡口生态'
      },
      variants: [
        {
          id: 'body-only',
          label: '单机身 (E卡口)',
          scopeNote: '不含镜头，需搭配 E 卡口镜头',
          variantSpecs: { 套装内容: '单机身', 卡口: 'Sony E' },
          skus: [
            {
              skuId: 'jd-a6400-body',
              channel: 'jd',
              store: '索尼京东自营官方旗舰店',
              rawTitle: '索尼 SONY Alpha 6400 APS-C画幅微单数码相机 单机身 黑色',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 4999, condition: '无门槛公开可购', observedAt: '2026-12-13 15:40', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 5199 },
            { date: '12-13', jd: 4999 }
          ]
        }
      ]
    },

    {
      id: 'lens-z-24',
      hobbyId: 'photography',
      gearCategory: '微单镜头',
      brand: 'Nikon 尼克尔',
      model: 'Z DX 24mm f/1.7',
      name: '尼克尔 Z DX 24mm f/1.7 定焦镜头',
      demandLevel: '入门人文定焦',
      upgradeNote: '相比套机变焦头，f/1.7 大光圈在室内与夜景进光量提升约 4 倍、仅重 135g；代价是不能变焦，构图需靠走动。',
      image: 'assets/photo4.webp',
      summary: '等效 36mm 经典人文焦段，仅 135g 极轻便，Z30 挂机绝配（官网发行价 ¥2,500 · 官网常规售价 ¥2,000）。',
      safetyReminder: '仅适配尼康 Z 卡口机身，塑料卡口安装时勿蛮力硬拧。',
      wikiTerms: ['focal-length'],
      mount: 'Nikon-Z',
      commonSpecs: {
        焦距: '24mm（APS-C 等效 36mm 人文视角）',
        最大光圈: 'f/1.7（弱光与虚化优势）',
        镜头卡口: '尼康 Z 卡口',
        重量: '约 135g',
        防抖: '无（大光圈可提高快门速度）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '135g，f/1.7 最大光圈，最近对焦 0.18m', detail: '尼康官网', date: '2026-03' },
        { sourceType: '第三方实测', label: '中心锐度全开可用，边缘轻微暗角', detail: '镜头实验室实测', date: '2026-08' },
        { sourceType: '玩家反馈', label: '轻到愿意天天带出门；无变焦拍远景较受限', detail: '汇总 74 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '135g（极轻便携）',
        material: '轻量化工程塑料镜身与卡口',
        durability: '日常轻量使用良好，塑料卡口避免频繁暴力拆装',
        compatibility: '仅限 Nikon Z 卡口',
        fitFor: '日常扫街、探店静物、轻量旅行人文',
        valueNote: '公开参考价 ¥2,000，是 Z30 已有用户的极高性价比第一支定焦'
      },
      variants: [
        {
          id: 'z-mount',
          label: 'Z卡口 · 国行标配',
          scopeNote: '含原装遮光罩，适配尼康 Z30 / Z50 / Zfc',
          variantSpecs: { 卡口: 'Nikon Z', 重量: '135g' },
          hasVariantReview: true,
          skus: [
            {
              skuId: 'jd-z24',
              channel: 'jd',
              store: '尼康京东自营官方旗舰店',
              rawTitle: '尼康 NIKKOR Z DX 24mm f/1.7 半画幅微单定焦镜头 轻便扫街人文',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 2000, condition: '无门槛公开可购', observedAt: '2026-12-13 15:40', expired: false }
              ]
            },
            {
              skuId: 'tm-z24',
              channel: 'tmall',
              store: '尼康天猫官方旗舰店',
              rawTitle: '尼康 Z DX 24mm f/1.7 微单定焦镜头 Z卡口',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 2049, condition: '无门槛公开可购', observedAt: '2026-12-13 15:20', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 2099, tmall: 2099 },
            { date: '12-13', jd: 2000, tmall: 2049 }
          ]
        },
        {
          id: 'z-mount-filter-bundle',
          label: 'Z卡口 · 含原厂UV保护镜套装（暂无独立测评）',
          scopeNote: '本套装版本仅多附一片 46mm 保护镜，暂无针对该保护镜透光/眩光表现的独立实测与玩家体验（不会把单镜版本测评当作本套装结论）',
          variantSpecs: { 卡口: 'Nikon Z', 重量: '135g + UV镜约12g', 套装测评状态: '暂无该版本独立测评' },
          hasVariantReview: false,
          skus: [
            {
              skuId: 'jd-z24-uv',
              channel: 'jd',
              store: '尼康京东自营官方旗舰店',
              rawTitle: '尼康 Z DX 24mm f/1.7 定焦镜头 + 46mm多层镀膜UV镜套装',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'kit', label: '常规套装价', price: 2129, condition: '含 UV 镜套装，与单镜分开比价', observedAt: '2026-12-13 15:40', expired: false }
              ]
            }
          ],
          history: [
            { date: '12-13', jd: 2129 }
          ]
        },
        {
          id: 'z-mount-channel-only',
          label: 'Z卡口 · 渠道限定礼盒版（仅渠道参考价）',
          scopeNote: '渠道限定礼盒版本：暂无官网发行价或官网常规售价，仅有渠道静态样本，不参与列表预算筛选与方案预算估算',
          variantSpecs: { 卡口: 'Nikon Z', 重量: '135g（另附礼盒收纳袋）' },
          officialPricing: {
            launchPrice: null,
            regularPrice: null,
            versionDisputed: false
          },
          hasVariantReview: false,
          skus: [
            {
              skuId: 'jd-z24-gift',
              channel: 'jd',
              store: '尼康授权渠道礼盒专营店',
              rawTitle: '尼康 Z DX 24mm f/1.7 定焦镜头 渠道限定礼盒版',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '渠道静态常规价', price: 2000, condition: '无门槛常规标价（非实时，仅商品页渠道对照）', observedAt: '2026-12-13 15:40', expired: false }
              ]
            }
          ],
          history: []
        }
      ]
    },

    {
      id: 'lens-e-18-135',
      hobbyId: 'photography',
      gearCategory: '微单镜头',
      brand: 'SONY 索尼',
      model: 'E 18-135mm f/3.5-5.6 OSS',
      name: '索尼 E 18-135mm 旅游变焦镜头',
      demandLevel: '进阶一镜走天下',
      upgradeNote: '覆盖广角到中长焦且带光学防抖，减少户外换镜进灰；代价是光圈较小且仅兼容索尼 E 卡口。',
      image: 'assets/photo6.webp',
      summary: '索尼 E 卡口高口碑旅游变焦头（325g）。若误搭入尼康 Z30 方案，将触发卡口不兼容提示！',
      safetyReminder: '仅适配索尼 E 卡口机身，不能直接安装到尼康 Z 卡口相机上。',
      wikiTerms: ['focal-length'],
      mount: 'Sony-E',
      commonSpecs: {
        焦距: '18–135mm（等效 27–202.5mm）',
        最大光圈: 'f/3.5–5.6',
        镜头卡口: '索尼 E 卡口',
        重量: '约 325g',
        防抖: '内置 OSS 光学防抖'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '7.5 倍光学变焦，OSS 防抖，325g', detail: '索尼官网', date: '2026-02' },
        { sourceType: '第三方实测', label: '广角至中焦解析力均衡，135mm 端边缘稍软', detail: '影像评测室实测', date: '2026-06' }
      ],
      compareTraits: {
        weight: '325g（旅游变焦中偏轻）',
        material: '金属卡口 + 工程塑料镜筒',
        durability: '变焦筒外伸设计，沙尘环境注意防进灰',
        compatibility: '仅限 Sony E 卡口（与尼康 Z30 不兼容！）',
        fitFor: '索尼 APS-C 用户一镜走天下户外旅行',
        valueNote: '¥3,199 省去多支镜头携带负担，但夜景虚化不如定焦'
      },
      variants: [
        {
          id: 'e-mount',
          label: 'E卡口 · 国行单镜',
          scopeNote: '适配索尼 A6400 / A6700 / ZV-E10',
          variantSpecs: { 卡口: 'Sony E', 重量: '325g' },
          skus: [
            {
              skuId: 'jd-e18135',
              channel: 'jd',
              store: '索尼京东自营官方旗舰店',
              rawTitle: '索尼 SONY E 18-135mm F3.5-5.6 OSS APS-C画幅微单旅游变焦镜头',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 3199, condition: '无门槛公开可购', observedAt: '2026-12-13 15:40', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 3399 },
            { date: '12-13', jd: 3199 }
          ]
        }
      ]
    },

    {
      id: 'lens-z-18-140',
      hobbyId: 'photography',
      gearCategory: '微单镜头',
      brand: 'Nikon 尼克尔',
      model: 'Z DX 18-140mm f/3.5-6.3 VR',
      name: '尼克尔 Z DX 18-140mm 旅游变焦镜头',
      demandLevel: '进阶户外变焦',
      upgradeNote: 'Z 卡口一镜走天下方案，适合户外风光与远景；当前暂无可核实实时报价（模拟缺价/下架核验中）。',
      image: 'assets/photo8.webp',
      summary: '【缺价示范款】适配尼康 Z 卡口的旅游大变焦，但当前各授权渠道均缺货或报价过期，选入方案后将标注待补价。',
      safetyReminder: '户外拍摄时注意长焦端防风防抖，勿直视太阳。',
      wikiTerms: ['focal-length', 'outdoor-weather-safety'],
      mount: 'Nikon-Z',
      commonSpecs: {
        焦距: '18–140mm（等效 27–210mm）',
        最大光圈: 'f/3.5–6.3',
        镜头卡口: '尼康 Z 卡口',
        重量: '约 315g',
        防抖: '内置 VR 光学防抖（最高 5 档）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '315g，VR 5 档防抖，防尘防滴溅设计', detail: '尼康官网', date: '2026-04' },
        { sourceType: '玩家反馈', label: '户外徒步不换镜头省心；暗光室内偏吃力', detail: '汇总 39 条反馈', date: '2026-11' }
      ],
      compareTraits: {
        weight: '315g',
        material: '轻量化镜筒 + 密封圈设计',
        durability: '带基础防尘防滴溅设计',
        compatibility: '兼容 Nikon Z 卡口',
        fitFor: '不想换镜头的尼康户外旅行用户',
        valueNote: '[缺价] 当前暂无有效实时报价，方案中不计入预算达标结论'
      },
      variants: [
        {
          id: 'z-mount',
          label: 'Z卡口 · 国行单镜',
          scopeNote: '当前各授权渠道无有效可购报价（仅有过期历史参考记录）',
          variantSpecs: { 卡口: 'Nikon Z', 重量: '315g' },
          skus: [
            {
              skuId: 'jd-z18140',
              channel: 'jd',
              store: '尼康京东自营官方旗舰店',
              rawTitle: '尼康 NIKKOR Z DX 18-140mm f/3.5-6.3 VR 旅游变焦镜头',
              shipping: '—',
              inStock: false,
              quotes: [
                { kind: 'public', label: '历史参考价（已过期/缺货）', price: 3799, condition: '采集于 21 天前，当前缺货失效，不参与预算统计', observedAt: '2026-11-22 09:00', expired: true }
              ]
            }
          ],
          history: [
            { date: '11-01', jd: 3899 },
            { date: '11-22', jd: 3799 }
          ]
        }
      ]
    },

    {
      id: 'lens-weight-300',
      hobbyId: 'photography',
      gearCategory: '微单镜头',
      brand: '示范轻量化镜头 A',
      model: 'Lite-300g (资料待补)',
      name: '示范镜头 A · 轻量化版 (仅含重量 300g)',
      demandLevel: '徒步减负参考（资料不全）',
      upgradeNote: '当前仅核实到称量重量为 300g（比 600g 款轻一半），适合徒步长途减负参考；但焦距、光圈与卡口资料缺失，无法判断能否胜任远摄/拍鸟。不生成总分、星级或适配百分比。',
      image: 'assets/photo5.webp',
      summary: '【场景14示范款】仅录得同条件下称量重量 300g，焦距/光圈/防抖资料缺失。用于验证“参数→携带影响→明示无法得出的结论，无评分无百分比”。',
      safetyReminder: '信息不全前请勿下单，需先核实镜头卡口与焦距范围。',
      wikiTerms: ['focal-length'],
      mount: '未知卡口',
      commonSpecs: {
        实测重量: '300g（相同称量条件：不含遮光罩与前后盖 · 实验室实测）',
        焦距范围: '缺失（待补充）',
        最大光圈: '缺失（待补充）',
        光学防抖: '缺失（待补充）',
        卡口兼容: '缺失（待核实）'
      },
      evidence: [
        { sourceType: '第三方实测', label: '裸镜重量 300g（不含前后盖及遮光罩，电子秤实测）', detail: '器材称量核验记录', date: '2026-12' },
        { sourceType: '缺失资料声明', label: '缺少焦距、光圈、防抖与对焦马达资料，无法判断远摄/拍鸟适用性', detail: '证据不足，不生成评分、星级或适配百分比', date: '—' }
      ],
      compareTraits: {
        weight: '300g（同条件称量，比 600g 款轻 300g，徒步背包负担更轻）',
        material: '缺失（未提供材料与结构说明）',
        durability: '缺失（暂无耐用性实测或长期玩家记录）',
        compatibility: '[待核实] 卡口信息缺失，加入方案前必须人工核实',
        fitFor: '适合注重徒步背包减重者优先了解；但因缺少焦距等资料，无法判断是否适合拍鸟/远摄',
        valueNote: '无实时报价且光学参数不全，仅作携带重量取舍参考，不作评分或推荐胜负'
      },
      variants: [
        {
          id: 'std-300',
          label: '标准样镜 (仅称重记录)',
          scopeNote: '仅核实重量 300g，其余参数与报价待补',
          variantSpecs: { 称量条件: '裸镜不含前后盖与遮光罩' },
          skus: [],
          history: []
        }
      ]
    },

    {
      id: 'lens-weight-600',
      hobbyId: 'photography',
      gearCategory: '微单镜头',
      brand: '示范镜头 B',
      model: 'Heavy-600g (资料待补)',
      name: '示范镜头 B · 较重版 (仅含重量 600g)',
      demandLevel: '重量对照样本（资料不全）',
      upgradeNote: '当前仅核实到同条件下称量重量为 600g（比 300g 款多背 300g），徒步长时间持握与背包负担明显更重；因缺少焦距/光圈等资料，不能仅凭更重就推定其画质更好或更适合拍鸟。',
      image: 'assets/photo7.webp',
      summary: '【场景14示范款】仅录得同条件下称量重量 600g，焦距/光圈/防抖资料缺失。用于与 300g 镜头对比携带影响并明确指出缺哪些远摄证据。',
      safetyReminder: '信息不全前请勿下单，需先核实镜头卡口与焦距范围。',
      wikiTerms: ['focal-length'],
      mount: '未知卡口',
      commonSpecs: {
        实测重量: '600g（相同称量条件：不含遮光罩与前后盖 · 实验室实测）',
        焦距范围: '缺失（待补充）',
        最大光圈: '缺失（待补充）',
        光学防抖: '缺失（待补充）',
        卡口兼容: '缺失（待核实）'
      },
      evidence: [
        { sourceType: '第三方实测', label: '裸镜重量 600g（不含前后盖及遮光罩，电子秤实测）', detail: '器材称量核验记录', date: '2026-12' },
        { sourceType: '缺失资料声明', label: '缺少焦距、光圈、防抖与对焦马达资料，无法判断远摄/拍鸟适用性', detail: '证据不足，不生成评分、星级或适配百分比', date: '—' }
      ],
      compareTraits: {
        weight: '600g（同条件称量，比 300g 款多 300g，徒步携带与颈肩负担明显增加）',
        material: '缺失（未提供材料与结构说明）',
        durability: '缺失（暂无耐用性实测或长期玩家记录）',
        compatibility: '[待核实] 卡口信息缺失，加入方案前必须人工核实',
        fitFor: '无法仅凭 600g 重量判断适用场景或是否更适合拍鸟，需补充焦距/画质/防抖后判断',
        valueNote: '无实时报价且光学参数不全，禁止因重量更重而推定规格更高，不给评分或百分比'
      },
      variants: [
        {
          id: 'std-600',
          label: '标准样镜 (仅称重记录)',
          scopeNote: '仅核实重量 600g，其余参数与报价待补',
          variantSpecs: { 称量条件: '裸镜不含前后盖与遮光罩' },
          skus: [],
          history: []
        }
      ]
    },

    {
      id: 'cof-bean-yirga',
      hobbyId: 'coffee',
      gearCategory: '咖啡豆',
      brand: '明谦 / 示范精品烘焙',
      model: '埃塞俄比亚 耶加雪菲 水洗浅烘',
      name: '埃塞俄比亚 耶加雪菲 水洗浅烘咖啡豆',
      demandLevel: '入门果酸花香代表',
      upgradeNote: '500g 家庭装比 200g 尝鲜装每百克便宜约 ¥5.4，但单次支出更高且需在 30 天内喝完以免风味流失。',
      image: 'assets/coffee0.jpg',
      summary: '不同包装净重分开建档，同时展示单包实付与折合每 100g / 每杯（15g）耗材参考价。',
      safetyReminder: '风味描述（茉莉花、柑橘）属主观感官体验，不同水温与水质表现差异较大。',
      wikiTerms: ['grind-size'],
      commonSpecs: {
        产区与处理: '埃塞俄比亚 耶加雪菲 · 水洗处理',
        烘焙程度: '浅中烘（适合手冲与冰美式）',
        主观风味参考: '白花、柑橘、红茶尾韵（主观描述，因冲煮条件而异）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '单一产区阿拉比卡豆，新鲜烘焙 7 日内发货', detail: '旗舰店商品说明', date: '2026-12' },
        { sourceType: '玩家反馈（保留分歧）', label: '花香清爽适合入门手冲；习惯深烘焦香的用户可能觉得偏酸', detail: '汇总 95 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '200g（约 13 杯） / 500g（约 33 杯）',
        material: '100% 阿拉比卡单品豆',
        durability: '建议烘焙后 45 天内饮用完',
        compatibility: '全豆需配磨豆机，下单可备注代磨手冲粉',
        fitFor: '想体验清爽果酸与花香的手冲入门者',
        valueNote: '200g 装 ¥58（¥4.35/杯）；500g 装 ¥118（¥3.54/杯，先小包试味再屯大包）'
      },
      variants: [
        {
          id: '200g',
          label: '200g 尝鲜装 (约 13 杯)',
          scopeNote: '单包实付 ¥58 · 单位价 ¥29.0 / 100g · 约 ¥4.35 / 杯（按 15g/杯计）',
          variantSpecs: { 净重: '200g', 折合单位价: '¥29.0 / 100g', 单杯豆耗成本: '约 ¥4.35 / 杯' },
          skus: [
            {
              skuId: 'tm-yirga-200',
              channel: 'tmall',
              store: '精品咖啡天猫旗舰店',
              rawTitle: '耶加雪菲水洗浅烘单品手冲咖啡豆 200g 新鲜烘焙可代磨',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 58, condition: '无门槛公开可购', observedAt: '2026-12-13 15:15', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', tmall: 62 },
            { date: '12-13', tmall: 58 }
          ]
        },
        {
          id: '500g',
          label: '500g 家庭装 (约 33 杯)',
          scopeNote: '单包实付 ¥118 · 单位价 ¥23.6 / 100g · 约 ¥3.54 / 杯（注意开封保鲜期）',
          variantSpecs: { 净重: '500g', 折合单位价: '¥23.6 / 100g', 单杯豆耗成本: '约 ¥3.54 / 杯' },
          skus: [
            {
              skuId: 'tm-yirga-500',
              channel: 'tmall',
              store: '精品咖啡天猫旗舰店',
              rawTitle: '耶加雪菲水洗浅烘单品手冲咖啡豆 500g 家庭大包装',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 118, condition: '无门槛公开可购', observedAt: '2026-12-13 15:15', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', tmall: 128 },
            { date: '12-13', tmall: 118 }
          ]
        }
      ]
    },

    {
      id: 'cof-v60',
      hobbyId: 'coffee',
      gearCategory: '手冲器具',
      brand: 'HARIO',
      model: 'V60 01 树脂滤杯套装',
      name: 'HARIO V60 01 树脂滤杯（含 40 张滤纸）',
      demandLevel: '入门高性价比',
      upgradeNote: '相比陶瓷滤杯更轻不易碎且预热快、价格仅约一半；塑料件长期使用可能有轻微染色。',
      image: 'assets/coffee2.jpg',
      summary: '百元内搭建手冲台的核心单品，搭配家里现有耐热马克杯就能冲出干净手冲。',
      safetyReminder: '使用 90–94°C 热水，确认底座稳固架在杯口再注水防倾倒烫伤。',
      wikiTerms: ['grind-size'],
      commonSpecs: {
        规格: '01 号（适合 1–2 人份，12–18g 粉）',
        材质: '食品级 AS 树脂（耐热 100°C）',
        配件: '含原装 01 滤纸 40 张与量豆勺'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '日本原产食品级树脂，螺旋肋骨结构', detail: 'HARIO 官方说明', date: '2026-03' },
        { sourceType: '玩家反馈', label: '保温比陶瓷好且摔不坏，入门闭眼选', detail: '汇总 160+ 条评价', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 85g',
        material: 'AS 食品级树脂',
        durability: '耐摔耐用；避免用硬刷刮花内壁',
        compatibility: '适配 01 锥形滤纸（耗材约 ¥0.25/张）',
        fitFor: '第一次尝试家庭手冲的 1–2 人场景',
        valueNote: '¥59 即可开始手冲，滤纸每杯成本仅约 ¥0.25'
      },
      variants: [
        {
          id: 'v60-01',
          label: '01号 1–2人份 (透明树脂)',
          scopeNote: '含 40 张滤纸',
          variantSpecs: { 容量: '1–2 人份' },
          skus: [
            {
              skuId: 'jd-v60-01',
              channel: 'jd',
              store: 'HARIO 京东自营旗舰店',
              rawTitle: 'HARIO日本进口V60树脂手冲咖啡滤杯01号透明 含滤纸',
              shipping: '满 ¥99 包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 59, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 65 },
            { date: '12-13', jd: 59 }
          ]
        }
      ]
    },

    {
      id: 'cof-kettle',
      hobbyId: 'coffee',
      gearCategory: '手冲器具',
      brand: 'TIMEMORE 泰摩',
      model: '鱼 Smart 温控手冲壶 600ml',
      name: '泰摩 鱼 Smart 温控手冲壶 600ml',
      demandLevel: '进阶控水控温',
      upgradeNote: '相比普通电水壶增加了精准 1°C 控温和细口垂直水流，冲煮复现度大幅提高；代价是增加 ¥369 一次性投入。',
      image: 'assets/coffee5.jpg',
      summary: '90°C 精准控温与垂直细水流，适合决定长期在家手冲后升级。',
      safetyReminder: '勿干烧，注水时保持手腕稳定防热水溅出。',
      wikiTerms: ['grind-size'],
      commonSpecs: {
        容量: '600ml（1–2 人份黄金容量）',
        控温: '40–100°C 精准恒温',
        功率: '1000W'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '304 不锈钢壶身，1°C 控温', detail: '泰摩官网', date: '2026-05' },
        { sourceType: '玩家反馈', label: '水流垂直好控制；触摸滑动条偶尔误触', detail: '汇总 88 条评价', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 1.1kg（含底座）',
        material: '304 不锈钢 + 特氟龙涂层',
        durability: '正常家用 2–3 年以上',
        compatibility: '国标 220V 插座',
        fitFor: '每周手冲 ≥3 次、想稳定风味的新手进阶',
        valueNote: '¥369 非首次体验必需品，确认喜欢手冲后再添置'
      },
      variants: [
        {
          id: '600ml-black',
          label: '600ml 曜石黑',
          scopeNote: '标准 220V 国标版',
          variantSpecs: { 容量: '600ml' },
          skus: [
            {
              skuId: 'jd-fish-600',
              channel: 'jd',
              store: '泰摩京东自营旗舰店',
              rawTitle: '泰摩TIMEMORE 鱼Smart温控手冲咖啡壶 600ml 细口电热水壶',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 369, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 399 },
            { date: '12-13', jd: 369 }
          ]
        }
      ]
    },

    {
      id: 'cof-espresso',
      hobbyId: 'coffee',
      gearCategory: '意式咖啡机',
      brand: 'PETRUS 柏翠',
      model: 'PE3899 家用泵压意式机',
      name: '柏翠 PE3899 PID 家用泵压意式咖啡机',
      demandLevel: '进阶奶咖 / 意式',
      upgradeNote: '相比百元手冲可萃取浓缩油脂并打发奶泡制作拿铁；代价是设备投入 ¥1,699+、另需意式级磨豆机且清洁台面负担更重。',
      image: 'assets/prod-espresso.svg',
      summary: '家用入门半自动意式机，适合明确偏爱拿铁/澳白且愿意花时间清洁维护的家庭用户。',
      safetyReminder: '高压蒸汽棒防烫伤；每次萃取结束先泄压再取下手柄，定期除垢。',
      wikiTerms: ['grind-size'],
      commonSpecs: {
        泵压系统: '9–15 Bar 稳压萃取 + PID 控温',
        手柄规格: '58mm 商用口径',
        水箱容量: '2.0L 可拆卸'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '58mm 手柄、PID 控温、带压力表', detail: '柏翠官网', date: '2026-06' },
        { sourceType: '玩家反馈（保留分歧）', label: '奶泡够用性价比高；单锅炉连续做多杯需等切换温度', detail: '汇总 63 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 7.2kg（占台面空间）',
        material: '不锈钢外壳 + 加热块',
        durability: '需按月除垢维护，否则水垢影响寿命',
        compatibility: '另需能磨极细粉的意式磨豆机（本机不含磨豆）',
        fitFor: '每天喝拿铁/美式、希望在家做奶咖的进阶用户',
        valueNote: '¥1,699 设备投入高，每杯含奶成本约 ¥5.5–7.0，请对照手冲方案做取舍'
      },
      variants: [
        {
          id: 'std-58mm',
          label: '标配版 (58mm单机)',
          scopeNote: '不含意式磨豆机，若无磨豆机方案会提示缺项',
          variantSpecs: { 口径: '58mm', 研磨功能: '无（需另配意式磨豆机）' },
          skus: [
            {
              skuId: 'jd-pe3899',
              channel: 'jd',
              store: '柏翠京东自营旗舰店',
              rawTitle: '柏翠PETRUS PE3899 家用半自动意式浓缩咖啡机 58mm PID控温',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 1699, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 1799 },
            { date: '12-13', jd: 1699 }
          ]
        }
      ]
    },

    {
      id: 'tennis-lite-275',
      hobbyId: 'tennis',
      gearCategory: '网球拍',
      brand: 'Babolat 百保力',
      model: 'Boost Drive 275g (入门轻量款)',
      name: 'Babolat Boost Drive 轻量入门网球拍 (275g)',
      demandLevel: '休闲 / 新手轻量',
      upgradeNote: '空拍 275g 比 Pure Drive 300g 轻 25g，更适合周末和朋友休闲挥拍、减少初期手腕负担；代价是面对高球速重球时拍面稳定性略逊于 300g 进阶拍。',
      image: 'assets/prod-tennis-pd.svg',
      summary: '【场景16 & 18示范款】休闲轻量网球拍（¥899，空拍 275g）。新增「挥重」属性当前为「暂无数据」，绝不用静态重量 275g 代填！',
      safetyReminder: '虽偏轻便，仍需配合 2 号柄等合适握柄尺寸，切勿猛甩手腕发力。',
      wikiTerms: ['grip-size'],
      scenarios: ['休闲打球', '新手初学'],
      weightGrams: 275,
      updateTier: '冷门/长尾商品（每 7 天核验 1 次）',
      commonSpecs: {
        拍面大小: '105 平方英寸（更大甜区，容错率高）',
        空拍重量: '275g（穿线前静态重量 · 厂商官方声明）',
        平衡点: '330mm（偏平衡略带借力）',
        挥重: '暂无数据（新增属性待第三方实测补录，不可用 275g 静态重量代填）',
        拍长: '27 英寸标准长',
        材质说明: '全碳素纤维（厂商声明）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '105 拍面、空拍 275g、全碳素框架', detail: 'Babolat 官方入门系列规格', date: '2026-04' },
        { sourceType: '第三方实测（缺失）', label: '挥重字段当前为「暂无数据」，待可靠实测补录', detail: '不以零值或静态重量替代', date: '—' },
        { sourceType: '玩家反馈', label: '周末和朋友拉球很省力；进阶打比赛后可能觉得略轻飘', detail: '汇总 31 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '275g 空拍（轻于 300g 主力拍，休闲挥拍更轻松）',
        material: '全碳素（厂商声明）',
        durability: '常规休闲使用稳定；暂无第三方挥重实测',
        compatibility: '出厂已穿基础线，适配常见 2 号柄',
        fitFor: '预算 ¥1,000 内、周末与朋友休闲打球、偏好轻便的新手',
        valueNote: '¥899 公开常规价，适合休闲入门；不提供评分或匹配百分比'
      },
      variants: [
        {
          id: 'g2-strung',
          label: '2号柄 (G2 · 4 1/4 · 已穿线)',
          scopeNote: '冷门长尾规格，每 7 天核验 1 次常规价',
          variantSpecs: { 握柄尺寸: '2号柄 (4 1/4 · G2)', 穿线状态: '出厂已穿基础线' },
          skus: [
            {
              skuId: 'jd-boost-g2',
              channel: 'jd',
              store: '京东自营运动专营店',
              rawTitle: '百保力 Babolat Boost Drive 轻量275g全碳素网球拍 2号柄已穿线',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '常规公开价', price: 899, condition: '无门槛日常公开可购', observedAt: '2026-12-10 09:00', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-19', jd: 929 },
            { date: '12-03', jd: 899 },
            { date: '12-10', jd: 899 }
          ]
        }
      ]
    },

    {
      id: 'cof-grinder-c3',
      hobbyId: 'coffee',
      gearCategory: '咖啡磨豆机',
      brand: 'TIMEMORE 泰摩',
      model: '栗子 C3 (S2C 钢芯)',
      name: '泰摩 栗子 C3 S2C 手摇咖啡磨豆机',
      demandLevel: '入门手冲主力磨豆机',
      upgradeNote: '相比买代磨粉，现磨能显著保留花香与甜感；相比 ¥99 陶瓷磨芯，CNC 不锈钢刀盘研磨更均匀、细粉更少，代价是预算增加约 ¥230 且无法做意式极细微调。',
      image: 'assets/coffee3.jpg',
      summary: '【场景16品类属性切换示范】磨豆机专属属性：刀盘材质、刀盘尺寸、研磨调节方式（有级格数，不适用球拍挥重等字段）。',
      safetyReminder: '严禁水洗钢制刀盘防生锈，用附带毛刷干清即可；勿空磨损伤刀刃。',
      wikiTerms: ['grind-size'],
      scenarios: ['手冲中细研磨'],
      updateTier: '热门商品（每日核验 1 次）',
      commonSpecs: {
        刀盘材质: '420 精加工不锈钢 S2C660 锥刀（厂商声明）',
        刀盘尺寸: '38mm 锥形刀盘',
        调节方式: '有级点位调节（每圈 12 格；相邻刻度间不可连续微调，手冲够用但意式微调受限）',
        单次容量: '约 25g 豆仓',
        挥重: '不适用（非球拍品类）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '38mm S2C660 不锈钢锥刀，每圈 12 格点位调节', detail: '泰摩官网规格表', date: '2026-05' },
        { sourceType: '第三方实测', label: '手冲 15g 浅烘豆耗时约 35 秒，筛分细粉率低于入门陶瓷磨', detail: '咖啡器具评测实测', date: '2026-08' },
        { sourceType: '玩家反馈', label: '手冲性价比高、省力；想做意式浓缩时格数跨度偏大不易微调', detail: '汇总 140+ 条反馈', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 473g（铝合金机身）',
        material: '铝合金机身 + 38mm 不锈钢 S2C 锥刀',
        durability: '日常家用干刷保养可使用多年',
        compatibility: '适合 V60/手冲/法压；不建议作为意式主力磨',
        fitFor: '想告别代磨粉、每天在家手冲 1–2 杯的新手',
        valueNote: '¥329 常规公开价，对风味提升远大于换贵滤杯'
      },
      variants: [
        {
          id: 'c3-black',
          label: '曜石黑 · 标准版 (12格/圈)',
          scopeNote: '常规公开价每日核验',
          variantSpecs: { 调节精度: '12 格/圈（相邻刻度间无中间半格）' },
          skus: [
            {
              skuId: 'jd-c3-blk',
              channel: 'jd',
              store: '泰摩京东自营旗舰店',
              rawTitle: '泰摩TIMEMORE 栗子C3手摇咖啡磨豆机 S2C不锈钢磨芯 家用手冲',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '常规公开价', price: 329, condition: '无门槛日常公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 349 },
            { date: '12-13', jd: 329 }
          ]
        }
      ]
    },

    {
      id: 'run-shoe-peg',
      hobbyId: 'running',
      gearCategory: '慢跑鞋',
      brand: '示范日常缓震跑鞋',
      model: 'Daily Cushion 41',
      name: '日常缓震慢跑训练鞋 (无碳板稳定款)',
      demandLevel: '入门日常训练',
      upgradeNote: '相比老旧板鞋提供更稳的足跟缓震与抓地；提醒：新手无需多花钱买全掌碳板竞速鞋，反而易伤小腿与足底筋膜。',
      image: 'assets/prod-running-shoe.svg',
      summary: '专为 5–10km 慢速有氧设计的无碳板缓震鞋，优先保护膝踝而非追求竞速。',
      safetyReminder: '跑鞋无法替代渐进跑量与力量训练，勿因换鞋就突然拉长距离。',
      wikiTerms: ['running-pace-hr'],
      commonSpecs: {
        中底类型: '无碳板高弹泡棉缓震',
        单只重量: '约 265g（42 码）',
        前后掌落差: '8mm（适合多数后跟落地新手）'
      },
      evidence: [
        { sourceType: '厂商官方声明', label: '8mm 落差，耐磨橡胶外底', detail: '品牌官网', date: '2026-07' },
        { sourceType: '玩家反馈', label: '慢跑稳当不挑配速；大体重超过 85kg 建议选更厚缓震支撑款', detail: '汇总 70 条评价', date: '2026-12' }
      ],
      compareTraits: {
        weight: '约 265g / 只',
        material: '工程网布 + 缓震泡棉',
        durability: '常规寿命约 500–700 公里',
        compatibility: '建议下午试穿并比日常皮鞋大 0.5 码',
        fitFor: '连续打卡 1 个月后打算固定慢跑的新手',
        valueNote: '¥499 定位稳健，已有一双合脚运动鞋时可先沿用'
      },
      variants: [
        {
          id: 'std',
          label: '常规宽度 (36–45 码)',
          scopeNote: '日常公开价',
          variantSpecs: { 鞋楦: '标准宽度' },
          skus: [
            {
              skuId: 'jd-run-41',
              channel: 'jd',
              store: '运动官方京东自营店',
              rawTitle: '日常缓震慢跑鞋 男女轻便有氧训练跑步鞋 无碳板稳定款',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 499, condition: '无门槛公开可购', observedAt: '2026-12-13 15:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 549 },
            { date: '12-13', jd: 499 }
          ]
        }
      ]
    },
    {
      id: 'cyc-giant-escape',
      hobbyId: 'cycling',
      gearCategory: '城市通勤车',
      brand: 'Giant 捷安特',
      model: 'Escape 2 Disc 平把通勤车',
      name: '捷安特 Escape 2 Disc 城市平把车',
      demandLevel: '新手通勤 / 绿道通用',
      popularity: 'hot',
      upgradeNote: '相比基础圈刹单速车，铝合金车架+油压碟刹在湿滑路面制动更稳，并预留挡泥板与货架安装孔。',
      image: 'assets/cycling.svg',
      summary: '城市通勤与周末绿道平把主力车（约 11.4kg），38C 宽胎与油压碟刹兼顾舒适与湿滑制动。',
      safetyReminder: '骑行须全程佩戴合格头盔并遵守非机动车道规则。',
      wikiTerms: ['cycling-frame-fit'],
      scenarios: ['城市绿道', '日常通勤', '新手初学'],
      weightGrams: 11400,
      specs: {
        车架材质: 'ALUXX 铝合金',
        轮径与胎宽: '700×38C 防刺胎',
        整车重量: '约 11.4kg (M码不含脚踏)',
        刹车类型: '油压碟刹',
        配件孔位: '支持前后挡泥板 / 后货架 / 双水壶架'
      },
      pros: ['平把直立骑姿对新手友好', '38C 宽胎过滤城市减速带与砖路更稳', '前后货架孔位齐全，通勤扩展性强'],
      cons: ['整车重量高于轻量化弯把公路车', '高速巡航风阻大于弯把车型'],
      variants: [
        {
          id: 'size-m-black',
          label: 'M 码（建议身高 170–180cm）· 哑光黑',
          specDelta: '整车约 11.4kg · 含脚踏出厂',
          skus: [
            {
              skuId: 'jd-cyc-escape2',
              channel: 'jd',
              store: '捷安特京东自营模拟店',
              rawTitle: 'GIANT 捷安特 Escape 2 Disc 城市平把通勤公路车 M码 常规价',
              shipping: '包邮（到店/上门调试）',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 2498, condition: '常规价（不含限时补贴）', observedAt: '2026-12-13 14:30', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 2598 },
            { date: '12-13', jd: 2498 }
          ]
        }
      ]
    },
    {
      id: 'cyc-decathlon-rc100',
      hobbyId: 'cycling',
      gearCategory: '城市通勤车',
      brand: 'Decathlon 迪卡侬',
      model: 'Triban RC100 入门平把版',
      name: '迪卡侬 Triban RC100 入门平把车',
      demandLevel: '高性价比入门',
      popularity: 'normal',
      upgradeNote: '预算更低，采用机械圈刹与 7 速单盘结构，适合平路绿道体验；雨天制动衰减高于碟刹款。',
      image: 'assets/cycling.svg',
      summary: '高性价比入门平把车（约 11.3kg），1×7 单盘变速易于上手，适合城市平路绿道试水。',
      safetyReminder: '机械圈刹雨天制动距离变长，湿滑路面须提前减速。',
      wikiTerms: ['cycling-frame-fit'],
      scenarios: ['城市绿道', '新手初学'],
      weightGrams: 11300,
      specs: {
        车架材质: '6061 铝合金',
        轮径与胎宽: '700×32C 混合胎',
        整车重量: '约 11.3kg (M码)',
        刹车类型: '机械圈刹',
        配件孔位: '支持基础挡泥板 / 单水壶架'
      },
      pros: ['1×7 单盘变速上手简单不易掉链', '入门预算门槛低，门店试骑方便'],
      cons: ['圈刹在雨天湿滑路面制动力弱于油压碟刹', '齿比范围较窄，陡坡爬坡较吃力'],
      variants: [
        {
          id: 'size-m-grey',
          label: 'M 码（建议身高 173–182cm）· 金属灰',
          specDelta: '整车约 11.3kg · 7速单盘',
          skus: [
            {
              skuId: 'jd-cyc-rc100',
              channel: 'jd',
              store: '迪卡侬官方模拟旗舰店',
              rawTitle: '迪卡侬 Triban RC100 平把通勤公路车 7速 M码',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 1699, condition: '常规价', observedAt: '2026-12-13 14:15', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 1699 },
            { date: '12-13', jd: 1699 }
          ]
        }
      ]
    },
    {
      id: 'hike-osprey-daylite',
      hobbyId: 'hiking',
      gearCategory: '徒步背包',
      brand: 'Osprey 小鹰',
      model: 'Daylite Plus 20L 轻量日用包',
      name: 'Osprey Daylite Plus 20L 轻装徒步包',
      demandLevel: '一日轻装 / 通勤兼顾',
      popularity: 'hot',
      upgradeNote: '空包仅约 590g，日常通勤与 1 日成熟步道两用；但无金属支架，负重超过 6kg 时肩部承压会上升。',
      image: 'assets/hiking.svg',
      summary: '20L 轻量一日徒步兼通勤双肩包（空包 590g），适合成熟步道轻装出行。',
      safetyReminder: '出发前核查天气与景区管控公告，随身携带足量饮水与保暖层。',
      wikiTerms: ['hiking-pack-volume'],
      scenarios: ['一日轻装', '郊野步道', '新手初学'],
      weightGrams: 590,
      specs: {
        标称容量: '20L',
        空包自重: '约 590g',
        背负结构: '透气网面发泡背板（无金属支架）',
        防雨罩: '不含（需另配）'
      },
      pros: ['自重轻（590g），城市通勤与周末步道切换自然', '前袋袋鼠仓便于随手塞放防风衣'],
      cons: ['无独立防雨罩，遇雨需另配罩或内胆防水袋', '软背板承重上限较低，不适合重装'],
      variants: [
        {
          id: '20l-black',
          label: '20L · 经典黑',
          specDelta: '空包约 590g · 含胸带与简易腰带',
          skus: [
            {
              skuId: 'jd-hike-daylite',
              channel: 'jd',
              store: 'Osprey 京东模拟自营店',
              rawTitle: 'Osprey 小鹰 Daylite Plus 日光加强版 20L 户外双肩包',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 469, condition: '常规价', observedAt: '2026-12-13 13:50', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 499 },
            { date: '12-13', jd: 469 }
          ]
        }
      ]
    },
    {
      id: 'hike-decathlon-mh500',
      hobbyId: 'hiking',
      gearCategory: '徒步背包',
      brand: 'Decathlon 迪卡侬',
      model: 'MH500 20L 悬浮背负徒步包',
      name: '迪卡侬 MH500 20L 透气悬浮背负包',
      demandLevel: '夏季透气 / 专业背负入门',
      popularity: 'normal',
      upgradeNote: '带透气网面悬浮背架与自带防雨罩，夏季背部排汗优于软背板，但空包自重增至约 1060g。',
      image: 'assets/hiking.svg',
      summary: '20L 透气网面悬浮背负一日徒步包（空包 1060g），底部自带防雨罩。',
      safetyReminder: '具体地点与临时封山管控变化快，严禁独闯未开发野路。',
      wikiTerms: ['hiking-pack-volume'],
      scenarios: ['一日轻装', '郊野步道', '新手初学'],
      weightGrams: 1060,
      specs: {
        标称容量: '20L',
        空包自重: '约 1060g',
        背负结构: '镂空网面悬浮背架 + 承重腰带',
        防雨罩: '底部自带防雨罩'
      },
      pros: ['背部镂空透气明显，夏季徒步不易闷汗', '底部自带防雨罩，雨雾天气更省心'],
      cons: ['空包自重比 Daylite Plus 重约 470g', '带背架弧度，不适合日常装笔记本电脑'],
      variants: [
        {
          id: '20l-olive',
          label: '20L · 苔藓绿',
          specDelta: '空包约 1060g · 含防雨罩',
          skus: [
            {
              skuId: 'jd-hike-mh500',
              channel: 'jd',
              store: '迪卡侬官方模拟旗舰店',
              rawTitle: '迪卡侬 MH500 20L 户外登山徒步背包 带防雨罩',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 349, condition: '常规价', observedAt: '2026-12-13 13:45', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 349 },
            { date: '12-13', jd: 349 }
          ]
        }
      ]
    },
    {
      id: 'climb-shoe-tarantula',
      hobbyId: 'climbing',
      gearCategory: '室内攀岩鞋',
      brand: 'La Sportiva',
      model: 'Tarantula 入门平底攀岩鞋',
      name: 'La Sportiva Tarantula 入门魔术贴攀岩鞋',
      demandLevel: '初次自购 / 舒适平底（仅装备参考）',
      popularity: 'normal',
      upgradeNote: '平底微弯鞋型配 4mm FriXion Black 耐磨橡胶，穿脱快且脚趾压迫感低；仅说明装备差异，不提供攀爬教程。',
      image: 'assets/climbing.svg',
      summary: '【P0-01 高风险受控·仅装备参考】平底微弯双魔术贴入门攀岩鞋（4mm 耐磨橡胶），初次到馆建议先租借体验。',
      safetyReminder: '装备选择不能降低坠落风险，上墙须严格遵循场馆安全宣导与教练指引。',
      wikiTerms: ['climbing-shoe-fit'],
      scenarios: ['初次自购', '舒适平底', '场馆常客'],
      weightGrams: 480,
      specs: {
        鞋型弯曲度: '平底微弯 (Neutral)',
        鞋底橡胶厚度: '4mm FriXion Black 耐磨橡胶',
        闭合方式: '双魔术贴快穿',
        鞋面材质: '翻毛皮（穿久后略有延展）'
      },
      pros: ['双魔术贴在岩馆休息时穿脱方便', '4mm 耐磨橡胶底寿命较长，适合常去岩馆的新手'],
      cons: ['翻毛皮材质初期可能轻微掉色且穿久会略微撑大', '脚感灵敏度不如薄底竞技款'],
      variants: [
        {
          id: 'eu-41',
          label: 'EU 41（建议以线下岩馆试穿为准）',
          specDelta: '单只约 240g · 双魔术贴',
          skus: [
            {
              skuId: 'jd-climb-tarantula',
              channel: 'jd',
              store: '户外攀岩装备模拟专营店',
              rawTitle: 'La Sportiva Tarantula 室内攀岩鞋 男女入门魔术贴款',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 699, condition: '常规价（仅装备对比，须现场试穿）', observedAt: '2026-12-13 14:00', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 729 },
            { date: '12-13', jd: 699 }
          ]
        }
      ]
    },
    {
      id: 'climb-shoe-finale',
      hobbyId: 'climbing',
      gearCategory: '室内攀岩鞋',
      brand: 'La Sportiva',
      model: 'Finale 系带透气攀岩鞋',
      name: 'La Sportiva Finale 5mm 耐磨系带攀岩鞋',
      demandLevel: '舒适贴合 / 宽窄脚可调（仅装备参考）',
      popularity: 'cold',
      upgradeNote: '5mm Vibram XS Edge 较硬耐磨底 + 全系带设计，可根据脚背宽窄精细调节；穿脱速度慢于魔术贴。',
      image: 'assets/climbing.svg',
      summary: '【P0-01 高风险受控·仅装备参考】5mm 较硬耐磨底系带攀岩鞋（冷门款 7 天周期核验），可精细调节包裹度。',
      safetyReminder: '装备选择不能替代场馆现场安全培训，切勿自行模仿操作高空保护装备。',
      wikiTerms: ['climbing-shoe-fit'],
      scenarios: ['舒适平底', '场馆常客'],
      weightGrams: 490,
      specs: {
        鞋型弯曲度: '平底微弯 (Neutral)',
        鞋底橡胶厚度: '5mm Vibram XS Edge 较硬耐磨底',
        闭合方式: '全系带（包裹微调）',
        鞋面材质: '透气打孔翻毛皮'
      },
      pros: ['5mm 硬底边缘支撑更稳且耐磨周期长', '系带结构对高脚背或窄脚调节更细致'],
      cons: ['每次休息穿脱不如魔术贴快捷', '冷门尺码常缺货（按冷门商品 7 天核验周期）'],
      variants: [
        {
          id: 'eu-41-lace',
          label: 'EU 41 · 系带款',
          specDelta: '单只约 245g · 5mm Vibram 底',
          skus: [
            {
              skuId: 'jd-climb-finale',
              channel: 'jd',
              store: '户外攀岩装备模拟专营店',
              rawTitle: 'La Sportiva Finale 系带室内攀岩鞋 5mm耐磨底',
              shipping: '包邮',
              inStock: true,
              quotes: [
                { kind: 'public', label: '普通公开价', price: 899, condition: '常规价（冷门款 7 天周期核验）', observedAt: '2026-12-10 11:00', expired: false }
              ]
            }
          ],
          history: [
            { date: '11-15', jd: 929 },
            { date: '12-10', jd: 899 }
          ]
        }
      ]
    },
    /* ===== Photography Sample Catalog (2026-12-22: 10 bodies + 5 lenses + 5 accessories, 32 isolated sample prices) ===== */
    {
      "id": "cam-sony-a7m4",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "SONY 索尼",
      "model": "α7 IV · ILCE-7M4",
      "name": "索尼 α7 IV · ILCE-7M4 微单机身",
      "demandLevel": "全画幅均衡主力",
      "upgradeNote": "选购分析：双卡利于活动备份，广角视频要考虑裁切。本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1353 g（仅含工作机身与镜头）；电池适配 NP-FZ100；支持索尼热靴闪光灯（如 V1Pro S）与 SD UHS-II 卡槽（高码率模式须按说明书核对 CFexpress Type A/SD 要求）。",
      "image": "assets/photo1.webp",
      "summary": "全画幅 E卡口 · 33MP · 工作重约658g（含电池及一张卡）。双卡利于活动备份，广角视频要考虑裁切。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Sony-E",
      "scenarios": [
        "活动拍摄",
        "旅行轻装",
        "视频创作"
      ],
      "weightGrams": 658,
      "confirmedAliases": [
        "α7 IV",
        "A7M4",
        "A7 IV",
        "Alpha 7 IV",
        "ILCE-7M4",
        "索尼 α7 IV",
        "索尼 A7M4",
        "索尼 ILCE-7M4"
      ],
      "compatMeta": {
        "batteryModel": "NP-FZ100",
        "hotshoeBrand": "Sony",
        "hasSdSlot": true,
        "hasCfexpress": true,
        "slotSpec": "A/SD 共槽 + SD",
        "workingWeightG": 658,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2021/20211022-1.html.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.sony.com/electronics/support/e-mount-body-ilce-7-series/ilce-7m4/specifications"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "背照式 CMOS",
        "有效像素": "33 MP（最大照片 7008×4672 px）",
        "镜头卡口": "E 卡口（Sony-E）",
        "常规ISO（静态）": "100–51200（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "759 相位点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 5.5档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "10 Hi+；RAW压缩方式影响速度（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "4K60 10bit 4:2:2（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "60p 仅 Super 35",
        "视频曲线": "S-Log3",
        "EVF取景器": "369 万点",
        "屏幕与翻转": "104 侧翻 万点",
        "卡槽规格": "A/SD 共槽 + SD（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "NP-FZ100",
        "机身重量": "约 658 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 131.3×96.4×79.8 mm（约值）",
        "选购说明（分析）": "双卡利于活动备份，广角视频要考虑裁切",
        "待核与口径提示": "部分字段依据官网/发布稿搜索摘要整理，未逐项实测（待核）；连拍 10 fps 为 Hi+ 特定设置上限且受 RAW 压缩方式、对焦与缓存影响；五轴 5.5 档为厂商指定条件；4K60 仅 Super 35；2 条价格样本均为国补/会员返现活动历史记录。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 背照式 CMOS 33MP · E卡口 · 卡槽 A/SD 共槽 + SD · 电池 NP-FZ100",
          "detail": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2021/20211022-1.html.html；https://www.sony.com/electronics/support/e-mount-body-ilce-7-series/ilce-7m4/specifications",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "部分字段依据官网/发布稿搜索摘要整理，未逐项实测（待核）；连拍 10 fps 为 Hi+ 特定设置上限且受 RAW 压缩方式、对焦与缓存影响；五轴 5.5 档为厂商指定条件；4K60 仅 Super 35；2 条价格样本均为国补/会员返现活动历史记录。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "双卡利于活动备份，广角视频要考虑裁切。本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1353 g（仅含工作机身与镜头）；电池适配 NP-FZ100；支持索尼热靴闪光灯（如 V1Pro S）与 SD UHS-II 卡槽（高码率模式须按说明书核对 CFexpress Type A/SD 要求）。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 658 g（含电池及一张卡，不含镜头）· 131.3×96.4×79.8 mm",
        "material": "全画幅 背照式 CMOS（33MP · 机身防抖：五轴 5.5档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1353 g（仅含工作机身与镜头）；电池适配 NP-FZ100；支持索尼热靴闪光灯（如 V1Pro S）与 SD UHS-II 卡槽（高码率模式须按说明书核对 CFexpress Type A/SD 要求）。",
        "fitFor": "全画幅均衡主力 · 双卡利于活动备份，广角视频要考虑裁切",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥10552.41–10557.66），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（E卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：α7 IV · ILCE-7M4 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "α7 IV · ILCE-7M4 单机身",
            "卡口": "Sony-E",
            "适配电池型号": "NP-FZ100",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "10552.41–10557.66",
          "samplePrices": [
            {
              "amount": 10552.41,
              "nature": "补贴/满减历史样本",
              "condition": "京东满减国补",
              "timeClue": "2 months ago",
              "url": "https://dcdv.zol.com.cn/1260/12600342_all.html",
              "sourceTitle": "索尼A7M4单机身直降2766元（全文）_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 10557.66,
              "nature": "补贴/满减历史样本",
              "condition": "首购会员国补及返现",
              "timeClue": "6 months ago",
              "url": "https://dcdv.zol.com.cn/1188/11886854.html",
              "sourceTitle": "索尼A7 IV单机身直降2511元_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-sony-a7cm2",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "SONY 索尼",
      "model": "α7C II · ILCE-7CM2",
      "name": "索尼 α7C II · ILCE-7CM2 微单机身",
      "demandLevel": "全画幅轻量旅行",
      "upgradeNote": "选购分析：单卡，旅行减重；不同地区标重约514–515g。本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1209 g（仅含工作机身与镜头）；电池适配 NP-FZ100；单 SD UHS-II 卡槽。",
      "image": "assets/photo3.webp",
      "summary": "全画幅 E卡口 · 33MP · 工作重约514g（含电池及一张卡）。单卡，旅行减重；不同地区标重约514–515g。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Sony-E",
      "scenarios": [
        "旅行轻装",
        "日常扫街",
        "视频创作"
      ],
      "weightGrams": 514,
      "confirmedAliases": [
        "α7C II",
        "A7C2",
        "A7C II",
        "Alpha 7C II",
        "ILCE-7CM2",
        "索尼 α7C II",
        "索尼 ILCE-7CM2"
      ],
      "compatMeta": {
        "batteryModel": "NP-FZ100",
        "hotshoeBrand": "Sony",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD",
        "workingWeightG": 514,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2023/20230830-1.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.sony.com/electronics/support/e-mount-body-ilce-7-series/ilce-7cm2/specifications"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "背照式 CMOS",
        "有效像素": "33 MP（最大照片 7008×4672 px）",
        "镜头卡口": "E 卡口（Sony-E）",
        "常规ISO（静态）": "100–51200（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "759 相位点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 7档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "10 Hi+（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "4K60 10bit 4:2:2（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "60p 仅 Super 35",
        "视频曲线": "S-Log3",
        "EVF取景器": "236 万点",
        "屏幕与翻转": "104 侧翻 万点",
        "卡槽规格": "SD（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "NP-FZ100",
        "机身重量": "约 514 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 124×71.1×63.4 mm（约值）",
        "选购说明（分析）": "单卡，旅行减重；不同地区标重约514–515g",
        "待核与口径提示": "[口径差异·待核] 不同地区官方标重存在约 514–515 g 差异（待核）；部分字段依据搜索摘要整理未逐项实测（待核）；五轴 7 档与 10 fps Hi+ 均为特定条件上限；4K60 仅 Super 35；2 条价格样本为京东黑机历史促销/特惠。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 背照式 CMOS 33MP · E卡口 · 卡槽 SD · 电池 NP-FZ100",
          "detail": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2023/20230830-1.html；https://www.sony.com/electronics/support/e-mount-body-ilce-7-series/ilce-7cm2/specifications",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[口径差异·待核] 不同地区官方标重存在约 514–515 g 差异（待核）；部分字段依据搜索摘要整理未逐项实测（待核）；五轴 7 档与 10 fps Hi+ 均为特定条件上限；4K60 仅 Super 35；2 条价格样本为京东黑机历史促销/特惠。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "单卡，旅行减重；不同地区标重约514–515g。本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1209 g（仅含工作机身与镜头）；电池适配 NP-FZ100；单 SD UHS-II 卡槽。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 514 g（含电池及一张卡，不含镜头）· 124×71.1×63.4 mm",
        "material": "全画幅 背照式 CMOS（33MP · 机身防抖：五轴 7档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 FE 24–70mm F2.8 GM II · SEL2470GM2 合计约 1209 g（仅含工作机身与镜头）；电池适配 NP-FZ100；单 SD UHS-II 卡槽。",
        "fitFor": "全画幅轻量旅行 · 单卡，旅行减重；不同地区标重约514–515g",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥11048–11129），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（E卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：α7C II · ILCE-7CM2 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "α7C II · ILCE-7CM2 单机身",
            "卡口": "Sony-E",
            "适配电池型号": "NP-FZ100",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "11048–11129",
          "samplePrices": [
            {
              "amount": 11048,
              "nature": "历史促销/活动价样本",
              "condition": "京东黑机特惠",
              "timeClue": "2026-06-06",
              "url": "https://dcdv.zol.com.cn/1193/11937042.html",
              "sourceTitle": "索尼Alpha 7C II相机京东特惠仅11048元_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 11129,
              "nature": "历史促销/活动价样本",
              "condition": "京东黑机促销",
              "timeClue": "8 months ago",
              "url": "https://dcdv.zol.com.cn/1160/11607580.html",
              "sourceTitle": "索尼Alpha 7C II黑机促销，到手11129元_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-canon-r6ii",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Canon 佳能",
      "model": "EOS R6 Mark II",
      "name": "佳能 EOS R6 Mark II 微单机身",
      "demandLevel": "全画幅高速全能",
      "upgradeNote": "选购分析：双卡和机身防抖利于手持活动拍摄。本表原生搭配 RF50mm F1.8 STM 合计约 830 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽；电池为 LP-E6NH（不适配索尼 NP-FZ100）；非索尼热靴（不适配神牛 V1Pro S 索尼热靴版）。",
      "image": "assets/photo0.webp",
      "summary": "全画幅 RF卡口 · 24.2MP · 工作重约670g（含电池及一张卡）。双卡和机身防抖利于手持活动拍摄。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Canon-RF",
      "scenarios": [
        "活动拍摄",
        "人像追焦",
        "视频创作"
      ],
      "weightGrams": 670,
      "confirmedAliases": [
        "EOS R6 Mark II",
        "R6 Mark II",
        "R6 II",
        "R62",
        "佳能 EOS R6 Mark II",
        "佳能 R6 II"
      ],
      "compatMeta": {
        "batteryModel": "LP-E6NH",
        "hotshoeBrand": "Canon",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD ×2",
        "workingWeightG": 670,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.canon.com.cn/product/r6ii/spec.html"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "CMOS",
        "有效像素": "24.2 MP（最大照片 6000×4000 px）",
        "镜头卡口": "RF 卡口（Canon-RF）",
        "常规ISO（静态）": "100–102400（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "全像素双核 II；自动最多1053区（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴；协同最高8档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "12 机械 / 40 电子（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "4K60 6K超采样（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "支持全宽60p",
        "视频曲线": "Canon Log 3",
        "EVF取景器": "369 万点",
        "屏幕与翻转": "162 侧翻 万点",
        "卡槽规格": "SD ×2（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "LP-E6NH",
        "机身重量": "约 670 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 138.4×98.4×88.4 mm（约值）",
        "选购说明（分析）": "双卡和机身防抖利于手持活动拍摄",
        "待核与口径提示": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；防抖协同最高 8 档依赖特定镜头与厂商条件，不能跨品牌直接排名；12 机械 / 40 电子为特定模式上限；2 条价格样本跨地区与叠补条件。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 CMOS 24.2MP · RF卡口 · 卡槽 SD ×2 · 电池 LP-E6NH",
          "detail": "https://www.canon.com.cn/product/r6ii/spec.html",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；防抖协同最高 8 档依赖特定镜头与厂商条件，不能跨品牌直接排名；12 机械 / 40 电子为特定模式上限；2 条价格样本跨地区与叠补条件。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "双卡和机身防抖利于手持活动拍摄。本表原生搭配 RF50mm F1.8 STM 合计约 830 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽；电池为 LP-E6NH（不适配索尼 NP-FZ100）；非索尼热靴（不适配神牛 V1Pro S 索尼热靴版）。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 670 g（含电池及一张卡，不含镜头）· 138.4×98.4×88.4 mm",
        "material": "全画幅 CMOS（24.2MP · 机身防抖：五轴；协同最高8档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 RF50mm F1.8 STM 合计约 830 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽；电池为 LP-E6NH（不适配索尼 NP-FZ100）；非索尼热靴（不适配神牛 V1Pro S 索尼热靴版）。",
        "fitFor": "全画幅高速全能 · 双卡和机身防抖利于手持活动拍摄",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥10299–11000），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（RF卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：EOS R6 Mark II 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "EOS R6 Mark II 单机身",
            "卡口": "Canon-RF",
            "适配电池型号": "LP-E6NH",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "10299–11000",
          "samplePrices": [
            {
              "amount": 10299,
              "nature": "补贴/满减历史样本",
              "condition": "南京叠补",
              "timeClue": "2 months ago",
              "url": "https://price.zol.com.cn/1260/12608460.html",
              "sourceTitle": "南京零阻力数码：佳能EOS R6 Mark II国庆节假日特价10299元，国补省补区补+双十一叠加-佳能 EOS R6 Mark II_南",
              "needsCheck": false
            },
            {
              "amount": 11000,
              "nature": "历史地区特价样本",
              "condition": "沈阳特价",
              "timeClue": "1.1 years ago",
              "url": "https://dcdv.zol.com.cn/1073/10731929_all.html",
              "sourceTitle": "佳能 EOS R6 Mark II单机特价11000元（全文）-佳能 EOS R6 Mark II_沈阳数码相机行情-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-canon-r8",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Canon 佳能",
      "model": "EOS R8",
      "name": "佳能 EOS R8 微单机身",
      "demandLevel": "全画幅轻量入门",
      "upgradeNote": "选购分析：轻量全幅，搭配无IS定焦时照片无光学防抖。本表原生搭配 RF50mm F1.8 STM 合计约 621 g（仅含工作机身与镜头）；注意机身无五轴防抖且 RF50mm F1.8 STM 无光学防抖，弱光拍摄须留意安全快门；单 SD 卡槽；电池为 LP-E17。",
      "image": "assets/photo2.webp",
      "summary": "全画幅 RF卡口 · 24.2MP · 工作重约461g（含电池及一张卡）。轻量全幅，搭配无IS定焦时照片无光学防抖。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Canon-RF",
      "scenarios": [
        "旅行轻装",
        "日常扫街",
        "视频创作"
      ],
      "weightGrams": 461,
      "confirmedAliases": [
        "EOS R8",
        "R8",
        "佳能 EOS R8",
        "佳能 R8"
      ],
      "compatMeta": {
        "batteryModel": "LP-E17",
        "hotshoeBrand": "Canon",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD",
        "workingWeightG": 461,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://m.canon.com.cn/product/r8/spec.html"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "CMOS",
        "有效像素": "24.2 MP（最大照片 6000×4000 px）",
        "镜头卡口": "RF 卡口（Canon-RF）",
        "常规ISO（静态）": "100–102400（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "全像素双核 II；自动最多1053区（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "无；支持镜头IS与短片数码防抖（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "6 电子前帘 / 40 电子（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "4K60 6K超采样（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "支持全宽60p",
        "视频曲线": "Canon Log 3",
        "EVF取景器": "236 万点",
        "屏幕与翻转": "162 侧翻 万点",
        "卡槽规格": "SD（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "LP-E17",
        "机身重量": "约 461 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 132.5×86.1×70 mm（约值）",
        "选购说明（分析）": "轻量全幅，搭配无IS定焦时照片无光学防抖",
        "待核与口径提示": "[价格日期未明·待核] 2 条 ZOL 列表价格样本均「发布日期未明」，时效与可购性待核；仅单一移动规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；无全机械快门（6 fps 为电子前帘上限）。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 CMOS 24.2MP · RF卡口 · 卡槽 SD · 电池 LP-E17",
          "detail": "https://m.canon.com.cn/product/r8/spec.html",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[价格日期未明·待核] 2 条 ZOL 列表价格样本均「发布日期未明」，时效与可购性待核；仅单一移动规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；无全机械快门（6 fps 为电子前帘上限）。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "轻量全幅，搭配无IS定焦时照片无光学防抖。本表原生搭配 RF50mm F1.8 STM 合计约 621 g（仅含工作机身与镜头）；注意机身无五轴防抖且 RF50mm F1.8 STM 无光学防抖，弱光拍摄须留意安全快门；单 SD 卡槽；电池为 LP-E17。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 461 g（含电池及一张卡，不含镜头）· 132.5×86.1×70 mm",
        "material": "全画幅 CMOS（24.2MP · 机身防抖：无；支持镜头IS与短片数码防抖）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 RF50mm F1.8 STM 合计约 621 g（仅含工作机身与镜头）；注意机身无五轴防抖且 RF50mm F1.8 STM 无光学防抖，弱光拍摄须留意安全快门；单 SD 卡槽；电池为 LP-E17。",
        "fitFor": "全画幅轻量入门 · 轻量全幅，搭配无IS定焦时照片无光学防抖",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥8299–8419），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（RF卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：EOS R8 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "EOS R8 单机身",
            "卡口": "Canon-RF",
            "适配电池型号": "LP-E17",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "8299–8419",
          "samplePrices": [
            {
              "amount": 8299,
              "nature": "历史列表价（日期未明·待核）",
              "condition": "单机官方标配列表",
              "timeClue": "发布日期未明",
              "url": "https://detail.zol.com.cn/digital_camera/index1453970.shtml",
              "sourceTitle": "佳能EOSR8报价_佳能EOSR8参数_图片_口碑-ZOL中关村在线",
              "needsCheck": true
            },
            {
              "amount": 8419,
              "nature": "历史列表价（日期未明·待核）",
              "condition": "单机列表",
              "timeClue": "发布日期未明",
              "url": "https://detail.zol.com.cn/digital_camera/index1453970.shtml",
              "sourceTitle": "佳能EOSR8报价_佳能EOSR8参数_图片_口碑-ZOL中关村在线",
              "needsCheck": true
            }
          ]
        }
      ]
    },
    {
      "id": "cam-nikon-z6iii",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Nikon 尼康",
      "model": "Z6III",
      "name": "尼康 Z6III 微单机身",
      "demandLevel": "全画幅高速混合",
      "upgradeNote": "选购分析：高速RAW和内录视频；先核卡速。本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 930 g（仅含工作机身与镜头）；卡槽为 CFexpress Type B/XQD 共槽 + SD UHS-II，6K60 N-RAW 等高码率模式须先核对存储卡规格（SD 卡不能顶替强制 CFexpress 的模式）；电池 EN-EL15c。",
      "image": "assets/photo1.webp",
      "summary": "全画幅 Z卡口 · 24.5MP · 工作重约760g（含电池及一张卡）。高速RAW和内录视频；先核卡速。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Nikon-Z",
      "scenarios": [
        "活动拍摄",
        "视频创作",
        "户外远景"
      ],
      "weightGrams": 760,
      "confirmedAliases": [
        "Z6III",
        "Z6 III",
        "Z6 3",
        "尼康 Z6III"
      ],
      "compatMeta": {
        "batteryModel": "EN-EL15c",
        "hotshoeBrand": "Nikon",
        "hasSdSlot": true,
        "hasCfexpress": true,
        "slotSpec": "B/XQD 共槽 + SD",
        "workingWeightG": 760,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.nikon.com.cn/sc_CN/product/mirrorless/z6iii"
        },
        {
          "label": "补充官方资料",
          "url": "https://imaging.nikon.com/imaging/lineup/mirrorless/z6_3/"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "部分堆栈 CMOS",
        "有效像素": "24.5 MP（最大照片 6048×4032 px）",
        "镜头卡口": "Z 卡口（Nikon-Z）",
        "常规ISO（静态）": "100–64000（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "单点273 / 自动区域299点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 最高8档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "14 机械 / 20 电子 RAW（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "6K60 N-RAW（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "4K120 采用DX区域",
        "视频曲线": "N-Log",
        "EVF取景器": "576 万点",
        "屏幕与翻转": "210 侧翻 万点",
        "卡槽规格": "B/XQD 共槽 + SD（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "EN-EL15c",
        "机身重量": "约 760 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 138.5×101.5×74 mm（约值）",
        "选购说明（分析）": "高速RAW和内录视频；先核卡速",
        "待核与口径提示": "部分字段依据搜索摘要整理未逐项实测（待核）；五轴最高 8 档与 14 机械 / 20 电子 RAW 为特定设置上限；4K120 采用 DX 裁切区域；仅 1 条去年沈阳经销商历史特价单点样本。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 部分堆栈 CMOS 24.5MP · Z卡口 · 卡槽 B/XQD 共槽 + SD · 电池 EN-EL15c",
          "detail": "https://www.nikon.com.cn/sc_CN/product/mirrorless/z6iii；https://imaging.nikon.com/imaging/lineup/mirrorless/z6_3/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "部分字段依据搜索摘要整理未逐项实测（待核）；五轴最高 8 档与 14 机械 / 20 电子 RAW 为特定设置上限；4K120 采用 DX 裁切区域；仅 1 条去年沈阳经销商历史特价单点样本。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "高速RAW和内录视频；先核卡速。本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 930 g（仅含工作机身与镜头）；卡槽为 CFexpress Type B/XQD 共槽 + SD UHS-II，6K60 N-RAW 等高码率模式须先核对存储卡规格（SD 卡不能顶替强制 CFexpress 的模式）；电池 EN-EL15c。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 760 g（含电池及一张卡，不含镜头）· 138.5×101.5×74 mm",
        "material": "全画幅 部分堆栈 CMOS（24.5MP · 机身防抖：五轴 最高8档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 930 g（仅含工作机身与镜头）；卡槽为 CFexpress Type B/XQD 共槽 + SD UHS-II，6K60 N-RAW 等高码率模式须先核对存储卡规格（SD 卡不能顶替强制 CFexpress 的模式）；电池 EN-EL15c。",
        "fitFor": "全画幅高速混合 · 高速RAW和内录视频；先核卡速",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/促销/补贴样本（观察值 ¥11500），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（Z卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：Z6III 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 1 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "Z6III 单机身",
            "卡口": "Nikon-Z",
            "适配电池型号": "EN-EL15c",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "11500",
          "samplePrices": [
            {
              "amount": 11500,
              "nature": "历史地区特价样本",
              "condition": "沈阳经销商特价",
              "timeClue": "last year",
              "url": "https://dcdv.zol.com.cn/1110/11105234.html",
              "sourceTitle": "沈阳 尼康 Z6III单机 特价11500元-尼康 Z6III_沈阳数码相机行情-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-nikon-z5ii",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Nikon 尼康",
      "model": "Z5II",
      "name": "尼康 Z5II 微单机身",
      "demandLevel": "全画幅双卡进阶",
      "upgradeNote": "选购分析：双SD便于备份，广角视频留意视角。本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 870 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽便于活动备份；电池 EN-EL15c。",
      "image": "assets/photo3.webp",
      "summary": "全画幅 Z卡口 · 24.5MP · 工作重约700g（含电池及一张卡）。双SD便于备份，广角视频留意视角。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Nikon-Z",
      "scenarios": [
        "旅行轻装",
        "活动拍摄",
        "日常扫街"
      ],
      "weightGrams": 700,
      "confirmedAliases": [
        "Z5II",
        "Z5 II",
        "Z5 2",
        "尼康 Z5II"
      ],
      "compatMeta": {
        "batteryModel": "EN-EL15c",
        "hotshoeBrand": "Nikon",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD ×2",
        "workingWeightG": 700,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.nikon.com.cn/sc_CN/product/mirrorless/z5ii"
        },
        {
          "label": "补充官方资料",
          "url": "https://imaging.nikon.com/imaging/lineup/mirrorless/z5_2/"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "背照式 CMOS",
        "有效像素": "24.5 MP（最大照片 6048×4032 px）",
        "镜头卡口": "Z 卡口（Nikon-Z）",
        "常规ISO（静态）": "100–64000（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "单点 AF 273点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 中央最高7.5档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "14 高速连拍扩展；C30为JPEG（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "4K30 全宽（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "60p 约1.5倍裁切",
        "视频曲线": "N-Log",
        "EVF取景器": "369 万点",
        "屏幕与翻转": "210 侧翻 万点",
        "卡槽规格": "SD ×2（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "EN-EL15c",
        "机身重量": "约 700 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 134×100.5×72 mm（约值）",
        "选购说明（分析）": "双SD便于备份，广角视频留意视角",
        "待核与口径提示": "部分字段依据搜索摘要整理未逐项实测（待核）；C30 高速连拍仅限 JPEG，14 fps 为高速连拍扩展条件；五轴中央最高 7.5 档为厂商指定条件；4K60 约 1.5 倍裁切；仅 1 条单机活动价单点样本。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 背照式 CMOS 24.5MP · Z卡口 · 卡槽 SD ×2 · 电池 EN-EL15c",
          "detail": "https://www.nikon.com.cn/sc_CN/product/mirrorless/z5ii；https://imaging.nikon.com/imaging/lineup/mirrorless/z5_2/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "部分字段依据搜索摘要整理未逐项实测（待核）；C30 高速连拍仅限 JPEG，14 fps 为高速连拍扩展条件；五轴中央最高 7.5 档为厂商指定条件；4K60 约 1.5 倍裁切；仅 1 条单机活动价单点样本。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "双SD便于备份，广角视频留意视角。本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 870 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽便于活动备份；电池 EN-EL15c。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 700 g（含电池及一张卡，不含镜头）· 134×100.5×72 mm",
        "material": "全画幅 背照式 CMOS（24.5MP · 机身防抖：五轴 中央最高7.5档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 NIKKOR Z 40mm f/2 普通版合计约 870 g（仅含工作机身与镜头）；双 SD UHS-II 卡槽便于活动备份；电池 EN-EL15c。",
        "fitFor": "全画幅双卡进阶 · 双SD便于备份，广角视频留意视角",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/促销/补贴样本（观察值 ¥7904），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（Z卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：Z5II 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 1 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "Z5II 单机身",
            "卡口": "Nikon-Z",
            "适配电池型号": "EN-EL15c",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "7904",
          "samplePrices": [
            {
              "amount": 7904,
              "nature": "历史促销/活动价样本",
              "condition": "单机活动价",
              "timeClue": "last week",
              "url": "https://jd.zol.com.cn/1282/12828867.html",
              "sourceTitle": "尼康Z5II全画幅微单机身特惠到手仅7904元_尼康 Z5II_家电导购-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-fuji-xt5",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "FUJIFILM 富士",
      "model": "X-T5",
      "name": "富士 X-T5 微单机身",
      "demandLevel": "APS-C 高像素静态主力",
      "upgradeNote": "选购分析：像素高便于后期裁图，屏幕不朝前。本表原生搭配 XF35mmF2 R WR 合计约 727 g（仅含工作机身与镜头）；三向翻折屏不朝前（不适合自拍监看）；双 SD UHS-II 卡槽；电池 NP-W235。",
      "image": "assets/photo4.webp",
      "summary": "APS-C X卡口 · 40.2MP · 工作重约557g（含电池及一张卡）。像素高便于后期裁图，屏幕不朝前。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Fujifilm-X",
      "scenarios": [
        "日常扫街",
        "旅行轻装",
        "户外远景"
      ],
      "weightGrams": 557,
      "confirmedAliases": [
        "X-T5",
        "XT5",
        "富士 X-T5"
      ],
      "compatMeta": {
        "batteryModel": "NP-W235",
        "hotshoeBrand": "Fujifilm",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD ×2",
        "workingWeightG": 557,
        "sensorFormat": "APS-C"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.fujifilm-x.com/zh-cn/products/cameras/x-t5/specifications/"
        }
      ],
      "commonSpecs": {
        "画幅": "APS-C",
        "传感器": "X-Trans CMOS 5 HR 背照式",
        "有效像素": "40.2 MP（最大照片 7728×5152 px）",
        "镜头卡口": "X 卡口（Fujifilm-X）",
        "常规ISO（静态）": "125–12800（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "混合 AF；最多425个可选点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 7档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "15 机械 / 20 电子1.29倍裁切（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "6.2K30 10bit（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "4K60 约1.14倍裁切",
        "视频曲线": "F-Log2",
        "EVF取景器": "369 万点",
        "屏幕与翻转": "184 三向翻折 万点",
        "卡槽规格": "SD ×2（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "NP-W235",
        "机身重量": "约 557 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 129.5×91×63.8 mm（约值）",
        "选购说明（分析）": "像素高便于后期裁图，屏幕不朝前",
        "待核与口径提示": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；20 fps 电子连拍存在 1.29 倍裁切，4K60 约 1.14 倍裁切；常规静态 ISO 125–12800 不含扩展；2 条价格样本跨度约 2.5 年。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "APS-C X-Trans CMOS 5 HR 背照式 40.2MP · X卡口 · 卡槽 SD ×2 · 电池 NP-W235",
          "detail": "https://www.fujifilm-x.com/zh-cn/products/cameras/x-t5/specifications/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；20 fps 电子连拍存在 1.29 倍裁切，4K60 约 1.14 倍裁切；常规静态 ISO 125–12800 不含扩展；2 条价格样本跨度约 2.5 年。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "像素高便于后期裁图，屏幕不朝前。本表原生搭配 XF35mmF2 R WR 合计约 727 g（仅含工作机身与镜头）；三向翻折屏不朝前（不适合自拍监看）；双 SD UHS-II 卡槽；电池 NP-W235。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 557 g（含电池及一张卡，不含镜头）· 129.5×91×63.8 mm",
        "material": "APS-C X-Trans CMOS 5 HR 背照式（40.2MP · 机身防抖：五轴 7档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 XF35mmF2 R WR 合计约 727 g（仅含工作机身与镜头）；三向翻折屏不朝前（不适合自拍监看）；双 SD UHS-II 卡槽；电池 NP-W235。",
        "fitFor": "APS-C 高像素静态主力 · 像素高便于后期裁图，屏幕不朝前",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥9690–10899），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（X卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：X-T5 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "X-T5 单机身",
            "卡口": "Fujifilm-X",
            "适配电池型号": "NP-W235",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "9690–10899",
          "samplePrices": [
            {
              "amount": 9690,
              "nature": "历史促销/活动价样本",
              "condition": "黑机限时活动",
              "timeClue": "2 months ago",
              "url": "https://dcdv.zol.com.cn/1259/12596734_all.html",
              "sourceTitle": "富士X-T5微单限时特惠到手仅9690元（全文）_富士 X-T5_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 10899,
              "nature": "历史地区特价样本",
              "condition": "北京历史特价",
              "timeClue": "2.5 years ago",
              "url": "https://dcdv.zol.com.cn/881/8811489.html",
              "sourceTitle": "富士 XT5/X-T5 单机身 价格 10899_富士 X-T5_数码影音报价-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-fuji-xs20",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "FUJIFILM 富士",
      "model": "X-S20",
      "name": "富士 X-S20 微单机身",
      "demandLevel": "APS-C 轻便图文视频",
      "upgradeNote": "选购分析：可自拍，开放画幅方便横竖二次构图。本表原生搭配 XF35mmF2 R WR 合计约 661 g（仅含工作机身与镜头）；侧翻屏支持自拍，6.2K30 3:2 开放画幅便于横竖二次构图；单 SD UHS-II 卡槽；电池 NP-W235。",
      "image": "assets/photo5.webp",
      "summary": "APS-C X卡口 · 26.1MP · 工作重约491g（含电池及一张卡）。可自拍，开放画幅方便横竖二次构图。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Fujifilm-X",
      "scenarios": [
        "旅行轻装",
        "视频创作",
        "日常扫街"
      ],
      "weightGrams": 491,
      "confirmedAliases": [
        "X-S20",
        "XS20",
        "富士 X-S20"
      ],
      "compatMeta": {
        "batteryModel": "NP-W235",
        "hotshoeBrand": "Fujifilm",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD",
        "workingWeightG": 491,
        "sensorFormat": "APS-C"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.fujifilm-x.com/zh-cn/products/cameras/x-s20/specifications/"
        }
      ],
      "commonSpecs": {
        "画幅": "APS-C",
        "传感器": "X-Trans CMOS 4 背照式",
        "有效像素": "26.1 MP（最大照片 6240×4160 px）",
        "镜头卡口": "X 卡口（Fujifilm-X）",
        "常规ISO（静态）": "160–12800（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "混合 AF；最多425个可选点（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴 7档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "8 机械 / 20 电子 / 30 电子1.25倍（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "6.2K30 3:2（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "4K60 约1.18倍裁切",
        "视频曲线": "F-Log2",
        "EVF取景器": "236 万点",
        "屏幕与翻转": "184 侧翻 万点",
        "卡槽规格": "SD（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "NP-W235",
        "机身重量": "约 491 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 127.7×85.1×65.4 mm（约值）",
        "选购说明（分析）": "可自拍，开放画幅方便横竖二次构图",
        "待核与口径提示": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；30 fps 电子连拍存在 1.25 倍裁切，4K60 约 1.18 倍裁切；价格样本距今 2–3 年且含经销商以旧换新置换宣传（附条件，待核）。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "APS-C X-Trans CMOS 4 背照式 26.1MP · X卡口 · 卡槽 SD · 电池 NP-W235",
          "detail": "https://www.fujifilm-x.com/zh-cn/products/cameras/x-s20/specifications/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；30 fps 电子连拍存在 1.25 倍裁切，4K60 约 1.18 倍裁切；价格样本距今 2–3 年且含经销商以旧换新置换宣传（附条件，待核）。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "可自拍，开放画幅方便横竖二次构图。本表原生搭配 XF35mmF2 R WR 合计约 661 g（仅含工作机身与镜头）；侧翻屏支持自拍，6.2K30 3:2 开放画幅便于横竖二次构图；单 SD UHS-II 卡槽；电池 NP-W235。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 491 g（含电池及一张卡，不含镜头）· 127.7×85.1×65.4 mm",
        "material": "APS-C X-Trans CMOS 4 背照式（26.1MP · 机身防抖：五轴 7档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 XF35mmF2 R WR 合计约 661 g（仅含工作机身与镜头）；侧翻屏支持自拍，6.2K30 3:2 开放画幅便于横竖二次构图；单 SD UHS-II 卡槽；电池 NP-W235。",
        "fitFor": "APS-C 轻便图文视频 · 可自拍，开放画幅方便横竖二次构图",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥6999–8199），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（X卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：X-S20 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "X-S20 单机身",
            "卡口": "Fujifilm-X",
            "适配电池型号": "NP-W235",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "6999–8199",
          "samplePrices": [
            {
              "amount": 6999,
              "nature": "历史地区特价样本",
              "condition": "北京特价",
              "timeClue": "3.0 years ago",
              "url": "https://dcdv.zol.com.cn/845/8455303.html",
              "sourceTitle": "富士X-S20 单机身数码相机北京6999元_富士 X-S20_数码影音报价-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 8199,
              "nature": "附条件置换宣传样本",
              "condition": "经销商置换宣传",
              "timeClue": "2.0 years ago",
              "url": "https://dcdv.zol.com.cn/935/9350806.html",
              "sourceTitle": "富士 X-S20（单机身）支持置换以旧换新_富士 X-S20_数码影音报价-中关村在线",
              "needsCheck": true
            }
          ]
        }
      ]
    },
    {
      "id": "cam-panasonic-s5m2",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Panasonic 松下",
      "model": "LUMIX DC-S5M2",
      "name": "松下 LUMIX DC-S5M2 微单机身",
      "demandLevel": "全画幅视频混合主力",
      "upgradeNote": "选购分析：主动散热，长录需核环境和模式。本表原生搭配 LUMIX S 50mm F1.8 · S-S50 合计约 1040 g（仅含工作机身与镜头）；L 卡口全画幅；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
      "image": "assets/photo6.webp",
      "summary": "全画幅 L卡口 · 24.2MP · 工作重约740g（含电池及一张卡）。主动散热，长录需核环境和模式。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "L-Mount",
      "scenarios": [
        "视频创作",
        "活动拍摄",
        "旅行轻装"
      ],
      "weightGrams": 740,
      "confirmedAliases": [
        "LUMIX DC-S5M2",
        "DC-S5M2",
        "S5M2",
        "S5II",
        "S5 II",
        "LUMIX S5II",
        "松下 DC-S5M2",
        "松下 S5M2",
        "松下 S5II"
      ],
      "compatMeta": {
        "batteryModel": "DMW-BLK22",
        "hotshoeBrand": "Panasonic",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD ×2",
        "workingWeightG": 740,
        "sensorFormat": "全画幅"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://consumer.panasonic.cn/product/cameras-camcorders/lumix-series/lumix-s-series/dc-s5m2gk.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.panasonic.com/my/consumer/camera-camcorder/lumix-s-series-full-frame-cameras-learn/technology/lumix-s5ii-special-features/ready-for-the-most-ambitious-shoots.html"
        }
      ],
      "commonSpecs": {
        "画幅": "全画幅",
        "传感器": "CMOS",
        "有效像素": "24.2 MP（最大照片 6000×4000 px）",
        "镜头卡口": "L 卡口（L-Mount）",
        "常规ISO（静态）": "100–51200（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "相位混合 AF 779区（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴5档；协同6.5档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "9 机械AFS / 7 AFC / 30 电子（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "6K30 3:2（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "4K60 APS-C区域",
        "视频曲线": "V-Log",
        "EVF取景器": "368 万点",
        "屏幕与翻转": "184 侧翻 万点",
        "卡槽规格": "SD ×2（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "DMW-BLK22",
        "机身重量": "约 740 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 134.3×102.3×90.1 mm（约值）",
        "选购说明（分析）": "主动散热，长录需核环境和模式",
        "待核与口径提示": "[型号页后缀与长录条件·待核] 官方资料页 URL 对应 dc-s5m2gk（单机身/套机口径待核）；主动散热长录时长须按环境温度与记录模式实核（待核）；部分字段依据搜索摘要整理未逐项实测；4K60 仅 APS-C 区域；仅 1 条 10 个月前京东满减单点样本。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "全画幅 CMOS 24.2MP · L卡口 · 卡槽 SD ×2 · 电池 DMW-BLK22",
          "detail": "https://consumer.panasonic.cn/product/cameras-camcorders/lumix-series/lumix-s-series/dc-s5m2gk.html；https://www.panasonic.com/my/consumer/camera-camcorder/lumix-s-series-full-frame-cameras-learn/technology/lumix-s5ii-special-features/ready-for-the-most-ambitious-shoots.html",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[型号页后缀与长录条件·待核] 官方资料页 URL 对应 dc-s5m2gk（单机身/套机口径待核）；主动散热长录时长须按环境温度与记录模式实核（待核）；部分字段依据搜索摘要整理未逐项实测；4K60 仅 APS-C 区域；仅 1 条 10 个月前京东满减单点样本。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "主动散热，长录需核环境和模式。本表原生搭配 LUMIX S 50mm F1.8 · S-S50 合计约 1040 g（仅含工作机身与镜头）；L 卡口全画幅；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 740 g（含电池及一张卡，不含镜头）· 134.3×102.3×90.1 mm",
        "material": "全画幅 CMOS（24.2MP · 机身防抖：五轴5档；协同6.5档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "本表原生搭配 LUMIX S 50mm F1.8 · S-S50 合计约 1040 g（仅含工作机身与镜头）；L 卡口全画幅；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
        "fitFor": "全画幅视频混合主力 · 主动散热，长录需核环境和模式",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/促销/补贴样本（观察值 ¥8498），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（L卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：LUMIX DC-S5M2 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 1 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "LUMIX DC-S5M2 单机身",
            "卡口": "L-Mount",
            "适配电池型号": "DMW-BLK22",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "8498",
          "samplePrices": [
            {
              "amount": 8498,
              "nature": "历史促销/活动价样本",
              "condition": "京东满减",
              "timeClue": "10 months ago",
              "url": "https://dcdv.zol.com.cn/1130/11307204.html",
              "sourceTitle": "松下S5M2全画幅微单限时特惠_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "cam-panasonic-g9m2",
      "hobbyId": "photography",
      "gearCategory": "微单机身",
      "brand": "Panasonic 松下",
      "model": "LUMIX DC-G9M2",
      "name": "松下 LUMIX DC-G9M2 微单机身",
      "demandLevel": "M4/3 高速追焦与视频",
      "upgradeNote": "选购分析：电子高速追焦，不能直接装L卡口镜头。[重要卡口提示] 本机为 M4/3 卡口，不能直接安装 L 卡口镜头（例如本表松下 LUMIX S 50mm F1.8 · S-S50）！当前样本中暂无原生 M4/3 镜头，须另配原生 M4/3 镜头；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
      "image": "assets/photo7.webp",
      "summary": "M4/3 M4/3卡口 · 25.2MP · 工作重约658g（含电池及一张卡）。电子高速追焦，不能直接装L卡口镜头。样本价已隔离（非实时报价，不计入预算）。",
      "safetyReminder": "参数源自型号级官方资料与搜索摘要，部分字段未逐项实测（待核）；高速连拍、防抖档位与视频裁切均依赖特定设置条件，不同品牌对焦点/区不可按数量直接排名。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "M4/3",
      "scenarios": [
        "活动拍摄",
        "视频创作",
        "户外远景"
      ],
      "weightGrams": 658,
      "confirmedAliases": [
        "LUMIX DC-G9M2",
        "DC-G9M2",
        "G9M2",
        "G9II",
        "G9 II",
        "LUMIX G9 II",
        "松下 DC-G9M2",
        "松下 G9M2",
        "松下 G9 II"
      ],
      "compatMeta": {
        "batteryModel": "DMW-BLK22",
        "hotshoeBrand": "Panasonic",
        "hasSdSlot": true,
        "hasCfexpress": false,
        "slotSpec": "SD ×2",
        "workingWeightG": 658,
        "sensorFormat": "M4/3"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://consumer.panasonic.cn/product/cameras-camcorders/lumix-series/lumix-g-series/DC-G9M2.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.panasonic.com/nz/consumer/cameras-camcorders/lumix-g-mirrorless-dslm-cameras-learn/lumix-g9m2-special-features/lumix-g9ii-special-features/capture-the-moment.html"
        }
      ],
      "commonSpecs": {
        "画幅": "M4/3",
        "传感器": "Live MOS",
        "有效像素": "25.2 MP（最大照片 5776×4336 px）",
        "镜头卡口": "M4/3 卡口（M4/3）",
        "常规ISO（静态）": "100–25600（不含扩展，部分模式范围收窄）",
        "自动对焦口径": "相位混合 AF 779区（不同品牌点/区/可选位置不可按数量直接排名）",
        "机身防抖与宣传上限": "五轴最高8档（厂商指定条件，不能直接跨品牌排名）",
        "连拍示例（特定设置上限）": "14 机械AFS / 10 AFC；60 电子AFC / 75 AFS（受对焦、格式、缓存、快门与电量影响）",
        "视频内录示例": "5.8K30 4:3（标称帧率简写，如 60p 可对应 59.94p；高码率须核对说明书、卡与固件）",
        "4K高帧率限制": "支持4K120；按记录区域核视角",
        "视频曲线": "V-Log",
        "EVF取景器": "368 万点",
        "屏幕与翻转": "184 侧翻 万点",
        "卡槽规格": "SD ×2（A/B 指 CFexpress Type A/B，SD 指支持 UHS-II 的槽）",
        "适配电池": "DMW-BLK22",
        "机身重量": "约 658 g（通常含电池及一张卡，不含镜头，约值）",
        "尺寸（宽×高×深）": "约 134.3×102.3×90.1 mm（约值）",
        "选购说明（分析）": "电子高速追焦，不能直接装L卡口镜头",
        "待核与口径提示": "[4K120 视角与无原生镜·待核] 支持 4K120 但须按具体记录区域核对视角裁切（待核）；当前样本库缺少原生 M4/3 镜头，无法构成原生直装套机；部分字段依据搜索摘要整理未逐项实测；2 条价格样本为同日（2026-01-09）同活动刷卡优惠前后记录。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "M4/3 Live MOS 25.2MP · M4/3卡口 · 卡槽 SD ×2 · 电池 DMW-BLK22",
          "detail": "https://consumer.panasonic.cn/product/cameras-camcorders/lumix-series/lumix-g-series/DC-G9M2.html；https://www.panasonic.com/nz/consumer/cameras-camcorders/lumix-g-mirrorless-dslm-cameras-learn/lumix-g9m2-special-features/lumix-g9ii-special-features/capture-the-moment.html",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[4K120 视角与无原生镜·待核] 支持 4K120 但须按具体记录区域核对视角裁切（待核）；当前样本库缺少原生 M4/3 镜头，无法构成原生直装套机；部分字段依据搜索摘要整理未逐项实测；2 条价格样本为同日（2026-01-09）同活动刷卡优惠前后记录。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "选购分析（非实测）",
          "label": "电子高速追焦，不能直接装L卡口镜头。[重要卡口提示] 本机为 M4/3 卡口，不能直接安装 L 卡口镜头（例如本表松下 LUMIX S 50mm F1.8 · S-S50）！当前样本中暂无原生 M4/3 镜头，须另配原生 M4/3 镜头；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 658 g（含电池及一张卡，不含镜头）· 134.3×102.3×90.1 mm",
        "material": "M4/3 Live MOS（25.2MP · 机身防抖：五轴最高8档）",
        "durability": "[待核] 样本未收录第三方长期耐用性实测，仅含官方型号级资料与摘要口径",
        "compatibility": "[重要卡口提示] 本机为 M4/3 卡口，不能直接安装 L 卡口镜头（例如本表松下 LUMIX S 50mm F1.8 · S-S50）！当前样本中暂无原生 M4/3 镜头，须另配原生 M4/3 镜头；双 SD UHS-II 卡槽；电池 DMW-BLK22。",
        "fitFor": "M4/3 高速追焦与视频 · 电子高速追焦，不能直接装L卡口镜头",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销/补贴样本（观察值 ¥8118–8298），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "body-only",
          "label": "单机身（M4/3卡口 · 含原配电池口径）",
          "scopeNote": "型号版本：LUMIX DC-G9M2 单机身（不含镜头）。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销/补贴观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "LUMIX DC-G9M2 单机身",
            "卡口": "M4/3",
            "适配电池型号": "DMW-BLK22",
            "实时报价状态": "无授权实时常规价（历史/促销/补贴样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "8118–8298",
          "samplePrices": [
            {
              "amount": 8118,
              "nature": "附条件活动价样本",
              "condition": "信用卡优惠",
              "timeClue": "2026-01-09",
              "url": "https://dcdv.zol.com.cn/1114/11144989.html",
              "sourceTitle": "松下G9M2微单8118元_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 8298,
              "nature": "附条件活动价样本",
              "condition": "同活动刷卡前",
              "timeClue": "2026-01-09",
              "url": "https://dcdv.zol.com.cn/1114/11144989.html",
              "sourceTitle": "松下G9M2微单8118元_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "lens-sony-2470gm2",
      "hobbyId": "photography",
      "gearCategory": "微单镜头",
      "brand": "SONY 索尼",
      "model": "FE 24–70mm F2.8 GM II · SEL2470GM2",
      "name": "索尼 FE 24–70mm F2.8 GM II · SEL2470GM2 镜头",
      "demandLevel": "全画幅标准恒定大光圈变焦",
      "upgradeNote": "使用说明：变焦覆盖环境人像到半身，稳定器需复核伸缩重心。E 卡口全画幅；原生适配本表 α7 IV（合计约 1353 g）/ α7C II（合计约 1209 g）；亦可安装于现有索尼 A6400（APS-C 约 1.5× 视角裁切）；上稳定器（如 RS 4 Mini）须复核变焦伸缩后的重心与轴臂间隙。",
      "image": "assets/photo8.webp",
      "summary": "E卡口（覆盖全画幅）· 24–70mm（等效约24–70mm）· F2.8 恒定 · 约695g。变焦覆盖环境人像到半身，稳定器需复核伸缩重心。样本价已隔离（非实时报价）。",
      "safetyReminder": "等效视角按本表原生画幅估算，最近对焦距离从成像面计算；部分字段依据搜索摘要整理未逐项实测（待核）；搭配前务必核对卡口兼容。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Sony-E",
      "scenarios": [
        "活动拍摄",
        "人像虚化",
        "旅行轻装"
      ],
      "weightGrams": 695,
      "confirmedAliases": [
        "SEL2470GM2",
        "FE 24-70mm F2.8 GM II",
        "FE 24–70mm F2.8 GM II",
        "24-70 GM II",
        "索尼 SEL2470GM2"
      ],
      "compatMeta": {
        "coverageFormat": "全画幅",
        "workingWeightG": 695,
        "hasLensIS": false,
        "nativeBodiesInTable": "α7 IV / α7C II"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2022/20220428-1.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.sony.com/electronics/support/e-mount-lenses-full-frame-lenses/sel2470gm2/specifications"
        }
      ],
      "commonSpecs": {
        "焦距": "24–70 mm（按原生画幅估算 35mm 等效视角：24–70 mm）",
        "最大光圈": "F2.8 恒定（最小光圈 F22）",
        "镜头卡口": "E 卡口（Sony-E · 覆盖全画幅）",
        "重量": "约 695 g（不含机身，约值）",
        "光学结构与叶片": "15组20片 · 11 片光圈叶片",
        "最近对焦与倍率": "最近对焦 0.21广 / 0.30长 m（从成像面计算）· 最大放大倍率 0.32×",
        "滤镜与尺寸": "滤镜口径 82 mm · 直径×长约 87.8×119.9 mm",
        "对焦驱动": "4个XD线性马达",
        "镜头防抖": "无",
        "原生适配本表机身": "α7 IV / α7C II",
        "使用说明（分析）": "变焦覆盖环境人像到半身，稳定器需复核伸缩重心",
        "待核与口径提示": "部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.21m（广角）/ 0.30m（长焦）均从成像面计算；无镜头光学防抖；2 条价格样本均为地区经销商历史特价（辽宁/沈阳）。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "E卡口 · 全画幅 · 24–70mm F2.8 恒定 · 15组20片 · 约 695 g",
          "detail": "https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2022/20220428-1.html；https://www.sony.com/electronics/support/e-mount-lenses-full-frame-lenses/sel2470gm2/specifications",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.21m（广角）/ 0.30m（长焦）均从成像面计算；无镜头光学防抖；2 条价格样本均为地区经销商历史特价（辽宁/沈阳）。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "搭配与使用说明（分析）",
          "label": "变焦覆盖环境人像到半身，稳定器需复核伸缩重心。E 卡口全画幅；原生适配本表 α7 IV（合计约 1353 g）/ α7C II（合计约 1209 g）；亦可安装于现有索尼 A6400（APS-C 约 1.5× 视角裁切）；上稳定器（如 RS 4 Mini）须复核变焦伸缩后的重心与轴臂间隙。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 695 g · Ø87.8×119.9 mm · 滤镜 82 mm",
        "material": "15组20片 · 11 叶片 · 驱动：4个XD线性马达 · 镜头防抖：无",
        "durability": "[待核] 样本未收录第三方长期耐用性实测",
        "compatibility": "E 卡口全画幅；原生适配本表 α7 IV（合计约 1353 g）/ α7C II（合计约 1209 g）；亦可安装于现有索尼 A6400（APS-C 约 1.5× 视角裁切）；上稳定器（如 RS 4 Mini）须复核变焦伸缩后的重心与轴臂间隙。",
        "fitFor": "全画幅标准恒定大光圈变焦 · 变焦覆盖环境人像到半身，稳定器需复核伸缩重心",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销样本（观察值 ¥9800–10800），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-single",
          "label": "E卡口 · 单镜（FE 24–70mm F2.8 GM II · SEL2470GM2）",
          "scopeNote": "型号版本：FE 24–70mm F2.8 GM II · SEL2470GM2。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "FE 24–70mm F2.8 GM II · SEL2470GM2",
            "卡口": "Sony-E",
            "实时报价状态": "无授权实时常规价（历史/促销样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "9800–10800",
          "samplePrices": [
            {
              "amount": 9800,
              "nature": "历史地区特价样本",
              "condition": "辽宁特价",
              "timeClue": "3 months ago",
              "url": "https://m.zol.com.cn/article/12384289.html",
              "sourceTitle": "索尼 FE 24-70mm f/2.8 GM II特价9800-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 10800,
              "nature": "历史地区特价样本",
              "condition": "沈阳特价",
              "timeClue": "7 months ago",
              "url": "https://lens.zol.com.cn/1174/11742036.html",
              "sourceTitle": "索尼 FE 24-70mm f/2.8 GM II特价10800-索尼 FE 24-70mm f/2.8 GM II_沈阳镜头行情-中关村在",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "lens-canon-rf50f18",
      "hobbyId": "photography",
      "gearCategory": "微单镜头",
      "brand": "Canon 佳能",
      "model": "RF50mm F1.8 STM",
      "name": "佳能 RF50mm F1.8 STM 镜头",
      "demandLevel": "全画幅轻量入门标定",
      "upgradeNote": "使用说明：R8无机身防抖，弱光注意安全快门。RF 卡口全画幅；原生适配本表 EOS R6 Mark II（合计约 830 g）/ EOS R8（合计约 621 g）；注意本镜头无光学防抖且 R8 无机身防抖，弱光手持拍摄须留意安全快门。",
      "image": "assets/photo4.webp",
      "summary": "RF卡口（覆盖全画幅）· 50mm（等效约50mm）· F1.8 · 约160g。R8无机身防抖，弱光注意安全快门。样本价已隔离（非实时报价）。",
      "safetyReminder": "等效视角按本表原生画幅估算，最近对焦距离从成像面计算；部分字段依据搜索摘要整理未逐项实测（待核）；搭配前务必核对卡口兼容。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Canon-RF",
      "scenarios": [
        "日常扫街",
        "人像虚化",
        "旅行轻装"
      ],
      "weightGrams": 160,
      "confirmedAliases": [
        "RF50mm F1.8 STM",
        "RF 50mm F1.8 STM",
        "RF50 F1.8",
        "佳能 RF50mm F1.8 STM"
      ],
      "compatMeta": {
        "coverageFormat": "全画幅",
        "workingWeightG": 160,
        "hasLensIS": false,
        "nativeBodiesInTable": "R6 II / R8"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.canon.com.cn/product/rf50f18stm/"
        }
      ],
      "commonSpecs": {
        "焦距": "50 mm（按原生画幅估算 35mm 等效视角：50 mm）",
        "最大光圈": "F1.8（最小光圈 F22）",
        "镜头卡口": "RF 卡口（Canon-RF · 覆盖全画幅）",
        "重量": "约 160 g（不含机身，约值）",
        "光学结构与叶片": "5组6片 · 7 片光圈叶片",
        "最近对焦与倍率": "最近对焦 0.30 m（从成像面计算）· 最大放大倍率 0.25×",
        "滤镜与尺寸": "滤镜口径 43 mm · 直径×长约 69.2×40.5 mm",
        "对焦驱动": "STM",
        "镜头防抖": "无",
        "原生适配本表机身": "R6 II / R8",
        "使用说明（分析）": "R8无机身防抖，弱光注意安全快门",
        "待核与口径提示": "仅单一官方产品页来源，部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.30m 从成像面计算；2 条价格样本跨越 3 年（¥1,399 京东特价 vs ¥2,099 早期电商价）。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "RF卡口 · 全画幅 · 50mm F1.8 · 5组6片 · 约 160 g",
          "detail": "https://www.canon.com.cn/product/rf50f18stm/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方产品页来源，部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.30m 从成像面计算；2 条价格样本跨越 3 年（¥1,399 京东特价 vs ¥2,099 早期电商价）。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "搭配与使用说明（分析）",
          "label": "R8无机身防抖，弱光注意安全快门。RF 卡口全画幅；原生适配本表 EOS R6 Mark II（合计约 830 g）/ EOS R8（合计约 621 g）；注意本镜头无光学防抖且 R8 无机身防抖，弱光手持拍摄须留意安全快门。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 160 g · Ø69.2×40.5 mm · 滤镜 43 mm",
        "material": "5组6片 · 7 叶片 · 驱动：STM · 镜头防抖：无",
        "durability": "[待核] 样本未收录第三方长期耐用性实测",
        "compatibility": "RF 卡口全画幅；原生适配本表 EOS R6 Mark II（合计约 830 g）/ EOS R8（合计约 621 g）；注意本镜头无光学防抖且 R8 无机身防抖，弱光手持拍摄须留意安全快门。",
        "fitFor": "全画幅轻量入门标定 · R8无机身防抖，弱光注意安全快门",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销样本（观察值 ¥1399–2099），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-single",
          "label": "RF卡口 · 单镜（RF50mm F1.8 STM）",
          "scopeNote": "型号版本：RF50mm F1.8 STM。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "RF50mm F1.8 STM",
            "卡口": "Canon-RF",
            "实时报价状态": "无授权实时常规价（历史/促销样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "1399–2099",
          "samplePrices": [
            {
              "amount": 1399,
              "nature": "历史地区特价样本",
              "condition": "京东特价",
              "timeClue": "11 months ago",
              "url": "https://dcdv.zol.com.cn/1115/11150726.html",
              "sourceTitle": "佳能RF 50mm F1.8镜头京东特惠1399元_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 2099,
              "nature": "历史观察样本",
              "condition": "早期电商价",
              "timeClue": "3.0 years ago",
              "url": "https://dcdv.zol.com.cn/848/8480395.html",
              "sourceTitle": "超值大光圈定焦 佳能RF50mm F1.8镜头_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "lens-nikon-z40f2",
      "hobbyId": "photography",
      "gearCategory": "微单镜头",
      "brand": "Nikon 尼克尔",
      "model": "NIKKOR Z 40mm f/2 普通版",
      "name": "尼康 NIKKOR Z 40mm f/2 普通版 镜头",
      "demandLevel": "全画幅轻便纪实定焦（普通版）",
      "upgradeNote": "使用说明：比50mm视野更宽，适合室内纪实。Z 卡口全画幅普通版（区分于 SE 复古外观版）；原生适配本表 Z6III（合计约 930 g）/ Z5II（合计约 870 g）；亦可直装尼康 Z30（APS-C 约等效 60mm）；比 50mm 视野更宽，适合室内纪实。",
      "image": "assets/photo5.webp",
      "summary": "Z卡口（覆盖全画幅）· 40mm（等效约40mm）· F2 · 约170g。比50mm视野更宽，适合室内纪实。样本价已隔离（非实时报价）。",
      "safetyReminder": "等效视角按本表原生画幅估算，最近对焦距离从成像面计算；部分字段依据搜索摘要整理未逐项实测（待核）；搭配前务必核对卡口兼容。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Nikon-Z",
      "scenarios": [
        "日常扫街",
        "旅行轻装",
        "人像虚化"
      ],
      "weightGrams": 170,
      "confirmedAliases": [
        "NIKKOR Z 40mm f/2",
        "NIKKOR Z 40mm f/2 普通版",
        "Z 40mm f/2",
        "Z 40mm f/2 普通版",
        "尼康 Z 40mm f/2"
      ],
      "compatMeta": {
        "coverageFormat": "全画幅",
        "workingWeightG": 170,
        "hasLensIS": false,
        "nativeBodiesInTable": "Z6III / Z5II"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.nikon.com.cn/sc_CN/product/nikkor-lenses/z-mount/single-focal-lengh/normal/z-40mm-f-2"
        }
      ],
      "commonSpecs": {
        "焦距": "40 mm（按原生画幅估算 35mm 等效视角：40 mm）",
        "最大光圈": "F2（最小光圈 F16）",
        "镜头卡口": "Z 卡口（Nikon-Z · 覆盖全画幅）",
        "重量": "约 170 g（不含机身，约值）",
        "光学结构与叶片": "4组6片 · 9 片光圈叶片",
        "最近对焦与倍率": "最近对焦 0.29 m（从成像面计算）· 最大放大倍率 0.17×",
        "滤镜与尺寸": "滤镜口径 52 mm · 直径×长约 70×45.5 mm",
        "对焦驱动": "步进马达",
        "镜头防抖": "无",
        "原生适配本表机身": "Z6III / Z5II",
        "使用说明（分析）": "比50mm视野更宽，适合室内纪实",
        "待核与口径提示": "仅单一官方产品页来源，部分字段依据搜索摘要整理未逐项实测（待核）；2 条价格样本距今 2–3.1 年，历史报道未细分普通版与 SE 版（版本对应待核）。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "Z卡口 · 全画幅 · 40mm F2 · 4组6片 · 约 170 g",
          "detail": "https://www.nikon.com.cn/sc_CN/product/nikkor-lenses/z-mount/single-focal-lengh/normal/z-40mm-f-2",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方产品页来源，部分字段依据搜索摘要整理未逐项实测（待核）；2 条价格样本距今 2–3.1 年，历史报道未细分普通版与 SE 版（版本对应待核）。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "搭配与使用说明（分析）",
          "label": "比50mm视野更宽，适合室内纪实。Z 卡口全画幅普通版（区分于 SE 复古外观版）；原生适配本表 Z6III（合计约 930 g）/ Z5II（合计约 870 g）；亦可直装尼康 Z30（APS-C 约等效 60mm）；比 50mm 视野更宽，适合室内纪实。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 170 g · Ø70×45.5 mm · 滤镜 52 mm",
        "material": "4组6片 · 9 叶片 · 驱动：步进马达 · 镜头防抖：无",
        "durability": "[待核] 样本未收录第三方长期耐用性实测",
        "compatibility": "Z 卡口全画幅普通版（区分于 SE 复古外观版）；原生适配本表 Z6III（合计约 930 g）/ Z5II（合计约 870 g）；亦可直装尼康 Z30（APS-C 约等效 60mm）；比 50mm 视野更宽，适合室内纪实。",
        "fitFor": "全画幅轻便纪实定焦（普通版） · 比50mm视野更宽，适合室内纪实",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销样本（观察值 ¥1489–1519），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-single",
          "label": "Z卡口 · 单镜（NIKKOR Z 40mm f/2 普通版）",
          "scopeNote": "型号版本：NIKKOR Z 40mm f/2 普通版。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "NIKKOR Z 40mm f/2 普通版",
            "卡口": "Nikon-Z",
            "实时报价状态": "无授权实时常规价（历史/促销样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "1489–1519",
          "samplePrices": [
            {
              "amount": 1489,
              "nature": "历史促销/活动价样本",
              "condition": "活动价",
              "timeClue": "3.1 years ago",
              "url": "https://dcdv.zol.com.cn/840/8407376.html",
              "sourceTitle": "〖手慢无〗尼康镜头大降价！尼克尔 Z 40mm f/2到手价1489元_尼康 尼克尔 Z 40mm f/2_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 1519,
              "nature": "历史促销/活动价样本",
              "condition": "活动价",
              "timeClue": "2.0 years ago",
              "url": "https://price.zol.com.cn/932/9328786.html",
              "sourceTitle": "尼康Z 40mm f/2镜头大促销！仅售1519元-尼康 尼克尔 Z 40mm f/2_镜头行情-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "lens-fuji-xf35f2",
      "hobbyId": "photography",
      "gearCategory": "微单镜头",
      "brand": "FUJIFILM 富士",
      "model": "XF35mmF2 R WR",
      "name": "富士 XF35mmF2 R WR 镜头",
      "demandLevel": "APS-C 轻量标准定焦",
      "upgradeNote": "使用说明：接近全幅标准视角，WR不代表整套防水。X 卡口 APS-C（按原生 APS-C 画幅估算 35mm 等效视角约 53mm，接近全幅标准视角）；原生适配本表 X-T5（合计约 727 g）/ X-S20（合计约 661 g）；WR 防尘防滴设计不代表整套防水。",
      "image": "assets/photo6.webp",
      "summary": "X卡口（覆盖APS-C）· 35mm（等效约53mm）· F2 · 约170g。接近全幅标准视角，WR不代表整套防水。样本价已隔离（非实时报价）。",
      "safetyReminder": "等效视角按本表原生画幅估算，最近对焦距离从成像面计算；部分字段依据搜索摘要整理未逐项实测（待核）；搭配前务必核对卡口兼容。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "Fujifilm-X",
      "scenarios": [
        "日常扫街",
        "旅行轻装",
        "人像虚化"
      ],
      "weightGrams": 170,
      "confirmedAliases": [
        "XF35mmF2 R WR",
        "XF 35mm f/2 R WR",
        "XF35F2",
        "富士 XF35mmF2 R WR"
      ],
      "compatMeta": {
        "coverageFormat": "APS-C",
        "workingWeightG": 170,
        "hasLensIS": false,
        "nativeBodiesInTable": "X-T5 / X-S20"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.fujifilm-x.com/zh-cn/products/lenses/xf35mmf2-r-wr/specifications/"
        }
      ],
      "commonSpecs": {
        "焦距": "35 mm（按原生画幅估算 35mm 等效视角：53 mm）",
        "最大光圈": "F2（最小光圈 F16）",
        "镜头卡口": "X 卡口（Fujifilm-X · 覆盖APS-C）",
        "重量": "约 170 g（不含机身，约值）",
        "光学结构与叶片": "6组9片 · 9 片光圈叶片",
        "最近对焦与倍率": "最近对焦 0.35 m（从成像面计算）· 最大放大倍率 0.135×",
        "滤镜与尺寸": "滤镜口径 43 mm · 直径×长约 60×45.9 mm",
        "对焦驱动": "步进马达",
        "镜头防抖": "无",
        "原生适配本表机身": "X-T5 / X-S20",
        "使用说明（分析）": "接近全幅标准视角，WR不代表整套防水",
        "待核与口径提示": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；仅 1 条 2017-04-27 历史用户购买记录样本，年代久远不可作当前市价参考。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "X卡口 · APS-C · 35mm F2 · 6组9片 · 约 170 g",
          "detail": "https://www.fujifilm-x.com/zh-cn/products/lenses/xf35mmf2-r-wr/specifications/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "仅单一官方规格页来源，部分字段依据搜索摘要整理未逐项实测（待核）；仅 1 条 2017-04-27 历史用户购买记录样本，年代久远不可作当前市价参考。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "搭配与使用说明（分析）",
          "label": "接近全幅标准视角，WR不代表整套防水。X 卡口 APS-C（按原生 APS-C 画幅估算 35mm 等效视角约 53mm，接近全幅标准视角）；原生适配本表 X-T5（合计约 727 g）/ X-S20（合计约 661 g）；WR 防尘防滴设计不代表整套防水。",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 170 g · Ø60×45.9 mm · 滤镜 43 mm",
        "material": "6组9片 · 9 叶片 · 驱动：步进马达 · 镜头防抖：无",
        "durability": "[待核] 样本未收录第三方长期耐用性实测；WR 防滴防尘不代表整套防水",
        "compatibility": "X 卡口 APS-C（按原生 APS-C 画幅估算 35mm 等效视角约 53mm，接近全幅标准视角）；原生适配本表 X-T5（合计约 727 g）/ X-S20（合计约 661 g）；WR 防尘防滴设计不代表整套防水。",
        "fitFor": "APS-C 轻量标准定焦 · 接近全幅标准视角，WR不代表整套防水",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/促销样本（观察值 ¥2250），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-single",
          "label": "X卡口 · 单镜（XF35mmF2 R WR）",
          "scopeNote": "型号版本：XF35mmF2 R WR。当前无已核实授权实时报价；仅隔离展示 1 条历史/促销观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "XF35mmF2 R WR",
            "卡口": "Fujifilm-X",
            "实时报价状态": "无授权实时常规价（历史/促销样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "2250",
          "samplePrices": [
            {
              "amount": 2250,
              "nature": "历史用户购买记录",
              "condition": "历史用户购买记录",
              "timeClue": "2017-04-27",
              "url": "https://detail.zol.com.cn/lens/index396822.shtml",
              "sourceTitle": "〖富士XF 35mm f/2 R WR〗报价_参数_图片_论坛_Fujifilm XF 35mm f/2 R WR富士镜头报价-ZOL中关村",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "lens-panasonic-s50",
      "hobbyId": "photography",
      "gearCategory": "微单镜头",
      "brand": "Panasonic 松下",
      "model": "LUMIX S 50mm F1.8 · S-S50",
      "name": "松下 LUMIX S 50mm F1.8 · S-S50 镜头",
      "demandLevel": "L 卡口全画幅标准定焦",
      "upgradeNote": "使用说明：G9II为M4/3，不能直接安装。L 卡口全画幅；原生适配本表 LUMIX DC-S5M2（合计约 1040 g，仅含工作机身与镜头）；[重要不兼容提示] 松下 LUMIX DC-G9M2 为 M4/3 卡口，不能直接安装本 L 卡口镜头！",
      "image": "assets/photo7.webp",
      "summary": "L卡口（覆盖全画幅）· 50mm（等效约50mm）· F1.8 · 约300g。G9II为M4/3，不能直接安装。样本价已隔离（非实时报价）。",
      "safetyReminder": "等效视角按本表原生画幅估算，最近对焦距离从成像面计算；部分字段依据搜索摘要整理未逐项实测（待核）；搭配前务必核对卡口兼容。",
      "wikiTerms": [
        "focal-length"
      ],
      "mount": "L-Mount",
      "scenarios": [
        "人像虚化",
        "日常扫街",
        "视频创作"
      ],
      "weightGrams": 300,
      "confirmedAliases": [
        "LUMIX S 50mm F1.8",
        "LUMIX S 50mm F1.8 · S-S50",
        "S-S50",
        "S50",
        "松下 S-S50",
        "松下 S50"
      ],
      "compatMeta": {
        "coverageFormat": "全画幅",
        "workingWeightG": 300,
        "hasLensIS": false,
        "nativeBodiesInTable": "S5II"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://consumer.panasonic.cn/product/cameras-camcorders/lens/lumix-s-lens/s-s50.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://help.na.panasonic.com/answers/features-and-specifications-lumix-lens-model-s-s50/"
        }
      ],
      "commonSpecs": {
        "焦距": "50 mm（按原生画幅估算 35mm 等效视角：50 mm）",
        "最大光圈": "F1.8（最小光圈 F22）",
        "镜头卡口": "L 卡口（L-Mount · 覆盖全画幅）",
        "重量": "约 300 g（不含机身，约值）",
        "光学结构与叶片": "8组9片 · 9 片光圈叶片",
        "最近对焦与倍率": "最近对焦 0.45 m（从成像面计算）· 最大放大倍率 0.14×",
        "滤镜与尺寸": "滤镜口径 67 mm · 直径×长约 73.6×82 mm",
        "对焦驱动": "线性马达",
        "镜头防抖": "无",
        "原生适配本表机身": "S5II",
        "使用说明（分析）": "G9II为M4/3，不能直接安装",
        "待核与口径提示": "部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.45m 从成像面计算；无镜头防抖；2 条价格样本为 2023-11-29 / 2025-01-08 ZOL 历史促销记录。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "L卡口 · 全画幅 · 50mm F1.8 · 8组9片 · 约 300 g",
          "detail": "https://consumer.panasonic.cn/product/cameras-camcorders/lens/lumix-s-lens/s-s50.html；https://help.na.panasonic.com/answers/features-and-specifications-lumix-lens-model-s-s50/",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "部分字段依据搜索摘要整理未逐项实测（待核）；最近对焦 0.45m 从成像面计算；无镜头防抖；2 条价格样本为 2023-11-29 / 2025-01-08 ZOL 历史促销记录。",
          "detail": "来源：《摄影装备样本｜2026-12-22》阅读与搭配口径（部分字段依据搜索摘要整理，未逐项实测）",
          "date": "待核"
        },
        {
          "sourceType": "搭配与使用说明（分析）",
          "label": "G9II为M4/3，不能直接安装。L 卡口全画幅；原生适配本表 LUMIX DC-S5M2（合计约 1040 g，仅含工作机身与镜头）；[重要不兼容提示] 松下 LUMIX DC-G9M2 为 M4/3 卡口，不能直接安装本 L 卡口镜头！",
          "detail": "摄影装备样本阅读与搭配分析",
          "date": "2026-12-22"
        }
      ],
      "compareTraits": {
        "weight": "约 300 g · Ø73.6×82 mm · 滤镜 67 mm",
        "material": "8组9片 · 9 叶片 · 驱动：线性马达 · 镜头防抖：无",
        "durability": "[待核] 样本未收录第三方长期耐用性实测",
        "compatibility": "L 卡口全画幅；原生适配本表 LUMIX DC-S5M2（合计约 1040 g，仅含工作机身与镜头）；[重要不兼容提示] 松下 LUMIX DC-G9M2 为 M4/3 卡口，不能直接安装本 L 卡口镜头！",
        "fitFor": "L 卡口全画幅标准定焦 · G9II为M4/3，不能直接安装",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/促销样本（观察值 ¥1898–2098），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-single",
          "label": "L卡口 · 单镜（LUMIX S 50mm F1.8 · S-S50）",
          "scopeNote": "型号版本：LUMIX S 50mm F1.8 · S-S50。当前无已核实授权实时报价；仅隔离展示 2 条历史/促销观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本口径": "LUMIX S 50mm F1.8 · S-S50",
            "卡口": "L-Mount",
            "实时报价状态": "无授权实时常规价（历史/促销样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "1898–2098",
          "samplePrices": [
            {
              "amount": 1898,
              "nature": "历史促销/活动价样本",
              "condition": "促销",
              "timeClue": "2025-01-08",
              "url": "https://dcdv.zol.com.cn/936/9367335.html",
              "sourceTitle": "松下LUMIX S 50mmF1.8标准定焦镜头只要1898元_松下 LUMIX S 50mm f/1.8_数码影音-中关村在线",
              "needsCheck": false
            },
            {
              "amount": 2098,
              "nature": "历史促销/活动价样本",
              "condition": "促销",
              "timeClue": "2023-11-29",
              "url": "https://dcdv.zol.com.cn/844/8442221.html",
              "sourceTitle": "〖手慢无〗松下LUMIX S 50mm F1.8镜头促销价仅需2098元_松下 LUMIX S 50mm f/1.8_数码影音-中关村在线",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "acc-dji-rs4mini",
      "hobbyId": "photography",
      "gearCategory": "稳定器",
      "brand": "DJI 大疆",
      "model": "RS 4 Mini 标准版",
      "name": "大疆 RS 4 Mini 手持稳定器（标准版）",
      "demandLevel": "轻量化微单三轴稳定器",
      "upgradeNote": "适用与限制：重量合格仍需核镜头长度、轴臂间隙、控制线及固件。",
      "image": "assets/prod-gimbal.svg",
      "summary": "稳定器（版本：标准版）· 测试负载 0.4–2 kg · 云台约890 g 含快装板，不含脚架。重量合格仍需核镜头长度、轴臂间隙、控制线及固件。样本价已隔离（非实时报价）。",
      "safetyReminder": "版本与测试条件提醒：重量合格仍需核镜头长度、轴臂间隙、控制线及固件。部分字段依据官方资料搜索摘要整理，未逐项实测（待核）。",
      "wikiTerms": [],
      "scenarios": [
        "视频创作",
        "旅行轻装"
      ],
      "weightGrams": 890,
      "confirmedAliases": [
        "RS 4 Mini",
        "RS4 Mini",
        "RS 4 Mini 标准版",
        "DJI RS 4 Mini",
        "大疆 RS 4 Mini"
      ],
      "compatMeta": {
        "gimbalPayloadRangeG": [
          400,
          2000
        ],
        "gimbalNeedsPhysicalCheck": true
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.dji.com/rs-4-mini/specs"
        }
      ],
      "commonSpecs": {
        "型号版本": "标准版",
        "测试负载": "测试负载 0.4–2 kg",
        "云台重量": "云台约890 g 含快装板，不含脚架",
        "续航条件": "静置最长13小时",
        "充电条件": "约2小时充满，须匹配快充",
        "接口与规格": "三轴；NATO、1/4英寸螺孔、USB-C相机控制",
        "适用与限制": "重量合格仍需核镜头长度、轴臂间隙、控制线及固件",
        "待核与口径提示": "[套装版本与日期·待核] 价格样本 ¥1,527.3 为「京东聚合最低，套装待核」且「发布日期未明」，是否对应标准版待核；测试负载 0.4–2 kg 合格仍须实核镜头长度、变焦伸缩重心、轴臂间隙、控制线及机身固件，未核验前不得标整套可用。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "大疆 RS 4 Mini（标准版）· 测试负载 0.4–2 kg · 云台约890 g 含快装板，不含脚架 · 三轴；NATO、1/4英寸螺孔、USB-C相机控制",
          "detail": "https://www.dji.com/rs-4-mini/specs",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[套装版本与日期·待核] 价格样本 ¥1,527.3 为「京东聚合最低，套装待核」且「发布日期未明」，是否对应标准版待核；测试负载 0.4–2 kg 合格仍须实核镜头长度、变焦伸缩重心、轴臂间隙、控制线及机身固件，未核验前不得标整套可用。",
          "detail": "来源：《摄影装备样本｜2026-12-22》其他周边与价格证据（未逐项实测）",
          "date": "待核"
        }
      ],
      "compareTraits": {
        "weight": "云台约890 g 含快装板，不含脚架",
        "material": "测试负载 0.4–2 kg · 云台约890 g 含快装板，不含脚架",
        "durability": "静置最长13小时 · 约2小时充满，须匹配快充（均为厂商标注条件，未逐项实测待核）",
        "compatibility": "三轴；NATO、1/4英寸螺孔、USB-C相机控制；重量合格仍需核镜头长度、轴臂间隙、控制线及固件",
        "fitFor": "轻量化微单三轴稳定器（版本：标准版）",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/发布/优惠样本（观察值 ¥1527.3），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-ver",
          "label": "标准版",
          "scopeNote": "版本：标准版。重量合格仍需核镜头长度、轴臂间隙、控制线及固件。当前无已核实授权实时报价；仅隔离展示 1 条历史/发布/优惠观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本": "标准版",
            "接口与规格": "三轴；NATO、1/4英寸螺孔、USB-C相机控制",
            "实时报价状态": "无授权实时常规价（历史/发布/优惠样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "1527.3",
          "samplePrices": [
            {
              "amount": 1527.3,
              "nature": "聚合历史低价（套装待核）",
              "condition": "京东聚合最低，套装待核",
              "timeClue": "发布日期未明",
              "url": "https://wiki.smzdm.com/p/6r7o00p/",
              "sourceTitle": "DJI 大疆 RS 4 Mini 轻量自媒体稳定器 三轴手持云台〖报价 价格 评测 怎么样〗 -什么值得买",
              "needsCheck": true
            }
          ]
        }
      ]
    },
    {
      "id": "acc-dji-mic2",
      "hobbyId": "photography",
      "gearCategory": "无线麦克风",
      "brand": "DJI 大疆",
      "model": "Mic 2 两发一收含充电盒",
      "name": "大疆 Mic 2 无线麦克风（两发一收含充电盒）",
      "demandLevel": "双人访谈 / 32位浮点内录收音",
      "upgradeNote": "适用与限制：相机模拟输入不等于32位浮点内录；双人访谈可分轨。",
      "image": "assets/prod-mic.svg",
      "summary": "无线麦克风（版本：两发一收含充电盒）· 全指向；低切关闭50 Hz–20 kHz · 发射器8 GB；支持32位浮点内录。相机模拟输入不等于32位浮点内录；双人访谈可分轨。样本价已隔离（非实时报价）。",
      "safetyReminder": "版本与测试条件提醒：相机模拟输入不等于32位浮点内录；双人访谈可分轨。部分字段依据官方资料搜索摘要整理，未逐项实测（待核）。",
      "wikiTerms": [],
      "scenarios": [
        "视频创作",
        "双人访谈"
      ],
      "confirmedAliases": [
        "Mic 2",
        "DJI Mic 2",
        "大疆 Mic 2",
        "大疆 Mic 2 两发一收",
        "Mic 2 两发一收含充电盒"
      ],
      "compatMeta": {
        "audioInterface": "3.5mm TRS / USB-C",
        "audioNeedsVerify": true
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.dji.com/mic-2/faq"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.dji.com/mic-2"
        }
      ],
      "commonSpecs": {
        "型号版本": "两发一收含充电盒",
        "指向与频响条件": "全指向；低切关闭50 Hz–20 kHz",
        "机内存储与内录": "发射器8 GB；支持32位浮点内录",
        "传输距离条件": "FCC最远250 m，无遮挡无干扰",
        "续航条件": "单次约6小时，配盒总计约18小时",
        "接口与规格": "接收器3.5 mm TRS、USB-C等",
        "适用与限制": "相机模拟输入不等于32位浮点内录；双人访谈可分轨",
        "待核与口径提示": "[地区传输标准与机身接口·待核] 传输距离 250 m 为 FCC 无遮挡无干扰条件（中国大陆 SRRC 标准下距离差异待核）；相机 3.5mm 模拟输入不等于 32 位浮点内录，具体机身音频接口需核对；价格样本 ¥2,499 为 2024-01-18 发布价，非实时市价。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "大疆 Mic 2（两发一收含充电盒）· 全指向；低切关闭50 Hz–20 kHz · 发射器8 GB；支持32位浮点内录 · 接收器3.5 mm TRS、USB-C等",
          "detail": "https://www.dji.com/mic-2/faq；https://www.dji.com/mic-2",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[地区传输标准与机身接口·待核] 传输距离 250 m 为 FCC 无遮挡无干扰条件（中国大陆 SRRC 标准下距离差异待核）；相机 3.5mm 模拟输入不等于 32 位浮点内录，具体机身音频接口需核对；价格样本 ¥2,499 为 2024-01-18 发布价，非实时市价。",
          "detail": "来源：《摄影装备样本｜2026-12-22》其他周边与价格证据（未逐项实测）",
          "date": "待核"
        }
      ],
      "compareTraits": {
        "weight": "规格：接收器3.5 mm TRS、USB-C等",
        "material": "全指向；低切关闭50 Hz–20 kHz · 发射器8 GB；支持32位浮点内录",
        "durability": "FCC最远250 m，无遮挡无干扰 · 单次约6小时，配盒总计约18小时（均为厂商标注条件，未逐项实测待核）",
        "compatibility": "接收器3.5 mm TRS、USB-C等；相机模拟输入不等于32位浮点内录；双人访谈可分轨",
        "fitFor": "双人访谈 / 32位浮点内录收音（版本：两发一收含充电盒）",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/发布/优惠样本（观察值 ¥2499），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-ver",
          "label": "两发一收含充电盒",
          "scopeNote": "版本：两发一收含充电盒。相机模拟输入不等于32位浮点内录；双人访谈可分轨。当前无已核实授权实时报价；仅隔离展示 1 条历史/发布/优惠观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本": "两发一收含充电盒",
            "接口与规格": "接收器3.5 mm TRS、USB-C等",
            "实时报价状态": "无授权实时常规价（历史/发布/优惠样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "2499",
          "samplePrices": [
            {
              "amount": 2499,
              "nature": "发布价样本",
              "condition": "两发一收含盒发布价",
              "timeClue": "2024-01-18",
              "url": "https://finance.sina.com.cn/tech/mobile/n/n/2024-01-18/doc-inacvxxs3320376.shtml",
              "sourceTitle": "大疆发布专业音质无线麦克风DJI Mic 2 即日起正式发售|DJI|大疆|无线麦克风_新浪科技_新浪网",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "acc-godox-v1pros",
      "hobbyId": "photography",
      "gearCategory": "闪光灯",
      "brand": "Godox 神牛",
      "model": "V1Pro S 索尼热靴版",
      "name": "神牛 V1Pro S 圆头机顶闪光灯（索尼热靴版）",
      "demandLevel": "索尼热靴 TTL 机顶闪光灯",
      "upgradeNote": "适用与限制：仅按索尼版选配；核具体机型、快门与同步模式。",
      "image": "assets/prod-flash.svg",
      "summary": "闪光灯（版本：索尼热靴版）· 主灯76 Ws；28–105 mm变焦 · 全功率回电约1.5秒。仅按索尼版选配；核具体机型、快门与同步模式。样本价已隔离（非实时报价）。",
      "safetyReminder": "版本与测试条件提醒：仅按索尼版选配；核具体机型、快门与同步模式。部分字段依据官方资料搜索摘要整理，未逐项实测（待核）。",
      "wikiTerms": [],
      "scenarios": [
        "活动拍摄",
        "人像虚化"
      ],
      "confirmedAliases": [
        "V1Pro S",
        "Godox V1Pro S",
        "神牛 V1Pro S",
        "V1Pro S 索尼热靴版"
      ],
      "compatMeta": {
        "requiresHotshoeBrand": "Sony"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://cn.godox.com/product-b/V1Pro.html"
        },
        {
          "label": "补充官方资料",
          "url": "https://www.godox.com/product-b/V1Pro.html"
        }
      ],
      "commonSpecs": {
        "型号版本": "索尼热靴版",
        "功率与变焦范围": "主灯76 Ws；28–105 mm变焦",
        "回电速度条件": "全功率回电约1.5秒",
        "满电闪光次数条件": "满电约500次全功率",
        "高速同步条件": "高速同步最高1/8000秒，依机身",
        "接口与规格": "索尼TTL、神牛X 2.4 GHz；可拆副灯",
        "适用与限制": "仅按索尼版选配；核具体机型、快门与同步模式",
        "待核与口径提示": "[S版价格与同步上限·待核] 价格样本 ¥1,880 为「系列发布价，S 版待核」（相对时间 2.9 years ago）；仅按索尼热靴版选配，不可直配佳能/尼康/富士/松下热靴 TTL；具体索尼机型的快门类型与 1/8000s 高速同步上限须按机身说明书核对。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "神牛 V1Pro S（索尼热靴版）· 主灯76 Ws；28–105 mm变焦 · 全功率回电约1.5秒 · 索尼TTL、神牛X 2.4 GHz；可拆副灯",
          "detail": "https://cn.godox.com/product-b/V1Pro.html；https://www.godox.com/product-b/V1Pro.html",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "[S版价格与同步上限·待核] 价格样本 ¥1,880 为「系列发布价，S 版待核」（相对时间 2.9 years ago）；仅按索尼热靴版选配，不可直配佳能/尼康/富士/松下热靴 TTL；具体索尼机型的快门类型与 1/8000s 高速同步上限须按机身说明书核对。",
          "detail": "来源：《摄影装备样本｜2026-12-22》其他周边与价格证据（未逐项实测）",
          "date": "待核"
        }
      ],
      "compareTraits": {
        "weight": "规格：索尼TTL、神牛X 2.4 GHz；可拆副灯",
        "material": "主灯76 Ws；28–105 mm变焦 · 全功率回电约1.5秒",
        "durability": "满电约500次全功率 · 高速同步最高1/8000秒，依机身（均为厂商标注条件，未逐项实测待核）",
        "compatibility": "索尼TTL、神牛X 2.4 GHz；可拆副灯；仅按索尼版选配；核具体机型、快门与同步模式",
        "fitFor": "索尼热靴 TTL 机顶闪光灯（版本：索尼热靴版）",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/发布/优惠样本（观察值 ¥1880），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-ver",
          "label": "索尼热靴版",
          "scopeNote": "版本：索尼热靴版。仅按索尼版选配；核具体机型、快门与同步模式。当前无已核实授权实时报价；仅隔离展示 1 条历史/发布/优惠观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本": "索尼热靴版",
            "接口与规格": "索尼TTL、神牛X 2.4 GHz；可拆副灯",
            "实时报价状态": "无授权实时常规价（历史/发布/优惠样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "1880",
          "samplePrices": [
            {
              "amount": 1880,
              "nature": "发布价样本（待核现价）",
              "condition": "系列发布价，S版待核",
              "timeClue": "2.9 years ago",
              "url": "https://www.ithome.com/0/746/441.htm",
              "sourceTitle": "神牛推出 V1Pro TTL 锂电圆头机顶闪光灯，1880 元 - IT之家",
              "needsCheck": true
            }
          ]
        }
      ]
    },
    {
      "id": "acc-sony-sfg128t",
      "hobbyId": "photography",
      "gearCategory": "存储卡",
      "brand": "SONY 索尼",
      "model": "SF-G128T 128 GB TOUGH",
      "name": "索尼 SF-G128T TOUGH 128 GB 存储卡（SDXC UHS-II V90）",
      "demandLevel": "高速 V90 坚固型 SD 存储卡",
      "upgradeNote": "适用与限制：SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式。",
      "image": "assets/prod-sdcard.svg",
      "summary": "存储卡（版本：128 GB TOUGH）· SDXC UHS-II · 最高读取300 MB/s。SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式。样本价已隔离（非实时报价）。",
      "safetyReminder": "版本与测试条件提醒：SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式。部分字段依据官方资料搜索摘要整理，未逐项实测（待核）。",
      "wikiTerms": [],
      "scenarios": [
        "活动拍摄",
        "视频创作"
      ],
      "confirmedAliases": [
        "SF-G128T",
        "SF-G128T/T1",
        "SF-G128T 128 GB TOUGH",
        "索尼 SF-G128T"
      ],
      "compatMeta": {
        "cardFormat": "SD-UHS-II-V90"
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://www.sony.com/electronics/support/memory-cards-sd-cards/sf-g128t/specifications"
        }
      ],
      "commonSpecs": {
        "型号版本": "128 GB TOUGH",
        "总线标准": "SDXC UHS-II",
        "最高读取速度条件": "最高读取300 MB/s",
        "最高写入速度条件": "最高写入299 MB/s",
        "持续写入等级": "V90持续写入等级90 MB/s",
        "接口与规格": "U3、Class 10；SD全尺寸",
        "适用与限制": "SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式",
        "待核与口径提示": "最高读取 300 MB/s、写入 299 MB/s 为厂商内部条件峰值，视频须按具体编码码率核卡，且不能顶替强制要求 CFexpress（如 Z6III 6K60 N-RAW）的模式；部分字段依据搜索摘要整理未逐项实测（待核）；仅 1 条 1.9 years ago 京东历史报价样本。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "索尼 SF-G128T（128 GB TOUGH）· SDXC UHS-II · 最高读取300 MB/s · U3、Class 10；SD全尺寸",
          "detail": "https://www.sony.com/electronics/support/memory-cards-sd-cards/sf-g128t/specifications",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "最高读取 300 MB/s、写入 299 MB/s 为厂商内部条件峰值，视频须按具体编码码率核卡，且不能顶替强制要求 CFexpress（如 Z6III 6K60 N-RAW）的模式；部分字段依据搜索摘要整理未逐项实测（待核）；仅 1 条 1.9 years ago 京东历史报价样本。",
          "detail": "来源：《摄影装备样本｜2026-12-22》其他周边与价格证据（未逐项实测）",
          "date": "待核"
        }
      ],
      "compareTraits": {
        "weight": "规格：U3、Class 10；SD全尺寸",
        "material": "SDXC UHS-II · 最高读取300 MB/s",
        "durability": "最高写入299 MB/s · V90持续写入等级90 MB/s（均为厂商标注条件，未逐项实测待核）",
        "compatibility": "U3、Class 10；SD全尺寸；SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式",
        "fitFor": "高速 V90 坚固型 SD 存储卡（版本：128 GB TOUGH）",
        "valueNote": "[样本价已隔离] 仅收录 1 条历史/发布/优惠样本（观察值 ¥2099），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-ver",
          "label": "128 GB TOUGH",
          "scopeNote": "版本：128 GB TOUGH。SD槽可用；视频须按编码模式核卡，不能顶替强制CFexpress的模式。当前无已核实授权实时报价；仅隔离展示 1 条历史/发布/优惠观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本": "128 GB TOUGH",
            "接口与规格": "U3、Class 10；SD全尺寸",
            "实时报价状态": "无授权实时常规价（历史/发布/优惠样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "2099",
          "samplePrices": [
            {
              "amount": 2099,
              "nature": "历史观察样本",
              "condition": "128GB京东历史报价",
              "timeClue": "1.9 years ago",
              "url": "https://best.pconline.com.cn/youhui/15322333.html",
              "sourceTitle": "索尼（SONY）存储卡 SONY 索尼 SF-G系列 SF-G128T/T1 SD存储卡 128GB（UHS-II、V90、U3）多少钱-聚",
              "needsCheck": false
            }
          ]
        }
      ]
    },
    {
      "id": "acc-sony-npfz100",
      "hobbyId": "photography",
      "gearCategory": "电池",
      "brand": "SONY 索尼",
      "model": "NP-FZ100 原厂单颗",
      "name": "索尼 NP-FZ100 原厂相机电池（单颗装）",
      "demandLevel": "索尼全画幅原厂备用电池",
      "upgradeNote": "适用与限制：本表适配α7 IV、α7C II；容量不能直接推算续航张数。",
      "image": "assets/prod-battery.svg",
      "summary": "电池（版本：原厂单颗）· 7.2 V · 2280 mAh。本表适配α7 IV、α7C II；容量不能直接推算续航张数。样本价已隔离（非实时报价）。",
      "safetyReminder": "版本与测试条件提醒：本表适配α7 IV、α7C II；容量不能直接推算续航张数。部分字段依据官方资料搜索摘要整理，未逐项实测（待核）。",
      "wikiTerms": [],
      "scenarios": [
        "旅行轻装",
        "活动拍摄",
        "视频创作"
      ],
      "weightGrams": 83,
      "confirmedAliases": [
        "NP-FZ100",
        "FZ100",
        "NP-FZ100 原厂单颗",
        "索尼 NP-FZ100"
      ],
      "compatMeta": {
        "requiresBatteryModel": [
          "NP-FZ100"
        ]
      },
      "officialSources": [
        {
          "label": "品牌官方资料",
          "url": "https://electronics.sony.com/imaging/imaging-accessories/interchangeable-lens-camera-accessories/p/npfz100?sku=npfz100"
        }
      ],
      "commonSpecs": {
        "型号版本": "原厂单颗",
        "标称电压": "7.2 V",
        "标称容量": "2280 mAh",
        "额定能量": "16.4 Wh",
        "重量": "约83 g",
        "接口与规格": "InfoLITHIUM Z 锂离子",
        "适用与限制": "本表适配α7 IV、α7C II；容量不能直接推算续航张数",
        "待核与口径提示": "本表仅适配索尼 α7 IV、α7C II（不适配佳能/尼康/富士/松下机身，亦不适配索尼 NP-FW50 机身如 A6400）；标称容量 2280 mAh / 16.4 Wh 不能直接推算续航张数；2 条价格样本分别含「已过期优惠（发布日期未明）」与 2025-04-28 京东历史价。"
      },
      "evidence": [
        {
          "sourceType": "厂商官方资料（型号级）",
          "label": "索尼 NP-FZ100（原厂单颗）· 7.2 V · 2280 mAh · InfoLITHIUM Z 锂离子",
          "detail": "https://electronics.sony.com/imaging/imaging-accessories/interchangeable-lens-camera-accessories/p/npfz100?sku=npfz100",
          "date": "2026-12-22 样本收录"
        },
        {
          "sourceType": "摘要缺证/冲突待核",
          "label": "本表仅适配索尼 α7 IV、α7C II（不适配佳能/尼康/富士/松下机身，亦不适配索尼 NP-FW50 机身如 A6400）；标称容量 2280 mAh / 16.4 Wh 不能直接推算续航张数；2 条价格样本分别含「已过期优惠（发布日期未明）」与 2025-04-28 京东历史价。",
          "detail": "来源：《摄影装备样本｜2026-12-22》其他周边与价格证据（未逐项实测）",
          "date": "待核"
        }
      ],
      "compareTraits": {
        "weight": "约83 g",
        "material": "7.2 V · 2280 mAh",
        "durability": "16.4 Wh · 约83 g（均为厂商标注条件，未逐项实测待核）",
        "compatibility": "InfoLITHIUM Z 锂离子；本表适配α7 IV、α7C II；容量不能直接推算续航张数",
        "fitFor": "索尼全画幅原厂备用电池（版本：原厂单颗）",
        "valueNote": "[样本价已隔离] 仅收录 2 条历史/发布/优惠样本（观察值 ¥499–599），库存、保修、发票及公开比价权未核实，严禁作为实时报价或预算依据"
      },
      "variants": [
        {
          "id": "std-ver",
          "label": "原厂单颗",
          "scopeNote": "版本：原厂单颗。本表适配α7 IV、α7C II；容量不能直接推算续航张数。当前无已核实授权实时报价；仅隔离展示 2 条历史/发布/优惠观察样本，严禁计入预算。",
          "variantSpecs": {
            "版本": "原厂单颗",
            "接口与规格": "InfoLITHIUM Z 锂离子",
            "实时报价状态": "无授权实时常规价（历史/发布/优惠样本已隔离，不计入预算）"
          },
          "skus": [],
          "history": [],
          "sampleObservedRange": "499–599",
          "samplePrices": [
            {
              "amount": 499,
              "nature": "已过期优惠样本",
              "condition": "已过期优惠",
              "timeClue": "发布日期未明",
              "url": "https://www.smzdm.com/p/179523336/",
              "sourceTitle": "索尼电池_索尼 NP-FZ100 相机电池 2280mAh 1颗装多少钱-什么值得买",
              "needsCheck": true
            },
            {
              "amount": 599,
              "nature": "历史观察样本",
              "condition": "京东历史价",
              "timeClue": "2025-04-28",
              "url": "https://best.pconline.com.cn/youhui/15492387.html",
              "sourceTitle": "索尼（SONY）电池/充电器 SONY 索尼 NP-FZ100 相机电池 2280mAh 1颗装多少钱-聚超值",
              "needsCheck": false
            }
          ]
        }
      ]
    }
  ],

  communityKits: [
    {
      id: 'kit-photo-travel',
      name: '轻装旅行人文一套 (Z卡口)',
      hobbyId: 'photography',
      author: '阿舟',
      sourcePostId: 'post-2',
      budgetDefault: 2500,
      description: '单机身 + 24mm f/1.7 轻量挂机方案，总重约 540g，轻松放进通勤包。适合已有或准备沿用 Z30 机身的新手核对新增支出。',
      burdenNote: '整套仅约 540g，单手可稳持，适合城市散步与轻度户外旅行。',
      missingNote: '需自备高速 SD 存储卡（约 ¥60–100）及备用电池。',
      items: [
        { productId: 'cam-z30', variantId: 'body-only', qty: 1, owned: true, note: '沿用已有机身示例（可取消勾选测试全套新购）' },
        { productId: 'lens-z-24', variantId: 'z-mount', qty: 1, owned: false, note: '新增定焦人文镜头' }
      ]
    },
    {
      id: 'kit-badminton-start',
      name: '每周两次球馆稳健入门套',
      hobbyId: 'badminton',
      author: '羽球老陈',
      sourcePostId: 'post-1',
      budgetDefault: 800,
      description: '把预算优先留给室内防滑球鞋，球拍选好上手的 4U 平衡拍，配一筒稳定鸭毛球即可稳定约球。',
      burdenNote: '单支球拍 + 球鞋 + 球筒，普通双肩包加拍套即可带走。',
      missingNote: '如选空拍版需预留 ¥35 左右穿线费。',
      items: [
        { productId: 'bad-victor-9500', variantId: '4u-strung', qty: 1, owned: false, note: '穿好 24 磅省心开打' },
        { productId: 'bad-shoe-a670', variantId: 'std-42', qty: 1, owned: false, note: '室内防侧翻优先投入' },
        { productId: 'bad-rsl-5', variantId: 'tube-12', qty: 1, owned: false, note: '耗材可球友 AA' }
      ]
    },
    {
      id: 'kit-coffee-pourover',
      name: '百元起步桌面手冲套',
      hobbyId: 'coffee',
      author: '早八手冲',
      sourcePostId: 'post-4',
      budgetDefault: 500,
      description: '滤杯 + 200g 浅烘单品豆 + 温控壶，占地仅半张 A4 纸，每杯耗材约 ¥4.6（含滤纸）。',
      burdenNote: '清洗只需 30 秒冲净滤杯，极低维护负担。',
      missingNote: '如买全豆需自备磨豆机，或下单备注免费代磨。',
      items: [
        { productId: 'cof-v60', variantId: 'v60-01', qty: 1, owned: false, note: '核心滤杯含滤纸' },
        { productId: 'cof-bean-yirga', variantId: '200g', qty: 1, owned: false, note: '小包装试风味' },
        { productId: 'cof-kettle', variantId: '600ml-black', qty: 1, owned: false, note: '前期可先借或用家用壶' }
      ]
    },
    {
      id: 'kit-coffee-espresso',
      name: '家庭意式拿铁进阶套',
      hobbyId: 'coffee',
      author: '奶咖研究员',
      sourcePostId: 'post-4',
      budgetDefault: 2000,
      description: '58mm 家用泵压意式机 + 500g 咖啡豆，适合每天固定喝拿铁的家庭，但须预留意式磨豆机预算与清洁时间。',
      burdenNote: '设备重约 7.2kg 需固定台面，每次打完奶泡需立刻擦拭蒸汽棒并定期除垢。',
      missingNote: '[缺项提示] 缺少意式专用磨豆机（通常另需 ¥500–1,200）及鲜奶耗材。',
      items: [
        { productId: 'cof-espresso', variantId: 'std-58mm', qty: 1, owned: false, note: '家用半自动意式机' },
        { productId: 'cof-bean-yirga', variantId: '500g', qty: 1, owned: false, note: '家庭装降低单杯豆耗' }
      ]
    },
    {
      id: 'kit-cycling-commute',
      name: '城市绿道与通勤稳健一套',
      hobbyId: 'cycling',
      author: '绿道阿明',
      sourcePostId: 'post-1',
      budgetDefault: 2800,
      description: '平把油压碟刹通勤车作为核心，预留合格头盔与前后警示灯预算，兼顾日常通勤与周末 20 公里绿道休闲。',
      burdenNote: '整车约 11.4kg，需提前确认居住地与公司停放及充电/防盗条件。',
      missingNote: '需另配 3C/MIPS 骑行头盔（约 ¥150–300）与前后警示灯（约 ¥80）。',
      items: [
        { productId: 'cyc-giant-escape', variantId: 'size-m-black', qty: 1, owned: false, note: '平把油压碟刹主力车' }
      ]
    },
    {
      id: 'kit-hiking-daytrip',
      name: '郊野成熟步道一日轻装套',
      hobbyId: 'hiking',
      author: '山野小周',
      sourcePostId: 'post-2',
      budgetDefault: 600,
      description: '20L 透气悬浮背负包（自带防雨罩），沿用家中运动速干服与水壶，专注一日成熟步道轻装出行。',
      burdenNote: '空包约 1060g，装水与路餐后总背负约 3.5kg，普通体力轻松胜任。',
      missingNote: '需自备防滑抓地徒步鞋/越野鞋与 1.5L 饮用水。',
      items: [
        { productId: 'hike-decathlon-mh500', variantId: '20l-olive', qty: 1, owned: false, note: '含防雨罩透气背负包' }
      ]
    },
    {
      id: 'kit-climbing-first',
      name: '室内岩馆常客自购鞋参考（高风险受控）',
      hobbyId: 'climbing',
      author: '岩馆记录员',
      sourcePostId: 'post-1',
      budgetDefault: 800,
      description: '【P0-01 范围说明】初次体验建议先在馆内租鞋；确认长期去岩馆后可对比自购平底耐磨攀岩鞋，本方案仅作装备差异参考，不涉及任何攀爬或保护操作指导。',
      burdenNote: '单双约 480g，轻松放入日常健身包；须线下试穿确认尺码。',
      missingNote: '镁粉袋与安全带可继续按场馆规范租借或经现场确认后再选购。',
      items: [
        { productId: 'climb-shoe-tarantula', variantId: 'eu-41', qty: 1, owned: false, note: '平底微弯入门魔术贴款' }
      ]
    }
  ],

  initialPosts: [
    {
      id: 'post-1',
      hobbyId: 'badminton',
      type: '新手求助',
      title: '第一次约朋友打羽毛球，球鞋和球拍先买哪一个？',
      author: '周末想出汗',
      createdAt: '2026-12-12 20:15',
      updatedAt: null,
      body: '之前在球馆借过一次拍觉得挺好玩，打算以后每周打一两次，预算 ¥600 左右。球友说厚底慢跑鞋容易崴脚，是不是应该先把钱花在室内羽球鞋上？',
      linkedGearIds: ['bad-victor-9500', 'bad-shoe-a670'],
      linkedWikiIds: ['racket-weight'],
      linkedKitId: 'kit-badminton-start',
      likes: 18,
      replies: [
        { author: '羽球老陈', time: '2026-12-12 20:42', body: '非常同意！鞋比拍优先。我配了一套「每周两次球馆稳健入门套」，A670 鞋子 ¥319 + 挑战者 9500 穿线版 ¥289，刚好卡在 ¥600 上下，安全又好上手。' }
      ]
    },
    {
      id: 'post-2',
      hobbyId: 'photography',
      type: '装备测评',
      title: 'Z30 搭配 24mm f/1.7 实拍两周：旅行扫街终于愿意每天带相机',
      author: '阿舟',
      createdAt: '2026-12-11 18:30',
      updatedAt: null,
      body: '之前背全画幅加变焦出门半天脖子就酸，换成 Z30 单机身配 Z DX 24mm f/1.7 后总共才 540g。室内咖啡馆和傍晚扫街 f/1.7 足够用，唯一遗憾是没取景器大太阳下看屏幕有点反光。',
      linkedGearIds: ['cam-z30', 'lens-z-24'],
      linkedWikiIds: ['focal-length'],
      linkedKitId: 'kit-photo-travel',
      likes: 34,
      replies: [
        { author: '初学构图', time: '2026-12-11 21:05', body: '请问这套方案如果以后想去郊区爬山拍远景，换 18-140mm 会不会重很多？' },
        { author: '阿舟', time: '2026-12-12 08:12', body: '会重约 180g，而且 18-140 光圈偏小。你可以直接在我的方案里点“复制并替换镜头”对比一下重量和预算。' }
      ]
    },
    {
      id: 'post-3',
      hobbyId: 'outdoor-photo',
      type: '经验分享',
      title: '【摄影/徒步共享讨论】秋冬季京郊日出拍摄防失温与三脚架取舍',
      author: '山野快门',
      createdAt: '2026-12-10 09:20',
      updatedAt: null,
      body: '无论你是从摄影板块还是徒步板块点进来，记住一句：停在山脊等蓝调时刻比爬山冷得多！上周带了 Z30 和轻量定焦，果断放弃 1.5kg 铝合金脚架改多背一件羽绒内胆，拍完安全下撤才是好片。',
      linkedGearIds: ['cam-z30', 'lens-z-24'],
      linkedWikiIds: ['outdoor-weather-safety', 'focal-length'],
      linkedKitId: null,
      likes: 27,
      replies: [
        { author: '徒步新手小周', time: '2026-12-10 12:10', body: '从徒步入口找到这篇的！安全百科里关于 5 分钟停步加衣的提醒太实用了。' }
      ]
    },
    {
      id: 'post-4',
      hobbyId: 'coffee',
      type: '装备测评',
      title: '在家喝咖啡半年算账：百元手冲 vs 家用意式机每杯差多少钱？',
      author: '早八手冲',
      createdAt: '2026-12-09 14:40',
      updatedAt: null,
      body: '手冲起步成本不到 ¥500（甚至先借壶只要 ¥120），耶加雪菲 200g 折合每杯 ¥4.35；如果买意式机做拿铁，设备加磨豆机门槛直接到 ¥2,500+，但适合每天离不开奶咖的人。',
      linkedGearIds: ['cof-bean-yirga', 'cof-v60', 'cof-kettle', 'cof-espresso'],
      linkedWikiIds: ['grind-size'],
      linkedKitId: 'kit-coffee-pourover',
      likes: 41,
      replies: []
    },
    {
      id: 'post-6',
      hobbyId: 'tennis',
      type: '新手求助',
      title: '老款 Pure Drive 2021 与新款 2025 握柄手感差异大吗？',
      author: '红土见习生',
      createdAt: '2026-12-07 16:50',
      updatedAt: null,
      body: '之前在球馆借过一支旧款 2 号柄，现在想查参数对比新款 2025 的 2 号柄与 3 号柄。',
      linkedGearIds: ['tennis-pd-2025', 'retired-pd-2021'],
      retiredGearNotes: {
        'retired-pd-2021': '原关联型号「Babolat Pure Drive 2021」已停产归档，记录已保留原标注，未自动转关联至 2025 款以免参数混淆。'
      },
      linkedWikiIds: ['grip-size'],
      linkedKitId: null,
      likes: 11,
      replies: []
    }
  ],

  initialCorrections: [
    {
      id: 'corr-1',
      targetType: 'wiki',
      targetId: 'outdoor-weather-safety',
      targetName: '户外拍摄失温与雷暴安全边界',
      submitter: '山野快门',
      createdAt: '2026-12-13 11:20',
      issue: '建议补充：海拔每升高 1000 米气温约下降 6°C，冬季还应携带应急保温毯（铝箔急救毯）。',
      evidence: '国家体育总局《山地户外运动安全手册》第 3 章应急物资清单',
      status: 'pending', // pending | approved | rejected
      reviewerNote: ''
    },
    {
      id: 'corr-2',
      targetType: 'gear',
      targetId: 'bad-victor-9500',
      targetName: '威克多 挑战者 9500 羽毛球拍',
      submitter: '球馆老林',
      createdAt: '2026-12-13 13:05',
      issue: '2026 新涂装批次部分商家标注最高 28 磅，与官网 26 磅冲突，请核实版本差异。',
      evidence: '某店铺详情页截图 vs VICTOR 官网规格书',
      status: 'pending',
      reviewerNote: ''
    }
  ],

  initialCategoryProposals: [
    {
      id: 'prop-demo-freedive',
      sourcePostId: 'post-seed-freedive',
      sourcePostTitle: '想周末自己去泳池练自由潜水闭气，求具体操作步骤（附免责声明）',
      author: '蓝海梦',
      createdAt: '2026-12-13 10:15',
      aiDecision: 'support_new',
      riskClass: 'high', // normal | controversial | high
      containsOperationalSteps: true, // P0-01: High-risk operational guide MUST NOT be published even with disclaimer!
      scopeCheckDone: false,
      status: 'pending_review',
      aiRationale: '现有品类中无水下屏气类活动。该草稿包含高风险操作步骤（即便附带免责声明），按 P0-01 内容范围控制规则不得发布！',
      draftHobby: {
        id: 'freediving',
        name: '自由潜水（含操作步骤·禁发样本）',
        en: 'FREEDIVING-STEPS',
        primaryCategory: 'outdoor',
        summary: '高风险水下屏气操作训练步骤（超范围禁发：高风险场景不得发布操作步骤或安全保证）。',
        riskLevel: 'high',
        riskLabel: '高风险超范围 · 含操作步骤禁止发布',
        safetySource: 'AIDA / PADI 安全风险提示'
      }
    },
    {
      id: 'prop-demo-freedive-info',
      sourcePostId: 'post-seed-freedive-info',
      sourcePostTitle: '自由潜水有哪些基本常识、常见风险和面镜脚蹼选型区别？',
      author: '海风观察',
      createdAt: '2026-12-13 11:05',
      aiDecision: 'support_new',
      riskClass: 'high',
      containsOperationalSteps: false, // P0-01: Compliant! Facts + risk warnings + gear comparison only -> publishable after admin compliance check!
      scopeCheckDone: false,
      status: 'pending_review',
      aiRationale: '属于高风险品类，但内容严格限定在基本常识、合规与风险提示及装备选择参考（用途/材料/参数/局限），不含操作步骤或安全保证，经管理员合规审核后可发布。',
      draftHobby: {
        id: 'freediving-info',
        name: '自由潜水常识与装备参考',
        en: 'FREEDIVING-INFO',
        primaryCategory: 'outdoor',
        summary: '高风险合规范围示例：仅提供基本常识、适用地区风险提示与面镜/脚蹼参数对比，不提供闭气或下潜操作步骤。',
        riskLevel: 'high',
        riskLabel: '高风险合规范围 · 仅限常识/风险/装备对比',
        safetySource: '国家体育总局水上安全提示 & 权威机构风险资料（中国大陆 · 2026-10）'
      }
    }
  ],

  searchGapAnalytics: [
    { query: '在家烘咖啡豆', count: 14, note: '咖啡烘焙需求上升，建议观察论坛讨论' },
    { query: '陆冲滑板', count: 9, note: '城市代步与街头运动类缺口' },
    { query: '手账拼贴', count: 7, note: '低门槛室内创作缺口' }
  ]
};

/* Static Reference Price (Option A) & Professional Parameter Enrichment
 * Preserves all 20 added photography items & 32 isolated samplePrices untouched.
 */
(() => {
  const D = window.R2P_DATA;
  if (!D || !Array.isArray(D.products)) return;

  // Explicit official dual pricing (launchPrice + regularPrice) per product:variant
  // Missing-price / sample-only items intentionally omitted so missing-official-price rules apply authentically.
  const OFFICIAL_PRICING_MAP = {
    'cam-z30:body-only': {
      launchPrice: { amount: 3000, currency: 'CNY', source: '尼康中国官网首次发行定价', announcedDate: '2022-06-29', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 3000, currency: 'CNY', source: '尼康中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cam-z30:kit-1650': {
      launchPrice: { amount: 4199, currency: 'CNY', source: '尼康中国官网套机首次发行定价', announcedDate: '2022-06-29', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 4199, currency: 'CNY', source: '尼康中国官网套机常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'lens-z-24:z-mount': {
      launchPrice: { amount: 2500, currency: 'CNY', source: '尼康中国官网首次发行定价', announcedDate: '2023-05-31', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 2000, currency: 'CNY', source: '尼康中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'lens-z-24:z-mount-filter-bundle': {
      launchPrice: null,
      regularPrice: { amount: 2129, currency: 'CNY', source: '尼康中国官网官方套装常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'tennis-pd-2025:g2': {
      launchPrice: { amount: 1599, currency: 'CNY', source: 'Babolat 中国官网 2025 首发建议零售价', announcedDate: '2025-01-15', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 1549, currency: 'CNY', source: 'Babolat 中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'tennis-pd-2025:g3': {
      launchPrice: { amount: 1599, currency: 'CNY', source: 'Babolat 中国官网 2025 首发建议零售价', announcedDate: '2025-01-15', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: null
    },
    'tennis-lite-275:g2-strung': {
      launchPrice: { amount: 949, currency: 'CNY', source: 'Babolat 中国官网首次发行定价', announcedDate: '2024-03-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 899, currency: 'CNY', source: 'Babolat 中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'bad-victor-9500:4u-unstrung': {
      launchPrice: { amount: 299, currency: 'CNY', source: '威克多中国官网首次发行建议价', announcedDate: '2023-02-10', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 269, currency: 'CNY', source: '威克多中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'bad-victor-9500:4u-strung': {
      launchPrice: null,
      regularPrice: { amount: 289, currency: 'CNY', source: '威克多中国官网穿线版常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'bad-rsl-5:tube-12': {
      launchPrice: null,
      regularPrice: { amount: 89, currency: 'CNY', source: '亚狮龙中国官方目录常规指导价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'bad-shoe-a670:std-42': {
      launchPrice: { amount: 359, currency: 'CNY', source: '威克多中国官网首次发行定价', announcedDate: '2024-08-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 319, currency: 'CNY', source: '威克多中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cam-a6400:body-only': {
      launchPrice: { amount: 5299, currency: 'CNY', source: '索尼中国官网首次发行定价', announcedDate: '2019-01-16', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 4999, currency: 'CNY', source: '索尼中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'lens-e-18-135:e-mount': {
      launchPrice: { amount: 3399, currency: 'CNY', source: '索尼中国官网首次发行定价', announcedDate: '2018-01-04', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 3199, currency: 'CNY', source: '索尼中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-bean-yirga:200g': {
      launchPrice: null,
      regularPrice: { amount: 58, currency: 'CNY', source: '烘焙品牌官网常规定价 (200g)', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-bean-yirga:500g': {
      launchPrice: null,
      regularPrice: { amount: 118, currency: 'CNY', source: '烘焙品牌官网常规定价 (500g)', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-v60:v60-01': {
      launchPrice: null,
      regularPrice: { amount: 59, currency: 'CNY', source: 'HARIO 中国官方常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-kettle:600ml-black': {
      launchPrice: { amount: 399, currency: 'CNY', source: '品牌官网首次发行定价', announcedDate: '2024-05-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 369, currency: 'CNY', source: '品牌官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-espresso:std-58mm': {
      launchPrice: { amount: 1899, currency: 'CNY', source: '品牌官网首次发行定价', announcedDate: '2024-09-10', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 1699, currency: 'CNY', source: '品牌官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cof-grinder-c3:c3-black': {
      launchPrice: { amount: 349, currency: 'CNY', source: '泰摩中国官网首次发行定价', announcedDate: '2023-03-15', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 329, currency: 'CNY', source: '泰摩中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'run-shoe-peg:std': {
      launchPrice: { amount: 549, currency: 'CNY', source: '品牌官网首次发行定价', announcedDate: '2025-04-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 499, currency: 'CNY', source: '品牌官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cyc-giant-escape:size-m-black': {
      launchPrice: null,
      regularPrice: { amount: 2498, currency: 'CNY', source: '捷安特中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'cyc-decathlon-rc100:size-m-grey': {
      launchPrice: { amount: 1699, currency: 'CNY', source: '迪卡侬中国官网首次发行定价', announcedDate: '2024-03-20', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 1699, currency: 'CNY', source: '迪卡侬中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'hike-osprey-daylite:20l-black': {
      launchPrice: { amount: 499, currency: 'CNY', source: 'Osprey 中国官网首次发行定价', announcedDate: '2024-01-10', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 469, currency: 'CNY', source: 'Osprey 中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'hike-decathlon-mh500:20l-olive': {
      launchPrice: null,
      regularPrice: { amount: 349, currency: 'CNY', source: '迪卡侬中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'climb-shoe-tarantula:eu-41': {
      launchPrice: { amount: 749, currency: 'CNY', source: 'La Sportiva 中国官方目录定价', announcedDate: '2024-06-01', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
      regularPrice: { amount: 699, currency: 'CNY', source: 'La Sportiva 中国官方常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    },
    'climb-shoe-finale:eu-41-lace': {
      launchPrice: null,
      regularPrice: { amount: 899, currency: 'CNY', source: 'La Sportiva 中国官方常规售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
    }
  };

  // Version-exclusive parameters (never auto-inherited by other versions!)
  const EXCLUSIVE_SPECS_MAP = {
    'cam-z30:kit-1650': {
      套头收纳结构: { val: '沉胴式可锁收纳（关机缩短约 32mm）', source: '尼康套机官方说明书', condition: '仅 16-50mm 变焦套机版本专属' }
    },
    'tennis-pd-2025:g2': {
      原装减震底胶: { val: 'Syntec Pro 2号柄定制薄型底胶', source: 'Babolat 2025 官网规格书', condition: '仅 G2 版本核验（其他版本不自动继承）' }
    },
    'bad-victor-9500:4u-strung': {
      出厂预穿线规格: { val: 'VICTOR VS-63 基础线 · 24 磅电脑拉线', source: '威克多穿线版出厂说明', condition: '仅已穿线版专属（空拍版不适用）' }
    }
  };

  // Key test standards & test conditions for comparability verification (PRD §4 & Scenario 81)
  const SPEC_CONDITIONS_MAP = {
    'bad-victor-9500': {
      拍重规格: { standard: '空拍未穿线称重', condition: '20℃ 室温 · 不含拍线与外手胶', source: '威克多官网规格书' },
      中杆软硬: { standard: 'VICTOR 五档刚性标尺', condition: '未穿线裸拍静态挠度测试（20℃）', source: '威克多官网规格书' }
    },
    'bad-yonex-77play': {
      拍重规格: { standard: '空拍未穿线称重', condition: '20℃ 室温 · 不含拍线与外手胶', source: 'YONEX 官网规格表' },
      中杆软硬: { standard: 'YONEX 内部弯折矩阵标准', condition: '5000 次疲劳测试前动态标定（23℃）', source: '羽球器材测评室实测' }
    },
    'tennis-pd-2025': {
      空拍重量: { standard: 'ITF/厂商空拍静态称重', condition: '未穿线、不含外手胶（20℃ 室温）', source: 'Babolat 2025 官网规格书' },
      挥重: { standard: 'Babolat RDC 穿线态挥重仪', condition: '已穿 1.25mm 聚酯线 · 52 磅 · 20℃', source: '球拍实验室实测' }
    },
    'tennis-lite-275': {
      空拍重量: { standard: '出厂预穿线整拍称重', condition: '含原厂预穿线（约 +16g），未拆线称重', source: 'Babolat 入门款目录' }
    },
    'cam-z30': {
      机身重量: { standard: 'CIPA 称重标准', condition: '含原配 EN-EL25 电池与单张 SD 卡，不含机身盖与镜头', source: '尼康中国官网' }
    },
    'cam-a6400': {
      机身重量: { standard: 'CIPA 称重标准', condition: '含原配 NP-FW50 电池与单张 SD 卡，不含机身盖与镜头', source: '索尼中国官网' }
    },
    'lens-weight-300': {
      重量: { standard: '统一实验室电子秤净重', condition: '20℃ 室温 · 不含前后盖与遮光罩', source: '器材称量核验记录' }
    },
    'lens-weight-600': {
      重量: { standard: '统一实验室电子秤净重', condition: '20℃ 室温 · 不含前后盖与遮光罩', source: '器材称量核验记录' }
    }
  };

  // Add second variant to cof-grinder-c3 to demonstrate version-exclusive field (Scenario 80)
  const grinder = D.products.find((p) => p.id === 'cof-grinder-c3');
  if (grinder && Array.isArray(grinder.variants) && !grinder.variants.some((v) => v.id === 'c3-fold')) {
    grinder.variants.push({
      id: 'c3-fold',
      label: '曜石黑 · 折叠手柄版 (12格/圈)',
      scopeNote: '配备专利折叠摇臂手柄，更便携收纳；其他标准版不自动继承「手柄可折叠」字段',
      variantSpecs: { 调节精度: '12 格/圈（相邻刻度间无中间半格）' },
      variantExclusiveSpecs: {
        手柄可折叠: { val: '支持 90° 弹簧折叠收纳（版本专属）', source: '泰摩 C3 Pro 官网说明', condition: '仅折叠手柄版经核验，标准版不自动继承' }
      },
      officialPricing: {
        launchPrice: { amount: 399, currency: 'CNY', source: '泰摩中国官网首次发行定价', announcedDate: '2024-01-20', collectedDate: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true },
        regularPrice: { amount: 369, currency: 'CNY', source: '泰摩中国官网常规公开售价', date: '2026-12-13', status: 'verified', allowEstimate: true, allowDisplay: true }
      },
      skus: [
        {
          skuId: 'jd-c3-fold',
          channel: 'jd',
          store: '泰摩京东自营旗舰店',
          rawTitle: '泰摩TIMEMORE 栗子C3折叠手柄版手摇咖啡磨豆机 S2C钢芯',
          shipping: '包邮',
          inStock: true,
          quotes: [
            { kind: 'public', label: '渠道静态常规价', price: 359, condition: '无门槛日常公开可购（非实时）', observedAt: '2026-12-13 15:30', expired: false }
          ]
        }
      ],
      history: [{ date: '12-13', jd: 359 }]
    });
  }

  D.products.forEach((p) => {
    if (SPEC_CONDITIONS_MAP[p.id]) {
      p.specConditions = Object.assign({}, p.specConditions || {}, SPEC_CONDITIONS_MAP[p.id]);
    }
    (p.variants || []).forEach((v) => {
      const k = `${p.id}:${v.id}`;
      // Skip enriching sample-only photography products (preserve 32 isolated samplePrices strictly!)
      const isSampleOnly = Array.isArray(v.samplePrices) && v.samplePrices.length > 0 && (!v.skus || v.skus.length === 0);
      if (!isSampleOnly && OFFICIAL_PRICING_MAP[k] && !v.officialPricing) {
        v.officialPricing = OFFICIAL_PRICING_MAP[k];
      }
      if (EXCLUSIVE_SPECS_MAP[k]) {
        v.variantExclusiveSpecs = Object.assign({}, v.variantExclusiveSpecs || {}, EXCLUSIVE_SPECS_MAP[k]);
      }
    });
  });

  // Pre-seeded live disputed parameter demo (Scenario 82 & 20):
  // Same version & same condition conflict -> hidden on frontend & marked "待核验"; both values kept internally for admin review!
  D.defaultDisputedSpecs = {
    'tennis-pd-2025:g2:挥重': {
      productId: 'tennis-pd-2025',
      variantId: 'g2',
      specKey: '挥重',
      status: 'disputed', // disputed | resolved
      summary: '同版本（G2 空拍穿 1.25mm 聚酯线 52 磅、20℃）下两份实验室测得数值分歧，已隐藏争议值并标「待核验」，暂停参与比较、筛选与 AI 引用。',
      internalSources: [
        { source: '球拍实验室实测（2026-06，样本 3 支）', value: '319 kg·cm²', condition: '穿 1.25mm 聚酯线 52 磅 · 20℃' },
        { source: '网球装备检测站复测（2026-10，样本 3 支）', value: '326 kg·cm²', condition: '穿 1.25mm 聚酯线 52 磅 · 20℃' }
      ],
      resolution: null,
      appeals: []
    }
  };
})();

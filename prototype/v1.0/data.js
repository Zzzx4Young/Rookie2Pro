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
    { id: 'mind', name: '静心文化', en: 'MINDFUL & CULTURE' }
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
      relatedGearIds: ['cam-z30', 'cam-a6400', 'lens-z-24', 'lens-e-18-135', 'lens-z-18-140', 'lens-weight-300', 'lens-weight-600'],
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
      id: 'reading',
      name: '阅读',
      en: 'READING',
      depth: '基础建设 · 无装备独立品类',
      primaryCategory: 'mind',
      entryPaths: [
        { category: 'mind', trail: ['静心文化', '阅读'] }
      ],
      tags: ['无需装备', '室内友好', '¥0 可开始', '周末2小时'],
      cover: 'assets/reading.svg',
      summary: '想重新拾起阅读，不必买电纸书或屯书单。挑一本篇幅适中、和你当下好奇心贴近的书，在周末留出安静的 30 分钟即可开始。',
      timeSlots: ['1h', '2h'],
      spaces: ['indoor', 'outdoor'],
      minBudget: 0,
      vibes: ['calm', 'nogear'],
      noGear: true,
      riskLevel: 'low',
      riskLabel: '极低风险 · 注意用眼卫生与坐姿光线',
      recommendReason: '纯无装备兴趣！室内安静、零预算即可通过公共图书馆或微信读书免费章节开始，用两小时就能读完一本薄书的前三章。',
      firstStep: '挑一个你原本就好奇的话题（如人物传记、短篇小说或科普小书），先借阅或试读前 30 页；读不下去就换书，不要硬啃大部头。',
      safety: {
        source: '国家卫健委成人科学用眼科普建议',
        region: '中国大陆',
        updatedAt: '2026-07-12',
        reviewedBy: '内容编辑复核',
        canSelfTry: ['在光线充足、无明显眩光的桌面或靠背椅上自主阅读'],
        needGuidance: ['长期视疲劳或阅读伴随头痛重影时，建议进行专业验光检查'],
        mustStop: ['不要在晃动的交通工具上长时间盯看小字，或昏暗被窝中强光直射眼睛'],
        requirements: '建议每阅读 40 分钟远眺 20 秒放松睫状肌；本品类不依赖任何商品购买。'
      },
      itemPlan: {
        required: ['一本让你有兴趣翻开前 10 页的书（纸质或电子均可）'],
        borrowable: ['城市公共图书馆借阅卡（通常免押金或低押金免费借阅）'],
        reusable: ['现有手机/平板阅读 App、家里的台灯与便利贴'],
        optional: ['本品类不设装备购买推荐，避免把买设备当成阅读本身']
      },
      wikiTerms: ['reading-genre'],
      toolType: 'reading-picker',
      relatedGearIds: []
    },
    {
      id: 'cycling',
      name: '骑行',
      en: 'CYCLING',
      depth: '首发九类 · 统一完整建设',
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
      recommendReason: '首发九类完整建设！覆盖车型尺码、车架/轮径专属参数与整套通勤安全配置对比。',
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
      depth: '首发九类 · 统一完整建设',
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
      recommendReason: '首发九类完整建设！提供难度认知、风险提示与背包容量/背负自重对比，并与「户外摄影」互通共享。',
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
      en: 'INDOOR CLIMBING',
      depth: '首发九类 · 高风险范围受控（仅常识/风险/装备）',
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
      recommendReason: '首发九类高风险范围控制示范！初次到馆可租借攀岩鞋与镁粉袋，站内只讲场馆规则、风险边界与鞋型差异，绝不提供操作步骤。',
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
      id: 'reading-genre',
      title: '虚构与非虚构选书口径',
      en: 'GUIDE · READING',
      hobbyIds: ['reading'],
      summary: '区分故事体验（虚构）与知识/纪实视角（非虚构），帮你按当下精力挑出真正能读完的第一本书。',
      plainExplain: '工作很累时硬啃厚重学术专著容易挫败。先判断你这周末想“换个世界放松”（选短篇小说、推理或科幻）还是“弄懂一个具体问题”（选人物传记、历史特写或通俗科普）。',
      practiceImpact: [
        '看目录与试读前 10 页，比看榜单评分更能决定你能不能读下去。',
        '同一作品可能有不同译本或删节版，借阅或选购前核对出版社与译者信息。'
      ],
      misconceptions: '误区：“必须把每本翻开的书从头到尾读完”。事实：果断放下不合拍的书，才能把时间留给真正吸引你的作品。',
      safetyNote: '合理安排照明与休息，避免睡前过度用眼。',
      sources: [
        { name: '中国新闻出版研究院阅读指导资料参考', type: '行业公开资料', date: '2026-04' }
      ],
      version: 'v1.0',
      updatedAt: '2026-12-09',
      revisions: [
        { ver: 'v1.0', date: '2026-12-09', by: '阅读兴趣编辑', note: '无装备品类百科条目首版' }
      ],
      relatedGearIds: []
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
        { ver: 'v1.0', date: '2026-12-13', by: '骑行品类编辑', note: '首发九类骑行百科条目首版' }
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
        { ver: 'v1.0', date: '2026-12-13', by: '徒步品类编辑', note: '首发九类徒步百科条目首版' }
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
        { ver: 'v1.0', date: '2026-12-13', by: '管理员按 P0-01 合规范围审核', note: '首发九类室内攀岩高风险受控装备常识首版' }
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

  categoryScenarios: {
    all: ['全部场景'],
    网球拍: ['休闲打球', '俱乐部比赛', '新手初学'],
    羽毛球拍: ['双打平抽', '单打拉吊', '新手初学'],
    微单机身: ['旅行便携', '日常Vlog', '人像追焦'],
    微单镜头: ['旅行挂机', '人文扫街', '人像虚化', '户外风光'],
    咖啡磨豆机: ['手冲中细研磨', '意式极细微调'],
    手冲器具: ['日常单人手冲', '控温进阶'],
    咖啡豆: ['果酸花香手冲', '家庭日常口粮'],
    城市通勤车: ['城市绿道', '日常通勤', '新手初学'],
    徒步背包: ['一日轻装', '郊野步道', '新手初学'],
    室内攀岩鞋: ['初次自购', '舒适平底', '场馆常客']
  },

  categorySchemas: {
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
      { key: '拍重规格', explain: '4U 约 80–84g 适合大多数新手，3U 偏重更吃发力' },
      { key: '中杆软硬', explain: '偏软更易借力打高远球，偏硬需要更集中发力' },
      { key: '质保磅数', explain: '厂商标称上限；新手建议拉 22–24 磅即可' }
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
      summary: '等效 36mm 经典人文焦段，仅 135g 极轻便，Z30 挂机绝配（参考价 ¥2,000）。',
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
      id: 'post-5',
      hobbyId: 'reading',
      type: '经验分享',
      title: '没买电纸书也没列宏大书单，我是怎么重新找回周末两小时阅读的',
      author: '纸页慢读',
      createdAt: '2026-12-08 21:00',
      updatedAt: null,
      body: '在市图书馆办了免费借阅卡，挑了本不到 200 页的非虚构人物特写，周末下午把手机放客厅，泡杯热茶就读完了大半。不买装备反而没了心理包袱。',
      linkedGearIds: [],
      linkedWikiIds: ['reading-genre'],
      linkedKitId: null,
      likes: 29,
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

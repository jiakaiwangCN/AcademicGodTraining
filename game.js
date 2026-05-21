// 游戏状态
let gameState = {
    day: 1,
    realm: 0, // 0-炼气期, 1-筑基期, 2-金丹期, 3-元婴期, 4-化神期, 5-合体期, 6-渡劫期, 7-成仙期
    exp: 0,
    energy: 100,           // 灵力
    maxEnergy: 100,
    spiritStone: 5000,     // 灵石
    fame: 0,               // 名气
    comprehension: 10,     // 悟性
    literary: 10,          // 文气
    eloquence: 10,         // 口才
    fate: 0,               // 仙缘
    paperProgress: 0,
    papers: [],            // 已发表论著列表
    drafts: [],            // 草稿论文列表
    submissions: [],       // 投稿中论文列表
    patents: [],           // 法器列表
    projects: [],          // 机缘列表
    funds: [],             // 获得的基金列表
    hats: [],              // 封号列表
    achievements: [],      // 成就列表
    students: 0,
    currentPaper: null,
    firstDraft: false,
    firstSubmit: false,
    firstPublish: false,
    fundCooldown: 0,       // 基金申报冷却天数
    completedQuests: [],   // 已完成任务列表
    activeQuests: [],      // 当前激活任务列表
    researchDirection: null, // 研究方向ID
    directionLevel: 0,     // 研究方向专精等级
    directionExp: 0,       // 研究方向经验值
    showTutorial: false,   // 是否显示新手引导
    artifacts: [],         // 法器装备列表
    artifactBonus: {},     // 法器加成
    collaborations: []     // 合作研究列表
};

// 境界配置
const REALMS = [
    { name: '炼气期', title: '外门弟子', expRequired: 3000, energyBonus: 100, paperReq: 1, fundReq: null, level: '黄阶' },
    { name: '筑基期', title: '内门弟子', expRequired: 15000, energyBonus: 150, paperReq: 2, fundReq: null, level: '玄阶' },
    { name: '金丹期', title: '核心弟子', expRequired: 50000, energyBonus: 250, paperReq: 4, fundReq: 'youth', level: '地阶' },
    { name: '元婴期', title: '长老', expRequired: 150000, energyBonus: 400, paperReq: 8, fundReq: 'general', level: '天阶' },
    { name: '化神期', title: '太上长老', expRequired: 500000, energyBonus: 600, paperReq: 12, fundReq: 'key', level: '仙阶' },
    { name: '合体期', title: '副掌门', expRequired: 1500000, energyBonus: 1000, paperReq: 18, fundReq: 'major', level: '真仙' },
    { name: '渡劫期', title: '掌门', expRequired: 5000000, energyBonus: 1500, paperReq: 25, fundReq: 'grand', level: '金仙' },
    { name: '成仙期', title: '飞升仙人', expRequired: 0, energyBonus: 9999, paperReq: 0, fundReq: null, level: '仙帝' }
];

// 基金类型配置
const FUNDS = [
    { id: 'youth', name: '青年基金', realmReq: 2, successRate: 0.3, expReward: 30000, stoneReward: 100000, fameReward: 500, cooldownDays: 30 },
    { id: 'general', name: '面上项目', realmReq: 3, successRate: 0.2, expReward: 100000, stoneReward: 300000, fameReward: 2000, cooldownDays: 60 },
    { id: 'key', name: '重点项目', realmReq: 4, successRate: 0.1, expReward: 300000, stoneReward: 800000, fameReward: 5000, cooldownDays: 90 },
    { id: 'major', name: '重大专项', realmReq: 5, successRate: 0.05, expReward: 1000000, stoneReward: 2000000, fameReward: 15000, cooldownDays: 120 },
    { id: 'grand', name: '国家重大', realmReq: 5, successRate: 0.02, expReward: 5000000, stoneReward: 5000000, fameReward: 50000, cooldownDays: 180 }
];

// 期刊等级配置
const JOURNALS = [
    { name: '地方普刊', level: '普刊', expBase: 50, fameBase: 10, successRate: 0.9, reviewDays: 7, impactFactor: 0.5 },
    { name: '核心期刊', level: '核心', expBase: 200, fameBase: 50, successRate: 0.7, reviewDays: 14, impactFactor: 1.5 },
    { name: 'SCI四区', level: 'SCI4', expBase: 500, fameBase: 120, successRate: 0.5, reviewDays: 21, impactFactor: 2.0 },
    { name: 'SCI三区', level: 'SCI3', expBase: 1000, fameBase: 250, successRate: 0.35, reviewDays: 28, impactFactor: 3.5 },
    { name: 'SCI二区', level: 'SCI2', expBase: 2500, fameBase: 600, successRate: 0.2, reviewDays: 35, impactFactor: 5.0 },
    { name: 'SCI一区', level: 'SCI1', expBase: 6000, fameBase: 1500, successRate: 0.1, reviewDays: 42, impactFactor: 8.0 },
    { name: '顶刊', level: '顶刊', expBase: 15000, fameBase: 4000, successRate: 0.03, reviewDays: 60, impactFactor: 20.0 }
];

// 机缘等级配置
const PROJECT_LEVELS = [
    { name: '宗门任务', level: '黄阶', expReward: 500, stoneReward: 2000, fameReward: 50, successRate: 0.8 },
    { name: '长老委托', level: '玄阶', expReward: 1500, stoneReward: 5000, fameReward: 150, successRate: 0.6 },
    { name: '门派重器', level: '地阶', expReward: 4000, stoneReward: 15000, fameReward: 400, successRate: 0.4 },
    { name: '上古传承', level: '天阶', expReward: 12000, stoneReward: 50000, fameReward: 1200, successRate: 0.2 },
    { name: '天道机缘', level: '仙阶', expReward: 40000, stoneReward: 200000, fameReward: 4000, successRate: 0.08 }
];

// 封号配置
const HATS = [
    { name: '学术新星', realmReq: 1, expBonus: 5000, fameBonus: 500 },
    { name: '科研骨干', realmReq: 2, expBonus: 20000, fameBonus: 2000 },
    { name: '学术带头人', realmReq: 3, expBonus: 50000, fameBonus: 5000 },
    { name: '长江学者', realmReq: 4, expBonus: 150000, fameBonus: 15000 },
    { name: '院士', realmReq: 5, expBonus: 500000, fameBonus: 50000 }
];

// 成就配置
const ACHIEVEMENTS = [
    { id: 'first_draft', name: '初露锋芒', description: '完成第一篇论文草稿', rewardExp: 100, rewardFame: 20 },
    { id: 'first_submit', name: '投石问路', description: '首次投稿', rewardExp: 150, rewardFame: 30 },
    { id: 'first_publish', name: '崭露头角', description: '首篇论文见刊', rewardExp: 500, rewardFame: 100 },
    { id: 'core_publish', name: '核心突破', description: '在核心期刊发表论文', rewardExp: 1000, rewardFame: 300 },
    { id: 'sci_publish', name: 'SCI达人', description: '发表SCI论文', rewardExp: 2000, rewardFame: 500 },
    { id: 'sci1_publish', name: '一区高手', description: '发表SCI一区论文', rewardExp: 5000, rewardFame: 1500 },
    { id: 'top_publish', name: '顶刊荣耀', description: '在顶刊发表论文', rewardExp: 15000, rewardFame: 5000 },
    { id: 'master_grad', name: '硕士毕业', description: '达到筑基期（硕士毕业）', rewardExp: 3000, rewardFame: 500 },
    { id: 'phd_grad', name: '博士毕业', description: '达到金丹期（博士毕业）', rewardExp: 10000, rewardFame: 2000 },
    { id: 'youqing', name: '优青入选', description: '达到元婴期（优青）', rewardExp: 30000, rewardFame: 8000 },
    { id: 'jieqing', name: '杰青当选', description: '达到化神期（杰青）', rewardExp: 100000, rewardFame: 25000 },
    { id: 'yuanshi', name: '院士加冕', description: '达到渡劫期（院士候选）', rewardExp: 500000, rewardFame: 100000 },
    { id: 'immortal', name: '飞升成仙', description: '成就仙位（院士）', rewardExp: 1000000, rewardFame: 500000 }
];

// 合作研究者配置
const COLLABORATORS = [
    { 
        id: 'junior', 
        name: '博士生', 
        icon: '🎓',
        level: 1,
        cost: { energy: 30, spiritStone: 2000 },
        duration: 5,
        bonuses: { research: 10, writing: 5 },
        description: '勤奋好学的博士生助手'
    },
    { 
        id: 'postdoc', 
        name: '博士后', 
        icon: '👨‍🔬',
        level: 2,
        cost: { energy: 50, spiritStone: 5000 },
        duration: 7,
        bonuses: { research: 20, writing: 10 },
        description: '经验丰富的博士后研究员'
    },
    { 
        id: 'associate', 
        name: '副教授', 
        icon: '👩‍🏫',
        level: 3,
        cost: { energy: 80, spiritStone: 15000 },
        duration: 10,
        bonuses: { research: 35, writing: 20, eloquence: 10 },
        description: '才华横溢的青年学者'
    },
    { 
        id: 'professor', 
        name: '教授', 
        icon: '🧓',
        level: 4,
        cost: { energy: 120, spiritStone: 50000 },
        duration: 14,
        bonuses: { research: 60, writing: 35, eloquence: 25 },
        description: '德高望重的学术泰斗'
    }
];

// 法器/装备配置
const ARTIFACTS = [
    { 
        id: 'computer', 
        name: '高性能电脑', 
        icon: '💻',
        type: 'tool',
        level: 1,
        price: 5000,
        bonuses: { research: 5 },
        description: '加速计算和模拟研究'
    },
    { 
        id: 'books', 
        name: '学术典籍', 
        icon: '📚',
        type: 'knowledge',
        level: 1,
        price: 3000,
        bonuses: { comprehension: 3 },
        description: '增加知识储备'
    },
    { 
        id: 'lab', 
        name: '实验仪器', 
        icon: '🔬',
        type: 'tool',
        level: 2,
        price: 15000,
        bonuses: { research: 10, writing: 2 },
        description: '提升实验效率和数据质量'
    },
    { 
        id: 'office', 
        name: '独立办公室', 
        icon: '🏢',
        type: 'environment',
        level: 2,
        price: 10000,
        bonuses: { writing: 5, research: 3 },
        description: '安静的研究环境'
    },
    { 
        id: 'team', 
        name: '研究团队', 
        icon: '👥',
        type: 'companion',
        level: 3,
        price: 50000,
        bonuses: { research: 20, writing: 10 },
        description: '组建自己的研究团队'
    },
    { 
        id: 'funding', 
        name: '科研基金', 
        icon: '💰',
        type: 'resource',
        level: 3,
        price: 100000,
        bonuses: { research: 30, writing: 15, fame: 50 },
        description: '充足的研究经费'
    },
    { 
        id: 'lab_center', 
        name: '国家重点实验室', 
        icon: '🏛️',
        type: 'building',
        level: 4,
        price: 300000,
        bonuses: { research: 50, writing: 20, fame: 100 },
        description: '国家级研究平台'
    },
    { 
        id: 'academy', 
        name: '科学院院士头衔', 
        icon: '👑',
        type: 'title',
        level: 5,
        price: 1000000,
        bonuses: { research: 100, writing: 50, fame: 500, eloquence: 30 },
        description: '学术界最高荣誉'
    }
];

// 学术会议配置
const CONFERENCES = [
    { 
        id: 'regional', 
        name: '区域学术会议', 
        icon: '🏛️',
        level: '黄阶',
        cost: { energy: 40, spiritStone: 1000 },
        rewards: { exp: 500, fame: 100, fate: 1 },
        successRate: 0.8,
        requiredRealm: 1,
        description: '本地学术交流活动'
    },
    { 
        id: 'national', 
        name: '全国学术会议', 
        icon: '🕌',
        level: '玄阶',
        cost: { energy: 80, spiritStone: 3000 },
        rewards: { exp: 1500, fame: 300, fate: 2 },
        successRate: 0.6,
        requiredRealm: 2,
        description: '全国性学术盛会'
    },
    { 
        id: 'international', 
        name: '国际学术会议', 
        icon: '🌍',
        level: '地阶',
        cost: { energy: 150, spiritStone: 8000 },
        rewards: { exp: 4000, fame: 800, fate: 4 },
        successRate: 0.4,
        requiredRealm: 3,
        description: '国际顶尖学术交流'
    },
    { 
        id: 'world', 
        name: '世界学术大会', 
        icon: '🌟',
        level: '天阶',
        cost: { energy: 300, spiritStone: 20000 },
        rewards: { exp: 12000, fame: 2500, fate: 8 },
        successRate: 0.2,
        requiredRealm: 4,
        description: '全球最高级别学术会议'
    }
];

// 研究方向配置
const RESEARCH_DIRECTIONS = [
    { 
        id: 'ai', 
        name: '人工智能', 
        icon: '🤖', 
        description: '深度学习、机器学习、自然语言处理',
        bonuses: { research: 2, writing: 1 },
        paperBonus: { 'SCI1': 1.2, '顶刊': 1.3 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    },
    { 
        id: 'bio', 
        name: '生物科学', 
        icon: '🧬', 
        description: '分子生物学、基因编辑、细胞工程',
        bonuses: { research: 1, literary: 2 },
        paperBonus: { 'SCI1': 1.15, '顶刊': 1.25 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    },
    { 
        id: 'physics', 
        name: '物理学', 
        icon: '⚛️', 
        description: '量子力学、凝聚态物理、天体物理',
        bonuses: { research: 3, eloquence: -1 },
        paperBonus: { 'SCI1': 1.25, '顶刊': 1.35 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    },
    { 
        id: 'chemistry', 
        name: '化学', 
        icon: '⚗️', 
        description: '有机化学、材料化学、分析化学',
        bonuses: { research: 1, writing: 2 },
        paperBonus: { 'SCI1': 1.18, '顶刊': 1.28 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    },
    { 
        id: 'cs', 
        name: '计算机科学', 
        icon: '💻', 
        description: '算法设计、系统架构、软件工程',
        bonuses: { research: 2, eloquence: 1 },
        paperBonus: { 'SCI1': 1.22, '顶刊': 1.32 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    },
    { 
        id: 'math', 
        name: '数学', 
        icon: '📐', 
        description: '代数几何、数论、应用数学',
        bonuses: { research: 3, literary: -1 },
        paperBonus: { 'SCI1': 1.28, '顶刊': 1.38 },
        journalBonus: ['SCI四区', 'SCI三区', 'SCI二区', 'SCI一区', '顶刊']
    }
];

// 任务配置
const QUESTS = {
    // 主线任务
    main: [
        { id: 'main_1', name: '初入师门', description: '完成第一篇论文草稿', type: 'main', 
          condition: { type: 'firstDraft', target: true }, 
          rewards: { exp: 500, stone: 2000, fame: 50 },
          unlockRealm: 0 },
        { id: 'main_2', name: '初试啼声', description: '发表第一篇论文', type: 'main',
          condition: { type: 'firstPublish', target: true },
          rewards: { exp: 2000, stone: 5000, fame: 200 },
          unlockRealm: 0 },
        { id: 'main_3', name: '筑基成功', description: '晋升筑基期（硕士毕业）', type: 'main',
          condition: { type: 'realm', target: 1 },
          rewards: { exp: 5000, stone: 10000, fame: 500 },
          unlockRealm: 0 },
        { id: 'main_4', name: '核心突破', description: '发表核心期刊论文', type: 'main',
          condition: { type: 'paperLevel', target: '核心' },
          rewards: { exp: 3000, stone: 8000, fame: 300 },
          unlockRealm: 1 },
        { id: 'main_5', name: '金丹大道', description: '晋升金丹期（博士毕业）', type: 'main',
          condition: { type: 'realm', target: 2 },
          rewards: { exp: 15000, stone: 30000, fame: 1500 },
          unlockRealm: 1 },
        { id: 'main_6', name: '青年才俊', description: '获得青年基金', type: 'main',
          condition: { type: 'fund', target: 'youth' },
          rewards: { exp: 20000, stone: 50000, fame: 2000 },
          unlockRealm: 2 },
        { id: 'main_7', name: '元婴化形', description: '晋升元婴期（优青）', type: 'main',
          condition: { type: 'realm', target: 3 },
          rewards: { exp: 50000, stone: 100000, fame: 5000 },
          unlockRealm: 2 },
        { id: 'main_8', name: '面上开花', description: '获得面上项目', type: 'main',
          condition: { type: 'fund', target: 'general' },
          rewards: { exp: 50000, stone: 150000, fame: 5000 },
          unlockRealm: 3 },
        { id: 'main_9', name: '化神飞升', description: '晋升化神期（杰青）', type: 'main',
          condition: { type: 'realm', target: 4 },
          rewards: { exp: 150000, stone: 300000, fame: 15000 },
          unlockRealm: 3 },
        { id: 'main_10', name: '重点突破', description: '获得重点项目', type: 'main',
          condition: { type: 'fund', target: 'key' },
          rewards: { exp: 100000, stone: 300000, fame: 10000 },
          unlockRealm: 4 },
        { id: 'main_11', name: '合体归一', description: '晋升合体期', type: 'main',
          condition: { type: 'realm', target: 5 },
          rewards: { exp: 500000, stone: 800000, fame: 50000 },
          unlockRealm: 4 },
        { id: 'main_12', name: '重大专项', description: '获得重大专项', type: 'main',
          condition: { type: 'fund', target: 'major' },
          rewards: { exp: 300000, stone: 1000000, fame: 30000 },
          unlockRealm: 5 },
        { id: 'main_13', name: '渡劫飞升', description: '晋升渡劫期（院士候选）', type: 'main',
          condition: { type: 'realm', target: 6 },
          rewards: { exp: 1000000, stone: 2000000, fame: 100000 },
          unlockRealm: 5 },
        { id: 'main_14', name: '国之大者', description: '获得国家重大项目', type: 'main',
          condition: { type: 'fund', target: 'grand' },
          rewards: { exp: 1000000, stone: 3000000, fame: 100000 },
          unlockRealm: 6 },
        { id: 'main_15', name: '功德圆满', description: '晋升成仙期（院士）', type: 'main',
          condition: { type: 'realm', target: 7 },
          rewards: { exp: 5000000, stone: 5000000, fame: 500000 },
          unlockRealm: 6 }
    ],
    // 支线任务
    side: [
        { id: 'side_1', name: '勤学苦练', description: '研读秘籍10次', type: 'side',
          condition: { type: 'actionCount', action: 'read', target: 10 },
          rewards: { exp: 1000, comprehension: 2 },
          unlockRealm: 0, refreshDays: 30 },
        { id: 'side_2', name: '实验达人', description: '修炼功法10次', type: 'side',
          condition: { type: 'actionCount', action: 'experiment', target: 10 },
          rewards: { exp: 1500, maxEnergy: 20 },
          unlockRealm: 0, refreshDays: 30 },
        { id: 'side_3', name: '著作等身', description: '发表5篇论文', type: 'side',
          condition: { type: 'paperCount', target: 5 },
          rewards: { exp: 3000, fame: 500 },
          unlockRealm: 1, refreshDays: 60 },
        { id: 'side_4', name: 'SCI猎手', description: '发表3篇SCI论文', type: 'side',
          condition: { type: 'paperCountByLevel', level: ['SCI4', 'SCI3', 'SCI2', 'SCI1'], target: 3 },
          rewards: { exp: 5000, fame: 1000 },
          unlockRealm: 2, refreshDays: 90 },
        { id: 'side_5', name: '人脉广布', description: '寻求机缘5次成功', type: 'side',
          condition: { type: 'projectCount', target: 5 },
          rewards: { exp: 2000, fate: 5 },
          unlockRealm: 2, refreshDays: 45 },
        { id: 'side_6', name: '基金高手', description: '成功申报3次基金', type: 'side',
          condition: { type: 'fundCount', target: 3 },
          rewards: { exp: 10000, stone: 50000 },
          unlockRealm: 3, refreshDays: 120 },
        { id: 'side_7', name: '一区突破', description: '发表SCI一区论文', type: 'side',
          condition: { type: 'paperLevel', target: 'SCI1' },
          rewards: { exp: 8000, fame: 2000 },
          unlockRealm: 3, refreshDays: 180 },
        { id: 'side_8', name: '顶刊登顶', description: '发表顶刊论文', type: 'side',
          condition: { type: 'paperLevel', target: '顶刊' },
          rewards: { exp: 20000, fame: 5000 },
          unlockRealm: 4, refreshDays: 365 }
    ]
};

// 审稿结果类型
const REVIEW_RESULTS = [
    { type: 'accept', name: '直接录用', chance: 0.2, message: '🎉 《{title}》被{journal}直接录用！' },
    { type: 'minor_revision', name: '小修', chance: 0.35, message: '📝 《{title}》需要小修后复审。' },
    { type: 'major_revision', name: '大修', chance: 0.25, message: '🔧 《{title}》需要大修后复审。' },
    { type: 'reject', name: '拒稿', chance: 0.2, message: '❌ 《{title}》被{journal}拒稿了...' }
];

// 随机事件
const RANDOM_EVENTS = [
    { text: '在藏经阁研读时，你顿悟了一篇失传的功法心得！', effects: { exp: 200, comprehension: 1 }, chance: 0.05 },
    { text: '下山历练时，你在溪边发现了一块蕴含灵力的奇石！', effects: { spiritStone: 1000, fate: 1 }, chance: 0.08 },
    { text: '一位游历的前辈见你根骨奇佳，传你一部基础心法！', effects: { exp: 300, literary: 1 }, chance: 0.06 },
    { text: '修炼中走火入魔，损耗了不少灵力。', effects: { energy: -30 }, chance: 0.04 },
    { text: '在仙门大会上，你结识了一位志同道合的道友！', effects: { fate: 2, eloquence: 1 }, chance: 0.07 },
    { text: '山中偶遇仙兽，你获得了它的认可！', effects: { exp: 500, fame: 100 }, chance: 0.03 },
    { text: '闭关修炼时，你突破了一个小境界！', effects: { exp: 1000, comprehension: 2 }, chance: 0.02 },
    { text: '一位凡俗弟子向你请教，你传道授业获得功德！', effects: { fame: 50, fate: 1 }, chance: 0.1 },
    // 学术争议事件
    { text: '你的研究成果被其他学者质疑，你需要澄清事实。经过一番辩论，你证明了自己的观点！', effects: { exp: 300, eloquence: 2, fame: 50 }, chance: 0.04 },
    { text: '卷入学术争议，你的研究方法受到质疑。虽然最终澄清，但消耗了不少精力。', effects: { energy: -50, fame: -30 }, chance: 0.03 },
    { text: '发现他人论文存在数据造假，你实名举报，维护了学术诚信！', effects: { fame: 200, fate: -1 }, chance: 0.02 },
    // 伦理事件
    { text: '你的研究涉及敏感伦理问题，需要谨慎处理。你做出了符合伦理的选择。', effects: { exp: 150, fame: 100, fate: 1 }, chance: 0.04 },
    { text: '面临科研伦理困境，你选择了稳妥的方案，虽然进展变慢但心安理得。', effects: { exp: -100, fate: 2 }, chance: 0.03 },
    // 资源事件
    { text: '申请到一笔意外的科研经费！', effects: { spiritStone: 5000 }, chance: 0.05 },
    { text: '实验室设备突然损坏，需要维修。', effects: { spiritStone: -2000 }, chance: 0.03 },
    { text: '获得了珍贵的实验样本！', effects: { exp: 400, comprehension: 1 }, chance: 0.04 },
    // 人际关系事件
    { text: '导师对你的研究方向提出质疑，经过沟通达成共识。', effects: { exp: 100, eloquence: 1 }, chance: 0.06 },
    { text: '同门师兄姐在学术上给予你宝贵指导！', effects: { comprehension: 2, literary: 1 }, chance: 0.05 },
    { text: '指导的本科生做出了意想不到的成果！', effects: { exp: 200, fame: 80 }, chance: 0.04 },
    // 机遇事件
    { text: '收到国际顶尖期刊的特邀撰稿邀请！', effects: { exp: 500, fame: 150 }, chance: 0.02 },
    { text: '被选为学术期刊审稿人！', effects: { fame: 100, eloquence: 1 }, chance: 0.03 },
    { text: '获得参加暑期学校的全额资助！', effects: { exp: 300, comprehension: 2 }, chance: 0.04 },
    // 挑战事件
    { text: '实验结果无法重复，陷入困境...', effects: { energy: -40, comprehension: -1 }, chance: 0.03 },
    { text: '论文被拒稿，但审稿意见非常有价值！', effects: { exp: 200, literary: 1 }, chance: 0.05 },
    { text: '遭遇数据丢失危机，幸好在云端有备份！', effects: { energy: -30 }, chance: 0.03 },
    // 幸运事件
    { text: '投稿的论文意外被选为封面文章！', effects: { exp: 800, fame: 300 }, chance: 0.01 },
    { text: '研究成果被媒体报道，知名度大增！', effects: { fame: 500, spiritStone: 3000 }, chance: 0.02 },
    { text: '获得青年学者奖提名！', effects: { exp: 600, fame: 200 }, chance: 0.02 }
];

// DOM元素
let dom = {
    gameDay: null,
    avatar: null,
    realm: null,
    expFill: null,
    expText: null,
    energy: null,
    funding: null,
    reputation: null,
    research: null,
    writing: null,
    speaking: null,
    connections: null,
    message: null,
    eventModal: null,
    eventTitle: null,
    eventBody: null,
    tribulationModal: null,
    tribulationBody: null,
    mentorBtn: null,
    hatBtn: null
};

// 初始化
function init() {
    // 获取DOM元素
    dom.gameDay = document.getElementById('gameDay');
    dom.avatar = document.getElementById('avatar');
    dom.realm = document.getElementById('realm');
    dom.expFill = document.getElementById('expFill');
    dom.expText = document.getElementById('expText');
    dom.energy = document.getElementById('energy');
    dom.funding = document.getElementById('funding');
    dom.reputation = document.getElementById('reputation');
    dom.research = document.getElementById('research');
    dom.writing = document.getElementById('writing');
    dom.speaking = document.getElementById('speaking');
    dom.connections = document.getElementById('connections');
    dom.message = document.getElementById('message');
    dom.eventModal = document.getElementById('eventModal');
    dom.eventTitle = document.getElementById('eventTitle');
    dom.eventBody = document.getElementById('eventBody');
    dom.tribulationModal = document.getElementById('tribulationModal');
    dom.tribulationBody = document.getElementById('tribulationBody');
    dom.mentorBtn = document.getElementById('mentorBtn');
    dom.hatBtn = document.getElementById('hatBtn');
    
    // 加载存档
    loadGame();
    
    // 初始化任务系统
    initQuests();
    
    // 更新UI
    updateUI();
    
    // 显示新手引导
    setTimeout(() => {
        showTutorial();
    }, 500);
}

// 更新UI
function updateUI() {
    dom.gameDay.textContent = gameState.day;
    dom.realm.textContent = REALMS[gameState.realm].name;
    dom.energy.textContent = gameState.energy;
    dom.funding.textContent = gameState.spiritStone.toLocaleString();
    dom.reputation.textContent = gameState.fame;
    dom.research.textContent = gameState.comprehension;
    dom.writing.textContent = gameState.literary;
    dom.speaking.textContent = gameState.eloquence;
    dom.connections.textContent = gameState.fate;
    
    // 更新修为进度
    let expPercent = gameState.realm >= REALMS.length - 1 ? 100 : 
        (gameState.exp / REALMS[gameState.realm].expRequired) * 100;
    dom.expFill.style.width = Math.min(expPercent, 100) + '%';
    if (gameState.realm >= REALMS.length - 1) {
        dom.expText.textContent = '已飞升成仙！';
    } else {
        dom.expText.textContent = '修为: ' + gameState.exp.toLocaleString() + ' / ' + REALMS[gameState.realm].expRequired.toLocaleString();
    }
    
    // 更新灵力条
    document.querySelector('.energy-fill').style.width = (gameState.energy / gameState.maxEnergy * 100) + '%';
    
    // 更新按钮状态
    dom.mentorBtn.disabled = gameState.realm < 2;
    dom.hatBtn.disabled = gameState.realm < 3;
    
    // 更新头像
    updateAvatar();
    
    // 更新研究方向面板
    updateDirectionUI();
    
    // 更新学术会议面板
    updateConferencePanel();
    
    // 更新法器面板
    updateArtifactPanel();
    
    // 更新合作研究面板
    updateCollaborationPanel();
    
    // 更新列表
    updateLists();
}

// 更新头像
function updateAvatar() {
    const avatars = ['🧑‍🎓', '🧔', '🧙', '🧙‍♂️', '👴', '👑', '🤴', '🌟'];
    dom.avatar.textContent = avatars[gameState.realm] || '🧑‍🎓';
}

// 显示消息
function showMessage(msg) {
    dom.message.innerHTML = msg;
}

// 显示事件弹窗
function showEvent(title, body) {
    dom.eventTitle.innerHTML = title;
    dom.eventBody.innerHTML = body;
    dom.eventModal.classList.add('active');
}

// 关闭弹窗
function closeModal() {
    dom.eventModal.classList.remove('active');
}

// 显示渡劫弹窗
function showTribulation() {
    const currentRealm = REALMS[gameState.realm];
    const nextRealm = REALMS[gameState.realm + 1];
    dom.tribulationBody.innerHTML = `
        <p>你已达到${currentRealm.name}巅峰，准备冲击${nextRealm.name}！</p>
        <p>当前修为: ${gameState.exp.toLocaleString()} / ${currentRealm.expRequired.toLocaleString()}</p>
        <p>需要论著: ${gameState.papers.length} / ${currentRealm.paperReq}</p>
        <p style="color:#e88;">⚠️ 渡劫有失败风险，失败将损失50%修为！</p>
    `;
    dom.tribulationModal.classList.add('active');
}

// 渡劫
function tribulate() {
    dom.tribulationModal.classList.remove('active');
    
    const currentRealm = REALMS[gameState.realm];
    
    // 检查条件
    if (gameState.papers.length < currentRealm.paperReq) {
        showMessage(`❌ 论著不足！需要${currentRealm.paperReq}篇论著才能渡劫！`);
        return;
    }
    
    // 渡劫成功率（根据修为进度和悟性）
    const expPercent = gameState.exp / currentRealm.expRequired;
    const baseRate = 0.3 + expPercent * 0.4 + gameState.comprehension * 0.01;
    const success = Math.random() < baseRate;
    
    if (success) {
        // 成功突破
        gameState.realm++;
        gameState.exp = 0;
        gameState.maxEnergy = REALMS[gameState.realm].energyBonus;
        gameState.energy = gameState.maxEnergy;
        
        showEvent('🎉 渡劫成功！', `恭喜你突破到${REALMS[gameState.realm].name}！获得新称号：${REALMS[gameState.realm].title}！`);
        showMessage(`⚡ 恭喜突破到${REALMS[gameState.realm].name}！灵力上限提升至${gameState.maxEnergy}！`);
        
        // 触发境界成就
        switch(gameState.realm) {
            case 1: // 筑基期 - 硕士毕业
                unlockAchievement('master_grad');
                break;
            case 2: // 金丹期 - 博士毕业
                unlockAchievement('phd_grad');
                break;
            case 3: // 元婴期 - 优青
                unlockAchievement('youqing');
                break;
            case 4: // 化神期 - 杰青
                unlockAchievement('jieqing');
                break;
            case 5: // 合体期 - 院士候选
                unlockAchievement('yuanshi');
                break;
            case 7: // 成仙期 - 院士
                unlockAchievement('immortal');
                break;
        }
        
        // 检查是否成仙
        if (gameState.realm >= REALMS.length - 1) {
            setTimeout(() => {
                showEvent('🏆 飞升成仙！', '恭喜你已修成正果，飞升仙界！学术修仙传圆满完成！');
            }, 1000);
        }
    } else {
        // 渡劫失败
        const lostExp = Math.floor(gameState.exp * 0.5);
        gameState.exp -= lostExp;
        gameState.energy = Math.floor(gameState.energy * 0.3);
        
        showEvent('💥 渡劫失败！', `渡劫失败！损失了${lostExp.toLocaleString()}修为和大量灵力！`);
        showMessage(`💔 渡劫失败！损失50%修为！`);
    }
    
    updateUI();
}

// 检查是否可以突破
function checkTribulation() {
    if (gameState.realm >= REALMS.length - 1) return;
    
    if (gameState.exp >= REALMS[gameState.realm].expRequired) {
        // 检查论文数量是否达标
        const paperRequirement = getPaperRequirement(gameState.realm);
        const papersCount = gameState.papers.length;
        const sciPapersCount = gameState.papers.filter(p => p.level.startsWith('SCI')).length;
        const sci1PapersCount = gameState.papers.filter(p => p.level === 'SCI1').length;
        
        let meetsRequirement = true;
        let requirementText = '';
        
        switch(gameState.realm) {
            case 0: // 炼气期突破筑基期（硕士毕业）
                meetsRequirement = papersCount >= 1;
                requirementText = `需要发表1篇论文（当前: ${papersCount}篇）`;
                break;
            case 1: // 筑基期突破金丹期（博士毕业）
                meetsRequirement = sciPapersCount >= 1;
                requirementText = `需要发表1篇SCI论文（当前: ${sciPapersCount}篇）`;
                break;
            case 2: // 金丹期突破元婴期（优青）
                meetsRequirement = sciPapersCount >= 3;
                requirementText = `需要发表3篇SCI论文（当前: ${sciPapersCount}篇）`;
                break;
            case 3: // 元婴期突破化神期（杰青）
                meetsRequirement = sci1PapersCount >= 2 || sciPapersCount >= 5;
                requirementText = `需要2篇SCI一区或5篇SCI论文（当前: ${sci1PapersCount}篇一区, ${sciPapersCount}篇SCI）`;
                break;
            case 4: // 化神期突破合体期（候选）
                meetsRequirement = sci1PapersCount >= 5;
                requirementText = `需要5篇SCI一区论文（当前: ${sci1PapersCount}篇）`;
                break;
            case 5: // 合体期突破渡劫期（院士候选）
                meetsRequirement = gameState.papers.filter(p => p.level === '顶刊').length >= 1;
                requirementText = `需要1篇顶刊论文（当前: ${gameState.papers.filter(p => p.level === '顶刊').length}篇）`;
                break;
            case 6: // 渡劫期突破成仙期（院士）
                meetsRequirement = gameState.papers.filter(p => p.level === '顶刊').length >= 3;
                requirementText = `需要3篇顶刊论文（当前: ${gameState.papers.filter(p => p.level === '顶刊').length}篇）`;
                break;
        }
        
        if (meetsRequirement) {
            // 检查基金要求
            const fundReq = REALMS[gameState.realm + 1].fundReq;
            if (fundReq) {
                const hasFund = gameState.funds.some(f => f.id === fundReq);
                if (!hasFund) {
                    const fundName = FUNDS.find(f => f.id === fundReq)?.name || '未知基金';
                    showMessage(`⚠️ 修为和论文已达标，但未获得${fundName}！需先申报获得该基金才能晋升！`);
                    return;
                }
            }
            showTribulation();
        } else {
            showMessage(`⚠️ 修为已达标，但论文数量不足！${requirementText}`);
        }
    }
}

// 获取论文数量要求
function getPaperRequirement(realm) {
    const requirements = [
        { total: 1, sci: 0, sci1: 0, top: 0 },   // 炼气→筑基
        { total: 0, sci: 1, sci1: 0, top: 0 },   // 筑基→金丹
        { total: 0, sci: 3, sci1: 0, top: 0 },   // 金丹→元婴
        { total: 0, sci: 5, sci1: 2, top: 0 },   // 元婴→化神
        { total: 0, sci: 0, sci1: 5, top: 0 },   // 化神→合体
        { total: 0, sci: 0, sci1: 0, top: 1 },   // 合体→渡劫
        { total: 0, sci: 0, sci1: 0, top: 3 }    // 渡劫→成仙
    ];
    return requirements[realm] || { total: 0, sci: 0, sci1: 0, top: 0 };
}

// 修炼行动
function doAction(action) {
    // 检查灵力
    const costs = {
        read: { energy: 10 },
        experiment: { energy: 25 },
        write: { energy: 35 },
        submit: { energy: 0 },
        applyProject: { energy: 50 },
        conference: { energy: 60, spiritStone: 2000 },
        mentor: { energy: 20 },
        applyHat: { energy: 80 },
        applyFund: { energy: 100, spiritStone: 5000 }
    };
    
    const cost = costs[action];
    if (!cost) return;
    
    // 检查资源
    if (gameState.energy < cost.energy) {
        showMessage('❌ 灵力不足！');
        return;
    }
    if (cost.spiritStone && gameState.spiritStone < cost.spiritStone) {
        showMessage('❌ 灵石不足！');
        return;
    }
    
    // 消耗资源
    gameState.energy -= cost.energy;
    if (cost.spiritStone) gameState.spiritStone -= cost.spiritStone;
    
    // 执行行动
    switch(action) {
        case 'read':
            actionRead();
            break;
        case 'experiment':
            actionExperiment();
            break;
        case 'write':
            actionWrite();
            break;
        case 'submit':
            actionSubmit();
            break;
        case 'applyProject':
            actionApplyProject();
            break;
        case 'conference':
            actionConference();
            break;
        case 'mentor':
            actionMentor();
            break;
        case 'applyHat':
            actionApplyHat();
            break;
        case 'applyFund':
            actionApplyFund();
            break;
    }
    
    // 追踪行动次数（用于任务进度）
    trackAction(action);
    
    updateUI();
    checkTribulation();
    checkQuests();
}

// 研读秘籍
function actionRead() {
    const expGain = Math.floor(50 + gameState.comprehension * 5 + Math.random() * 30);
    const compGain = Math.random() < 0.1 ? 1 : 0;
    
    gameState.exp += expGain;
    gameState.comprehension += compGain;
    
    let msg = `📚 研读秘籍，获得${expGain}修为`;
    if (compGain > 0) msg += '，悟性+1';
    showMessage(msg);
}

// 修炼功法
function actionExperiment() {
    const expGain = Math.floor(100 + gameState.comprehension * 10 + Math.random() * 50);
    const litGain = Math.random() < 0.08 ? 1 : 0;
    
    gameState.exp += expGain;
    gameState.literary += litGain;
    
    let msg = `⚗️ 修炼功法，获得${expGain}修为`;
    if (litGain > 0) msg += '，文气+1';
    showMessage(msg);
}

// 撰写心得
function actionWrite() {
    gameState.paperProgress += Math.floor(20 + gameState.literary * 3 + Math.random() * 15);
    
    if (gameState.paperProgress >= 100) {
        // 完成一篇论文草稿
        const newDraft = {
            id: Date.now(),
            title: generatePaperTitle(),
            quality: 50 + Math.floor(gameState.literary * 2), // 论文质量 0-100
            status: 'draft',
            createdAt: gameState.day
        };
        
        gameState.drafts.push(newDraft);
        gameState.paperProgress = 0;
        
        // 触发成就
        if (!gameState.firstDraft) {
            gameState.firstDraft = true;
            unlockAchievement('first_draft');
        }
        
        showMessage(`✍️ 完成一篇心得草稿《${newDraft.title}》！质量: ${newDraft.quality}%`);
    } else {
        showMessage(`✍️ 撰写心得，进度: ${Math.floor(gameState.paperProgress)}%`);
    }
}

// 生成论著标题
function generatePaperTitle() {
    const prefixes = ['论', '关于', '浅谈', '探究', '解析', '研究', '试论', '略论'];
    const topics = ['天道法则', '灵气运转', '丹道真义', '阵法玄奥', '符箓之道', '法器炼制', '修炼心法', '悟道境界'];
    const suffixes = ['的研究', '初探', '之我见', '浅析', '的奥秘', '原理', '方法'];
    
    return prefixes[Math.floor(Math.random() * prefixes.length)] + 
           topics[Math.floor(Math.random() * topics.length)] + 
           suffixes[Math.floor(Math.random() * suffixes.length)];
}

// 发表论道（投稿）
function actionSubmit() {
    if (gameState.drafts.length === 0) {
        showMessage('❌ 没有草稿论文！');
        return;
    }
    
    // 选择最新的草稿投稿
    const draft = gameState.drafts[gameState.drafts.length - 1];
    
    // 选择期刊等级（根据当前境界）
    const maxJournal = Math.min(gameState.realm + 1, JOURNALS.length - 1);
    const journalIndex = Math.floor(Math.random() * (maxJournal + 1));
    const journal = JOURNALS[journalIndex];
    
    // 创建投稿记录
    const submission = {
        id: draft.id,
        title: draft.title,
        journal: journal.name,
        journalLevel: journal.level,
        quality: draft.quality,
        submitDay: gameState.day,
        reviewDays: journal.reviewDays,
        dueDay: gameState.day + journal.reviewDays,
        status: 'reviewing',
        revisionCount: 0
    };
    
    // 从草稿中移除，添加到投稿列表
    gameState.drafts = gameState.drafts.filter(d => d.id !== draft.id);
    gameState.submissions.push(submission);
    
    // 触发成就
    if (!gameState.firstSubmit) {
        gameState.firstSubmit = true;
        unlockAchievement('first_submit');
    }
    
    showMessage(`📤 将《${draft.title}》投稿至${journal.name}，预计${journal.reviewDays}天后出结果！`);
}

// 投稿指定草稿到指定期刊
function submitDraft(draftId, journalIndex) {
    const draft = gameState.drafts.find(d => d.id === draftId);
    if (!draft) {
        showMessage('❌ 草稿不存在！');
        return;
    }
    
    const journal = JOURNALS[journalIndex];
    if (!journal) {
        showMessage('❌ 期刊不存在！');
        return;
    }
    
    // 检查境界限制
    if (journalIndex > gameState.realm + 1) {
        showMessage('❌ 境界不足，无法投稿该期刊！');
        return;
    }
    
    // 创建投稿记录
    const submission = {
        id: draft.id,
        title: draft.title,
        journal: journal.name,
        journalLevel: journal.level,
        quality: draft.quality,
        submitDay: gameState.day,
        reviewDays: journal.reviewDays,
        dueDay: gameState.day + journal.reviewDays,
        status: 'reviewing',
        revisionCount: 0
    };
    
    // 从草稿中移除，添加到投稿列表
    gameState.drafts = gameState.drafts.filter(d => d.id !== draftId);
    gameState.submissions.push(submission);
    
    // 触发成就
    if (!gameState.firstSubmit) {
        gameState.firstSubmit = true;
        unlockAchievement('first_submit');
    }
    
    showMessage(`📤 将《${draft.title}》投稿至${journal.name}，预计${journal.reviewDays}天后出结果！`);
}

// 修改论文（小修/大修）
function revisePaper(submissionId) {
    const submission = gameState.submissions.find(s => s.id === submissionId);
    if (!submission || (submission.status !== 'minor_revision' && submission.status !== 'major_revision')) {
        showMessage('❌ 没有需要修改的投稿！');
        return;
    }
    
    // 消耗灵力修改
    const energyCost = submission.status === 'major_revision' ? 40 : 20;
    if (gameState.energy < energyCost) {
        showMessage('❌ 灵力不足！');
        return;
    }
    
    gameState.energy -= energyCost;
    
    // 提升论文质量
    const qualityGain = submission.status === 'major_revision' ? 15 : 10;
    submission.quality = Math.min(100, submission.quality + qualityGain);
    submission.status = 'reviewing';
    submission.dueDay = gameState.day + Math.floor(submission.reviewDays / 2); // 复审时间减半
    submission.revisionCount++;
    
    showMessage(`✏️ 修改《${submission.title}》，质量提升${qualityGain}%，等待复审...`);
}

// 撤稿
function withdrawSubmission(submissionId) {
    const submission = gameState.submissions.find(s => s.id === submissionId);
    if (!submission) {
        showMessage('❌ 投稿不存在！');
        return;
    }
    
    // 将投稿恢复为草稿
    const draft = {
        id: submission.id,
        title: submission.title,
        quality: submission.quality,
        status: 'draft',
        createdAt: submission.submitDay
    };
    
    gameState.drafts.push(draft);
    gameState.submissions = gameState.submissions.filter(s => s.id !== submissionId);
    
    showMessage(`📥 已撤回《${submission.title}》，回到草稿状态。`);
}

// 处理到期审稿
function processReviewResults() {
    const dueSubmissions = gameState.submissions.filter(s => s.status === 'reviewing' && s.dueDay <= gameState.day);
    
    dueSubmissions.forEach(submission => {
        // 根据论文质量和期刊成功率计算审稿结果
        const journal = JOURNALS.find(j => j.name === submission.journal);
        if (!journal) return;
        
        // 基础成功率受质量影响
        const qualityBonus = (submission.quality - 50) / 100;
        const adjustedSuccessRate = Math.min(0.95, journal.successRate + qualityBonus);
        
        // 根据成功率决定审稿结果
        let result = null;
        let rand = Math.random();
        
        for (const reviewResult of REVIEW_RESULTS) {
            if (rand < reviewResult.chance * adjustedSuccessRate * 2) {
                result = reviewResult;
                break;
            }
            rand -= reviewResult.chance;
        }
        
        if (!result) {
            result = REVIEW_RESULTS[REVIEW_RESULTS.length - 1]; // 默认拒稿
        }
        
        switch (result.type) {
            case 'accept':
                // 录用
                acceptPaper(submission, journal);
                break;
            case 'minor_revision':
                // 小修
                submission.status = 'minor_revision';
                showMessage(`📝 《${submission.title}》需要小修后复审。`);
                break;
            case 'major_revision':
                // 大修
                submission.status = 'major_revision';
                showMessage(`🔧 《${submission.title}》需要大修后复审。`);
                break;
            case 'reject':
                // 拒稿，回到草稿
                const draft = {
                    id: submission.id,
                    title: submission.title,
                    quality: submission.quality,
                    status: 'draft',
                    createdAt: submission.submitDay
                };
                gameState.drafts.push(draft);
                gameState.submissions = gameState.submissions.filter(s => s.id !== submission.id);
                showMessage(`❌ 《${submission.title}》被${submission.journal}拒稿，回到草稿状态。`);
                break;
        }
    });
}

// 录用论文
function acceptPaper(submission, journal) {
    // 添加到已发表列表
    gameState.papers.push({
        id: submission.id,
        title: submission.title,
        journal: submission.journal,
        level: submission.journalLevel,
        day: gameState.day,
        quality: submission.quality,
        impactFactor: journal.impactFactor
    });
    
    // 移除投稿记录
    gameState.submissions = gameState.submissions.filter(s => s.id !== submission.id);
    
    // 计算奖励
    const expGain = Math.floor(journal.expBase * (1 + submission.quality / 100));
    const fameGain = Math.floor(journal.fameBase * (1 + submission.quality / 100));
    
    gameState.exp += expGain;
    gameState.fame += fameGain;
    
    // 触发成就
    if (!gameState.firstPublish) {
        gameState.firstPublish = true;
        unlockAchievement('first_publish');
    }
    
    // 根据期刊等级触发不同成就
    if (submission.journalLevel === '核心') {
        unlockAchievement('core_publish');
    } else if (submission.journalLevel.startsWith('SCI')) {
        unlockAchievement('sci_publish');
        if (submission.journalLevel === 'SCI1') {
            unlockAchievement('sci1_publish');
        }
    } else if (submission.journalLevel === '顶刊') {
        unlockAchievement('top_publish');
    }
    
    showMessage(`🎉 《${submission.title}》被${submission.journal}录用！获得${expGain}修为，${fameGain}名气！`);
    
    // 增加研究方向专精经验
    addExpOnPublish({ level: submission.journalLevel });
}

// 解锁成就
function unlockAchievement(achievementId) {
    if (gameState.achievements.includes(achievementId)) {
        return; // 已解锁
    }
    
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return;
    
    gameState.achievements.push(achievementId);
    gameState.exp += achievement.rewardExp;
    gameState.fame += achievement.rewardFame;
    
    showEvent('🏆 成就达成！', `获得成就「${achievement.name}」！\n${achievement.description}\n奖励: ${achievement.rewardExp}修为, ${achievement.rewardFame}名气`);
}

// 寻求机缘
function actionApplyProject() {
    // 根据境界选择机缘等级
    const maxProject = Math.min(gameState.realm, PROJECT_LEVELS.length - 1);
    const projectIndex = Math.floor(Math.random() * (maxProject + 1));
    const project = PROJECT_LEVELS[projectIndex];
    
    // 申请成功率
    const success = Math.random() < project.successRate;
    
    if (success) {
        // 申请成功
        gameState.projects.push({
            name: project.name,
            level: project.level,
            day: gameState.day
        });
        
        gameState.exp += project.expReward;
        gameState.spiritStone += project.stoneReward;
        gameState.fame += project.fameReward;
        gameState.fate += 1;
        
        showMessage(`🔮 获得机缘「${project.name}」！获得${project.expReward}修为，${project.stoneReward}灵石，${project.fameReward}名气！`);
    } else {
        showMessage(`❌ 机缘「${project.name}」申请失败...`);
    }
}

// 申报基金
function actionApplyFund() {
    // 检查境界限制（青椒及以上，即金丹期）
    if (gameState.realm < 2) {
        showMessage('❌ 境界不足！需要金丹期（青椒）以上才能申报基金！');
        return;
    }
    
    // 检查冷却时间
    if (gameState.fundCooldown > 0) {
        showMessage(`❌ 基金申报冷却中！还需等待${gameState.fundCooldown}天才能再次申报！`);
        return;
    }
    
    // 找到可申报的基金（境界达标且未获得的）
    const availableFunds = FUNDS.filter(f => 
        f.realmReq <= gameState.realm && 
        !gameState.funds.find(existing => existing.id === f.id)
    );
    
    if (availableFunds.length === 0) {
        showMessage('❌ 没有可申报的基金！');
        return;
    }
    
    // 根据境界选择合适的基金
    const fundIndex = Math.floor(Math.random() * availableFunds.length);
    const fund = availableFunds[fundIndex];
    
    // 申请成功率（受名气和论文影响）
    const paperBonus = Math.min(0.2, gameState.papers.length * 0.02);
    const fameBonus = Math.min(0.3, gameState.fame / 10000);
    const adjustedRate = Math.min(0.9, fund.successRate + paperBonus + fameBonus);
    const success = Math.random() < adjustedRate;
    
    // 申报需要消耗时间（模拟评审周期）
    const reviewDays = 30 + Math.floor(Math.random() * 30);
    
    if (success) {
        // 申请成功
        gameState.funds.push({
            id: fund.id,
            name: fund.name,
            day: gameState.day
        });
        
        gameState.exp += fund.expReward;
        gameState.spiritStone += fund.stoneReward;
        gameState.fame += fund.fameReward;
        
        // 设置冷却时间
        gameState.fundCooldown = fund.cooldownDays;
        
        showEvent('💰 基金中标！', `恭喜获得「${fund.name}」！\n获得${fund.expReward.toLocaleString()}修为，${fund.stoneReward.toLocaleString()}灵石，${fund.fameReward}名气！`);
        showMessage(`🎉 恭喜获得${fund.name}！晋升之路更进一步！`);
    } else {
        // 申请失败，扣声望，浪费天数
        const fameLoss = Math.floor(50 + Math.random() * 100);
        gameState.fame = Math.max(0, gameState.fame - fameLoss);
        gameState.fundCooldown = Math.floor(fund.cooldownDays / 2); // 失败冷却减半
        
        showMessage(`❌ ${fund.name}申报失败！损失${fameLoss}名气！需等待${gameState.fundCooldown}天才能再次申报！`);
        
        // 非升即走压力提示
        if (gameState.realm === 2 && gameState.day > 365 * 3) {
            showEvent('⏰ 非升即走警告！', '作为青椒，三年未获青年基金，面临淘汰风险！');
        }
    }
}

// 仙门大会
function actionConference() {
    // 获得名气和仙缘
    const fameGain = Math.floor(200 + gameState.eloquence * 20 + Math.random() * 100);
    const fateGain = Math.random() < 0.5 ? 1 : 0;
    const eloqGain = Math.random() < 0.15 ? 1 : 0;
    
    gameState.fame += fameGain;
    gameState.fate += fateGain;
    gameState.eloquence += eloqGain;
    
    let msg = `🏛️ 参加仙门大会，获得${fameGain}名气`;
    if (fateGain > 0) msg += '，仙缘+1';
    if (eloqGain > 0) msg += '，口才+1';
    showMessage(msg);
    
    // 随机事件
    if (Math.random() < 0.3) {
        const eventIndex = Math.floor(Math.random() * RANDOM_EVENTS.length);
        const event = RANDOM_EVENTS[eventIndex];
        
        // 应用效果
        if (event.effects.exp) gameState.exp += event.effects.exp;
        if (event.effects.energy) gameState.energy = Math.max(0, gameState.energy + event.effects.energy);
        if (event.effects.spiritStone) gameState.spiritStone += event.effects.spiritStone;
        if (event.effects.fate) gameState.fate += event.effects.fate;
        if (event.effects.comprehension) gameState.comprehension += event.effects.comprehension;
        if (event.effects.literary) gameState.literary += event.effects.literary;
        if (event.effects.eloquence) gameState.eloquence += event.effects.eloquence;
        if (event.effects.fame) gameState.fame += event.effects.fame;
        
        showEvent('🎲 奇遇事件', event.text);
    }
}

// 收徒传功
function actionMentor() {
    if (gameState.realm < 2) {
        showMessage('❌ 境界不足！需要金丹期以上才能收徒！');
        return;
    }
    
    gameState.students++;
    const expBonus = Math.floor(100 * gameState.students);
    
    gameState.exp += expBonus;
    showMessage(`👨‍🏫 收徒传功！弟子数量: ${gameState.students}，获得${expBonus}修为！`);
}

// 争夺封号
function actionApplyHat() {
    if (gameState.realm < 3) {
        showMessage('❌ 境界不足！需要元婴期以上才能争夺封号！');
        return;
    }
    
    // 找到可申请的封号
    const availableHats = HATS.filter(h => 
        h.realmReq <= gameState.realm && 
        !gameState.hats.find(existing => existing.name === h.name)
    );
    
    if (availableHats.length === 0) {
        showMessage('❌ 没有可申请的封号！');
        return;
    }
    
    const hat = availableHats[Math.floor(Math.random() * availableHats.length)];
    
    // 申请成功率（根据名气）
    const successRate = Math.min(0.8, 0.3 + gameState.fame / 5000);
    const success = Math.random() < successRate;
    
    if (success) {
        gameState.hats.push({ name: hat.name, day: gameState.day });
        gameState.exp += hat.expBonus;
        gameState.fame += hat.fameBonus;
        
        showEvent('👑 获得封号！', `恭喜获得封号「${hat.name}」！获得${hat.expBonus}修为，${hat.fameBonus}名气！`);
        showMessage(`👑 成功获得封号「${hat.name}」！`);
    } else {
        showMessage(`❌ 争夺「${hat.name}」失败，继续努力！`);
    }
}

// 闭关结束（进入下一天）
function advanceDay() {
    gameState.day++;
    
    // 恢复灵力
    const energyRecover = Math.floor(20 + gameState.comprehension * 2);
    gameState.energy = Math.min(gameState.maxEnergy, gameState.energy + energyRecover);
    
    // 减少基金冷却天数
    if (gameState.fundCooldown > 0) {
        gameState.fundCooldown--;
    }
    
    // 处理到期审稿
    processReviewResults();
    
    // 检查合作研究进度
    checkCollaborations();
    
    // 随机事件
    if (Math.random() < 0.2) {
        const eventIndex = Math.floor(Math.random() * RANDOM_EVENTS.length);
        const event = RANDOM_EVENTS[eventIndex];
        
        // 应用效果
        if (event.effects.exp) gameState.exp += event.effects.exp;
        if (event.effects.energy) gameState.energy = Math.max(0, Math.min(gameState.maxEnergy, gameState.energy + event.effects.energy));
        if (event.effects.spiritStone) gameState.spiritStone += event.effects.spiritStone;
        if (event.effects.fate) gameState.fate += event.effects.fate;
        if (event.effects.comprehension) gameState.comprehension += event.effects.comprehension;
        if (event.effects.literary) gameState.literary += event.effects.literary;
        if (event.effects.eloquence) gameState.eloquence += event.effects.eloquence;
        if (event.effects.fame) gameState.fame += event.effects.fame;
        
        showEvent('🎲 奇遇事件', event.text);
    }
    
    showMessage(`⏭️ 第${gameState.day}天开始，灵力恢复${energyRecover}点！`);
    
    updateUI();
    checkTribulation();
}

// 更新列表
function updateLists() {
    // 更新论著列表
    updateList('papersList', gameState.papers, (item) => `
        <div class="item-card">
            <div class="item-title">📄 ${item.title}</div>
            <div class="info-item">${item.journal} (${item.level})</div>
            <div class="info-item">第${item.day}天发表 | IF: ${item.impactFactor}</div>
        </div>
    `);
    
    // 更新草稿列表
    updateList('draftsList', gameState.drafts, (item) => `
        <div class="item-card">
            <div class="item-title">📝 ${item.title}</div>
            <div class="info-item">质量: ${item.quality}%</div>
            <div class="info-item">第${item.createdAt}天完成</div>
            <button class="item-action-btn" onclick="submitDraft(${item.id}, 0)">快速投稿</button>
        </div>
    `);
    
    // 更新投稿列表
    updateList('submissionsList', gameState.submissions, (item) => {
        const statusText = item.status === 'reviewing' ? `⏳ 审稿中（剩余${item.dueDay - gameState.day}天）` :
                          item.status === 'minor_revision' ? '📝 需小修' :
                          item.status === 'major_revision' ? '🔧 需大修' : '未知';
        const actions = item.status === 'reviewing' ? 
            `<button class="item-action-btn" onclick="withdrawSubmission(${item.id})">撤稿</button>` :
            `<button class="item-action-btn" onclick="revisePaper(${item.id})">修改(${item.status === 'minor_revision' ? '20灵力' : '40灵力'})</button>`;
        return `
            <div class="item-card">
                <div class="item-title">📤 ${item.title}</div>
                <div class="info-item">${item.journal} (${item.journalLevel})</div>
                <div class="info-item">${statusText} | 质量: ${item.quality}%</div>
                ${actions}
            </div>
        `;
    });
    
    // 更新基金列表
    updateList('fundsList', gameState.funds, (item) => {
        const fundInfo = FUNDS.find(f => f.id === item.id);
        return `
            <div class="item-card fund-card">
                <div class="item-title">💰 ${item.name}</div>
                <div class="info-item">第${item.day}天获得</div>
                ${fundInfo ? `<div class="info-item">奖励: ${fundInfo.expReward.toLocaleString()}修为, ${fundInfo.stoneReward.toLocaleString()}灵石</div>` : ''}
            </div>
        `;
    });
    
    // 更新法器列表
    updateList('patentsList', gameState.patents, (item) => `
        <div class="item-card">
            <div class="item-title">⚙️ ${item.name}</div>
            <div class="info-item">等级: ${item.level}</div>
            <div class="info-item">第${item.day}天炼成</div>
        </div>
    `);
    
    // 更新机缘列表
    updateList('projectsList', gameState.projects, (item) => `
        <div class="item-card">
            <div class="item-title">🔮 ${item.name}</div>
            <div class="info-item">等级: ${item.level}</div>
            <div class="info-item">第${item.day}天获得</div>
        </div>
    `);
    
    // 更新封号列表
    updateList('hatsList', gameState.hats, (item) => `
        <div class="item-card">
            <div class="item-title">👑 ${item.name}</div>
            <div class="info-item">第${item.day}天获得</div>
        </div>
    `);
    
    // 更新成就列表
    updateAchievements();
}

// 更新成就列表
function updateAchievements() {
    const container = document.getElementById('achievementsList');
    if (!container) return;
    
    if (gameState.achievements.length === 0) {
        container.innerHTML = '<div class="empty-hint">暂无成就，继续努力！</div>';
        return;
    }
    
    container.innerHTML = gameState.achievements.map(achievementId => {
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (!achievement) return '';
        return `
            <div class="item-card achievement-card">
                <div class="item-title">🏆 ${achievement.name}</div>
                <div class="info-item">${achievement.description}</div>
                <div class="info-item">奖励: ${achievement.rewardExp}修为, ${achievement.rewardFame}名气</div>
            </div>
        `;
    }).join('');
}

// 更新单个列表
function updateList(listId, items, template) {
    const container = document.getElementById(listId);
    
    if (items.length === 0) {
        container.innerHTML = '<div class="empty-hint">暂无内容</div>';
    } else {
        container.innerHTML = items.map(template).join('');
    }
}

// 显示标签页
function showTab(tabName) {
    // 更新标签按钮状态
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // 显示对应内容
    document.querySelectorAll('.tab-content').forEach(content => content.style.display = 'none');
    document.getElementById(tabName).style.display = 'block';
}

// 打开存档弹窗
function openSaveModal() {
    document.getElementById('saveModal').classList.add('active');
    document.getElementById('saveNameInput').value = '';
    updateSaveList();
}

// 关闭存档弹窗
function closeSaveModal() {
    document.getElementById('saveModal').classList.remove('active');
}

// 打开加载弹窗
function openLoadModal() {
    document.getElementById('loadModal').classList.add('active');
    updateLoadList();
}

// 关闭加载弹窗
function closeLoadModal() {
    document.getElementById('loadModal').classList.remove('active');
}

// 打开闭关精进弹窗
function openMeditationModal() {
    document.getElementById('meditationModal').classList.add('active');
    updateMeditationPreview();
    
    // 添加输入事件监听
    document.getElementById('meditationDays').addEventListener('input', updateMeditationPreview);
}

// 关闭闭关精进弹窗
function closeMeditationModal() {
    document.getElementById('meditationModal').classList.remove('active');
    document.getElementById('meditationDays').removeEventListener('input', updateMeditationPreview);
}

// 更新闭关预览信息
function updateMeditationPreview() {
    const days = parseInt(document.getElementById('meditationDays').value) || 7;
    const efficiencyBonus = 1.2; // 20%效率提升
    
    // 计算预计收益
    const dailyExpFromRead = Math.floor((50 + gameState.comprehension * 5) * efficiencyBonus);
    const dailyExpFromExperiment = Math.floor((100 + gameState.comprehension * 10) * efficiencyBonus);
    const totalExp = Math.floor((dailyExpFromRead + dailyExpFromExperiment) * days);
    
    const preview = document.getElementById('meditationPreview');
    preview.innerHTML = `
        <div class="preview-title">📊 闭关预览（${days}天）</div>
        <div class="preview-item">效率提升：+20%</div>
        <div class="preview-item">预计获得修为：${totalExp.toLocaleString()}</div>
        <div class="preview-item">自动研读秘籍：${dailyExpFromRead.toLocaleString()}/天</div>
        <div class="preview-item">自动修炼功法：${dailyExpFromExperiment.toLocaleString()}/天</div>
        <div class="preview-item">期间自动处理到期审稿</div>
        <div class="preview-item">有概率触发随机事件</div>
    `;
}

// 开始闭关
function startMeditation() {
    const days = parseInt(document.getElementById('meditationDays').value) || 7;
    const efficiencyBonus = 1.2;
    
    closeMeditationModal();
    
    // 记录闭关前状态
    const startExp = gameState.exp;
    let totalExpGained = 0;
    let eventsOccurred = [];
    
    // 模拟闭关修炼
    for (let i = 0; i < days; i++) {
        // 每天自动研读秘籍和修炼功法
        const expFromRead = Math.floor((50 + gameState.comprehension * 5 + Math.random() * 30) * efficiencyBonus);
        const expFromExperiment = Math.floor((100 + gameState.comprehension * 10 + Math.random() * 50) * efficiencyBonus);
        
        gameState.exp += expFromRead + expFromExperiment;
        totalExpGained += expFromRead + expFromExperiment;
        
        // 随机属性提升
        if (Math.random() < 0.08) {
            gameState.comprehension += 1;
        }
        if (Math.random() < 0.08) {
            gameState.literary += 1;
        }
        
        // 处理到期审稿
        processReviewResults();
        
        // 随机事件
        if (Math.random() < 0.15) {
            const eventIndex = Math.floor(Math.random() * RANDOM_EVENTS.length);
            const event = RANDOM_EVENTS[eventIndex];
            
            if (event.effects.exp) gameState.exp += event.effects.exp;
            if (event.effects.energy) gameState.energy = Math.max(0, Math.min(gameState.maxEnergy, gameState.energy + event.effects.energy));
            if (event.effects.spiritStone) gameState.spiritStone += event.effects.spiritStone;
            if (event.effects.fate) gameState.fate += event.effects.fate;
            if (event.effects.comprehension) gameState.comprehension += event.effects.comprehension;
            if (event.effects.literary) gameState.literary += event.effects.literary;
            if (event.effects.eloquence) gameState.eloquence += event.effects.eloquence;
            if (event.effects.fame) gameState.fame += event.effects.fame;
            
            eventsOccurred.push(event.text);
        }
        
        // 减少基金冷却
        if (gameState.fundCooldown > 0) {
            gameState.fundCooldown--;
        }
    }
    
    // 推进天数
    gameState.day += days;
    
    // 恢复灵力
    gameState.energy = gameState.maxEnergy;
    
    // 显示闭关结果
    showEvent('🧘 闭关结束！', `闭关${days}天圆满结束！\n获得${totalExpGained.toLocaleString()}修为！\n${eventsOccurred.length > 0 ? '期间发生：' + eventsOccurred.join('；') : '期间风平浪静，潜心修炼。'}`);
    showMessage(`⛰️ 闭关${days}天结束！获得${totalExpGained.toLocaleString()}修为！`);
    
    updateUI();
    checkTribulation();
}

// 保存游戏（带名称）
function saveGameWithInput() {
    const saveName = document.getElementById('saveNameInput').value.trim();
    if (!saveName) {
        alert('请输入存档名称！');
        return;
    }
    
    const saveData = {
        ...gameState,
        saveName: saveName,
        saveTime: new Date().toLocaleString('zh-CN'),
        saveId: Date.now()
    };
    
    const saves = getAllSaves();
    saves.push(saveData);
    localStorage.setItem('academicCultivation_saves', JSON.stringify(saves));
    
    showMessage('💾 修为已保存为「' + saveName + '」！');
    document.getElementById('saveNameInput').value = '';
    updateSaveList();
}

// 获取所有存档
function getAllSaves() {
    const saves = localStorage.getItem('academicCultivation_saves');
    return saves ? JSON.parse(saves) : [];
}

// 更新存档列表（保存弹窗）
function updateSaveList() {
    const saveList = document.getElementById('saveList');
    const saves = getAllSaves();
    
    if (saves.length === 0) {
        saveList.innerHTML = '<div class="empty-save-hint">暂无存档，请输入名称保存修为</div>';
        return;
    }
    
    saveList.innerHTML = saves.map((save, index) => `
        <div class="save-item">
            <div class="save-item-info">
                <div class="save-item-name">${save.saveName}</div>
                <div class="save-item-details">
                    境界：${REALMS[save.realm].name} | 修为：${save.exp.toLocaleString()}<br>
                    保存时间：${save.saveTime}
                </div>
            </div>
            <div class="save-item-actions">
                <button class="save-item-btn save-delete-btn" onclick="deleteSave(${index})">删除</button>
            </div>
        </div>
    `).join('');
}

// 更新存档列表（加载弹窗）
function updateLoadList() {
    const loadList = document.getElementById('loadList');
    const saves = getAllSaves();
    
    if (saves.length === 0) {
        loadList.innerHTML = '<div class="empty-save-hint">暂无存档，请先保存修为</div>';
        return;
    }
    
    loadList.innerHTML = saves.map((save, index) => `
        <div class="save-item">
            <div class="save-item-info">
                <div class="save-item-name">${save.saveName}</div>
                <div class="save-item-details">
                    境界：${REALMS[save.realm].name} | 修为：${save.exp.toLocaleString()}<br>
                    灵石：${save.spiritStone.toLocaleString()} | 名气：${save.fame.toLocaleString()}<br>
                    保存时间：${save.saveTime}
                </div>
            </div>
            <div class="save-item-actions">
                <button class="save-item-btn save-load-btn" onclick="loadSave(${index})">加载</button>
                <button class="save-item-btn save-delete-btn" onclick="deleteSave(${index})">删除</button>
            </div>
        </div>
    `).join('');
}

// 加载指定存档
function loadSave(index) {
    const saves = getAllSaves();
    if (saves[index]) {
        const { saveName, saveTime, saveId, ...gameData } = saves[index];
        gameState = gameData;
        showMessage('📂 成功读取存档「' + saveName + '」！');
        closeLoadModal();
        updateUI();
    }
}

// 删除存档
function deleteSave(index) {
    if (confirm('确定要删除此存档吗？')) {
        const saves = getAllSaves();
        saves.splice(index, 1);
        localStorage.setItem('academicCultivation_saves', JSON.stringify(saves));
        
        if (document.getElementById('saveModal').classList.contains('active')) {
            updateSaveList();
        }
        if (document.getElementById('loadModal').classList.contains('active')) {
            updateLoadList();
        }
        
        showMessage('🗑️ 存档已删除！');
    }
}

// 保存游戏（兼容旧版本）
function saveGame() {
    localStorage.setItem('academicCultivation_save', JSON.stringify(gameState));
    showMessage('💾 修为已保存！');
}

// 加载游戏（兼容旧版本）
function loadGame() {
    const saved = localStorage.getItem('academicCultivation_save');
    if (saved) {
        gameState = JSON.parse(saved);
        showMessage('📂 成功读取存档！');
    } else {
        const saves = getAllSaves();
        if (saves.length > 0) {
            openLoadModal();
            return;
        }
        showMessage('🏮 欢迎来到学术仙山！开始你的修仙之旅吧！');
    }
}

// 重置游戏
function resetGame() {
    if (confirm('确定要重入轮回吗？所有修为将清零！')) {
        gameState = {
            day: 1,
            realm: 0,
            exp: 0,
            energy: 100,
            maxEnergy: 100,
            spiritStone: 5000,
            fame: 0,
            comprehension: 10,
            literary: 10,
            eloquence: 10,
            fate: 0,
            paperProgress: 0,
            papers: [],
            patents: [],
            projects: [],
            hats: [],
            students: 0,
            currentPaper: null
        };
        localStorage.removeItem('academicCultivation_save');
        showMessage('🔄 重入轮回，从头开始修炼！');
        updateUI();
    }
}

// 导出存档为本地文件
function exportSaveFile() {
    const saveData = {
        ...gameState,
        exportTime: new Date().toLocaleString('zh-CN'),
        version: '1.0.0',
        gameName: 'AcademicCultivation'
    };
    
    const blob = new Blob([JSON.stringify(saveData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    const fileName = `学术修仙传_存档_${gameState.day}天_${REALMS[gameState.realm].name}_${Date.now()}.json`;
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showMessage(`📥 存档已导出！文件：${fileName}`);
}

// 触发导入存档文件选择
function triggerImportSave() {
    document.getElementById('importFileInput').click();
}

// 导入存档文件
function importSaveFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const saveData = JSON.parse(e.target.result);
            
            // 验证存档格式
            if (!saveData.gameName || saveData.gameName !== 'AcademicCultivation') {
                showMessage('❌ 无效的存档文件！');
                return;
            }
            
            if (confirm(`确定要导入存档吗？当前进度将被覆盖！\n\n存档信息：\n- 天数：第${saveData.day}天\n- 境界：${REALMS[saveData.realm]?.name || '未知'}\n- 导出时间：${saveData.exportTime || '未知'}`)) {
                // 加载存档数据
                Object.keys(saveData).forEach(key => {
                    if (key !== 'exportTime' && key !== 'version' && key !== 'gameName') {
                        gameState[key] = saveData[key];
                    }
                });
                
                // 确保必要字段存在
                if (gameState.funds === undefined) gameState.funds = [];
                if (gameState.fundCooldown === undefined) gameState.fundCooldown = 0;
                
                showMessage(`📤 存档导入成功！当前进度：第${gameState.day}天，${REALMS[gameState.realm].name}`);
                updateUI();
                saveGame();
            }
        } catch (error) {
            showMessage('❌ 存档文件解析失败！');
            console.error('Import error:', error);
        }
    };
    
    reader.readAsText(file);
    event.target.value = ''; // 重置文件选择器
}

// ==================== 任务系统 ====================

// 初始化任务
function initQuests() {
    // 如果没有激活任务，初始化主线任务
    if (gameState.activeQuests.length === 0) {
        // 添加所有未完成的主线任务
        QUESTS.main.forEach(quest => {
            if (!gameState.completedQuests.includes(quest.id) && 
                gameState.realm >= quest.unlockRealm) {
                gameState.activeQuests.push({
                    ...quest,
                    progress: getQuestProgress(quest)
                });
            }
        });
        
        // 添加随机支线任务
        refreshSideQuests();
    }
}

// 刷新支线任务
function refreshSideQuests() {
    const availableSideQuests = QUESTS.side.filter(q => 
        !gameState.completedQuests.includes(q.id) && 
        gameState.realm >= q.unlockRealm
    );
    
    // 最多同时激活3个支线任务
    const shuffled = availableSideQuests.sort(() => Math.random() - 0.5);
    const newSideQuests = shuffled.slice(0, 3);
    
    // 移除已完成的支线任务，添加新的
    gameState.activeQuests = gameState.activeQuests.filter(q => q.type === 'main');
    newSideQuests.forEach(quest => {
        gameState.activeQuests.push({
            ...quest,
            progress: getQuestProgress(quest)
        });
    });
}

// 获取任务进度
function getQuestProgress(quest) {
    const condition = quest.condition;
    
    switch (condition.type) {
        case 'firstDraft':
            return gameState.firstDraft ? 100 : 0;
        case 'firstPublish':
            return gameState.firstPublish ? 100 : 0;
        case 'realm':
            return gameState.realm >= condition.target ? 100 : 0;
        case 'paperLevel':
            const hasPaper = gameState.papers.some(p => p.level === condition.target);
            return hasPaper ? 100 : 0;
        case 'fund':
            const hasFund = gameState.funds.some(f => f.id === condition.target);
            return hasFund ? 100 : 0;
        case 'paperCount':
            const progress = Math.min(100, (gameState.papers.length / condition.target) * 100);
            return Math.floor(progress);
        case 'paperCountByLevel':
            const count = gameState.papers.filter(p => condition.level.includes(p.level)).length;
            const prog = Math.min(100, (count / condition.target) * 100);
            return Math.floor(prog);
        case 'projectCount':
            const projCount = Math.min(100, (gameState.projects.length / condition.target) * 100);
            return Math.floor(projCount);
        case 'fundCount':
            const fundCount = Math.min(100, (gameState.funds.length / condition.target) * 100);
            return Math.floor(fundCount);
        case 'actionCount':
            // 需要在游戏状态中追踪行动次数
            const actionCount = gameState.actionCounts?.[condition.action] || 0;
            return Math.min(100, (actionCount / condition.target) * 100);
        default:
            return 0;
    }
}

// 检查任务完成
function checkQuests() {
    const completedQuests = [];
    
    gameState.activeQuests.forEach(quest => {
        const progress = getQuestProgress(quest);
        quest.progress = progress;
        
        if (progress >= 100 && !gameState.completedQuests.includes(quest.id)) {
            completedQuests.push(quest);
        }
    });
    
    // 处理完成的任务
    completedQuests.forEach(quest => {
        gameState.completedQuests.push(quest.id);
        gameState.activeQuests = gameState.activeQuests.filter(q => q.id !== quest.id);
        
        // 发放奖励
        giveQuestRewards(quest);
        
        // 显示任务完成事件
        showEvent('🎯 任务完成！', `恭喜完成「${quest.name}」！\n${quest.description}\n\n奖励：${formatQuestRewards(quest.rewards)}`);
        showMessage(`🎯 完成任务「${quest.name}」！获得奖励！`);
        
        // 如果是主线任务，检查解锁新任务
        if (quest.type === 'main') {
            unlockNewQuests();
        }
    });
    
    // 更新任务UI
    updateQuestUI();
}

// 发放任务奖励
function giveQuestRewards(quest) {
    const rewards = quest.rewards;
    
    if (rewards.exp) gameState.exp += rewards.exp;
    if (rewards.stone) gameState.spiritStone += rewards.stone;
    if (rewards.fame) gameState.fame += rewards.fame;
    if (rewards.energy) gameState.energy = Math.min(gameState.maxEnergy, gameState.energy + rewards.energy);
    if (rewards.maxEnergy) gameState.maxEnergy += rewards.maxEnergy;
    if (rewards.comprehension) gameState.comprehension += rewards.comprehension;
    if (rewards.literary) gameState.literary += rewards.literary;
    if (rewards.eloquence) gameState.eloquence += rewards.eloquence;
    if (rewards.fate) gameState.fate += rewards.fate;
}

// 格式化奖励显示
function formatQuestRewards(rewards) {
    const parts = [];
    if (rewards.exp) parts.push(`${rewards.exp.toLocaleString()}修为`);
    if (rewards.stone) parts.push(`${rewards.stone.toLocaleString()}灵石`);
    if (rewards.fame) parts.push(`${rewards.fame.toLocaleString()}名气`);
    if (rewards.maxEnergy) parts.push(`${rewards.maxEnergy}灵力上限`);
    if (rewards.comprehension) parts.push(`${rewards.comprehension}悟性`);
    if (rewards.literary) parts.push(`${rewards.literary}文气`);
    if (rewards.eloquence) parts.push(`${rewards.eloquence}口才`);
    if (rewards.fate) parts.push(`${rewards.fate}仙缘`);
    return parts.join('，');
}

// 解锁新任务
function unlockNewQuests() {
    // 检查是否有新的主线任务可以解锁
    QUESTS.main.forEach(quest => {
        if (!gameState.completedQuests.includes(quest.id) && 
            !gameState.activeQuests.some(q => q.id === quest.id) &&
            gameState.realm >= quest.unlockRealm) {
            gameState.activeQuests.push({
                ...quest,
                progress: getQuestProgress(quest)
            });
        }
    });
}

// 更新任务UI
function updateQuestUI() {
    const questList = document.getElementById('questsList');
    if (!questList) return;
    
    if (gameState.activeQuests.length === 0) {
        questList.innerHTML = '<div class="empty-hint">暂无任务，继续修炼提升境界解锁更多任务！</div>';
        return;
    }
    
    questList.innerHTML = gameState.activeQuests.map(quest => `
        <div class="quest-card ${quest.type === 'main' ? 'main-quest' : 'side-quest'}">
            <div class="quest-header">
                <span class="quest-icon">${quest.type === 'main' ? '⭐' : '✨'}</span>
                <span class="quest-name">${quest.name}</span>
                <span class="quest-type">${quest.type === 'main' ? '主线' : '支线'}</span>
            </div>
            <div class="quest-desc">${quest.description}</div>
            <div class="quest-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${quest.progress}%"></div>
                </div>
                <span class="progress-text">${quest.progress}%</span>
            </div>
            <div class="quest-rewards">奖励：${formatQuestRewards(quest.rewards)}</div>
        </div>
    `).join('');
}

// 追踪行动次数
function trackAction(action) {
    if (!gameState.actionCounts) {
        gameState.actionCounts = {};
    }
    gameState.actionCounts[action] = (gameState.actionCounts[action] || 0) + 1;
}

// 在doAction中添加行动追踪
function wrapDoAction(action) {
    trackAction(action);
}

// ==================== 任务系统结束 ====================

// ==================== 研究方向专精系统 ====================

// 选择研究方向
function selectResearchDirection(directionId) {
    if (gameState.researchDirection) {
        showMessage('❌ 已选择研究方向，不可更改！');
        return;
    }
    
    const direction = RESEARCH_DIRECTIONS.find(d => d.id === directionId);
    if (!direction) return;
    
    gameState.researchDirection = directionId;
    gameState.directionLevel = 1;
    gameState.directionExp = 0;
    
    // 应用初始属性加成
    applyDirectionBonuses();
    
    showEvent('🎯 选定研究方向！', `恭喜选择「${direction.icon} ${direction.name}」作为研究方向！\n${direction.description}\n\n获得属性加成：${formatDirectionBonuses(direction.bonuses)}`);
    showMessage(`🎯 选定研究方向：${direction.icon} ${direction.name}！`);
    
    updateDirectionUI();
}

// 应用研究方向加成
function applyDirectionBonuses() {
    if (!gameState.researchDirection) return;
    
    const direction = RESEARCH_DIRECTIONS.find(d => d.id === gameState.researchDirection);
    if (!direction) return;
    
    // 应用属性加成（基于专精等级）
    const levelMultiplier = 1 + (gameState.directionLevel - 1) * 0.2;
    
    if (direction.bonuses.research) {
        gameState.comprehension += Math.floor(direction.bonuses.research * levelMultiplier);
    }
    if (direction.bonuses.writing || direction.bonuses.literary) {
        const bonus = direction.bonuses.writing || direction.bonuses.literary || 0;
        gameState.literary += Math.floor(bonus * levelMultiplier);
    }
    if (direction.bonuses.eloquence) {
        gameState.eloquence += Math.floor(direction.bonuses.eloquence * levelMultiplier);
    }
}

// 格式化加成显示
function formatDirectionBonuses(bonuses) {
    const parts = [];
    if (bonuses.research) parts.push(`悟性+${bonuses.research}`);
    if (bonuses.writing || bonuses.literary) {
        const bonus = bonuses.writing || bonuses.literary || 0;
        parts.push(`文气+${bonus}`);
    }
    if (bonuses.eloquence) parts.push(`口才${bonuses.eloquence > 0 ? '+' : ''}${bonuses.eloquence}`);
    return parts.join('，');
}

// 获取研究方向论文加成
function getPaperBonus(level) {
    if (!gameState.researchDirection) return 1;
    
    const direction = RESEARCH_DIRECTIONS.find(d => d.id === gameState.researchDirection);
    if (!direction) return 1;
    
    // 检查是否在加成期刊列表中
    if (!direction.journalBonus.includes(level)) return 1;
    
    // 获取加成倍率
    const baseBonus = direction.paperBonus[level] || 1;
    const levelBonus = 1 + (gameState.directionLevel - 1) * 0.05;
    
    return baseBonus * levelBonus;
}

// 添加研究方向经验
function addDirectionExp(exp) {
    if (!gameState.researchDirection) return;
    
    gameState.directionExp += exp;
    
    // 检查升级
    const expRequired = gameState.directionLevel * 1000;
    if (gameState.directionExp >= expRequired && gameState.directionLevel < 10) {
        gameState.directionLevel++;
        gameState.directionExp -= expRequired;
        
        const direction = RESEARCH_DIRECTIONS.find(d => d.id === gameState.researchDirection);
        showEvent('📈 专精提升！', `恭喜！${direction.name}专精等级提升至${gameState.directionLevel}级！\n属性加成增强！`);
        showMessage(`📈 ${direction.name}专精等级提升至${gameState.directionLevel}级！`);
        
        updateDirectionUI();
    }
}

// 更新研究方向UI
function updateDirectionUI() {
    const directionPanel = document.getElementById('directionPanel');
    if (!directionPanel) return;
    
    if (!gameState.researchDirection) {
        // 显示选择界面
        directionPanel.innerHTML = `
            <div class="direction-select-title">🎯 选择研究方向</div>
            <div class="direction-select-desc">选择一个研究方向，将获得对应属性加成和论文发表加成</div>
            <div class="direction-list">
                ${RESEARCH_DIRECTIONS.map(d => `
                    <div class="direction-card" onclick="selectResearchDirection('${d.id}')">
                        <div class="direction-icon">${d.icon}</div>
                        <div class="direction-name">${d.name}</div>
                        <div class="direction-desc">${d.description}</div>
                        <div class="direction-bonuses">属性加成：${formatDirectionBonuses(d.bonuses)}</div>
                        <div class="direction-paper-bonus">高等级论文加成：${(Object.values(d.paperBonus)[0] * 100 - 100).toFixed(0)}%</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        // 显示当前专精信息
        const direction = RESEARCH_DIRECTIONS.find(d => d.id === gameState.researchDirection);
        const expPercent = (gameState.directionExp / (gameState.directionLevel * 1000)) * 100;
        
        directionPanel.innerHTML = `
            <div class="direction-info">
                <div class="direction-header">
                    <span class="direction-icon-large">${direction.icon}</span>
                    <div class="direction-main">
                        <div class="direction-name-large">${direction.name}</div>
                        <div class="direction-level">专精等级：${gameState.directionLevel}/10</div>
                    </div>
                </div>
                <div class="direction-desc-large">${direction.description}</div>
                <div class="direction-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${expPercent}%"></div>
                    </div>
                    <span class="progress-text">${gameState.directionExp}/${gameState.directionLevel * 1000}</span>
                </div>
                <div class="direction-bonuses-large">
                    <div class="bonus-title">当前加成</div>
                    <div class="bonus-item">属性加成：${formatDirectionBonuses(direction.bonuses)}（随等级提升）</div>
                    <div class="bonus-item">SCI/顶刊论文奖励加成：${((getPaperBonus('SCI1') - 1) * 100).toFixed(0)}%</div>
                </div>
            </div>
        `;
    }
}

// 在发表论文时增加专精经验
function addExpOnPublish(paper) {
    if (!gameState.researchDirection) return;
    
    // 根据论文等级给予不同经验
    const expMap = {
        '普刊': 50,
        '核心': 100,
        'SCI4': 200,
        'SCI3': 300,
        'SCI2': 500,
        'SCI1': 1000,
        '顶刊': 3000
    };
    
    const baseExp = expMap[paper.level] || 50;
    const direction = RESEARCH_DIRECTIONS.find(d => d.id === gameState.researchDirection);
    
    // 如果是专精方向的期刊，额外加成
    let exp = baseExp;
    if (direction.journalBonus.includes(paper.level)) {
        exp = Math.floor(baseExp * 1.5);
    }
    
    addDirectionExp(exp);
}

// ==================== 研究方向专精系统结束 ====================

// ==================== 学术会议系统 ====================

// 参加学术会议
function attendConference(conferenceId) {
    const conference = CONFERENCES.find(c => c.id === conferenceId);
    if (!conference) return;
    
    // 检查境界要求
    if (gameState.realm < conference.requiredRealm) {
        const requiredRealmName = REALMS[conference.requiredRealm]?.name || '未知境界';
        showMessage(`❌ 境界不足！需要达到${requiredRealmName}才能参加${conference.name}！`);
        return;
    }
    
    // 检查资源
    if (gameState.energy < conference.cost.energy) {
        showMessage('❌ 灵力不足！');
        return;
    }
    if (gameState.spiritStone < conference.cost.spiritStone) {
        showMessage('❌ 灵石不足！');
        return;
    }
    
    // 消耗资源
    gameState.energy -= conference.cost.energy;
    gameState.spiritStone -= conference.cost.spiritStone;
    
    // 计算成功率（受口才属性影响）
    const eloquenceBonus = gameState.eloquence / 100;
    const adjustedSuccessRate = Math.min(0.95, conference.successRate + eloquenceBonus * 0.2);
    
    const success = Math.random() < adjustedSuccessRate;
    
    if (success) {
        // 成功参加会议，获得奖励
        const expGain = conference.rewards.exp;
        const fameGain = conference.rewards.fame;
        const fateGain = conference.rewards.fate;
        
        gameState.exp += expGain;
        gameState.fame += fameGain;
        gameState.fate += fateGain;
        
        // 添加会议记录
        if (!gameState.conferences) gameState.conferences = [];
        gameState.conferences.push({
            id: conference.id,
            name: conference.name,
            level: conference.level,
            day: gameState.day,
            success: true
        });
        
        showEvent('🎉 会议成功！', `在${conference.icon} ${conference.name}上大放异彩！\n获得${expGain}修为，${fameGain}名气，${fateGain}仙缘！`);
        showMessage(`🎉 参加${conference.name}成功！获得${expGain}修为，${fameGain}名气！`);
    } else {
        // 参加失败
        showEvent('😔 会议受挫', `在${conference.icon} ${conference.name}上未能获得关注...`);
        showMessage(`😔 参加${conference.name}未能获得预期效果...`);
    }
    
    updateUI();
}

// 更新会议面板
function updateConferencePanel() {
    const conferencePanel = document.getElementById('conferencePanel');
    if (!conferencePanel) return;
    
    conferencePanel.innerHTML = `
        <div class="conference-title">🏛️ 学术会议</div>
        <div class="conference-list">
            ${CONFERENCES.map(c => {
                const canAttend = gameState.realm >= c.requiredRealm;
                const disabled = !canAttend || gameState.energy < c.cost.energy || gameState.spiritStone < c.cost.spiritStone;
                
                return `
                    <div class="conference-card ${!canAttend ? 'disabled' : ''}" ${canAttend ? `onclick="attendConference('${c.id}')"` : ''}>
                        <div class="conference-header">
                            <span class="conference-icon">${c.icon}</span>
                            <div class="conference-info">
                                <div class="conference-name">${c.name}</div>
                                <div class="conference-level">${c.level}</div>
                            </div>
                        </div>
                        <div class="conference-desc">${c.description}</div>
                        <div class="conference-cost">
                            <span>消耗：灵力-${c.cost.energy} 灵石-${c.cost.spiritStone.toLocaleString()}</span>
                        </div>
                        <div class="conference-rewards">
                            <span>奖励：修为+${c.rewards.exp} 名气+${c.rewards.fame} 仙缘+${c.rewards.fate}</span>
                        </div>
                        <div class="conference-success">
                            <span>成功率：${(c.successRate * 100).toFixed(0)}%（口才加成）</span>
                        </div>
                        ${!canAttend ? `<div class="conference-locked">需要${REALMS[c.requiredRealm]?.name}</div>` : ''}
                        ${disabled && canAttend ? `<div class="conference-locked">资源不足</div>` : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// ==================== 学术会议系统结束 ====================

// ==================== 法器/装备系统 ====================

// 购买法器
function buyArtifact(artifactId) {
    const artifact = ARTIFACTS.find(a => a.id === artifactId);
    if (!artifact) return;
    
    // 检查是否已拥有
    if (gameState.artifacts && gameState.artifacts.includes(artifactId)) {
        showMessage('❌ 已拥有该法器！');
        return;
    }
    
    // 检查境界要求
    if (gameState.realm < artifact.level) {
        const requiredRealmName = REALMS[artifact.level]?.name || '未知境界';
        showMessage(`❌ 境界不足！需要达到${requiredRealmName}才能拥有${artifact.name}！`);
        return;
    }
    
    // 检查灵石
    if (gameState.spiritStone < artifact.price) {
        showMessage('❌ 灵石不足！');
        return;
    }
    
    // 购买
    gameState.spiritStone -= artifact.price;
    
    if (!gameState.artifacts) gameState.artifacts = [];
    gameState.artifacts.push(artifactId);
    
    // 应用属性加成
    applyArtifactBonuses();
    
    showEvent('🎁 获得法器！', `恭喜获得${artifact.icon} ${artifact.name}！\n${artifact.description}\n\n属性加成：${formatArtifactBonuses(artifact.bonuses)}`);
    showMessage(`🎁 获得${artifact.name}！${formatArtifactBonuses(artifact.bonuses)}`);
    
    updateUI();
}

// 应用法器加成
function applyArtifactBonuses() {
    // 先移除所有法器加成
    gameState.comprehension -= gameState.artifactBonus?.comprehension || 0;
    gameState.literary -= gameState.artifactBonus?.literary || 0;
    gameState.eloquence -= gameState.artifactBonus?.eloquence || 0;
    gameState.fame -= gameState.artifactBonus?.fame || 0;
    
    // 重新计算法器加成
    const bonus = { comprehension: 0, literary: 0, eloquence: 0, fame: 0 };
    
    if (gameState.artifacts) {
        gameState.artifacts.forEach(artifactId => {
            const artifact = ARTIFACTS.find(a => a.id === artifactId);
            if (artifact) {
                bonus.comprehension += artifact.bonuses.research || 0;
                bonus.literary += artifact.bonuses.writing || 0;
                bonus.eloquence += artifact.bonuses.eloquence || 0;
                bonus.fame += artifact.bonuses.fame || 0;
            }
        });
    }
    
    gameState.artifactBonus = bonus;
    
    // 应用加成
    gameState.comprehension += bonus.comprehension;
    gameState.literary += bonus.literary;
    gameState.eloquence += bonus.eloquence;
    gameState.fame += bonus.fame;
}

// 格式化法器加成显示
function formatArtifactBonuses(bonuses) {
    const parts = [];
    if (bonuses.research) parts.push(`悟性+${bonuses.research}`);
    if (bonuses.writing) parts.push(`文气+${bonuses.writing}`);
    if (bonuses.eloquence) parts.push(`口才+${bonuses.eloquence}`);
    if (bonuses.fame) parts.push(`名气+${bonuses.fame}`);
    return parts.join('，');
}

// 更新法器面板
function updateArtifactPanel() {
    const artifactPanel = document.getElementById('artifactPanel');
    if (!artifactPanel) return;
    
    const ownedArtifacts = gameState.artifacts || [];
    
    artifactPanel.innerHTML = `
        <div class="artifact-title">⚔️ 法器阁</div>
        <div class="artifact-list">
            ${ARTIFACTS.map(a => {
                const owned = ownedArtifacts.includes(a.id);
                const canBuy = gameState.realm >= a.level && !owned;
                const canAfford = gameState.spiritStone >= a.price;
                
                return `
                    <div class="artifact-card ${owned ? 'owned' : ''} ${!canBuy ? 'disabled' : ''}" ${canBuy && canAfford ? `onclick="buyArtifact('${a.id}')"` : ''}>
                        <div class="artifact-header">
                            <span class="artifact-icon">${a.icon}</span>
                            <div class="artifact-info">
                                <div class="artifact-name">${a.name}</div>
                                <div class="artifact-level">等级${a.level}</div>
                            </div>
                        </div>
                        <div class="artifact-desc">${a.description}</div>
                        <div class="artifact-bonuses">
                            <span>${formatArtifactBonuses(a.bonuses)}</span>
                        </div>
                        ${owned ? 
                            '<div class="artifact-owned">✓ 已拥有</div>' : 
                            `<div class="artifact-price">💰 ${a.price.toLocaleString()} 灵石</div>`
                        }
                        ${!canBuy && !owned ? `<div class="artifact-locked">需要${REALMS[a.level]?.name}</div>` : ''}
                        ${canBuy && !canAfford ? '<div class="artifact-locked">灵石不足</div>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// ==================== 法器/装备系统结束 ====================

// ==================== 合作研究机制 ====================

// 发起合作研究
function startCollaboration(collaboratorId) {
    const collaborator = COLLABORATORS.find(c => c.id === collaboratorId);
    if (!collaborator) return;
    
    // 检查境界要求
    if (gameState.realm < collaborator.level) {
        const requiredRealmName = REALMS[collaborator.level]?.name || '未知境界';
        showMessage(`❌ 境界不足！需要达到${requiredRealmName}才能与${collaborator.name}合作！`);
        return;
    }
    
    // 检查资源
    if (gameState.energy < collaborator.cost.energy) {
        showMessage('❌ 灵力不足！');
        return;
    }
    if (gameState.spiritStone < collaborator.cost.spiritStone) {
        showMessage('❌ 灵石不足！');
        return;
    }
    
    // 消耗资源
    gameState.energy -= collaborator.cost.energy;
    gameState.spiritStone -= collaborator.cost.spiritStone;
    
    // 添加合作记录
    if (!gameState.collaborations) gameState.collaborations = [];
    
    const collaboration = {
        id: Date.now(),
        collaboratorId: collaboratorId,
        name: collaborator.name,
        icon: collaborator.icon,
        startDay: gameState.day,
        endDay: gameState.day + collaborator.duration,
        bonuses: collaborator.bonuses,
        completed: false
    };
    
    gameState.collaborations.push(collaboration);
    
    showEvent('🤝 开始合作！', `与${collaborator.icon} ${collaborator.name}开始合作研究！\n合作时长：${collaborator.duration}天\n期间获得属性加成：${formatCollaboratorBonuses(collaborator.bonuses)}`);
    showMessage(`🤝 与${collaborator.name}开始合作研究！`);
    
    updateUI();
}

// 格式化合作加成显示
function formatCollaboratorBonuses(bonuses) {
    const parts = [];
    if (bonuses.research) parts.push(`悟性+${bonuses.research}`);
    if (bonuses.writing) parts.push(`文气+${bonuses.writing}`);
    if (bonuses.eloquence) parts.push(`口才+${bonuses.eloquence}`);
    return parts.join('，');
}

// 检查合作进度
function checkCollaborations() {
    if (!gameState.collaborations) return;
    
    gameState.collaborations.forEach(collab => {
        if (!collab.completed && gameState.day >= collab.endDay) {
            // 合作完成
            collab.completed = true;
            
            // 获得最终奖励
            const expBonus = collab.bonuses.research * 50;
            const fameBonus = collab.bonuses.writing * 10;
            
            gameState.exp += expBonus;
            gameState.fame += fameBonus;
            
            showEvent('🎊 合作完成！', `${collab.icon} ${collab.name}合作研究完成！\n获得${expBonus}修为，${fameBonus}名气！`);
            showMessage(`🎊 与${collab.name}的合作研究完成！`);
        }
    });
}

// 获取当前合作加成
function getCurrentCollaborationBonus() {
    if (!gameState.collaborations) return { research: 0, writing: 0, eloquence: 0 };
    
    const activeCollabs = gameState.collaborations.filter(c => !c.completed && gameState.day < c.endDay);
    
    return activeCollabs.reduce((total, collab) => ({
        research: total.research + (collab.bonuses.research || 0),
        writing: total.writing + (collab.bonuses.writing || 0),
        eloquence: total.eloquence + (collab.bonuses.eloquence || 0)
    }), { research: 0, writing: 0, eloquence: 0 });
}

// 更新合作面板
function updateCollaborationPanel() {
    const collabPanel = document.getElementById('collabPanel');
    if (!collabPanel) return;
    
    const activeCollabs = gameState.collaborations?.filter(c => !c.completed && gameState.day < c.endDay) || [];
    
    let panelContent = `
        <div class="collab-title">🤝 合作研究</div>
    `;
    
    if (activeCollabs.length > 0) {
        panelContent += `
            <div class="active-collabs">
                <div class="active-title">进行中的合作（${activeCollabs.length}）</div>
                ${activeCollabs.map(collab => {
                    const daysRemaining = collab.endDay - gameState.day;
                    const progress = ((gameState.day - collab.startDay) / (collab.endDay - collab.startDay)) * 100;
                    
                    return `
                        <div class="active-collab-card">
                            <div class="collab-header">
                                <span class="collab-icon">${collab.icon}</span>
                                <div class="collab-info">
                                    <div class="collab-name">${collab.name}</div>
                                    <div class="collab-remaining">剩余${daysRemaining}天</div>
                                </div>
                            </div>
                            <div class="collab-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${progress}%"></div>
                                </div>
                            </div>
                            <div class="collab-bonuses">${formatCollaboratorBonuses(collab.bonuses)}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    panelContent += `
        <div class="collab-list">
            ${COLLABORATORS.map(c => {
                const canStart = gameState.realm >= c.level;
                const canAfford = gameState.energy >= c.cost.energy && gameState.spiritStone >= c.cost.spiritStone;
                
                return `
                    <div class="collab-card ${!canStart ? 'disabled' : ''}" ${canStart && canAfford ? `onclick="startCollaboration('${c.id}')"` : ''}>
                        <div class="collab-header">
                            <span class="collab-icon">${c.icon}</span>
                            <div class="collab-info">
                                <div class="collab-name">${c.name}</div>
                                <div class="collab-level">等级${c.level}</div>
                            </div>
                        </div>
                        <div class="collab-desc">${c.description}</div>
                        <div class="collab-cost">
                            <span>消耗：灵力-${c.cost.energy} 灵石-${c.cost.spiritStone.toLocaleString()}</span>
                        </div>
                        <div class="collab-duration">
                            <span>时长：${c.duration}天</span>
                        </div>
                        <div class="collab-bonuses">
                            <span>加成：${formatCollaboratorBonuses(c.bonuses)}</span>
                        </div>
                        ${!canStart ? `<div class="collab-locked">需要${REALMS[c.level]?.name}</div>` : ''}
                        ${canStart && !canAfford ? '<div class="collab-locked">资源不足</div>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    collabPanel.innerHTML = panelContent;
}

// ==================== 合作研究机制结束 ====================

// ==================== 新手引导系统 ====================

// 新手引导步骤
const TUTORIAL_STEPS = [
    {
        id: 'step1',
        title: '🎮 欢迎来到学术修仙传！',
        content: '你是一名初入师门的学术弟子，需要通过修炼提升境界。\n\n点击左侧修炼法门进行修炼，提升你的仙道属性！',
        target: '.action-btn.read',
        highlight: true
    },
    {
        id: 'step2',
        title: '💠 仙道属性',
        content: '灵力：科研精力，完成各种行动会消耗灵力\n灵石：科研经费，用于购买法器和参加会议\n悟性：研究能力，影响论文写作和投稿\n文气：写作能力，影响论文质量\n口才：表达能力，影响会议演讲和答辩\n仙缘：人脉关系，影响合作和机遇',
        target: '.stats-panel',
        highlight: true
    },
    {
        id: 'step3',
        title: '📝 论文写作',
        content: '点击「撰写论文」开始你的第一篇学术论文！\n\n论文需要先撰写草稿，然后修改完善，最后投稿发表。',
        target: '.action-btn.write',
        highlight: true
    },
    {
        id: 'step4',
        title: '🎯 研究方向',
        content: '选择一个研究方向，获得专属属性加成！\n\n不同研究方向有不同的论文发表加成。',
        target: '.direction-panel',
        highlight: true
    },
    {
        id: 'step5',
        title: '🏆 任务系统',
        content: '完成任务获得丰厚奖励！\n\n主线任务引导你成长，支线任务提供额外挑战。',
        target: '#questsTab',
        highlight: true
    },
    {
        id: 'step6',
        title: '🎉 开始你的学术修仙之旅！',
        content: '现在你已经了解了基本操作，开始你的学术修仙之旅吧！\n\n修炼法门 → 撰写论文 → 投稿发表 → 提升境界！',
        target: null,
        highlight: false
    }
];

let currentTutorialStep = 0;

// 显示新手引导
function showTutorial() {
    if (!gameState.showTutorial) return;
    
    const step = TUTORIAL_STEPS[currentTutorialStep];
    if (!step) {
        gameState.showTutorial = false;
        return;
    }
    
    // 创建引导遮罩
    const overlay = document.createElement('div');
    overlay.id = 'tutorialOverlay';
    overlay.className = 'tutorial-overlay';
    
    // 高亮目标元素
    if (step.target) {
        const target = document.querySelector(step.target);
        if (target) {
            target.classList.add('tutorial-highlight');
        }
    }
    
    // 引导内容
    const content = `
        <div class="tutorial-content">
            <div class="tutorial-title">${step.title}</div>
            <div class="tutorial-body">${step.content}</div>
            <div class="tutorial-nav">
                <span class="tutorial-progress">${currentTutorialStep + 1}/${TUTORIAL_STEPS.length}</span>
                <button class="tutorial-btn" onclick="nextTutorialStep()">
                    ${currentTutorialStep === TUTORIAL_STEPS.length - 1 ? '开始游戏' : '下一步'}
                </button>
            </div>
        </div>
    `;
    
    overlay.innerHTML = content;
    document.body.appendChild(overlay);
}

// 下一个引导步骤
function nextTutorialStep() {
    // 移除高亮
    const prevStep = TUTORIAL_STEPS[currentTutorialStep];
    if (prevStep.target) {
        const target = document.querySelector(prevStep.target);
        if (target) {
            target.classList.remove('tutorial-highlight');
        }
    }
    
    // 移除遮罩
    const overlay = document.getElementById('tutorialOverlay');
    if (overlay) {
        overlay.remove();
    }
    
    currentTutorialStep++;
    
    if (currentTutorialStep >= TUTORIAL_STEPS.length) {
        gameState.showTutorial = false;
        showMessage('🎮 开始你的学术修仙之旅吧！');
    } else {
        showTutorial();
    }
}

// 跳过引导
function skipTutorial() {
    const overlay = document.getElementById('tutorialOverlay');
    if (overlay) {
        overlay.remove();
    }
    gameState.showTutorial = false;
    currentTutorialStep = TUTORIAL_STEPS.length;
    showMessage('🎮 开始你的学术修仙之旅吧！');
}

// ==================== 新手引导系统结束 ====================

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
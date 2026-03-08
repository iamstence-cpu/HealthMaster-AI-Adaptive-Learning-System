const AppState = {
    currentUser: 'zero_baseline',
    currentTab: 'dashboard',
    knowledgeBase: null,
    masteryScores: {},
    exerciseQuestions: [],
    currentQuestionIndex: 0,
    testResults: {},
    aiPersonality: 'professional',
    chatHistory: [
        {
            sender: 'ai',
            personality: 'professional',
            text: '你好！我是你的健康管理师AI导师。我可以帮助你学习健康管理师三级理论知识，解答你的疑问，并提供个性化的学习建议。今天想学习哪个知识点？'
        }
    ],
    practiceMode: 'random',
    wrongQuestions: [],
    examQuestions: [],
    currentExamIndex: 0,
    examAnswers: {},
    markedQuestions: [],
    examTimer: null,
    examTimeLeft: 7200,
    examHistory: []
};

const UserProfiles = {
    zero_baseline: {
        id: 'zero_baseline',
        name: '李明',
        avatar: '李',
        level: '零基础',
        progress: 42,
        description: '无医学背景，从零开始学习健康管理师三级理论',
        masteryScores: {
            '记忆': 65,
            '理解': 45,
            '应用': 30,
            '分析': 20,
            '评价': 15
        },
        learningHistory: [
            { date: '2026-02-01', duration: 45, topics: ['职业道德的概念', '健康管理的基本概念'] },
            { date: '2026-02-02', duration: 60, topics: ['健康管理的目标和特点', '健康管理的基本步骤'] },
            { date: '2026-02-03', duration: 30, topics: ['生活方式管理的概念'] }
        ]
    },
    intermediate: {
        id: 'intermediate',
        name: '王芳',
        avatar: '王',
        level: '中等水平',
        progress: 68,
        description: '有医学相关背景，已掌握部分基础知识',
        masteryScores: {
            '记忆': 85,
            '理解': 75,
            '应用': 60,
            '分析': 45,
            '评价': 35
        },
        learningHistory: [
            { date: '2026-02-01', duration: 60, topics: ['临床医学的学科分类', '临床医学的主要特征'] },
            { date: '2026-02-02', duration: 90, topics: ['循证医学的定义、核心内容', '问诊的主要内容'] },
            { date: '2026-02-03', duration: 45, topics: ['体格检查的基本方法'] }
        ]
    },
    advanced: {
        id: 'advanced',
        name: '张伟',
        avatar: '张',
        level: '熟练者',
        progress: 85,
        description: '医疗从业者，需要系统化梳理和深度应用',
        masteryScores: {
            '记忆': 95,
            '理解': 90,
            '应用': 85,
            '分析': 75,
            '评价': 70
        },
        learningHistory: [
            { date: '2026-02-01', duration: 90, topics: ['慢性病主要危险因素', '恶性肿瘤的危险因素'] },
            { date: '2026-02-02', duration: 120, topics: ['高血压的诊断', '糖尿病及其诊断'] },
            { date: '2026-02-03', duration: 60, topics: ['冠心病危险因素', '脑卒中的临床表现和诊断'] }
        ]
    }
};

const KnowledgePoints = [
    {
        id: '基本要求A-职业道德A-职业道德基本知识A-001',
        code: '001',
        name: '职业道德的概念',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '职业道德A', weight: '5' },
            level3: { name: '职业道德基本知识A', weight: 3 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '已掌握',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-职业道德A-职业道德基本知识A-002',
        code: '002',
        name: '职业道德的本质',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '职业道德A', weight: '5' },
            level3: { name: '职业道德基本知识A', weight: 3 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '已掌握',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-职业道德A-职业道德基本知识A-003',
        code: '003',
        name: '爱岗敬业的具体要求',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '职业道德A', weight: '5' },
            level3: { name: '职业道德基本知识A', weight: 3 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '学习中',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-基础知识B-健康管理概论A-001',
        code: '001',
        name: '健康管理的基本概念',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '基础知识B', weight: '50' },
            level3: { name: '健康管理概论A', weight: 5 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '已掌握',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-基础知识B-健康管理概论A-002',
        code: '002',
        name: '健康管理的目标和特点',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '基础知识B', weight: '50' },
            level3: { name: '健康管理概论A', weight: 5 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '已掌握',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-基础知识B-健康管理概论A-003',
        code: '003',
        name: '健康管理的基本步骤',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '基础知识B', weight: '50' },
            level3: { name: '健康管理概论A', weight: 5 }
        },
        labels: {
            knowledge_attribute: '应用',
            cognitive_ability: '记忆',
            learning_status: '学习中',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-基础知识B-临床医学和预防医学B-001',
        code: '001',
        name: '临床医学的学科分类',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '基础知识B', weight: '50' },
            level3: { name: '临床医学和预防医学B', weight: 10 }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '分析',
            learning_status: '未学习',
            learning_path: '进阶',
            user_profile: ['有经验', '专业人士'],
            scenario: ['考前冲刺', '职场应用']
        }
    },
    {
        id: '基本要求A-基础知识B-常见慢性病C-001',
        code: '001',
        name: '慢性病主要危险因素',
        importance: 'X',
        hierarchy: {
            level1: { name: '基本要求A', weight: '55' },
            level2: { name: '基础知识B', weight: '50' },
            level3: { name: '常见慢性病C', weight: '8' }
        },
        labels: {
            knowledge_attribute: '概念',
            cognitive_ability: '记忆',
            learning_status: '未学习',
            learning_path: '基础',
            user_profile: ['零基础', '有经验', '专业人士'],
            scenario: ['自学', '考前冲刺', '职场应用']
        }
    }
];

const ExerciseQuestions = [
    {
        id: 1,
        knowledge_id: '基本要求A-职业道德A-职业道德基本知识A-001',
        question: '职业道德的概念是什么？',
        options: [
            'A. 在职业活动中应遵循的行为准则',
            'B. 个人品德修养的体现',
            'C. 社会公德的职业化表现',
            'D. 以上都是'
        ],
        correct_answer: 3,
        explanation: '职业道德是指从业人员在职业活动中应该遵循的行为准则，涵盖了个人品德、社会公德在职业活动中的具体体现。',
        cognitive_level: '记忆',
        type: 'theory'
    },
    {
        id: 2,
        knowledge_id: '基本要求A-基础知识B-健康管理概论A-001',
        question: '健康管理的基本步骤包括哪些？',
        options: [
            'A. 健康评估、健康干预、效果评价',
            'B. 健康检查、健康咨询、健康教育',
            'C. 健康监测、健康评估、健康干预、效果评价',
            'D. 健康筛查、健康指导、健康追踪'
        ],
        correct_answer: 2,
        explanation: '健康管理的基本步骤包括健康监测、健康评估、健康干预和效果评价四个核心环节。',
        cognitive_level: '记忆',
        type: 'theory'
    },
    {
        id: 3,
        knowledge_id: '基本要求A-基础知识B-临床医学和预防医学B-001',
        question: '临床医学的主要特征是什么？',
        options: [
            'A. 以疾病为中心，强调诊断和治疗',
            'B. 以健康为中心，强调预防和保健',
            'C. 以患者为中心，强调个体化治疗',
            'D. 以医院为中心，强调专科化发展'
        ],
        correct_answer: 0,
        explanation: '临床医学的主要特征是以疾病为中心，强调疾病的诊断、治疗和康复。',
        cognitive_level: '理解',
        type: 'theory'
    },
    {
        id: 4,
        knowledge_id: '基本要求A-基础知识B-常见慢性病C-001',
        question: '慢性病的主要危险因素包括哪些？',
        options: [
            'A. 吸烟、饮酒、不合理膳食',
            'B. 缺乏体力活动、心理压力',
            'C. 遗传因素、年龄增长',
            'D. 以上都是'
        ],
        correct_answer: 3,
        explanation: '慢性病的主要危险因素包括不良生活方式（吸烟、饮酒、不合理膳食、缺乏体力活动）、心理压力、遗传因素和年龄增长等。',
        cognitive_level: '应用',
        type: 'skill'
    }
];

function initDashboardCharts() {
    renderRadarChart();
    renderProgressChart();
    renderRecommendations();
    renderMasteryViz();
}

function setupEventListeners() {
    console.log('设置事件监听器...');
    
    const tabs = document.querySelectorAll('.tab');
    console.log('找到的导航标签数量:', tabs.length);
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            console.log('标签被点击:', this.getAttribute('data-tab'));
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    document.querySelectorAll('.personality-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const personality = this.getAttribute('data-personality');
            switchPersonality(personality);
        });
    });
    
    document.addEventListener('click', function(e) {
        if (e.target.closest('.knowledge-item')) {
            const item = e.target.closest('.knowledge-item');
            const knowledgeId = item.getAttribute('data-id');
            showKnowledgeDetail(knowledgeId);
        }
    });
    
    document.addEventListener('click', function(e) {
        if (e.target.closest('.option')) {
            const option = e.target.closest('.option');
            const questionId = option.getAttribute('data-question-id');
            const optionIndex = parseInt(option.getAttribute('data-option-index'));
            selectPracticeOption(questionId, optionIndex);
        }
    });
    
    console.log('事件监听器设置完成');
}

function switchTab(tabId) {
    console.log('切换到标签:', tabId);
    
    const tabs = document.querySelectorAll('.tab');
    console.log('找到的标签数量:', tabs.length);
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-tab') === tabId) {
            tab.classList.add('active');
        }
    });
    
    const contents = document.querySelectorAll('.tab-content');
    console.log('找到的内容区域数量:', contents.length);
    
    contents.forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
            content.classList.add('active');
        }
    });
    
    AppState.currentTab = tabId;
    
    if (tabId === 'dashboard') {
        initDashboardCharts();
    }
}

function switchUserProfile() {
    const profiles = Object.keys(UserProfiles);
    const currentIndex = profiles.indexOf(AppState.currentUser);
    const nextIndex = (currentIndex + 1) % profiles.length;
    const nextProfile = profiles[nextIndex];
    
    AppState.currentUser = nextProfile;
    updateUserInterface();
    initDashboardCharts();
    
    showNotification(`已切换到${UserProfiles[nextProfile].name} (${UserProfiles[nextProfile].level})用户`);
}

function updateUserInterface() {
    const profile = UserProfiles[AppState.currentUser];
    
    document.getElementById('userAvatar').textContent = profile.avatar;
    document.getElementById('userName').textContent = `${profile.name} (${profile.level})`;
    document.getElementById('progressPercent').textContent = `${profile.progress}%`;
}

function renderRadarChart() {
    const profile = UserProfiles[AppState.currentUser];
    const chartDom = document.getElementById('radarChart');
    if (!chartDom) return;
    
    const chart = echarts.init(chartDom);
    
    const option = {
        title: {
            text: '认知能力评估',
            left: 'center',
            textStyle: {
                color: '#333',
                fontSize: 16,
                fontWeight: 'normal'
            }
        },
        tooltip: {
            trigger: 'item'
        },
        radar: {
            indicator: [
                { name: '记忆', max: 100 },
                { name: '理解', max: 100 },
                { name: '应用', max: 100 },
                { name: '分析', max: 100 },
                { name: '评价', max: 100 }
            ],
            shape: 'circle',
            splitNumber: 5,
            axisName: {
                color: '#666',
                fontSize: 13
            },
            splitLine: {
                lineStyle: {
                    color: '#e0e0e0'
                }
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: ['#f8f9fa', '#fff']
                }
            }
        },
        series: [{
            type: 'radar',
            data: [{
                value: [
                    profile.masteryScores['记忆'],
                    profile.masteryScores['理解'],
                    profile.masteryScores['应用'],
                    profile.masteryScores['分析'],
                    profile.masteryScores['评价']
                ],
                name: '当前能力',
                itemStyle: {
                    color: '#1a73e8'
                },
                areaStyle: {
                    color: 'rgba(26, 115, 232, 0.2)'
                }
            }]
        }]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

function renderProgressChart() {
    const profile = UserProfiles[AppState.currentUser];
    const chartDom = document.getElementById('progressChart');
    if (!chartDom) return;
    
    const chart = echarts.init(chartDom);
    
    const dates = [];
    const durations = [];
    const topicsCount = [];
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        dates.push(dateStr.substring(5));
        
        const record = profile.learningHistory.find(r => r.date === dateStr);
        durations.push(record ? record.duration : 0);
        topicsCount.push(record ? record.topics.length * 20 : 0);
    }
    
    const option = {
        title: {
            text: '近7天学习趋势',
            left: 'center',
            textStyle: {
                color: '#333',
                fontSize: 16,
                fontWeight: 'normal'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross'
            }
        },
        legend: {
            data: ['学习时长(分钟)', '知识点掌握'],
            top: 30
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dates
        },
        yAxis: [
            {
                type: 'value',
                name: '学习时长(分钟)',
                position: 'left',
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#1a73e8'
                    }
                }
            },
            {
                type: 'value',
                name: '知识点掌握',
                position: 'right',
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#34a853'
                    }
                }
            }
        ],
        series: [
            {
                name: '学习时长(分钟)',
                type: 'line',
                yAxisIndex: 0,
                data: durations,
                itemStyle: {
                    color: '#1a73e8'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(26, 115, 232, 0.4)' },
                            { offset: 1, color: 'rgba(26, 115, 232, 0.05)' }
                        ]
                    }
                }
            },
            {
                name: '知识点掌握',
                type: 'line',
                yAxisIndex: 1,
                data: topicsCount,
                itemStyle: {
                    color: '#34a853'
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

function renderRecommendations() {
    const container = document.getElementById('recommendations');
    if (!container) return;
    
    const profile = UserProfiles[AppState.currentUser];
    
    const weakAreas = Object.entries(profile.masteryScores)
        .filter(([area, score]) => score < 50)
        .map(([area]) => area);
    
    const recommendations = [
        {
            id: 'rec1',
            title: '临床医学的学科分类',
            reason: weakAreas.includes('分析') ? '提升分析能力' : '进阶知识点',
            priority: '高',
            knowledge_id: '基本要求A-基础知识B-临床医学和预防医学B-001'
        },
        {
            id: 'rec2',
            title: '慢性病主要危险因素',
            reason: '基础公共卫生知识',
            priority: '中',
            knowledge_id: '基本要求A-基础知识B-常见慢性病C-001'
        },
        {
            id: 'rec3',
            title: '健康管理的基本步骤',
            reason: weakAreas.includes('应用') ? '加强应用能力' : '核心流程',
            priority: '高',
            knowledge_id: '基本要求A-基础知识B-健康管理概论A-003'
        }
    ];
    
    container.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <div>
                <strong>${rec.title}</strong>
                <div class="reason" style="font-size:13px;color:#666;">${rec.reason}</div>
            </div>
            <span class="badge">${rec.priority}优先级</span>
        </div>
    `).join('');
}

function renderMasteryViz() {
    const container = document.getElementById('masteryViz');
    if (!container) return;
    
    const profile = UserProfiles[AppState.currentUser];
    
    const masteryData = [
        { name: '职业道德', score: 75 },
        { name: '健康管理', score: 60 },
        { name: '临床医学', score: 40 },
        { name: '预防医学', score: 35 },
        { name: '慢性病', score: 45 }
    ];
    
    container.innerHTML = `
        <div class="mastery-grid">
            ${masteryData.map(item => `
                <div class="mastery-item">
                    <div class="mastery-name">${item.name}</div>
                    <div class="mastery-bar">
                        <div class="mastery-fill" style="width: ${item.score}%"></div>
                    </div>
                    <div class="mastery-score">${item.score}%</div>
                </div>
            `).join('')}
        </div>
    `;
}

function loadKnowledgePoints() {
    const container = document.getElementById('knowledgeList');
    if (!container) return;
    
    container.innerHTML = KnowledgePoints.map(point => `
        <div class="knowledge-item" data-id="${point.id}">
            <div class="code">${point.code}</div>
            <h4>${point.name}</h4>
            <div class="tags">
                <span class="tag">${point.labels.knowledge_attribute}</span>
                <span class="tag">${point.labels.cognitive_ability}</span>
                <span class="tag">${point.labels.learning_status}</span>
                <span class="tag">${point.labels.learning_path}</span>
            </div>
            <p style="font-size:14px;color:#777;margin-top:10px;">
                重要性: ${point.importance} | 权重: ${point.hierarchy.level3.weight}
            </p>
        </div>
    `).join('');
}

function filterKnowledgePoints() {
    const knowledgeAttr = document.getElementById('filterKnowledgeAttribute').value;
    const cognitiveAbility = document.getElementById('filterCognitiveAbility').value;
    const learningPath = document.getElementById('filterLearningPath').value;
    const userProfile = document.getElementById('filterUserProfile').value;
    const scenario = document.getElementById('filterScenario').value;
    const learningStatus = document.getElementById('filterLearningStatus').value;
    
    const filtered = KnowledgePoints.filter(point => {
        if (knowledgeAttr && point.labels.knowledge_attribute !== knowledgeAttr) return false;
        if (cognitiveAbility && point.labels.cognitive_ability !== cognitiveAbility) return false;
        if (learningPath && point.labels.learning_path !== learningPath) return false;
        if (userProfile && !point.labels.user_profile.includes(userProfile)) return false;
        if (scenario && !point.labels.scenario.includes(scenario)) return false;
        if (learningStatus && point.labels.learning_status !== learningStatus) return false;
        return true;
    });
    
    const container = document.getElementById('knowledgeList');
    if (!container) return;
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="no-results" style="text-align:center;padding:40px;color:#777;">没有找到符合条件的知识点</div>';
        return;
    }
    
    container.innerHTML = filtered.map(point => `
        <div class="knowledge-item" data-id="${point.id}">
            <div class="code">${point.code}</div>
            <h4>${point.name}</h4>
            <div class="tags">
                <span class="tag">${point.labels.knowledge_attribute}</span>
                <span class="tag">${point.labels.cognitive_ability}</span>
                <span class="tag">${point.labels.learning_status}</span>
                <span class="tag">${point.labels.learning_path}</span>
            </div>
            <p style="font-size:14px;color:#777;margin-top:10px;">
                重要性: ${point.importance} | 权重: ${point.hierarchy.level3.weight}
            </p>
        </div>
    `).join('');
}

function showKnowledgeDetail(knowledgeId) {
    const point = KnowledgePoints.find(p => p.id === knowledgeId);
    if (!point) return;
    
    document.getElementById('modalTitle').textContent = point.name;
    
    const detailHtml = `
        <div class="knowledge-detail">
            <div class="detail-section">
                <h4><i class="fas fa-info-circle"></i> 基本信息</h4>
                <table class="detail-table">
                    <tr><td>知识点编码:</td><td><strong>${point.code}</strong></td></tr>
                    <tr><td>重要性等级:</td><td><span class="importance-${point.importance}">${point.importance}</span></td></tr>
                    <tr><td>所属模块:</td><td>${point.hierarchy.level1.name} > ${point.hierarchy.level2.name} > ${point.hierarchy.level3.name}</td></tr>
                    <tr><td>模块权重:</td><td>${point.hierarchy.level3.weight}</td></tr>
                </table>
            </div>
            <div class="detail-section">
                <h4><i class="fas fa-tags"></i> 标签体系</h4>
                <div class="tags">
                    <span class="tag large">知识属性: ${point.labels.knowledge_attribute}</span>
                    <span class="tag large">认知能力: ${point.labels.cognitive_ability}</span>
                    <span class="tag large">学习状态: ${point.labels.learning_status}</span>
                    <span class="tag large">学习路径: ${point.labels.learning_path}</span>
                    <span class="tag large">适用用户: ${point.labels.user_profile.join(', ')}</span>
                    <span class="tag large">适用场景: ${point.labels.scenario.join(', ')}</span>
                </div>
            </div>
            <div class="detail-section">
                <h4><i class="fas fa-chalkboard-teacher"></i> 内容讲解</h4>
                <div id="knowledgeContent">
                    <p>这是关于"${point.name}"的详细讲解内容...</p>
                    <p>根据内容生成模板，这里将展示文本讲解、示意图和相关示例。</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modalBody').innerHTML = detailHtml;
    document.getElementById('knowledgeDetailModal').style.display = 'flex';
}

function closeKnowledgeModal() {
    document.getElementById('knowledgeDetailModal').style.display = 'none';
}

function loadKnowledgeFilterOptions() {
    const filter = document.getElementById('practiceKnowledgeFilter');
    if (filter) {
        filter.innerHTML = '<option value="">全部知识点</option>';
        KnowledgePoints.forEach(point => {
            filter.innerHTML += `<option value="${point.id}">${point.name}</option>`;
        });
    }
    
    const wrongFilter = document.getElementById('wrongKnowledgeFilter');
    if (wrongFilter) {
        wrongFilter.innerHTML = '<option value="">全部知识点</option>';
        KnowledgePoints.forEach(point => {
            wrongFilter.innerHTML += `<option value="${point.id}">${point.name}</option>`;
        });
    }
}

function switchPracticeMode(mode) {
    AppState.practiceMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-mode') === mode) {
            btn.classList.add('active');
        }
    });
    generatePractice();
}

function generatePractice() {
    const questionCountElement = document.getElementById('practiceQuestionCount');
    const knowledgeFilterElement = document.getElementById('practiceKnowledgeFilter');
    
    const questionCount = questionCountElement ? parseInt(questionCountElement.value) : 10;
    const knowledgeFilter = knowledgeFilterElement ? knowledgeFilterElement.value : '';
    
    let filteredQuestions = ExerciseQuestions;
    
    if (knowledgeFilter) {
        filteredQuestions = ExerciseQuestions.filter(q => q.knowledge_id === knowledgeFilter);
    }
    
    if (AppState.practiceMode === 'wrongReview') {
        filteredQuestions = AppState.wrongQuestions.length > 0 ? AppState.wrongQuestions : ExerciseQuestions;
    }
    
    const selectedQuestions = [];
    const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random());
    for (let i = 0; i < Math.min(questionCount, shuffled.length); i++) {
        selectedQuestions.push(shuffled[i]);
    }
    
    AppState.exerciseQuestions = selectedQuestions;
    AppState.currentQuestionIndex = 0;
    AppState.testResults = {};
    
    renderCurrentPracticeQuestion();
    updatePracticeProgress();
}

function renderCurrentPracticeQuestion() {
    const container = document.getElementById('currentPracticeQuestion');
    if (!container || AppState.exerciseQuestions.length === 0) {
        container.innerHTML = '<div class="no-questions">暂无练习题，请调整筛选条件。</div>';
        return;
    }
    
    const question = AppState.exerciseQuestions[AppState.currentQuestionIndex];
    const isAnswered = AppState.testResults[question.id] !== undefined;
    
    container.innerHTML = `
        <div class="question-text">${question.question}</div>
        <div class="options">
            ${question.options.map((opt, index) => `
                <div class="option ${isAnswered && AppState.testResults[question.id].selected === index ? 'selected' : ''}" 
                     data-question-id="${question.id}" 
                     data-option-index="${index}">
                    <span class="option-text">${opt}</span>
                </div>
            `).join('')}
        </div>
        <div class="feedback ${isAnswered ? (AppState.testResults[question.id].correct ? 'correct' : 'incorrect') : ''}" 
             style="${isAnswered ? 'display:block;' : ''}">
            <h4>${isAnswered ? (AppState.testResults[question.id].correct ? '回答正确！' : '回答错误。') : ''}</h4>
            <p>${isAnswered ? question.explanation : ''}</p>
        </div>
        ${isAnswered ? `
            <div style="margin-top: 20px; text-align: center;">
                ${AppState.currentQuestionIndex < AppState.exerciseQuestions.length - 1 ? `
                    <button class="btn-primary" onclick="nextPracticeQuestion()">
                        <i class="fas fa-arrow-right"></i> 下一题
                    </button>
                ` : `
                    <button class="btn-primary" onclick="finishPractice()">
                        <i class="fas fa-check"></i> 完成练习
                    </button>
                `}
            </div>
        ` : ''}
    `;
}

function selectPracticeOption(questionId, optionIndex) {
    const question = AppState.exerciseQuestions.find(q => q.id === questionId);
    if (!question) return;
    
    const isCorrect = optionIndex === question.correct_answer;
    AppState.testResults[questionId] = {
        selected: optionIndex,
        correct: isCorrect
    };
    
    if (!isCorrect && !AppState.wrongQuestions.find(q => q.id === question.id)) {
        AppState.wrongQuestions.push(question);
    }
    
    renderCurrentPracticeQuestion();
    updatePracticeProgress();
}

function nextPracticeQuestion() {
    if (AppState.currentQuestionIndex < AppState.exerciseQuestions.length - 1) {
        AppState.currentQuestionIndex++;
        renderCurrentPracticeQuestion();
        updatePracticeProgress();
    }
}

function finishPractice() {
    showNotification('练习测试已完成！');
    updatePracticeProgress();
}

function updatePracticeProgress() {
    const total = AppState.exerciseQuestions.length;
    const completed = Object.keys(AppState.testResults).length;
    const correct = Object.values(AppState.testResults).filter(r => r.correct).length;
    
    const progressPercent = total > 0 ? (completed / total) * 100 : 0;
    const progressFill = document.getElementById('practiceProgressFill');
    if (progressFill) {
        progressFill.style.width = `${progressPercent}%`;
    }
    
    const completedCount = document.getElementById('practiceCompletedCount');
    if (completedCount) {
        completedCount.textContent = completed;
    }
    
    const totalCount = document.getElementById('practiceTotalCount');
    if (totalCount) {
        totalCount.textContent = total;
    }
    
    const accuracyRate = document.getElementById('practiceAccuracyRate');
    if (accuracyRate) {
        accuracyRate.textContent = completed > 0 ? `${Math.round((correct / completed) * 100)}%` : '0%';
    }
    
    const currentScore = document.getElementById('practiceCurrentScore');
    if (currentScore) {
        const score = total > 0 ? Math.round((correct / total) * 100) : 0;
        currentScore.textContent = score;
    }
}

function loadWrongQuestions() {
    const container = document.getElementById('wrongQuestionsList');
    if (!container) return;
    
    if (AppState.wrongQuestions.length === 0) {
        container.innerHTML = '<div class="no-results" style="text-align:center;padding:40px;color:#777;">暂无错题记录</div>';
        return;
    }
    
    container.innerHTML = AppState.wrongQuestions.map(q => `
        <div class="wrong-question-item">
            <div class="wrong-question-header">
                <h4>${q.question}</h4>
                <span class="tag">${q.type === 'theory' ? '理论题' : '技能题'}</span>
            </div>
            <div class="wrong-question-tags">
                <span class="tag">${q.cognitive_level}</span>
            </div>
            <p style="color:#666;">正确答案: ${q.options[q.correct_answer]}</p>
            <div class="wrong-question-actions">
                <button class="btn-secondary" onclick="reviewWrongQuestion(${q.id})">
                    <i class="fas fa-redo"></i> 重做此题
                </button>
            </div>
        </div>
    `).join('');
    
    renderWrongStats();
}

function renderWrongStats() {
    const chartDom = document.getElementById('wrongStats');
    if (!chartDom) return;
    
    const chart = echarts.init(chartDom);
    
    const option = {
        title: {
            text: '错题分布',
            left: 'center'
        },
        tooltip: {
            trigger: 'item'
        },
        series: [{
            type: 'pie',
            radius: '60%',
            data: [
                { value: 2, name: '理论题' },
                { value: 1, name: '技能题' }
            ]
        }]
    };
    
    chart.setOption(option);
}

function clearWrongQuestions() {
    if (confirm('确定要清空错题本吗？')) {
        AppState.wrongQuestions = [];
        loadWrongQuestions();
        showNotification('错题本已清空');
    }
}

function startWrongReview() {
    if (AppState.wrongQuestions.length === 0) {
        showNotification('错题本为空，无需复习');
        return;
    }
    switchTab('practice');
    switchPracticeMode('wrongReview');
}

function reviewWrongQuestion(questionId) {
    switchTab('practice');
    AppState.practiceMode = 'wrongReview';
    const question = AppState.wrongQuestions.find(q => q.id === questionId);
    if (question) {
        AppState.exerciseQuestions = [question];
        AppState.currentQuestionIndex = 0;
        AppState.testResults = {};
        renderCurrentPracticeQuestion();
        updatePracticeProgress();
    }
}

function startExam() {
    AppState.examQuestions = [];
    for (let i = 0; i < 100; i++) {
        const q = ExerciseQuestions[i % ExerciseQuestions.length];
        AppState.examQuestions.push({...q, id: i + 1});
    }
    
    AppState.currentExamIndex = 0;
    AppState.examAnswers = {};
    AppState.markedQuestions = [];
    AppState.examTimeLeft = 7200;
    
    document.getElementById('startExamBtn').disabled = true;
    document.getElementById('pauseExamBtn').disabled = false;
    document.getElementById('submitExamBtn').disabled = false;
    document.getElementById('examStatsPanel').style.display = 'grid';
    document.getElementById('examContent').style.display = 'block';
    document.getElementById('examResult').style.display = 'none';
    
    renderQuestionNav();
    renderCurrentExamQuestion();
    updateExamStats();
    startExamTimer();
    
    showNotification('模拟考试已开始，加油！');
}

function pauseExam() {
    if (AppState.examTimer) {
        clearInterval(AppState.examTimer);
        AppState.examTimer = null;
        document.getElementById('pauseExamBtn').innerHTML = '<i class="fas fa-play"></i> 继续';
    } else {
        startExamTimer();
        document.getElementById('pauseExamBtn').innerHTML = '<i class="fas fa-pause"></i> 暂停';
    }
}

function submitExam() {
    if (confirm('确定要提交试卷吗？')) {
        if (AppState.examTimer) {
            clearInterval(AppState.examTimer);
            AppState.examTimer = null;
        }
        
        let correctCount = 0;
        AppState.examQuestions.forEach(q => {
            if (AppState.examAnswers[q.id] === q.correct_answer) {
                correctCount++;
            }
        });
        
        const score = Math.round((correctCount / AppState.examQuestions.length) * 100);
        
        AppState.examHistory.unshift({
            date: new Date().toLocaleDateString(),
            score: score,
            time: '120:00'
        });
        
        document.getElementById('examContent').style.display = 'none';
        document.getElementById('examResult').style.display = 'block';
        document.getElementById('examStatsPanel').style.display = 'none';
        document.getElementById('startExamBtn').disabled = false;
        document.getElementById('pauseExamBtn').disabled = true;
        document.getElementById('submitExamBtn').disabled = true;
        document.getElementById('pauseExamBtn').innerHTML = '<i class="fas fa-pause"></i> 暂停';
        
        document.getElementById('examScoreDisplay').innerHTML = `
            <div style="text-align:center;">
                <div style="font-size:64px;font-weight:bold;color:#4caf50;">${score}</div>
                <div style="font-size:24px;color:#666;margin-top:10px;">总分: 100</div>
                <div style="margin-top:20px;">
                    <span class="tag">正确: ${correctCount}题</span>
                    <span class="tag" style="margin-left:10px;">错误: ${AppState.examQuestions.length - correctCount}题</span>
                </div>
            </div>
        `;
        
        document.getElementById('examAnalysis').innerHTML = `
            <p>考试已完成！以下是你的成绩分析：</p>
            <ul style="margin-top:15px;">
                <li>得分: ${score}分</li>
                <li>正确率: ${Math.round((correctCount / AppState.examQuestions.length) * 100)}%</li>
                <li>完成时间: 120分钟</li>
            </ul>
        `;
        
        document.getElementById('examSuggestions').innerHTML = `
            <p>根据你的考试表现，建议重点复习以下内容：</p>
            <ul style="margin-top:15px;">
                <li>健康管理概论</li>
                <li>临床医学基础知识</li>
                <li>慢性病预防与管理</li>
            </ul>
        `;
        
        renderExamHistory();
        
        showNotification(`考试完成！得分: ${score}分`);
    }
}

function startExamTimer() {
    AppState.examTimer = setInterval(() => {
        AppState.examTimeLeft--;
        updateExamTimer();
        
        if ( AppState.examTimeLeft <= 0) {
            submitExam();
        }
    }, 1000);
}

function updateExamTimer() {
    const minutes = Math.floor(AppState.examTimeLeft / 60);
    const seconds = AppState.examTimeLeft % 60;
    const examTimerElement = document.getElementById('examTimer');
    if (examTimerElement) {
        examTimerElement.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

function updateExamStats() {
    const answeredCount = Object.keys(AppState.examAnswers).length;
    const answeredCountElement = document.getElementById('answeredCount');
    if (answeredCountElement) {
        answeredCountElement.textContent = answeredCount;
    }
    const unansweredCountElement = document.getElementById('unansweredCount');
    if (unansweredCountElement) {
        unansweredCountElement.textContent = AppState.examQuestions.length - answeredCount;
    }
    const markedCountElement = document.getElementById('markedCount');
    if (markedCountElement) {
        markedCountElement.textContent = AppState.markedQuestions.length;
    }
}

function renderQuestionNav() {
    const nav = document.getElementById('questionNav');
    if (!nav) return;
    
    nav.innerHTML = AppState.examQuestions.map((q, i) => {
        const isAnswered = AppState.examAnswers[q.id] !== undefined;
        const isMarked = AppState.markedQuestions.includes(q.id);
        const isCurrent = i === AppState.currentExamIndex;
        
        let bgColor = '#e0e0e0';
        if (isAnswered) bgColor = '#4caf50';
        if (isMarked) bgColor = '#fbbc05';
        if (isCurrent) bgColor = '#1a73e8';
        
        return `
            <button style="
                width: 36px;
                height: 36px;
                border-radius: 6px;
                border: none;
                background: ${bgColor};
                color: white;
                font-weight: bold;
                cursor: pointer;
                margin: 4px;
            " onclick="goToExamQuestion(${i})">${i + 1}</button>
        `;
    }).join('');
}

function renderCurrentExamQuestion() {
    const container = document.getElementById('currentExamQuestion');
    if (!container) return;
    
    const question = AppState.examQuestions[AppState.currentExamIndex];
    const selectedAnswer = AppState.examAnswers[question.id];
    
    container.innerHTML = `
        <div style="margin-bottom:15px;">
            <span class="tag">第 ${AppState.currentExamIndex + 1} 题</span>
            <span class="tag" style="margin-left:10px;">${question.cognitive_level}</span>
        </div>
        <div class="question-text">${question.question}</div>
        <div class="options">
            ${question.options.map((opt, index) => `
                <div class="option ${selectedAnswer === index ? 'selected' : ''}" 
                     onclick="selectExamOption(${question.id}, ${index})">
                    <span class="option-text">${opt}</span>
                </div>
            `).join('')}
        </div>
    `;
    
    const isMarked = AppState.markedQuestions.includes(question.id);
    const markBtn = document.getElementById('markQuestionBtn');
    if (markBtn) {
        markBtn.innerHTML = `<i class="fas fa-bookmark"></i> ${isMarked ? '取消标记' : '标记本题'}`;
    }
}

function selectExamOption(questionId, optionIndex) {
    AppState.examAnswers[questionId] = optionIndex;
    renderCurrentExamQuestion();
    renderQuestionNav();
    updateExamStats();
}

function goToExamQuestion(index) {
    AppState.currentExamIndex = index;
    renderCurrentExamQuestion();
    renderQuestionNav();
}

function prevExamQuestion() {
    if (AppState.currentExamIndex > 0) {
        AppState.currentExamIndex--;
        renderCurrentExamQuestion();
        renderQuestionNav();
    }
}

function nextExamQuestion() {
    if (AppState.currentExamIndex < AppState.examQuestions.length - 1) {
        AppState.currentExamIndex++;
        renderCurrentExamQuestion();
        renderQuestionNav();
    }
}

function markCurrentQuestion() {
    const questionId = AppState.examQuestions[AppState.currentExamIndex].id;
    const index = AppState.markedQuestions.indexOf(questionId);
    
    if (index === -1) {
        AppState.markedQuestions.push(questionId);
    } else {
        AppState.markedQuestions.splice(index, 1);
    }
    
    renderCurrentExamQuestion();
    renderQuestionNav();
    updateExamStats();
}

function renderExamHistory() {
    const container = document.getElementById('examHistory');
    if (!container) return;
    
    if (AppState.examHistory.length === 0) {
        container.innerHTML = '<p style="color:#777;text-align:center;">暂无历史考试记录</p>';
        return;
    }
    
    container.innerHTML = AppState.examHistory.map(record => `
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            border-bottom: 1px solid #eee;
        ">
            <div>
                <strong>${record.date}</strong>
                <span style="color:#777;margin-left:10px;">用时: ${record.time}</span>
            </div>
            <span style="font-size:24px;font-weight:bold;color:#1a73e8;">${record.score}分</span>
        </div>
    `).join('');
}

function switchPersonality(personality) {
    AppState.aiPersonality = personality;
    
    document.querySelectorAll('.personality-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-personality') === personality) {
            btn.classList.add('active');
        }
    });
    
    const aiMessages = document.querySelectorAll('.message.ai .sender');
    aiMessages.forEach(msg => {
        msg.textContent = `AI导师 (${getPersonalityChineseName(personality)})`;
    });
}

function getPersonalityChineseName(personality) {
    const names = {
        'professional': '专业型',
        'friendly': '亲和型',
        'motivational': '激励型',
        'humorous': '幽默型'
    };
    return names[personality] || personality;
}

function openAIChatModal() {
    document.getElementById('aiChatModal').style.display = 'flex';
    renderChatMessages();
}

function closeAIChatModal() {
    document.getElementById('aiChatModal').style.display = 'none';
}

function renderChatMessages() {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    
    container.innerHTML = AppState.chatHistory.map(msg => `
        <div class="message ${msg.sender}">
            <div class="sender">${msg.sender === 'ai' ? `AI导师 (${getPersonalityChineseName(msg.personality)})` : '用户'}</div>
            <div class="message-bubble">${msg.text}</div>
        </div>
    `).join('');
    
    container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    AppState.chatHistory.push({
        sender: 'user',
        text: message
    });
    
    const aiResponse = generateAIResponse(message, AppState.aiPersonality);
    AppState.chatHistory.push({
        sender: 'ai',
        personality: AppState.aiPersonality,
        text: aiResponse
    });
    
    renderChatMessages();
    input.value = '';
}

function handleChatInputKey(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function generateAIResponse(userMessage, personality) {
    const lowerMsg = userMessage.toLowerCase();
    
    const responses = {
        professional: [
            '根据健康管理师三级理论知识，这个问题可以从三个方面理解...',
            '从专业角度来看，这个知识点的重要性体现在以下五个方面...',
            '基于最新的研究成果，这个概念的实践应用主要包括...',
            '在职业规范中，这个要求的具体标准是...'
        ],
        friendly: [
            '别担心，我们一起来理解这个概念，它其实没有想象的那么复杂...',
            '这个问题问得很好！让我用生活中的例子帮你解释...',
            '我理解你的困惑，当初我学习这个知识点时也有同样的疑问...',
            '不用担心进度，学习就是要慢慢来，一步一个脚印...'
        ],
        motivational: [
            '太棒了！你已经掌握了核心要点，继续保持这个学习劲头！',
            '每次挑战都是成长的机会，你已经成功克服了上一个难关！',
            '相信自己的能力，你可以掌握这个知识点！',
            '坚持就是胜利，你的进步非常明显！'
        ],
        humorous: [
            '哈哈，这个问题让我想起一个有趣的故事...',
            '想象一下，如果健康管理师是个超级英雄，这个技能就是他的超能力...',
            '学习这个知识点就像吃火锅，虽然有点烫，但越吃越有味！',
            '别把这个概念想得太严肃，它其实很"亲民"的...'
        ]
    };
    
    let responsePool = responses[personality];
    
    if (lowerMsg.includes('职业道德')) {
        return personality === 'professional' 
            ? '职业道德是指从业人员在职业活动中应该遵循的行为准则。它包括职业观念、职业态度、职业技能、职业纪律和职业作风等方面。在健康管理领域，职业道德尤为重要，因为它直接关系到服务对象的健康和生命安全。'
            : '职业道德就是我们在工作中应该遵守的规矩和原则。比如作为健康管理师，我们要保护客户的隐私，要诚实守信，要认真负责。这些听起来有点严肃，但其实都是为了更好地帮助别人！';
    }
    
    if (lowerMsg.includes('健康管理')) {
        return personality === 'professional'
            ? '健康管理是对个体或群体的健康危险因素进行全面管理的过程。其基本步骤包括健康监测、健康评估、健康干预和效果评价。核心目标是调动个体和群体的积极性，有效利用有限资源达到最佳健康效果。'
            : '健康管理就像是给你的健康请一个"私人管家"。它帮你监测身体状况，评估健康风险，给出改善建议，然后跟踪效果。这样你就能更科学地保持健康啦！';
    }
    
    if (lowerMsg.includes('慢性病')) {
        return personality === 'professional'
            ? '慢性病主要指以心脑血管疾病、糖尿病、恶性肿瘤等为代表的一组疾病。主要危险因素包括吸烟、过量饮酒、不合理膳食、缺乏体力活动等不良生活方式，以及遗传、年龄等不可改变因素。'
            : '慢性病就是那些发展比较慢、持续时间比较长的疾病。预防慢性病的关键是养成好习惯：多吃蔬菜水果，适量运动，戒烟限酒，保持好心情。简单说就是"管住嘴，迈开腿，好心态"！';
    }
    
    return responsePool[Math.floor(Math.random() * responsePool.length)];
}

function showTextExplanation() {
    const output = document.getElementById('multimodalOutput');
    output.innerHTML = `
        <h4><i class="fas fa-file-alt"></i> 文本讲解：健康管理的基本概念</h4>
        <p><strong>核心定义：</strong>健康管理是对个体或群体的健康危险因素进行全面管理的过程，通过健康监测、评估、干预和评价的循环，实现健康促进和疾病预防。</p>
        <p><strong>关键特征：</strong></p>
        <ul>
            <li><strong>系统性：</strong>涵盖生理、心理、社会多个维度</li>
            <li><strong>个性化：</strong>基于个体的健康状况和风险因素定制方案</li>
            <li><strong>持续性：</strong>不是一次性的检查，而是长期的跟踪管理</li>
            <li><strong>科学性：</strong>基于循证医学和预防医学的理论基础</li>
        </ul>
        <p><strong>实践意义：</strong>在医疗资源有限的背景下，健康管理通过早期干预和预防，有效降低医疗成本，提高人群健康水平。</p>
    `;
}

function playAudioExplanation() {
    const output = document.getElementById('multimodalOutput');
    output.innerHTML = `
        <h4><i class="fas fa-volume-up"></i> 语音讲解：健康管理的基本步骤</h4>
        <p>正在播放语音讲解（模拟TTS输出）...</p>
        <div style="background:#e8f0fe; padding:15px; border-radius:8px; margin-top:10px;">
            <p><i class="fas fa-headphones"></i> 健康管理的基本步骤包括四个核心环节：</p>
            <p>第一，健康监测，通过定期体检和健康问卷收集数据；</p>
            <p>第二，健康评估，分析数据识别风险因素；</p>
            <p>第三，健康干预，制定并实施个性化健康计划；</p>
            <p>第四，效果评价，跟踪干预效果并调整方案。</p>
        </div>
        <p style="margin-top:15px;"><em>（实际系统中将调用TTS API生成语音输出）</em></p>
    `;
}

function showVisualExplanation() {
    const output = document.getElementById('multimodalOutput');
    output.innerHTML = `
        <h4><i class="fas fa-image"></i> 示意图：健康管理循环模型</h4>
        <div style="text-align:center; margin:20px 0;">
            <div style="display:inline-block; position:relative; width:300px; height:300px;">
                <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:200px; height:200px; border:3px solid #1a73e8; border-radius:50%;"></div>
                <div style="position:absolute; top:30px; left:50%; transform:translateX(-50%); background:#1a73e8; color:white; padding:8px 15px; border-radius:20px;">健康监测</div>
                <div style="position:absolute; top:50%; right:30px; transform:translateY(-50%); background:#34a853; color:white; padding:8px 15px; border-radius:20px;">健康评估</div>
                <div style="position:absolute; bottom:30px; left:50%; transform:translateX(-50%); background:#fbbc05; color:white; padding:8px 15px; border-radius:20px;">效果评价</div>
                <div style="position:absolute; top:50%; left:30px; transform:translateY(-50%); background:#ea4335; color:white; padding:8px 15px; border-radius:20px;">健康干预</div>
                <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); background:white; padding:15px; border-radius:10px; box-shadow:0 4px 12px rgba(0,0,0,0.1);">
                    <strong>健康管理循环</strong>
                </div>
            </div>
        </div>
        <p><em>（实际系统中将调用视觉生成API创建示意图）</em></p>
    `;
}

function showMixedContent() {
    const output = document.getElementById('multimodalOutput');
    output.innerHTML = `
        <h4><i class="fas fa-layer-group"></i> 混合内容：慢性病危险因素综合展示</h4>
        <div style="display:flex; gap:20px; margin-top:15px; flex-wrap:wrap;">
            <div style="flex:1; min-width:250px; background:#f8f9fa; padding:20px; border-radius:10px;">
                <h5><i class="fas fa-text-height"></i> 文本摘要</h5>
                <p>慢性病主要危险因素分为可改变和不可改变两类。可改变因素包括不良生活方式（吸烟、饮酒、不合理膳食、缺乏运动）、心理压力等；不可改变因素包括遗传、年龄、性别等。</p>
            </div>
            <div style="flex:1; min-width:250px; background:#e8f0fe; padding:20px; border-radius:10px;">
                <h5><i class="fas fa-chart-pie"></i> 数据可视化</h5>
                <div style="height:150px; background:white; border-radius:8px; display:flex; align-items:flex-end; justify-content:space-around; padding:15px;">
                    <div style="text-align:center;">
                        <div style="height:80px; width:30px; background:#1a73e8; border-radius:4px;"></div>
                        <div style="font-size:12px; margin-top:5px;">吸烟</div>
                    </div>
                    <div style="text-align:center;">
                        <div style="height:60px; width:30px; background:#34a853; border-radius:4px;"></div>
                        <div style="font-size:12px; margin-top:5px;">饮食</div>
                    </div>
                    <div style="text-align:center;">
                        <div style="height:40px; width:30px; background:#fbbc05; border-radius:4px;"></div>
                        <div style="font-size:12px; margin-top:5px;">运动</div>
                    </div>
                    <div style="text-align:center;">
                        <div style="height:50px; width:30px; background:#ea4335; border-radius:4px;"></div>
                        <div style="font-size:12px; margin-top:5px;">心理</div>
                    </div>
                </div>
            </div>
        </div>
        <div style="margin-top:20px; padding:15px; background:#f1f8ff; border-radius:10px;">
            <p><i class="fas fa-info-circle"></i> <strong>多模态输出决策逻辑：</strong>系统根据用户上下文、内容类型偏好、设备能力等因素，自动选择最优输出形态组合。当前展示了文本+图表的混合输出。</p>
        </div>
    `;
}

function switchDigitalHumanPersonality() {
    showNotification('已切换数字人人格');
}

function toggleDigitalHumanAudio() {
    showNotification('正在测试语音播报...');
}

function showDigitalHumanFeedback() {
    showNotification('正在生成学习反馈...');
}

function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #1a73e8;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease ${duration/1000 - 0.3}s forwards;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, duration);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
    updateUserInterface();
    initDashboardCharts();
    loadKnowledgePoints();
    generatePractice();
    loadWrongQuestions();
    setupEventListeners();
    loadKnowledgeFilterOptions();
    renderExamHistory();
    
    setTimeout(() => {
        showNotification('欢迎使用健康管理师智适应导学AI数字人学习平台！');
    }, 1000);
});

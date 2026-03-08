/**
 * 健康管理师智能训练系统 - 扩展功能
 * 集成练习测试、错题本、模拟考试三大模块
 */

// 全局状态扩展
const TrainingState = {
    // 练习测试状态
    practiceMode: 'random', // random, targeted, wrongReview
    practiceQuestions: [],
    currentPracticeIndex: 0,
    practiceResults: {},
    
    // 错题本状态
    wrongQuestions: [],
    wrongFilters: {
        time: '',
        knowledge: '',
        type: ''
    },
    
    // 模拟考试状态
    examState: 'ready', // ready, in_progress, paused, finished
    examQuestions: [],
    currentExamIndex: 0,
    examAnswers: {},
    examStartTime: null,
    examDuration: 120 * 60 * 1000, // 120分钟
    examTimer: null,
    
    // 数据缓存
    questionBank: null,
    masteryData: null,
    knowledgeList: []
};

// 初始化函数
async function initializeTrainingSystem() {
    console.log('初始化智能训练系统...');
    
    // 加载数据
    await loadQuestionBankData();
    await loadMasteryData();
    await loadKnowledgeList();
    
    console.log('智能训练系统初始化完成');
}

// 加载题库数据
async function loadQuestionBankData() {
    try {
        // 在实际系统中，这里应该从API获取数据
        // 这里使用示例数据
        const response = await fetch('../../data/算法示例/example_paper.json');
        if (!response.ok) throw new Error('加载题库数据失败');
        
        const data = await response.json();
        TrainingState.questionBank = data.questions;
        console.log(`题库数据加载成功，共${TrainingState.questionBank.length}道题目`);
        
        return true;
    } catch (error) {
        console.error('加载题库数据失败:', error);
        
        // 使用备用数据
        TrainingState.questionBank = generateFallbackQuestions();
        console.log(`使用备用题库数据，共${TrainingState.questionBank.length}道题目`);
        
        return false;
    }
}

// 加载掌握度数据
async function loadMasteryData() {
    try {
        const response = await fetch('../../data/算法示例/example_mastery_result.json');
        if (!response.ok) throw new Error('加载掌握度数据失败');
        
        const data = await response.json();
        TrainingState.masteryData = data;
        console.log('掌握度数据加载成功');
        
        return true;
    } catch (error) {
        console.error('加载掌握度数据失败:', error);
        
        // 生成模拟掌握度数据
        TrainingState.masteryData = {
            user_id: "example_user_001",
            mastery_scores: {
                "技能要求A-健康监测A-信息收集A-001": 85,
                "技能要求B-健康风险评估和分析B-风险识别B-002": 72,
                "技能要求C-健康指导C-跟踪随访C-003": 45,
                "技能要求D-健康危险因素干预D-制定干预方案D-001": 63,
                "技能要求E-健康管理效果评估E-效果评价E-001": 38
            },
            overall_mastery: 60.6,
            weak_areas: [
                "技能要求C-健康指导C-跟踪随访C-003",
                "技能要求E-健康管理效果评估E-效果评价E-001"
            ]
        };
        
        return false;
    }
}

// 加载知识点列表
async function loadKnowledgeList() {
    try {
        // 从知识库或题库中提取知识点
        if (TrainingState.questionBank) {
            const knowledgeSet = new Set();
            TrainingState.questionBank.forEach(q => {
                if (q.knowledge_info && q.knowledge_info.name) {
                    knowledgeSet.add(q.knowledge_info.name);
                }
            });
            TrainingState.knowledgeList = Array.from(knowledgeSet);
        }
        
        // 如果题库中没有，使用默认列表
        if (TrainingState.knowledgeList.length === 0) {
            TrainingState.knowledgeList = [
                "能够选用合适的健康调查表",
                "能够识别健康危险因素",
                "能够进行健康指导效果评估",
                "能够制定健康危险因素干预方案",
                "能够进行健康管理效果评价"
            ];
        }
        
        console.log(`知识点列表加载成功，共${TrainingState.knowledgeList.length}个知识点`);
        return true;
    } catch (error) {
        console.error('加载知识点列表失败:', error);
        return false;
    }
}

// 加载知识点筛选选项
function loadKnowledgeFilterOptions() {
    const practiceFilter = document.getElementById('practiceKnowledgeFilter');
    const wrongFilter = document.getElementById('wrongKnowledgeFilter');
    
    if (!practiceFilter || !wrongFilter) return;
    
    // 清空现有选项
    practiceFilter.innerHTML = '<option value="">全部知识点</option>';
    wrongFilter.innerHTML = '<option value="">全部知识点</option>';
    
    // 添加知识点选项
    TrainingState.knowledgeList.forEach(knowledge => {
        const option1 = document.createElement('option');
        option1.value = knowledge;
        option1.textContent = knowledge;
        practiceFilter.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = knowledge;
        option2.textContent = knowledge;
        wrongFilter.appendChild(option2);
    });
}

// 练习测试模块 =======================================================

// 切换练习模式
function switchPracticeMode(mode) {
    TrainingState.practiceMode = mode;
    
    // 更新按钮状态
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-mode') === mode) {
            btn.classList.add('active');
        }
    });
    
    // 重新生成练习
    generatePractice();
}

// 生成练习题
function generatePractice() {
    const questionCount = parseInt(document.getElementById('practiceQuestionCount').value);
    const knowledgeFilter = document.getElementById('practiceKnowledgeFilter').value;
    
    // 根据模式和筛选条件生成题目
    let questions = [];
    
    if (TrainingState.practiceMode === 'random') {
        // 随机抽取题目
        questions = getRandomQuestions(questionCount, knowledgeFilter);
    } else if (TrainingState.practiceMode === 'targeted') {
        // 针对性练习：基于薄弱环节
        questions = getTargetedQuestions(questionCount, knowledgeFilter);
    } else if (TrainingState.practiceMode === 'wrongReview') {
        // 错题重练
        questions = getWrongReviewQuestions(questionCount, knowledgeFilter);
    }
    
    TrainingState.practiceQuestions = questions;
    TrainingState.currentPracticeIndex = 0;
    TrainingState.practiceResults = {};
    
    renderCurrentPracticeQuestion();
    updatePracticeProgress();
    
    showNotification(`已生成${questions.length}道练习题`);
}

// 获取随机题目
function getRandomQuestions(count, knowledgeFilter) {
    if (!TrainingState.questionBank || TrainingState.questionBank.length === 0) {
        return generateFallbackQuestions().slice(0, count);
    }
    
    let filtered = TrainingState.questionBank;
    
    // 应用知识点筛选
    if (knowledgeFilter) {
        filtered = filtered.filter(q => 
            q.knowledge_info && q.knowledge_info.name === knowledgeFilter
        );
    }
    
    // 随机选择
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// 获取针对性题目（基于薄弱环节）
function getTargetedQuestions(count, knowledgeFilter) {
    // 首先获取薄弱知识点
    const weakKnowledge = TrainingState.masteryData?.weak_areas || [];
    
    let questions = [];
    
    if (weakKnowledge.length > 0 && TrainingState.questionBank) {
        // 优先选择薄弱知识点的题目
        weakKnowledge.forEach(knowledgeId => {
            const matched = TrainingState.questionBank.filter(q =>
                q.knowledge_info && q.knowledge_info.id === knowledgeId
            );
            questions.push(...matched);
        });
    }
    
    // 如果不够，补充随机题目
    if (questions.length < count) {
        const remaining = count - questions.length;
        const randomQuestions = getRandomQuestions(remaining, knowledgeFilter);
        questions.push(...randomQuestions);
    }
    
    // 去重
    const seen = new Set();
    return questions.filter(q => {
        if (seen.has(q.id)) return false;
        seen.add(q.id);
        return true;
    }).slice(0, count);
}

// 获取错题重练题目
function getWrongReviewQuestions(count, knowledgeFilter) {
    // 从错题本中获取题目
    let wrongQuestions = TrainingState.wrongQuestions;
    
    // 应用筛选
    if (knowledgeFilter) {
        wrongQuestions = wrongQuestions.filter(q =>
            q.knowledge_info && q.knowledge_info.name === knowledgeFilter
        );
    }
    
    // 按错误频率排序（高频在前）
    wrongQuestions.sort((a, b) => (b.wrong_count || 0) - (a.wrong_count || 0));
    
    return wrongQuestions.slice(0, Math.min(count, wrongQuestions.length));
}

// 渲染当前练习题
function renderCurrentPracticeQuestion() {
    const container = document.getElementById('currentPracticeQuestion');
    if (!container) return;
    
    if (TrainingState.practiceQuestions.length === 0) {
        container.innerHTML = `
            <div class="no-questions">
                <i class="fas fa-info-circle"></i>
                <p>暂无练习题，请调整筛选条件或确保题库已加载。</p>
                <button class="btn-secondary" onclick="generatePractice()">重新生成</button>
            </div>
        `;
        return;
    }
    
    const question = TrainingState.practiceQuestions[TrainingState.currentPracticeIndex];
    const isAnswered = TrainingState.practiceResults[question.id] !== undefined;
    
    const questionHtml = `
        <div class="question-header">
            <div class="question-meta">
                <span class="question-type">${question.question_type}</span>
                <span class="question-difficulty">难度: ${'★'.repeat(question.difficulty)}</span>
                <span class="question-knowledge">知识点: ${question.knowledge_info?.name || '未知'}</span>
            </div>
            <div class="question-number">
                第 ${TrainingState.currentPracticeIndex + 1} 题 / 共 ${TrainingState.practiceQuestions.length} 题
            </div>
        </div>
        
        <div class="question-text">${question.question}</div>
        
        <div class="options">
            ${question.options.map((opt, index) => `
                <div class="option ${isAnswered && TrainingState.practiceResults[question.id].selected === index ? 'selected' : ''}"
                     data-question-id="${question.id}"
                     data-option-index="${index}"
                     onclick="selectPracticeOption('${question.id}', ${index})">
                    <span class="option-letter">${opt.id}</span>
                    <span class="option-text">${opt.text}</span>
                </div>
            `).join('')}
        </div>
        
        <div class="feedback ${isAnswered ? (TrainingState.practiceResults[question.id].correct ? 'correct' : 'incorrect') : ''}"
             style="${isAnswered ? 'display:block;' : 'display:none;'}">
            <h4>
                <i class="fas ${TrainingState.practiceResults[question.id]?.correct ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                ${isAnswered ? (TrainingState.practiceResults[question.id].correct ? '回答正确！' : '回答错误。') : ''}
            </h4>
            <p><strong>正确答案:</strong> ${question.answer}</p>
            <p><strong>解析:</strong> ${isAnswered && question.digitalHumanExplanation ? question.digitalHumanExplanation : '正在生成解析...'}</p>
            <p><strong>关联知识点:</strong> ${question.knowledge_info?.name || '未知'}</p>
            ${isAnswered && question.digitalHumanExplanation ? `
            <div class="digital-human-info" style="margin-top:10px; padding:10px; background:#f0f7ff; border-radius:5px; border-left:3px solid #1a73e8;">
                <p style="margin:0; font-size:12px; color:#666;">
                    <i class="fas fa-robot"></i> 此解析由数字人导师生成，结合了你的学习状态和题目特点。
                </p>
            </div>
            ` : ''}
        </div>
    `;
    
    container.innerHTML = questionHtml;
}

// 选择练习选项
async function selectPracticeOption(questionId, optionIndex) {
    const question = TrainingState.practiceQuestions.find(q => q.id === questionId);
    if (!question) return;
    
    // 检查是否已经回答过
    if (TrainingState.practiceResults[questionId]) return;
    
    // 判断是否正确
    const isCorrect = optionIndex === getCorrectAnswerIndex(question);
    
    // 记录结果
    TrainingState.practiceResults[questionId] = {
        selected: optionIndex,
        correct: isCorrect,
        timestamp: Date.now()
    };
    
    // 如果是错误答案，添加到错题本
    if (!isCorrect) {
        addToWrongQuestions(question);
    }
    
    // 生成数字人解析
    let explanationText = '';
    try {
        explanationText = await generateDigitalHumanExplanation(question, optionIndex, isCorrect);
        
        // 存储解析以便后续显示
        question.digitalHumanExplanation = explanationText;
        
    } catch (error) {
        console.error('生成解析失败，使用默认解析:', error);
        explanationText = generateLocalExplanation(question, optionIndex, isCorrect);
    }
    
    // 更新显示（包含数字人解析）
    renderCurrentPracticeQuestion();
    
    // 自动进入下一题（延时）
    setTimeout(() => {
        if (TrainingState.currentPracticeIndex < TrainingState.practiceQuestions.length - 1) {
            TrainingState.currentPracticeIndex++;
            renderCurrentPracticeQuestion();
            updatePracticeProgress();
        } else {
            // 所有题目完成
            showNotification('练习测试已完成！');
            updatePracticeProgress();
            
            // 显示练习总结
            showPracticeSummary();
            
            // 生成学习反馈
            generateDigitalHumanLearningFeedback().then(feedback => {
                if (feedback) {
                    console.log('数字人学习反馈:', feedback);
                }
            });
        }
    }, 2000); // 增加延时以允许语音播放
}

// 获取正确答案索引
function getCorrectAnswerIndex(question) {
    if (!question.options || !question.answer) return -1;
    
    const answerId = question.answer;
    for (let i = 0; i < question.options.length; i++) {
        if (question.options[i].id === answerId) {
            return i;
        }
    }
    return -1;
}

// 更新练习进度
function updatePracticeProgress() {
    const total = TrainingState.practiceQuestions.length;
    const completed = Object.keys(TrainingState.practiceResults).length;
    const correct = Object.values(TrainingState.practiceResults).filter(r => r.correct).length;
    
    // 更新进度条
    const progressPercent = total > 0 ? (completed / total) * 100 : 0;
    document.getElementById('practiceProgressFill').style.width = `${progressPercent}%`;
    
    // 更新统计
    document.getElementById('practiceCompletedCount').textContent = completed;
    document.getElementById('practiceTotalCount').textContent = total;
    document.getElementById('practiceAccuracyRate').textContent = completed > 0 ? `${Math.round((correct / completed) * 100)}%` : '0%';
    
    // 计算得分（模拟）
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    document.getElementById('practiceCurrentScore').textContent = score;
}

// 显示练习总结
function showPracticeSummary() {
    const total = TrainingState.practiceQuestions.length;
    const correct = Object.values(TrainingState.practiceResults).filter(r => r.correct).length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    const summaryHtml = `
        <div class="card" style="background:#e8f5e9; border-left:6px solid #4caf50; margin-top:20px;">
            <h3><i class="fas fa-chart-bar"></i> 练习总结</h3>
            <div class="summary-stats">
                <div style="display:flex; justify-content:space-around; flex-wrap:wrap; margin:15px 0;">
                    <div style="text-align:center; padding:15px;">
                        <div style="font-size:32px; font-weight:bold; color:#1a73e8;">${accuracy}%</div>
                        <div style="font-size:14px; color:#666;">正确率</div>
                    </div>
                    <div style="text-align:center; padding:15px;">
                        <div style="font-size:32px; font-weight:bold; color:#34a853;">${correct}</div>
                        <div style="font-size:14px; color:#666;">正确题数</div>
                    </div>
                    <div style="text-align:center; padding:15px;">
                        <div style="font-size:32px; font-weight:bold; color:#f44336;">${total - correct}</div>
                        <div style="font-size:14px; color:#666;">错误题数</div>
                    </div>
                </div>
                <p>本次练习已完成。${accuracy >= 80 ? '表现优秀！继续保持。' : accuracy >= 60 ? '表现良好，还有提升空间。' : '需要加强练习，重点关注错题。'}</p>
            </div>
        </div>
    `;
    
    const container = document.getElementById('currentPracticeQuestion');
    if (container) {
        container.insertAdjacentHTML('afterend', summaryHtml);
    }
}

// 错题本模块 =========================================================

// 加载错题
async function loadWrongQuestions() {
    // 获取筛选条件
    const timeFilter = document.getElementById('wrongTimeFilter').value;
    const knowledgeFilter = document.getElementById('wrongKnowledgeFilter').value;
    const typeFilter = document.getElementById('wrongTypeFilter').value;
    
    // 在实际系统中，这里应该从API获取错题数据
    // 这里使用模拟数据
    TrainingState.wrongQuestions = await getWrongQuestionsFromStorage();
    
    // 应用筛选
    let filtered = TrainingState.wrongQuestions;
    
    if (timeFilter === 'today') {
        const today = new Date().toISOString().split('T')[0];
        filtered = filtered.filter(q => q.last_wrong_date === today);
    } else if (timeFilter === 'week') {
        // 获取最近一周的错题
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(q => new Date(q.last_wrong_date) >= weekAgo);
    } else if (timeFilter === 'month') {
        // 获取最近一个月的错题
        const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(q => new Date(q.last_wrong_date) >= monthAgo);
    }
    
    if (knowledgeFilter) {
        filtered = filtered.filter(q =>
            q.knowledge_info && q.knowledge_info.name === knowledgeFilter
        );
    }
    
    if (typeFilter) {
        filtered = filtered.filter(q => q.type === typeFilter);
    }
    
    // 应用排序
    const sortFilter = document.getElementById('wrongSortFilter').value;
    if (sortFilter === 'frequency') {
        filtered.sort((a, b) => (b.wrong_count || 0) - (a.wrong_count || 0));
    } else if (sortFilter === 'difficulty') {
        filtered.sort((a, b) => (b.difficulty || 0) - (a.difficulty || 0));
    } else { // recent
        filtered.sort((a, b) => new Date(b.last_wrong_date) - new Date(a.last_wrong_date));
    }
    
    renderWrongQuestions(filtered);
    renderWrongStats(filtered);
}

// 从存储中获取错题（模拟）
async function getWrongQuestionsFromStorage() {
    // 在实际系统中，这里应该从localStorage或API获取
    return [
        {
            id: "theory_0001",
            type: "theory",
            question_type: "单选题",
            knowledge_info: {
                id: "技能要求A-健康监测A-信息收集A-001",
                code: "001",
                name: "能够选用合适的健康调查表"
            },
            question: "关于职业道德的描述错误的是（ ）。",
            options: [
                { id: "A", text: "是调整职业个人、职业主体和社会成员关系的行为准则" },
                { id: "B", text: "是社会分工的产物" },
                { id: "C", text: "是一般道德在职业行为中的反映" },
                { id: "D", text: "是一种强制性的约束机制" }
            ],
            answer: "D",
            difficulty: 3,
            wrong_count: 3,
            last_wrong_date: "2026-02-04"
        },
        {
            id: "skill_0056",
            type: "skill",
            question_type: "多选题",
            knowledge_info: {
                id: "技能要求C-健康指导C-跟踪随访C-003",
                code: "003",
                name: "能够进行健康指导效果评估"
            },
            question: "健康指导效果评估应包括哪些方面？（ ）",
            options: [
                { id: "A", text: "健康知识的掌握程度" },
                { id: "B", text: "健康行为的形成情况" },
                { id: "C", text: "生理指标的变化" },
                { id: "D", text: "心理状态的改善" },
                { id: "E", text: "社会适应能力的提高" }
            ],
            answer: "ABCDE",
            difficulty: 4,
            wrong_count: 2,
            last_wrong_date: "2026-02-03"
        },
        {
            id: "theory_0243",
            type: "theory",
            question_type: "单选题",
            knowledge_info: {
                id: "技能要求B-健康风险评估和分析B-风险识别B-002",
                code: "002",
                name: "能够识别健康危险因素"
            },
            question: "下列不属于健康危险因素的是（ ）。",
            options: [
                { id: "A", text: "吸烟" },
                { id: "B", text: "高血压" },
                { id: "C", text: "适量运动" },
                { id: "D", text: "高脂饮食" }
            ],
            answer: "C",
            difficulty: 2,
            wrong_count: 1,
            last_wrong_date: "2026-02-02"
        }
    ];
}

// 渲染错题列表
function renderWrongQuestions(wrongQuestions) {
    const container = document.getElementById('wrongQuestionsList');
    if (!container) return;
    
    if (wrongQuestions.length === 0) {
        container.innerHTML = `
            <div class="card" style="text-align:center; padding:40px;">
                <i class="fas fa-check-circle" style="font-size:48px; color:#4caf50; margin-bottom:20px;"></i>
                <h3>暂无错题</h3>
                <p>恭喜你！目前没有错题记录，继续保持良好的学习状态。</p>
            </div>
        `;
        return;
    }
    
    const wrongQuestionsHtml = wrongQuestions.map((question, index) => `
        <div class="wrong-question-item">
            <div class="wrong-question-header">
                <div>
                    <h4>${index + 1}. ${question.question}</h4>
                    <div class="wrong-question-meta">
                        <span class="question-type">${question.question_type}</span>
                        <span class="wrong-count">错误次数: ${question.wrong_count}</span>
                        <span class="last-wrong">上次错误: ${question.last_wrong_date}</span>
                    </div>
                </div>
                <div class="wrong-question-tags">
                    <span class="tag" style="background:#ffebee; color:#f44336;">错误</span>
                    <span class="tag">难度: ${'★'.repeat(question.difficulty)}</span>
                </div>
            </div>
            
            <div class="options">
                ${question.options.map(opt => `
                    <div class="option ${opt.id === question.answer ? 'correct-answer' : ''}">
                        <span class="option-letter">${opt.id}</span>
                        <span class="option-text">${opt.text}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="wrong-question-actions">
                <button class="btn-secondary" onclick="reviewWrongQuestion('${question.id}')">
                    <i class="fas fa-eye"></i> 查看解析
                </button>
                <button class="btn-secondary" onclick="relearnWrongQuestion('${question.id}')">
                    <i class="fas fa-redo"></i> 重新学习
                </button>
                <button class="btn-primary" onclick="removeWrongQuestion('${question.id}')">
                    <i class="fas fa-check"></i> 标记为掌握
                </button>
            </div>
            
            <div class="wrong-analysis" style="margin-top:15px; padding:10px; background:#f5f5f5; border-radius:5px; display:none;" id="analysis_${question.id}">
                <h5>错误分析:</h5>
                <p>你可能对这个知识点的理解不够深入，建议结合相关案例加深理解。</p>
                <p><strong>常见错误:</strong> 容易混淆"强制性的约束机制"和"行为准则"的区别。</p>
                <p><strong>学习建议:</strong> 重新学习"职业道德的概念"和"职业道德的本质"两个知识点。</p>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = wrongQuestionsHtml;
}

// 渲染错题统计
function renderWrongStats(wrongQuestions) {
    const container = document.getElementById('wrongStats');
    if (!container) return;
    
    if (wrongQuestions.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:50px; color:#999;">暂无错题数据</p>';
        return;
    }
    
    // 统计错题分布
    const knowledgeDistribution = {};
    const typeDistribution = {};
    const difficultyDistribution = {};
    
    wrongQuestions.forEach(q => {
        // 知识点分布
        const knowledge = q.knowledge_info?.name || '未知';
        knowledgeDistribution[knowledge] = (knowledgeDistribution[knowledge] || 0) + 1;
        
        // 题型分布
        typeDistribution[q.type] = (typeDistribution[q.type] || 0) + 1;
        
        // 难度分布
        difficultyDistribution[q.difficulty] = (difficultyDistribution[q.difficulty] || 0) + 1;
    });
    
    // 创建ECharts图表
    const chartDom = container;
    const chart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'item'
        },
        legend: {
            top: '5%',
            left: 'center'
        },
        series: [
            {
                name: '错题分布',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 18,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: Object.entries(knowledgeDistribution).map(([name, value]) => ({
                    name: name.length > 10 ? name.substring(0, 10) + '...' : name,
                    value: value
                }))
            }
        ]
    };
    
    chart.setOption(option);
    
    // 更新学习建议
    updateWrongSuggestions(wrongQuestions);
}

// 更新学习建议
function updateWrongSuggestions(wrongQuestions) {
    const container = document.getElementById('wrongSuggestions');
    if (!container) return;
    
    if (wrongQuestions.length === 0) {
        container.innerHTML = '<p>目前没有错题，继续保持良好的学习状态。</p>';
        return;
    }
    
    // 分析薄弱环节
    const weakKnowledge = {};
    wrongQuestions.forEach(q => {
        const knowledge = q.knowledge_info?.name || '未知';
        weakKnowledge[knowledge] = (weakKnowledge[knowledge] || 0) + (q.wrong_count || 1);
    });
    
    // 找出错误最多的知识点
    const sortedKnowledge = Object.entries(weakKnowledge)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);
    
    let suggestionsHtml = '<h4>针对性学习建议:</h4><ul>';
    
    sortedKnowledge.forEach(([knowledge, count]) => {
        suggestionsHtml += `
            <li><strong>${knowledge}:</strong> 错误${count}次，建议重点复习该知识点，完成相关专项练习。</li>
        `;
    });
    
    suggestionsHtml += '</ul>';
    
    // 添加通用建议
    suggestionsHtml += `
        <div style="margin-top:15px; padding:10px; background:#e8f0fe; border-radius:5px;">
            <h5><i class="fas fa-lightbulb"></i> 通用学习建议:</h5>
            <ul>
                <li>每天花15-20分钟复习错题</li>
                <li>结合知识点讲解视频加深理解</li>
                <li>完成至少2次专项练习巩固薄弱环节</li>
                <li>每周进行一次模拟考试检测学习效果</li>
            </ul>
        </div>
    `;
    
    container.innerHTML = suggestionsHtml;
}

// 添加到错题本
function addToWrongQuestions(question) {
    // 检查是否已经在错题本中
    const existingIndex = TrainingState.wrongQuestions.findIndex(q => q.id === question.id);
    const today = new Date().toISOString().split('T')[0];
    
    if (existingIndex >= 0) {
        // 更新错题次数和时间
        TrainingState.wrongQuestions[existingIndex].wrong_count = 
            (TrainingState.wrongQuestions[existingIndex].wrong_count || 0) + 1;
        TrainingState.wrongQuestions[existingIndex].last_wrong_date = today;
    } else {
        // 添加到错题本
        const wrongQuestion = {
            ...question,
            wrong_count: 1,
            last_wrong_date: today
        };
        TrainingState.wrongQuestions.push(wrongQuestion);
    }
    
    // 保存到本地存储（模拟）
    saveWrongQuestionsToStorage();
    
    // 更新错题本显示
    loadWrongQuestions();
}

// 保存错题到存储（模拟）
function saveWrongQuestionsToStorage() {
    // 在实际系统中，这里应该保存到localStorage或发送到API
    console.log('保存错题数据:', TrainingState.wrongQuestions);
}

// 查看错题解析
function reviewWrongQuestion(questionId) {
    const analysisDiv = document.getElementById(`analysis_${questionId}`);
    if (analysisDiv) {
        analysisDiv.style.display = analysisDiv.style.display === 'none' ? 'block' : 'none';
    }
}

// 重新学习错题
function relearnWrongQuestion(questionId) {
    // 切换到练习测试标签页，并设置为错题重练模式
    switchTab('practice');
    switchPracticeMode('wrongReview');
    
    // 在题库中查找该题目
    const question = TrainingState.questionBank?.find(q => q.id === questionId);
    if (question) {
        // 设置练习题为这道错题
        TrainingState.practiceQuestions = [question];
        TrainingState.currentPracticeIndex = 0;
        TrainingState.practiceResults = {};
        
        renderCurrentPracticeQuestion();
        updatePracticeProgress();
        
        showNotification('已开始重新学习错题');
    }
}

// 移除错题（标记为掌握）
function removeWrongQuestion(questionId) {
    TrainingState.wrongQuestions = TrainingState.wrongQuestions.filter(q => q.id !== questionId);
    saveWrongQuestionsToStorage();
    loadWrongQuestions();
    
    showNotification('已将该错题标记为掌握');
}

// 清空错题本
function clearWrongQuestions() {
    if (confirm('确定要清空所有错题记录吗？此操作不可恢复。')) {
        TrainingState.wrongQuestions = [];
        saveWrongQuestionsToStorage();
        loadWrongQuestions();
        
        showNotification('错题本已清空');
    }
}

// 开始错题重练
function startWrongReview() {
    switchTab('practice');
    switchPracticeMode('wrongReview');
    
    showNotification('已切换到错题重练模式');
}

// 模拟考试模块 =========================================================

// 开始模拟考试
function startExam() {
    TrainingState.examState = 'in_progress';
    TrainingState.examStartTime = Date.now();
    
    // 生成考试题目（模拟100道题）
    TrainingState.examQuestions = generateExamQuestions(100);
    TrainingState.currentExamIndex = 0;
    TrainingState.examAnswers = {};
    
    // 更新界面
    document.getElementById('startExamBtn').disabled = true;
    document.getElementById('pauseExamBtn').disabled = false;
    document.getElementById('submitExamBtn').disabled = false;
    
    document.getElementById('examContent').style.display = 'block';
    document.getElementById('examStatsPanel').style.display = 'grid';
    
    // 开始计时器
    startExamTimer();
    
    // 渲染第一题
    renderCurrentExamQuestion();
    updateExamNavigation();
    updateExamStats();
    
    showNotification('模拟考试已开始，时间120分钟，共100题。');
}

// 生成考试题目
function generateExamQuestions(count) {
    // 在实际系统中，这里应该调用dynamic_paper_generator.py
    // 这里使用模拟数据
    
    if (TrainingState.questionBank && TrainingState.questionBank.length > 0) {
        // 从题库中随机选择
        const shuffled = [...TrainingState.questionBank].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, shuffled.length));
    }
    
    // 备用：生成模拟题目
    const questions = [];
    for (let i = 1; i <= count; i++) {
        const isTheory = i <= 70; // 70%理论题
        const type = isTheory ? 'theory' : 'skill';
        const questionType = isTheory ? '单选题' : (i <= 85 ? '多选题' : '案例分析题');
        
        questions.push({
            id: `${type}_${i.toString().padStart(4, '0')}`,
            type: type,
            question_type: questionType,
            knowledge_info: {
                id: `知识点_${Math.ceil(i / 20)}`,
                code: (i % 20 || 20).toString().padStart(3, '0'),
                name: `知识点 ${Math.ceil(i / 20)}`
            },
            question: `考试题目 ${i}: 关于健康管理师的相关知识，以下哪个选项是正确的？`,
            options: [
                { id: "A", text: "选项A内容" },
                { id: "B", text: "选项B内容" },
                { id: "C", text: "选项C内容" },
                { id: "D", text: "选项D内容" }
            ],
            answer: i % 4 === 0 ? "D" : ["A", "B", "C"][i % 3],
            difficulty: Math.min(5, Math.ceil(i / 20)),
            source: "模拟考试题库"
        });
    }
    
    return questions;
}

// 开始考试计时器
function startExamTimer() {
    if (TrainingState.examTimer) {
        clearInterval(TrainingState.examTimer);
    }
    
    TrainingState.examTimer = setInterval(() => {
        updateExamTimer();
        updateExamStats();
    }, 1000);
}

// 更新考试计时器
function updateExamTimer() {
    if (!TrainingState.examStartTime || TrainingState.examState !== 'in_progress') return;
    
    const now = Date.now();
    const elapsed = now - TrainingState.examStartTime;
    const remaining = Math.max(0, TrainingState.examDuration - elapsed);
    
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    
    const timerElement = document.getElementById('examTimer');
    if (timerElement) {
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // 时间到自动提交
    if (remaining <= 0) {
        submitExam();
    }
}

// 暂停考试
function pauseExam() {
    if (TrainingState.examState === 'in_progress') {
        TrainingState.examState = 'paused';
        document.getElementById('pauseExamBtn').innerHTML = '<i class="fas fa-play"></i> 继续';
        
        // 停止计时器
        clearInterval(TrainingState.examTimer);
        
        showNotification('考试已暂停');
    } else if (TrainingState.examState === 'paused') {
        TrainingState.examState = 'in_progress';
        document.getElementById('pauseExamBtn').innerHTML = '<i class="fas fa-pause"></i> 暂停';
        
        // 重新开始计时器
        startExamTimer();
        
        showNotification('考试已继续');
    }
}

// 提交考试
function submitExam() {
    if (TrainingState.examState !== 'in_progress' && TrainingState.examState !== 'paused') return;
    
    TrainingState.examState = 'finished';
    
    // 停止计时器
    clearInterval(TrainingState.examTimer);
    
    // 计算成绩
    const scoreResult = calculateExamScore();
    
    // 显示考试结果
    showExamResult(scoreResult);
    
    // 更新按钮状态
    document.getElementById('startExamBtn').disabled = false;
    document.getElementById('pauseExamBtn').disabled = true;
    document.getElementById('submitExamBtn').disabled = true;
    
    // 保存考试记录
    saveExamRecord(scoreResult);
    
    showNotification('考试已提交，成绩分析已生成。');
}

// 计算考试成绩
function calculateExamScore() {
    const totalQuestions = TrainingState.examQuestions.length;
    let correctCount = 0;
    let answeredCount = 0;
    
    // 计算正确题数
    TrainingState.examQuestions.forEach(q => {
        const userAnswer = TrainingState.examAnswers[q.id];
        if (userAnswer !== undefined) {
            answeredCount++;
            
            // 简化判断：单选题和多选题
            if (q.question_type === '单选题') {
                if (userAnswer === q.answer) {
                    correctCount++;
                }
            } else if (q.question_type === '多选题') {
                // 多选题：全对才得分
                if (Array.isArray(userAnswer) && userAnswer.length === q.answer.length) {
                    const allCorrect = userAnswer.every(ans => q.answer.includes(ans));
                    if (allCorrect) correctCount++;
                }
            } else {
                // 其他题型：模拟判断
                if (userAnswer === q.answer) correctCount++;
            }
        }
    });
    
    const accuracy = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
    
    return {
        totalQuestions,
        answeredCount,
        unansweredCount: totalQuestions - answeredCount,
        correctCount,
        accuracy: accuracy.toFixed(1),
        score: Math.round(accuracy) // 百分制得分
    };
}

// 显示考试结果
function showExamResult(scoreResult) {
    // 隐藏考试内容
    document.getElementById('examContent').style.display = 'none';
    
    // 显示考试结果
    document.getElementById('examResult').style.display = 'block';
    
    // 更新成绩显示
    const scoreContainer = document.getElementById('examScoreDisplay');
    if (scoreContainer) {
        scoreContainer.innerHTML = `
            <div style="text-align:center; padding:20px;">
                <div style="font-size:72px; font-weight:bold; color:#1a73e8; margin-bottom:10px;">
                    ${scoreResult.score}
                </div>
                <div style="font-size:24px; color:#666; margin-bottom:20px;">总分</div>
                
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:15px; margin-top:30px;">
                    <div class="exam-stat-item">
                        <div class="exam-stat-value">${scoreResult.correctCount}</div>
                        <div class="exam-stat-label">正确题数</div>
                    </div>
                    <div class="exam-stat-item">
                        <div class="exam-stat-value">${scoreResult.answeredCount}</div>
                        <div class="exam-stat-label">已答题数</div>
                    </div>
                    <div class="exam-stat-item">
                        <div class="exam-stat-value">${scoreResult.unansweredCount}</div>
                        <div class="exam-stat-label">未答题数</div>
                    </div>
                    <div class="exam-stat-item">
                        <div class="exam-stat-value">${scoreResult.accuracy}%</div>
                        <div class="exam-stat-label">正确率</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // 更新考试分析
    updateExamAnalysis(scoreResult);
    
    // 更新提升建议
    updateExamSuggestions(scoreResult);
}

// 更新考试分析
function updateExamAnalysis(scoreResult) {
    const container = document.getElementById('examAnalysis');
    if (!container) return;
    
    // 创建ECharts图表
    const chartDom = container;
    const chart = echarts.init(chartDom);
    
    // 模拟知识点掌握情况
    const knowledgeData = [
        { name: '职业道德', value: 85 },
        { name: '健康管理概念', value: 78 },
        { name: '临床医学', value: 65 },
        { name: '预防医学', value: 72 },
        { name: '慢性病管理', value: 58 },
        { name: '健康风险评估', value: 63 },
        { name: '健康干预', value: 45 },
        { name: '效果评价', value: 52 }
    ];
    
    const option = {
        title: {
            text: '知识点掌握情况',
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        xAxis: {
            type: 'category',
            data: knowledgeData.map(item => item.name),
            axisLabel: {
                rotate: 45
            }
        },
        yAxis: {
            type: 'value',
            name: '掌握度(%)',
            min: 0,
            max: 100
        },
        series: [{
            name: '掌握度',
            type: 'bar',
            data: knowledgeData.map(item => item.value),
            itemStyle: {
                color: function(params) {
                    const value = params.value;
                    if (value >= 80) return '#4caf50';
                    if (value >= 60) return '#ff9800';
                    return '#f44336';
                }
            }
        }]
    };
    
    chart.setOption(option);
}

// 更新考试建议
function updateExamSuggestions(scoreResult) {
    const container = document.getElementById('examSuggestions');
    if (!container) return;
    
    let suggestionHtml = '<h4>考试分析与提升建议:</h4>';
    
    if (scoreResult.score >= 85) {
        suggestionHtml += `
            <div style="background:#e8f5e9; padding:15px; border-radius:8px; margin-bottom:15px;">
                <h5><i class="fas fa-trophy"></i> 优秀表现！</h5>
                <p>你的考试成绩非常优秀，表明你对健康管理师三级理论知识掌握得很好。</p>
                <p><strong>建议:</strong> 继续保持当前学习状态，可以尝试挑战更高难度的题目或扩展学习其他相关职业工种。</p>
            </div>
        `;
    } else if (scoreResult.score >= 70) {
        suggestionHtml += `
            <div style="background:#fff3e0; padding:15px; border-radius:8px; margin-bottom:15px;">
                <h5><i class="fas fa-chart-line"></i> 良好水平</h5>
                <p>你的考试成绩良好，但还有提升空间。重点关注错误较多的知识点。</p>
                <p><strong>建议:</strong> 使用错题本功能针对性复习薄弱环节，每天完成专项练习。</p>
            </div>
        `;
    } else if (scoreResult.score >= 60) {
        suggestionHtml += `
            <div style="background:#ffebee; padding:15px; border-radius:8px; margin-bottom:15px;">
                <h5><i class="fas fa-exclamation-triangle"></i> 需要加强</h5>
                <p>你的考试成绩基本合格，但需要加强学习。建议系统性地复习核心知识点。</p>
                <p><strong>建议:</strong> 重新学习重要知识点，完成配套练习题，每周进行错题重练。</p>
            </div>
        `;
    } else {
        suggestionHtml += `
            <div style="background:#f5f5f5; padding:15px; border-radius:8px; margin-bottom:15px;">
                <h5><i class="fas fa-book"></i> 基础薄弱</h5>
                <p>你的考试成绩不理想，需要从基础知识开始系统学习。</p>
                <p><strong>建议:</strong> 按照学习路径从基础知识点开始，每天保证至少1小时学习时间，完成所有练习题。</p>
            </div>
        `;
    }
    
    // 添加具体行动建议
    suggestionHtml += `
        <div style="margin-top:20px;">
            <h5><i class="fas fa-list-check"></i> 具体行动计划:</h5>
            <ol>
                <li>完成错题本中所有错题的复习</li>
                <li>每天完成20道针对性练习题</li>
                <li>每周进行一次模拟考试</li>
                <li>重点学习得分率低于60%的知识点</li>
            </ol>
        </div>
    `;
    
    container.innerHTML = suggestionHtml;
}

// 保存考试记录
function saveExamRecord(scoreResult) {
    // 在实际系统中，这里应该保存到localStorage或发送到API
    const examRecord = {
        id: Date.now(),
        date: new Date().toISOString(),
        score: scoreResult.score,
        correctCount: scoreResult.correctCount,
        totalQuestions: scoreResult.totalQuestions,
        accuracy: scoreResult.accuracy,
        timestamp: Date.now()
    };
    
    console.log('保存考试记录:', examRecord);
}

// 渲染当前考试题目
function renderCurrentExamQuestion() {
    const container = document.getElementById('currentExamQuestion');
    if (!container || TrainingState.examQuestions.length === 0) return;
    
    const question = TrainingState.examQuestions[TrainingState.currentExamIndex];
    const userAnswer = TrainingState.examAnswers[question.id];
    
    // 生成选项HTML
    let optionsHtml = '';
    if (question.question_type === '单选题') {
        optionsHtml = question.options.map(opt => `
            <div class="option ${userAnswer === opt.id ? 'selected' : ''}"
                 onclick="selectExamOption('${question.id}', '${opt.id}')">
                <span class="option-letter">${opt.id}</span>
                <span class="option-text">${opt.text}</span>
            </div>
        `).join('');
    } else if (question.question_type === '多选题') {
        optionsHtml = question.options.map(opt => {
            const isSelected = userAnswer && userAnswer.includes(opt.id);
            return `
                <div class="option ${isSelected ? 'selected' : ''}"
                     onclick="selectExamOptionMulti('${question.id}', '${opt.id}')">
                    <span class="option-letter">${opt.id}</span>
                    <span class="option-text">${opt.text}</span>
                </div>
            `;
        }).join('');
    }
    
    const questionHtml = `
        <div class="question-header">
            <div class="question-meta">
                <span class="question-type">${question.question_type}</span>
                <span class="question-difficulty">难度: ${'★'.repeat(question.difficulty)}</span>
                <span class="question-number">
                    第 ${TrainingState.currentExamIndex + 1} 题 / 共 ${TrainingState.examQuestions.length} 题
                </span>
            </div>
            <div style="margin-top:10px;">
                <span class="tag">${question.type === 'theory' ? '理论题' : '技能题'}</span>
                <span class="tag">知识点: ${question.knowledge_info?.name || '未知'}</span>
            </div>
        </div>
        
        <div class="question-text">${question.question}</div>
        
        <div class="options">
            ${optionsHtml}
        </div>
        
        <div class="exam-question-actions" style="margin-top:20px; display:flex; justify-content:space-between;">
            <button class="btn-secondary" onclick="markCurrentQuestion()" id="markQuestionBtn">
                <i class="fas fa-bookmark"></i> 标记本题
            </button>
            <div style="display:flex; gap:10px;">
                <button class="btn-secondary" onclick="prevExamQuestion()" ${TrainingState.currentExamIndex === 0 ? 'disabled' : ''}>
                    <i class="fas fa-chevron-left"></i> 上一题
                </button>
                <button class="btn-secondary" onclick="nextExamQuestion()" ${TrainingState.currentExamIndex === TrainingState.examQuestions.length - 1 ? 'disabled' : ''}>
                    下一题 <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = questionHtml;
}

// 选择考试选项（单选题）
function selectExamOption(questionId, optionId) {
    TrainingState.examAnswers[questionId] = optionId;
    updateExamStats();
}

// 选择考试选项（多选题）
function selectExamOptionMulti(questionId, optionId) {
    if (!TrainingState.examAnswers[questionId]) {
        TrainingState.examAnswers[questionId] = [];
    }
    
    const answers = TrainingState.examAnswers[questionId];
    const index = answers.indexOf(optionId);
    
    if (index >= 0) {
        answers.splice(index, 1); // 取消选择
    } else {
        answers.push(optionId); // 选择
    }
    
    updateExamStats();
}

// 标记当前题目
function markCurrentQuestion() {
    // 在实际系统中，这里应该记录标记状态
    showNotification('题目已标记');
}

// 上一题
function prevExamQuestion() {
    if (TrainingState.currentExamIndex > 0) {
        TrainingState.currentExamIndex--;
        renderCurrentExamQuestion();
        updateExamNavigation();
    }
}

// 下一题
function nextExamQuestion() {
    if (TrainingState.currentExamIndex < TrainingState.examQuestions.length - 1) {
        TrainingState.currentExamIndex++;
        renderCurrentExamQuestion();
        updateExamNavigation();
    }
}

// 更新考试导航
function updateExamNavigation() {
    const container = document.getElementById('questionNav');
    if (!container) return;
    
    let navHtml = '';
    TrainingState.examQuestions.forEach((q, index) => {
        const userAnswer = TrainingState.examAnswers[q.id];
        const isCurrent = index === TrainingState.currentExamIndex;
        const isAnswered = userAnswer !== undefined;
        
        let className = 'nav-btn';
        if (isCurrent) className += ' current';
        if (isAnswered) className += ' answered';
        
        navHtml += `
            <button class="${className}" onclick="goToExamQuestion(${index})">
                ${index + 1}
            </button>
        `;
    });
    
    container.innerHTML = navHtml;
}

// 跳转到指定题目
function goToExamQuestion(index) {
    if (index >= 0 && index < TrainingState.examQuestions.length) {
        TrainingState.currentExamIndex = index;
        renderCurrentExamQuestion();
        updateExamNavigation();
    }
}

// 更新考试统计
function updateExamStats() {
    const total = TrainingState.examQuestions.length;
    const answered = Object.keys(TrainingState.examAnswers).length;
    
    document.getElementById('answeredCount').textContent = answered;
    document.getElementById('unansweredCount').textContent = total - answered;
}

// 掌握度可视化 =======================================================

// 渲染掌握度可视化
function renderMasteryVisualization() {
    const container = document.getElementById('masteryViz');
    if (!container || !TrainingState.masteryData) return;
    
    const masteryScores = TrainingState.masteryData.mastery_scores;
    const overallMastery = TrainingState.masteryData.overall_mastery;
    
    const masteryItems = Object.entries(masteryScores).map(([knowledgeId, score]) => {
        const knowledgeName = knowledgeId.split('-').pop() || knowledgeId;
        return {
            id: knowledgeId,
            name: knowledgeName.length > 15 ? knowledgeName.substring(0, 15) + '...' : knowledgeName,
            score: score
        };
    });
    
    // 按掌握度排序
    masteryItems.sort((a, b) => b.score - a.score);
    
    const masteryHtml = `
        <div class="mastery-overview" style="text-align:center; margin-bottom:20px;">
            <div style="font-size:36px; font-weight:bold; color:#1a73e8;">${overallMastery}%</div>
            <div style="font-size:16px; color:#666;">总体掌握度</div>
        </div>
        
        <div class="mastery-grid">
            ${masteryItems.map(item => `
                <div class="mastery-item">
                    <div class="mastery-name" title="${item.id}">${item.name}</div>
                    <div class="mastery-bar">
                        <div class="mastery-fill" style="width:${item.score}%"></div>
                    </div>
                    <div class="mastery-score">${item.score}%</div>
                </div>
            `).join('')}
        </div>
        
        <div style="margin-top:20px; padding:15px; background:#f8f9fa; border-radius:8px;">
            <h5><i class="fas fa-lightbulb"></i> 掌握度说明</h5>
            <p>掌握度基于你在题库练习中的表现计算，反映了对各知识点的理解程度。</p>
            <ul>
                <li><span style="color:#4caf50;">≥80%</span>: 熟练掌握</li>
                <li><span style="color:#ff9800;">60-79%</span>: 基本掌握</li>
                <li><span style="color:#f44336;">&lt;60%</span>: 需要加强</li>
            </ul>
        </div>
    `;
    
    container.innerHTML = masteryHtml;
}

// 工具函数 ===========================================================

// 生成备用题目数据
function generateFallbackQuestions() {
    return [
        {
            id: "theory_0001",
            type: "theory",
            question_type: "单选题",
            knowledge_info: {
                id: "技能要求A-健康监测A-信息收集A-001",
                code: "001",
                name: "能够选用合适的健康调查表"
            },
            question: "关于职业道德的描述错误的是（ ）。",
            options: [
                { id: "A", text: "是调整职业个人、职业主体和社会成员关系的行为准则" },
                { id: "B", text: "是社会分工的产物" },
                { id: "C", text: "是一般道德在职业行为中的反映" },
                { id: "D", text: "是一种强制性的约束机制" }
            ],
            answer: "D",
            difficulty: 3,
            source: "理论试题题库"
        },
        {
            id: "theory_0002",
            type: "theory",
            question_type: "单选题",
            knowledge_info: {
                id: "技能要求B-健康风险评估和分析B-风险识别B-002",
                code: "002",
                name: "能够识别健康危险因素"
            },
            question: "下列不属于健康危险因素的是（ ）。",
            options: [
                { id: "A", text: "吸烟" },
                { id: "B", text: "高血压" },
                { id: "C", text: "适量运动" },
                { id: "D", text: "高脂饮食" }
            ],
            answer: "C",
            difficulty: 2,
            source: "理论试题题库"
        },
        {
            id: "skill_0001",
            type: "skill",
            question_type: "多选题",
            knowledge_info: {
                id: "技能要求C-健康指导C-跟踪随访C-003",
                code: "003",
                name: "能够进行健康指导效果评估"
            },
            question: "健康指导效果评估应包括哪些方面？（ ）",
            options: [
                { id: "A", text: "健康知识的掌握程度" },
                { id: "B", text: "健康行为的形成情况" },
                { id: "C", text: "生理指标的变化" },
                { id: "D", text: "心理状态的改善" },
                { id: "E", text: "社会适应能力的提高" }
            ],
            answer: "ABCDE",
            difficulty: 4,
            source: "技能试题题库"
        }
    ];
}

// 数字人集成功能 =======================================================

// 生成数字人练习题解析
async function generateDigitalHumanExplanation(question, selectedOptionIndex, isCorrect) {
    try {
        // 检查数字人集成是否可用
        if (!window.digitalHumanIntegration) {
            console.warn('数字人集成模块未加载，使用本地解析');
            return generateLocalExplanation(question, selectedOptionIndex, isCorrect);
        }
        
        // 准备题目数据
        const questionData = {
            id: question.id,
            question: question.question,
            correctAnswer: question.answer,
            userAnswer: question.options[selectedOptionIndex]?.id || '',
            isCorrect: isCorrect,
            difficulty: question.difficulty || 3,
            knowledgeInfo: question.knowledge_info || {}
        };
        
        // 生成解析
        const explanation = await window.digitalHumanIntegration.generateExerciseExplanation(questionData);
        
        if (explanation.success) {
            // 播放语音（如果可用）
            if (explanation.voiceAvailable && !explanation.isMock) {
                playExplanationAudio(explanation.explanationText);
            }
            
            // 显示鼓励话术
            if (explanation.encouragementText) {
                showDigitalHumanEncouragement(explanation.encouragementText, isCorrect);
            }
            
            return explanation.explanationText;
        } else {
            // 失败时使用本地生成
            return generateLocalExplanation(question, selectedOptionIndex, isCorrect);
        }
        
    } catch (error) {
        console.error('生成数字人解析失败:', error);
        return generateLocalExplanation(question, selectedOptionIndex, isCorrect);
    }
}

// 生成本地解析
function generateLocalExplanation(question, selectedOptionIndex, isCorrect) {
    const knowledgeName = question.knowledge_info?.name || '相关知识点';
    const correctAnswer = question.answer;
    const userAnswer = question.options[selectedOptionIndex]?.id || '';
    
    if (isCorrect) {
        return `恭喜你答对了！关于这道题的解析如下：\n\n题目考察的是${knowledgeName}。你的答案${userAnswer}是正确的。\n\n本题涉及的知识点是${knowledgeName}，这是健康管理师考试的重要内容。继续保持，你的掌握情况良好！`;
    } else {
        return `这道题的回答有一些偏差，让我们一起来分析：\n\n题目考察的是${knowledgeName}。正确答案是${correctAnswer}，而你的答案是${userAnswer}。\n\n本题涉及的知识点是${knowledgeName}，需要重点理解概念定义、实际应用场景和与其他知识点的关联。建议你重点复习这个知识点，加深理解。`;
    }
}

// 播放解析音频（模拟）
function playExplanationAudio(text) {
    // 在实际系统中，这里应该调用TTS API
    console.log('播放语音解析:', text.substring(0, 50) + '...');
    
    // 模拟播放
    const audioElement = document.getElementById('explanationAudio');
    if (!audioElement) {
        const audio = document.createElement('audio');
        audio.id = 'explanationAudio';
        audio.style.display = 'none';
        document.body.appendChild(audio);
    }
    
    // 显示音频播放提示
    showNotification('正在播放语音解析...');
}

// 显示数字人鼓励话术
function showDigitalHumanEncouragement(text, isCorrect) {
    const encouragementType = isCorrect ? 'success' : 'warning';
    
    // 在界面上显示鼓励话术
    const encouragementHtml = `
        <div class="card digital-human-encouragement ${encouragementType}" 
             style="margin:10px 0; padding:15px; border-left:6px solid ${isCorrect ? '#4caf50' : '#f44336'}">
            <div style="display:flex; align-items:center;">
                <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-lightbulb'}" 
                   style="font-size:24px; margin-right:15px; color:${isCorrect ? '#4caf50' : '#f44336'}"></i>
                <div>
                    <h4 style="margin:0 0 5px 0;">数字人导师鼓励你：</h4>
                    <p style="margin:0; font-style:italic;">"${text}"</p>
                </div>
            </div>
        </div>
    `;
    
    // 插入到当前题目下方
    const questionContainer = document.getElementById('currentPracticeQuestion');
    if (questionContainer) {
        // 移除已有的鼓励信息
        const existing = questionContainer.querySelector('.digital-human-encouragement');
        if (existing) existing.remove();
        
        questionContainer.insertAdjacentHTML('beforeend', encouragementHtml);
    }
}

// 初始化数字人会话
async function initializeDigitalHumanSession() {
    try {
        if (!window.digitalHumanIntegration) {
            console.warn('数字人集成模块未加载');
            return false;
        }
        
        const result = await window.digitalHumanIntegration.initializeSession();
        
        if (result.success) {
            console.log('数字人会话初始化成功:', result.welcomeMessage);
            
            // 显示欢迎消息
            showNotification(result.welcomeMessage);
            
            return true;
        } else {
            console.warn('数字人会话初始化失败');
            return false;
        }
        
    } catch (error) {
        console.error('初始化数字人会话失败:', error);
        return false;
    }
}

// 数字人学习反馈
async function generateDigitalHumanLearningFeedback() {
    try {
        if (!window.digitalHumanIntegration || !TrainingState.masteryData) {
            return null;
        }
        
        // 模拟近期表现
        const recentPerformance = {
            accuracy: 68.3,
            totalQuestions: 50,
            correctQuestions: 34
        };
        
        const feedback = await window.digitalHumanIntegration.generateLearningFeedback(
            TrainingState.masteryData,
            recentPerformance
        );
        
        return feedback;
        
    } catch (error) {
        console.error('生成数字人学习反馈失败:', error);
        return null;
    }
}

// 数字人控制函数 =======================================================

// 切换数字人导师人格
async function switchDigitalHumanPersonality() {
    const personalitySelect = document.getElementById('personalitySelect');
    if (!personalitySelect || !window.digitalHumanIntegration) return;
    
    const personalityType = personalitySelect.value;
    
    try {
        const result = await window.digitalHumanIntegration.switchPersonality(personalityType);
        
        if (result.success) {
            showNotification(`已切换到${result.newPersonality}导师模式`);
            
            // 更新状态显示
            updateDigitalHumanStatus(`当前人格: ${result.newPersonality}`, '#1a73e8');
        } else {
            showNotification('人格切换失败，请重试', 'error');
        }
        
    } catch (error) {
        console.error('切换人格失败:', error);
        showNotification('人格切换失败', 'error');
    }
}

// 开关语音播报
function toggleDigitalHumanAudio() {
    const voiceToggle = document.getElementById('voiceToggle');
    if (!voiceToggle) return;
    
    const isEnabled = voiceToggle.checked;
    
    if (isEnabled) {
        // 测试语音播放
        const testText = "数字人导师语音测试成功。我将为您提供个性化的练习题解析和鼓励话术。";
        playExplanationAudio(testText);
        
        showNotification('语音播报已开启');
        updateDigitalHumanStatus('语音播报: 开启', '#4caf50');
    } else {
        showNotification('语音播报已关闭');
        updateDigitalHumanStatus('语音播报: 关闭', '#f44336');
    }
}

// 显示数字人学习反馈
async function showDigitalHumanFeedback() {
    const feedback = await generateDigitalHumanLearningFeedback();
    
    if (feedback) {
        // 创建反馈模态框
        const feedbackHtml = `
            <div class="modal" id="digitalHumanFeedbackModal" style="display:flex;">
                <div class="modal-content" style="max-width:600px;">
                    <div class="modal-header">
                        <h3><i class="fas fa-robot"></i> 数字人导师学习反馈</h3>
                        <button class="modal-close" onclick="closeModal('digitalHumanFeedbackModal')">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="feedback-section">
                            <h4><i class="fas fa-chart-line"></i> 总体评估</h4>
                            <p>${feedback.overallAssessment}</p>
                        </div>
                        
                        ${feedback.strengths.length > 0 ? `
                        <div class="feedback-section">
                            <h4><i class="fas fa-star"></i> 你的优势</h4>
                            <ul>
                                ${feedback.strengths.map(strength => `<li>${strength}</li>`).join('')}
                            </ul>
                        </div>
                        ` : ''}
                        
                        ${feedback.improvementAreas.length > 0 ? `
                        <div class="feedback-section">
                            <h4><i class="fas fa-lightbulb"></i> 需要提升的方面</h4>
                            <ul>
                                ${feedback.improvementAreas.map(area => `<li>${area}</li>`).join('')}
                            </ul>
                        </div>
                        ` : ''}
                        
                        ${feedback.personalizedAdvice ? `
                        <div class="feedback-section">
                            <h4><i class="fas fa-graduation-cap"></i> 个性化建议</h4>
                            <p>${feedback.personalizedAdvice}</p>
                        </div>
                        ` : ''}
                        
                        <div class="feedback-section">
                            <h4><i class="fas fa-comment-alt"></i> 导师鼓励</h4>
                            <p style="font-style:italic; color:#1a73e8;">"${feedback.encouragement}"</p>
                        </div>
                        
                        <div class="feedback-meta">
                            <small>生成时间: ${new Date(feedback.generatedAt).toLocaleString()}</small>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-secondary" onclick="closeModal('digitalHumanFeedbackModal')">关闭</button>
                        <button class="btn-primary" onclick="applyFeedbackRecommendations()">应用建议</button>
                    </div>
                </div>
            </div>
        `;
        
        // 添加到页面
        const existingModal = document.getElementById('digitalHumanFeedbackModal');
        if (existingModal) existingModal.remove();
        
        document.body.insertAdjacentHTML('beforeend', feedbackHtml);
        
    } else {
        showNotification('暂时无法生成学习反馈', 'warning');
    }
}

// 更新数字人状态显示
function updateDigitalHumanStatus(message, color = '#1a73e8') {
    const statusElement = document.getElementById('digitalHumanStatus');
    if (!statusElement) return;
    
    statusElement.innerHTML = `
        <i class="fas fa-circle" style="color:${color};"></i> ${message}
    `;
}

// 关闭模态框
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

// 应用反馈建议
function applyFeedbackRecommendations() {
    // 在实际系统中，这里会根据反馈建议调整学习计划
    showNotification('已根据数字人导师的建议调整学习计划');
    
    // 关闭模态框
    closeModal('digitalHumanFeedbackModal');
    
    // 重新生成针对性练习
    TrainingState.practiceMode = 'targeted';
    document.getElementById('practiceQuestionCount').value = 10;
    generatePractice();
}

// 在页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化，确保DOM完全加载
    setTimeout(() => {
        initializeTrainingSystem().then(() => {
            console.log('智能训练系统准备就绪');
            
            // 加载知识点筛选选项
            loadKnowledgeFilterOptions();
            
            // 渲染掌握度可视化
            renderMasteryVisualization();
            
            // 更新错题本显示
            loadWrongQuestions();
            
            // 初始化数字人会话
            initializeDigitalHumanSession().then(success => {
                if (success) {
                    console.log('数字人集成准备就绪');
                }
            });
        });
    }, 500);
});

// 导出函数供全局使用
window.switchPracticeMode = switchPracticeMode;
window.generatePractice = generatePractice;
window.selectPracticeOption = selectPracticeOption;
window.reviewWrongQuestion = reviewWrongQuestion;
window.relearnWrongQuestion = relearnWrongQuestion;
window.removeWrongQuestion = removeWrongQuestion;
window.clearWrongQuestions = clearWrongQuestions;
window.startWrongReview = startWrongReview;
window.startExam = startExam;
window.pauseExam = pauseExam;
window.submitExam = submitExam;
window.prevExamQuestion = prevExamQuestion;
window.nextExamQuestion = nextExamQuestion;
window.goToExamQuestion = goToExamQuestion;

// 导出数字人集成函数
window.switchDigitalHumanPersonality = switchDigitalHumanPersonality;
window.toggleDigitalHumanAudio = toggleDigitalHumanAudio;
window.showDigitalHumanFeedback = showDigitalHumanFeedback;
window.closeModal = closeModal;
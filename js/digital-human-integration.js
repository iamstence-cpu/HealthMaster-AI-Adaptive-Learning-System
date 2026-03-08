/**
 * 健康管理师智能训练系统 - 数字人集成模块
 * 集成数字人对话接口，实现练习题解析播报和鼓励提醒话术生成
 */

class DigitalHumanIntegration {
    constructor() {
        // API配置
        this.config = {
            apiBaseUrl: 'http://127.0.0.1:5000',
            apiKey: 'test_key_123',
            defaultPersonality: 'professional'
        };
        
        // 状态
        this.state = {
            sessionId: null,
            isInitialized: false,
            currentPersonality: this.config.defaultPersonality,
            userProfile: 'zero_baseline',
            learningScenario: 'exam_preparation'
        };
        
        // 缓存
        this.cache = {
            personalities: [],
            questionExplanations: {},
            feedbackHistory: []
        };
        
        console.log('数字人集成模块初始化完成');
    }
    
    /**
     * 初始化数字人会话
     * @returns {Promise<Object>} 初始化结果
     */
    async initializeSession() {
        try {
            const url = `${this.config.apiBaseUrl}/api/v1/dialogue/sessions`;
            
            const requestData = {
                user_id: 'training_system_user_001',
                user_profile: this.state.userProfile,
                learning_scenario: this.state.learningScenario,
                custom_personality: this.state.currentPersonality
            };
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify(requestData)
            });
            
            if (response.status === 201) {
                const result = await response.json();
                
                if (result.code === 201) {
                    this.state.sessionId = result.data.session_id;
                    this.state.isInitialized = true;
                    
                    console.log(`数字人会话初始化成功，会话ID: ${this.state.sessionId}`);
                    
                    return {
                        success: true,
                        sessionId: this.state.sessionId,
                        welcomeMessage: result.data.welcome_message,
                        personality: result.data.personality_assigned
                    };
                } else {
                    throw new Error(result.message || 'API返回错误');
                }
            } else {
                throw new Error(`HTTP错误: ${response.status}`);
            }
            
        } catch (error) {
            console.error('数字人会话初始化失败:', error);
            
            // 返回模拟成功，用于离线开发
            return this._mockInitializeSession();
        }
    }
    
    /**
     * 模拟初始化会话（用于离线开发）
     * @returns {Object} 模拟初始化结果
     */
    _mockInitializeSession() {
        const mockSessionId = `mock_session_${Date.now()}`;
        this.state.sessionId = mockSessionId;
        this.state.isInitialized = true;
        
        console.log(`使用模拟会话: ${mockSessionId}`);
        
        return {
            success: true,
            sessionId: mockSessionId,
            welcomeMessage: "欢迎使用健康管理师数字人导师！我是您的学习伙伴。",
            personality: this.state.currentPersonality,
            isMock: true
        };
    }
    
    /**
     * 获取可用的人格列表
     * @returns {Promise<Array>} 人格列表
     */
    async getPersonalities() {
        // 如果已有缓存，直接返回
        if (this.cache.personalities.length > 0) {
            return this.cache.personalities;
        }
        
        try {
            const url = `${this.config.apiBaseUrl}/api/v1/personalities`;
            
            const response = await fetch(url, {
                headers: {
                    'Authorization': `Bearer ${this.config.apiKey}`
                }
            });
            
            if (response.status === 200) {
                const result = await response.json();
                
                if (result.code === 200) {
                    this.cache.personalities = result.data.personalities;
                    return this.cache.personalities;
                }
            }
            
            // 如果API调用失败，返回默认列表
            return this._getDefaultPersonalities();
            
        } catch (error) {
            console.warn('获取人格列表失败，使用默认列表:', error);
            return this._getDefaultPersonalities();
        }
    }
    
    /**
     * 获取默认人格列表
     * @returns {Array} 默认人格列表
     */
    _getDefaultPersonalities() {
        return [
            {
                type: 'professional',
                name: '专业型导师',
                description: '严谨专业，注重知识准确性和系统性，适合复杂概念解析和考试重点讲解',
                response_style: '正式、系统、精确',
                suitable_scenarios: ['备考', '专业咨询', '复杂概念解释']
            },
            {
                type: 'friendly',
                name: '亲和型导师',
                description: '亲切友好，注重学习体验和情感支持，适合零基础入门和学习困惑解答',
                response_style: '亲切、友好、耐心',
                suitable_scenarios: ['入门', '困惑解答', '情感支持']
            },
            {
                type: 'motivational',
                name: '激励型导师',
                description: '积极鼓励，激发学习动力和自信心，适合学习动力不足或挫折期',
                response_style: '热情、鼓励、积极',
                suitable_scenarios: ['动力不足', '挫折期', '保持动力']
            },
            {
                type: 'humorous',
                name: '幽默型导师',
                description: '幽默风趣，让学习过程更加轻松愉快，适合学习疲劳期或保持学习兴趣',
                response_style: '幽默、轻松、有趣',
                suitable_scenarios: ['疲劳期', '保持兴趣', '轻松学习']
            }
        ];
    }
    
    /**
     * 切换导师人格
     * @param {string} personalityType 人格类型
     * @returns {Promise<Object>} 切换结果
     */
    async switchPersonality(personalityType) {
        try {
            if (!this.state.sessionId) {
                throw new Error('没有活动的会话，请先初始化会话');
            }
            
            const url = `${this.config.apiBaseUrl}/api/v1/dialogue/sessions/${this.state.sessionId}/personality`;
            
            const requestData = {
                personality_type: personalityType,
                reason: '用户手动切换'
            };
            
            const response = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify(requestData)
            });
            
            if (response.status === 200) {
                const result = await response.json();
                
                if (result.code === 200) {
                    this.state.currentPersonality = personalityType;
                    
                    console.log(`人格切换成功: ${personalityType}`);
                    
                    return {
                        success: true,
                        previousPersonality: this.state.currentPersonality,
                        newPersonality: personalityType,
                        transitionMessage: result.data.transition_message
                    };
                } else {
                    throw new Error(result.message || 'API返回错误');
                }
            } else {
                throw new Error(`HTTP错误: ${response.status}`);
            }
            
        } catch (error) {
            console.error('人格切换失败:', error);
            
            // 模拟切换成功
            this.state.currentPersonality = personalityType;
            
            return {
                success: true,
                previousPersonality: this.state.currentPersonality,
                newPersonality: personalityType,
                transitionMessage: `已切换到${this._getPersonalityName(personalityType)}模式`,
                isMock: true
            };
        }
    }
    
    /**
     * 根据人格类型获取人格名称
     * @param {string} personalityType 人格类型
     * @returns {string} 人格名称
     */
    _getPersonalityName(personalityType) {
        const personalities = this._getDefaultPersonalities();
        const personality = personalities.find(p => p.type === personalityType);
        return personality ? personality.name : '未知人格';
    }
    
    /**
     * 生成练习题解析播报
     * @param {Object} questionData 题目数据
     * @returns {Promise<Object>} 解析结果
     */
    async generateExerciseExplanation(questionData) {
        const {
            id,
            question,
            correctAnswer,
            userAnswer,
            isCorrect,
            difficulty = 3,
            knowledgeInfo = {}
        } = questionData;
        
        // 检查缓存
        const cacheKey = `${id}_${userAnswer}_${isCorrect}`;
        if (this.cache.questionExplanations[cacheKey]) {
            console.log('使用缓存的解析');
            return this.cache.questionExplanations[cacheKey];
        }
        
        try {
            // 如果有会话，尝试调用数字人API
            if (this.state.sessionId) {
                const apiExplanation = await this._getExplanationFromAPI(questionData);
                if (apiExplanation && apiExplanation.success) {
                    this.cache.questionExplanations[cacheKey] = apiExplanation;
                    return apiExplanation;
                }
            }
            
            // 否则使用本地生成
            return this._generateLocalExplanation(questionData);
            
        } catch (error) {
            console.error('生成练习题解析失败:', error);
            return this._generateLocalExplanation(questionData);
        }
    }
    
    /**
     * 从数字人API获取解析
     * @param {Object} questionData 题目数据
     * @returns {Promise<Object>} 解析结果
     */
    async _getExplanationFromAPI(questionData) {
        try {
            const {
                question,
                correctAnswer,
                userAnswer,
                isCorrect,
                knowledgeInfo
            } = questionData;
            
            const url = `${this.config.apiBaseUrl}/api/v1/dialogue/sessions/${this.state.sessionId}/messages`;
            
            // 构建查询内容
            let query = `题目: ${question}\n`;
            query += `正确答案: ${correctAnswer}\n`;
            query += `我的答案: ${userAnswer}\n`;
            query += `我的答案是否正确: ${isCorrect ? '正确' : '错误'}\n`;
            
            if (knowledgeInfo && knowledgeInfo.name) {
                query += `相关知识点: ${knowledgeInfo.name}\n`;
            }
            
            query += '请为我讲解这道题的解析，并帮助我理解相关知识点。';
            
            const requestData = {
                content: query,
                options: {
                    include_knowledge_references: true
                }
            };
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify(requestData)
            });
            
            if (response.status === 200) {
                const result = await response.json();
                
                if (result.code === 200) {
                    return {
                        success: true,
                        explanationText: result.data.content,
                        personalityUsed: result.data.personality_used,
                        knowledgeReferences: result.data.knowledge_references || [],
                        voiceAvailable: true,
                        generatedAt: new Date().toISOString(),
                        source: 'dialogue_api'
                    };
                }
            }
            
            return null;
            
        } catch (error) {
            console.warn('调用数字人API失败:', error);
            return null;
        }
    }
    
    /**
     * 本地生成解析内容
     * @param {Object} questionData 题目数据
     * @returns {Object} 解析结果
     */
    _generateLocalExplanation(questionData) {
        const {
            id,
            question,
            correctAnswer,
            userAnswer,
            isCorrect,
            difficulty,
            knowledgeInfo = {}
        } = questionData;
        
        const knowledgeName = knowledgeInfo.name || '相关知识点';
        const knowledgeCode = knowledgeInfo.code || '未知';
        
        let explanationText;
        let encouragementText;
        
        if (isCorrect) {
            explanationText = `恭喜你答对了！关于这道题的解析如下：\n\n`;
            explanationText += `题目考察的是${knowledgeName}。你的答案${userAnswer}是正确的。\n\n`;
            explanationText += `本题涉及的知识点是${knowledgeName}(代码:${knowledgeCode})，这是健康管理师考试的重要内容。\n\n`;
            explanationText += `继续保持，你的掌握情况良好！`;
            
            encouragementText = this._generateEncouragementSpeech(true, difficulty);
        } else {
            explanationText = `这道题的回答有一些偏差，让我们一起来分析：\n\n`;
            explanationText += `题目考察的是${knowledgeName}。正确答案是${correctAnswer}，而你的答案是${userAnswer}。\n\n`;
            explanationText += `本题涉及的知识点是${knowledgeName}(代码:${knowledgeCode})，需要重点理解以下几点：\n`;
            explanationText += `1. 概念定义和核心要点\n`;
            explanationText += `2. 实际应用场景\n`;
            explanationText += `3. 与其他知识点的关联\n\n`;
            explanationText += `建议你重点复习这个知识点，加深理解。`;
            
            encouragementText = this._generateEncouragementSpeech(false, difficulty);
        }
        
        const result = {
            success: true,
            explanationText,
            encouragementText,
            knowledgeReference: {
                id: knowledgeInfo.id || '',
                name: knowledgeName,
                code: knowledgeCode
            },
            voiceAvailable: false,
            generatedAt: new Date().toISOString(),
            source: 'local_generation'
        };
        
        // 缓存结果
        const cacheKey = `${id}_${userAnswer}_${isCorrect}`;
        this.cache.questionExplanations[cacheKey] = result;
        
        return result;
    }
    
    /**
     * 生成鼓励提醒话术
     * @param {boolean} isCorrect 是否正确
     * @param {number} difficulty 难度等级
     * @returns {string} 鼓励话术
     */
    _generateEncouragementSpeech(isCorrect, difficulty) {
        const encouragements = {
            correct: [
                "太棒了！你的理解非常到位，继续保持这个学习劲头！",
                "完美回答！你已经掌握了这个知识点的核心内容。",
                "非常出色！这种难度的题目能答对，说明你的学习效果很好。",
                "回答正确！你的进步非常明显，为你点赞！",
                "完全正确！继续保持这样的学习状态，考试一定会取得好成绩。",
                "恭喜你！又掌握了一个重要知识点，离目标更近一步。"
            ],
            incorrect: [
                "没关系，学习过程中遇到困难是正常的，我们一起分析问题所在。",
                "不要灰心，这道题确实有一定难度，理解后会有更大的收获。",
                "这是一个很好的学习机会，通过分析错误可以加深理解。",
                "错误是最好的老师，让我们从中学习，下次一定会更好。",
                "学习就是不断试错的过程，你已经迈出了重要的一步。",
                "别担心，很多学习者都会在这里遇到困难，多练习几次就掌握了。"
            ]
        };
        
        // 根据难度调整话术
        const baseList = isCorrect ? encouragements.correct : encouragements.incorrect;
        
        if (difficulty >= 4) {
            if (isCorrect) {
                baseList.push(
                    "这么难的题目都答对了，你的学习能力真的很强！",
                    "挑战高难度成功！你的知识掌握非常扎实。"
                );
            } else {
                baseList.push(
                    "这道题确实有挑战性，很多学习者都会在这里遇到困难。",
                    "高难度题目需要更多思考，你的尝试已经很棒了。"
                );
            }
        }
        
        // 随机选择一条话术
        return baseList[Math.floor(Math.random() * baseList.length)];
    }
    
    /**
     * 生成学习状态反馈
     * @param {Object} masteryData 掌握度数据
     * @param {Object} recentPerformance 近期表现
     * @returns {Promise<Object>} 反馈结果
     */
    async generateLearningFeedback(masteryData, recentPerformance) {
        try {
            const overallMastery = masteryData.overall_mastery || 0;
            const weakAreas = masteryData.weak_areas || [];
            const recentAccuracy = recentPerformance.accuracy || 0;
            
            const feedback = {
                overallAssessment: '',
                strengths: [],
                improvementAreas: [],
                personalizedAdvice: '',
                encouragement: '',
                generatedAt: new Date().toISOString()
            };
            
            // 总体评估
            if (overallMastery >= 80) {
                feedback.overallAssessment = "你的整体掌握情况非常优秀！知识体系扎实，理解深入。";
                feedback.strengths = ["系统学习能力", "知识迁移能力", "解题准确性"];
            } else if (overallMastery >= 60) {
                feedback.overallAssessment = "你的学习进展良好，已掌握大部分核心知识点。";
                feedback.strengths = ["学习积极性", "基础掌握", "持续进步"];
            } else {
                feedback.overallAssessment = "学习还在初级阶段，需要加强基础知识的理解和巩固。";
                feedback.improvementAreas = ["基础知识", "概念理解", "解题方法"];
            }
            
            // 薄弱环节分析
            if (weakAreas.length > 0) {
                const displayWeakAreas = weakAreas.slice(0, 3);
                feedback.improvementAreas.push(...displayWeakAreas);
                
                const weakKnowledgeNames = displayWeakAreas.map(area => {
                    const parts = area.split('-');
                    return parts[parts.length - 1];
                });
                
                feedback.personalizedAdvice = `建议重点复习以下知识点：${weakKnowledgeNames.join('、')}。`;
            }
            
            // 近期表现反馈
            if (recentAccuracy >= 80) {
                feedback.encouragement = "近期表现非常出色，正确率很高，继续保持！";
            } else if (recentAccuracy >= 60) {
                feedback.encouragement = "近期表现良好，有明显进步，继续加油！";
            } else {
                feedback.encouragement = "近期遇到了一些困难，这是学习过程中的正常现象，坚持就是胜利！";
            }
            
            // 如果数字人API可用，获取更个性化的反馈
            if (this.state.sessionId) {
                const apiFeedback = await this._getFeedbackFromAPI(masteryData, recentPerformance);
                if (apiFeedback) {
                    feedback.dialogueFeedback = apiFeedback;
                }
            }
            
            // 保存到历史记录
            this.cache.feedbackHistory.push({
                ...feedback,
                masteryData,
                recentPerformance
            });
            
            return feedback;
            
        } catch (error) {
            console.error('生成学习反馈失败:', error);
            
            return {
                overallAssessment: "暂时无法生成详细反馈。",
                encouragement: "继续努力，每天进步一点点！",
                generatedAt: new Date().toISOString(),
                error: error.message
            };
        }
    }
    
    /**
     * 从数字人API获取反馈
     * @param {Object} masteryData 掌握度数据
     * @param {Object} recentPerformance 近期表现
     * @returns {Promise<string|null>} 反馈文本
     */
    async _getFeedbackFromAPI(masteryData, recentPerformance) {
        try {
            const overallMastery = masteryData.overall_mastery || 0;
            const weakAreas = masteryData.weak_areas || [];
            const recentAccuracy = recentPerformance.accuracy || 0;
            
            const url = `${this.config.apiBaseUrl}/api/v1/dialogue/sessions/${this.state.sessionId}/messages`;
            
            let query = `我的整体掌握度是${overallMastery.toFixed(1)}%，近期答题正确率是${recentAccuracy.toFixed(1)}%。`;
            
            if (weakAreas.length > 0) {
                const weakNames = weakAreas.slice(0, 3).map(area => {
                    const parts = area.split('-');
                    return parts[parts.length - 1];
                });
                
                query += `我的薄弱知识点包括：${weakNames.join('、')}。`;
            }
            
            query += '请根据我的学习状态，给我一些个性化的学习建议和鼓励。';
            
            const requestData = {
                content: query,
                options: {
                    personality_preference: 'motivational'
                }
            };
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify(requestData)
            });
            
            if (response.status === 200) {
                const result = await response.json();
                
                if (result.code === 200) {
                    return result.data.content;
                }
            }
            
            return null;
            
        } catch (error) {
            console.warn('获取API反馈失败:', error);
            return null;
        }
    }
    
    /**
     * 获取用户学习状态的文本摘要
     * @param {Object} masteryData 掌握度数据
     * @returns {string} 学习状态摘要
     */
    getLearningStatusSummary(masteryData) {
        const overallMastery = masteryData.overall_mastery || 0;
        const weakAreas = masteryData.weak_areas || [];
        
        let summary = `当前整体掌握度: ${overallMastery.toFixed(1)}%。`;
        
        if (overallMastery >= 80) {
            summary += " 你的学习状态非常优秀！";
        } else if (overallMastery >= 60) {
            summary += " 学习进展良好，继续加油！";
        } else {
            summary += " 需要加强基础知识的学习。";
        }
        
        if (weakAreas.length > 0) {
            const weakCount = Math.min(weakAreas.length, 3);
            summary += ` 有${weakCount}个薄弱知识点需要重点复习。`;
        }
        
        return summary;
    }
    
    /**
     * 关闭数字人会话
     * @returns {Promise<Object>} 关闭结果
     */
    async closeSession() {
        try {
            if (!this.state.sessionId) {
                return {
                    success: true,
                    message: '没有活动的会话'
                };
            }
            
            const url = `${this.config.apiBaseUrl}/api/v1/dialogue/sessions/${this.state.sessionId}`;
            
            const response = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${this.config.apiKey}`
                }
            });
            
            if (response.status === 200) {
                const result = await response.json();
                
                if (result.code === 200) {
                    console.log(`数字人会话关闭成功: ${this.state.sessionId}`);
                    
                    this.state.sessionId = null;
                    this.state.isInitialized = false;
                    
                    return {
                        success: true,
                        sessionId: this.state.sessionId,
                        duration: result.data.duration_minutes,
                        totalMessages: result.data.total_messages
                    };
                } else {
                    throw new Error(result.message || 'API返回错误');
                }
            } else {
                throw new Error(`HTTP错误: ${response.status}`);
            }
            
        } catch (error) {
            console.error('关闭会话失败:', error);
            
            // 模拟关闭成功
            this.state.sessionId = null;
            this.state.isInitialized = false;
            
            return {
                success: true,
                message: '模拟关闭成功',
                isMock: true
            };
        }
    }
    
    /**
     * 获取当前状态
     * @returns {Object} 当前状态
     */
    getState() {
        return {
            ...this.state,
            cacheStats: {
                personalitiesCount: this.cache.personalities.length,
                explanationsCount: Object.keys(this.cache.questionExplanations).length,
                feedbackHistoryCount: this.cache.feedbackHistory.length
            }
        };
    }
    
    /**
     * 重置状态
     */
    reset() {
        this.state = {
            sessionId: null,
            isInitialized: false,
            currentPersonality: this.config.defaultPersonality,
            userProfile: 'zero_baseline',
            learningScenario: 'exam_preparation'
        };
        
        this.cache = {
            personalities: [],
            questionExplanations: {},
            feedbackHistory: []
        };
        
        console.log('数字人集成模块已重置');
    }
}

// 创建全局实例
if (typeof window !== 'undefined') {
    window.digitalHumanIntegration = new DigitalHumanIntegration();
    
    // 在控制台输出初始化信息
    console.log('数字人集成模块已加载，使用 window.digitalHumanIntegration 访问');
}
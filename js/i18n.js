const translations = {
    'header.title': {
        en: "Anthropic's Prompt Engineering Interactive Tutorial",
        zh: 'Anthropic Prompt Engineering 交互式教程'
    },
    'header.subtitle': {
        en: 'Learn effective prompt engineering techniques',
        zh: '学习高效的提示词工程技巧'
    },
    'header.originalTutorial': {
        en: '📊 Original Tutorial',
        zh: '📊 原始教程'
    },
    'header.github': {
        en: '🐙 GitHub',
        zh: '🐙 GitHub'
    },

    // Buttons
    'btn.apiKey': {
        en: '🔑 API Key',
        zh: '🔑 API 密钥'
    },
    'btn.prev': {
        en: '← Previous',
        zh: '← 上一页'
    },
    'btn.next': {
        en: 'Next →',
        zh: '下一页 →'
    },
    'btn.complete': {
        en: 'Complete Tutorial',
        zh: '完成教程'
    },
    'btn.progress': {
        en: 'Progress: {completed}/{total}',
        zh: '进度: {completed}/{total}'
    },

    // Sidebar sections
    'nav.section.gettingStarted': {
        en: 'Getting Started',
        zh: '入门'
    },
    'nav.section.coreLessons': {
        en: 'Core Lessons',
        zh: '核心课程'
    },
    'nav.section.advancedTopics': {
        en: 'Advanced Topics',
        zh: '进阶主题'
    },
    'nav.section.appendix': {
        en: 'Appendix',
        zh: '附录'
    },

    // Sidebar links
    'nav.link.tutorial-how-to': {
        en: 'Tutorial How-To',
        zh: '教程使用说明'
    },
    'nav.link.intro': {
        en: 'Intro & Table of Contents',
        zh: '介绍与目录'
    },
    'nav.link.lesson-1': {
        en: '1. Basic Prompt Structure',
        zh: '1. 基本提示结构'
    },
    'nav.link.lesson-2': {
        en: '2. Being Clear and Direct',
        zh: '2. 清晰直接的表达'
    },
    'nav.link.lesson-3': {
        en: '3. Assigning Roles',
        zh: '3. 角色分配'
    },
    'nav.link.lesson-4': {
        en: '4. Separating Data and Instructions',
        zh: '4. 分离数据与指令'
    },
    'nav.link.lesson-5': {
        en: '5. Formatting Output',
        zh: '5. 格式化输出'
    },
    'nav.link.lesson-6': {
        en: '6. Precognition (Thinking Step by Step)',
        zh: '6. 预认知（逐步思考）'
    },
    'nav.link.lesson-7': {
        en: '7. Using Examples (Few-Shot)',
        zh: '7. 使用示例（Few-Shot）'
    },
    'nav.link.lesson-8': {
        en: '8. Avoiding Hallucinations',
        zh: '8. 避免幻觉'
    },
    'nav.link.exercises': {
        en: 'Exercises',
        zh: '练习'
    },
    'nav.link.complex-chatbot': {
        en: '9. Complex Prompts - Chatbot',
        zh: '9. 复杂提示 - 聊天机器人'
    },
    'nav.link.complex-legal': {
        en: '9. Complex Prompts - Legal',
        zh: '9. 复杂提示 - 法律'
    },
    'nav.link.complex-financial': {
        en: '9. Complex Prompts - Financial',
        zh: '9. 复杂提示 - 金融'
    },
    'nav.link.exercises-9': {
        en: '9. Exercises - Coding',
        zh: '9. 练习 - 编程'
    },
    'nav.link.congratulations': {
        en: '9. Congratulations & Next Steps',
        zh: '9. 恭喜与下一步'
    },
    'nav.link.appendix-chaining': {
        en: 'Chaining Prompts',
        zh: '链式提示'
    },
    'nav.link.appendix-function': {
        en: 'Function Calling',
        zh: '函数调用'
    },
    'nav.link.appendix-search': {
        en: 'Search & Retrieval',
        zh: '搜索与检索'
    },

    // API Key Modal
    'modal.apiKey.title': {
        en: 'API Key Settings',
        zh: 'API 密钥设置'
    },
    'modal.apiKey.body1': {
        en: 'To use the interactive exercises, configure an API key below.',
        zh: '使用交互式练习需要配置以下 API 密钥。'
    },
    'modal.apiKey.body2': {
        en: 'Get your API key from the Anthropic Console →',
        zh: '从 Anthropic 控制台获取 API 密钥 →'
    },
    'modal.apiKey.label': {
        en: 'API Key:',
        zh: 'API 密钥:'
    },
    'modal.apiKey.noteLabel': {
        en: 'Note:',
        zh: '注意：'
    },
    'modal.apiKey.note': {
        en: "Your API key is stored locally in your browser and never sent to our servers. It's only used to make direct API requests from your browser.",
        zh: '你的 API 密钥仅存储在浏览器本地，不会发送到我们的服务器。它仅用于从你的浏览器直接向 API 发送请求。'
    },
    'modal.apiKey.cancel': {
        en: 'Cancel',
        zh: '取消'
    },
    'modal.apiKey.save': {
        en: 'Save API Key',
        zh: '保存 API 密钥'
    },
    'modal.apiKey.providerLabel': {
        en: 'Model Provider:',
        zh: '模型提供商：'
    },
    'modal.apiKey.providerAnthropic': {
        en: 'Anthropic (Claude 3 Haiku)',
        zh: 'Anthropic (Claude 3 Haiku)'
    },
    'modal.apiKey.providerDeepseek': {
        en: 'DeepSeek (DeepSeek-Chat)',
        zh: 'DeepSeek (DeepSeek-Chat)'
    },
    'modal.apiKey.getKeyAnthropic': {
        en: 'Get key from Anthropic Console →',
        zh: '从 Anthropic 控制台获取密钥 →'
    },
    'modal.apiKey.getKeyDeepseek': {
        en: 'Get key from DeepSeek Platform →',
        zh: '从 DeepSeek 平台获取密钥 →'
    },
    'modal.apiKey.placeholderAnthropic': {
        en: 'sk-ant-...',
        zh: 'sk-ant-...'
    },
    'modal.apiKey.placeholderDeepseek': {
        en: 'sk-...',
        zh: 'sk-...'
    },

    // Exercise Modal
    'modal.exercise.title': {
        en: 'Exercise',
        zh: '练习'
    },

    // Exercise runtime strings
    'exercise.loading': {
        en: 'Loading response...',
        zh: '正在加载回复...'
    },
    'exercise.comparing': {
        en: 'Comparing prompts...',
        zh: '正在比较提示词...'
    },
    'exercise.comparingRoles': {
        en: 'Comparing role-based responses...',
        zh: '正在比较基于角色的回复...'
    },
    'exercise.apiError': {
        en: 'Failed to get response. Please check your API key and try again.',
        zh: '获取回复失败。请检查 API 密钥后重试。'
    },
    'exercise.apiErrorCompare': {
        en: 'Failed to get responses. Please check your API key and try again.',
        zh: '获取回复失败。请检查 API 密钥后重试。'
    },
    'exercise.responseVersionA': {
        en: 'Response to Version A:',
        zh: '版本 A 的回复:'
    },
    'exercise.responseVersionB': {
        en: 'Response to Version B:',
        zh: '版本 B 的回复:'
    },
    'exercise.roleAResponse': {
        en: 'Role A Response:',
        zh: '角色 A 回复:'
    },
    'exercise.roleBResponse': {
        en: 'Role B Response:',
        zh: '角色 B 回复:'
    },

    // Alerts
    'alert.validApiKey': {
        en: 'Please enter a valid API key',
        zh: '请输入有效的 API 密钥'
    },
    'alert.apiKeySaved': {
        en: 'API key saved successfully!',
        zh: 'API 密钥保存成功！'
    },
    'alert.enterPrompt': {
        en: 'Please enter a prompt first',
        zh: '请先输入提示词'
    },
    'alert.enterBothPrompts': {
        en: 'Please enter both prompts to compare',
        zh: '请输入两个提示词以进行比较'
    },
    'alert.enterBothRoles': {
        en: 'Please enter both role assignments to compare',
        zh: '请输入两个角色分配以进行比较'
    },
    'alert.hintsFor': {
        en: 'Hints for this exercise:',
        zh: '本练习提示:'
    },
    'alert.errorApi': {
        en: 'API Error: {message}',
        zh: 'API 错误: {message}'
    },
    'alert.needApiKey': {
        en: 'Please configure an API key first',
        zh: '请先配置 API 密钥'
    },
    'alert.noProviderKey': {
        en: 'No API key configured for {provider}. Please set it in API Key Settings.',
        zh: '未配置 {provider} 的 API 密钥。请在 API 密钥设置中进行配置。'
    },

    // Document title
    'title.template': {
        en: "{sectionTitle} - Anthropic's Prompt Engineering Tutorial",
        zh: '{sectionTitle} - Anthropic Prompt Engineering 教程'
    }
};

class I18n {
    constructor() {
        this._lang = localStorage.getItem('lang_preference') || 'en';
        this._listeners = [];
        this._updateHtmlLang();
    }

    get lang() {
        return this._lang;
    }

    t(key, params = {}) {
        const entry = translations[key];
        if (!entry) return key;
        let text = entry[this._lang] || entry['en'] || key;
        for (const [k, v] of Object.entries(params)) {
            text = text.replace(`{${k}}`, v);
        }
        return text;
    }

    setLang(lang) {
        if (lang === this._lang) return;
        this._lang = lang;
        localStorage.setItem('lang_preference', lang);
        this._updateHtmlLang();
        document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
        for (const fn of this._listeners) {
            fn(lang);
        }
    }

    onChange(fn) {
        this._listeners.push(fn);
    }

    _updateHtmlLang() {
        document.documentElement.lang = this._lang === 'zh' ? 'zh-CN' : 'en';
    }
}

const i18n = new I18n();
window.i18n = i18n;

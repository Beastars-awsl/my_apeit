// Main Application JavaScript
class PromptEngineeringTutorial {
    constructor() {
        this.i18n = window.i18n;
        this.currentSection = 'tutorial-how-to';
        this.completedSections = new Set();
        this.anthropicApiKey = localStorage.getItem('anthropic_api_key') || '';
        this.deepseekApiKey = localStorage.getItem('deepseek_api_key') || '';
        this.activeProvider = localStorage.getItem('active_provider') || 'anthropic';
        this.init();
    }

    get currentApiKey() {
        return this.activeProvider === 'deepseek' ? this.deepseekApiKey : this.anthropicApiKey;
    }

    get providerLabel() {
        return this.activeProvider === 'deepseek' ? 'DeepSeek' : 'Anthropic';
    }

    init() {
        this.loadProgress();
        this.renderHeaderText();
        this.renderSidebar();
        this.updateModalText();
        this.setupEventListeners();
        this.loadFromHash();
        this.updateProgress();
        this.updateNavigationState();

        document.addEventListener('languagechange', () => this.onLanguageChange());
    }

    onLanguageChange() {
        this.renderHeaderText();
        this.renderSidebar();
        this.updateModalText();
        this.loadContent(this.currentSection);
        this.updateNavigationState();
        this.updateProgress();
    }

    renderHeaderText() {
        document.getElementById('headerTitle').textContent = this.i18n.t('header.title');
        document.getElementById('headerSubtitle').textContent = this.i18n.t('header.subtitle');
        document.getElementById('apiKeyBtnText').textContent = this.i18n.t('btn.apiKey');
        document.getElementById('headerLinkOriginal').textContent = this.i18n.t('header.originalTutorial');
        document.getElementById('headerLinkGithub').textContent = this.i18n.t('header.github');
    }

    renderSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const structure = window.sidebarStructure;
        sidebar.innerHTML = '';

        for (const section of structure) {
            const sectionDiv = document.createElement('div');
            sectionDiv.className = 'nav-section';

            const h3 = document.createElement('h3');
            h3.textContent = this.i18n.t(section.sectionKey);
            sectionDiv.appendChild(h3);

            const ul = document.createElement('ul');
            ul.className = 'nav-list';

            for (const link of section.links) {
                const li = document.createElement('li');

                const a = document.createElement('a');
                a.href = '#' + link.id;
                a.className = 'nav-link';
                a.textContent = this.i18n.t(link.key);
                if (link.id === this.currentSection) {
                    a.classList.add('active');
                }
                if (this.completedSections.has(link.id)) {
                    a.classList.add('completed');
                }
                li.appendChild(a);

                if (link.subLinks) {
                    for (const sub of link.subLinks) {
                        const subA = document.createElement('a');
                        subA.href = '#' + sub.id;
                        subA.className = 'nav-link sub-link';
                        subA.textContent = this.i18n.t(sub.key);
                        if (sub.id === this.currentSection) {
                            subA.classList.add('active');
                        }
                        if (this.completedSections.has(sub.id)) {
                            subA.classList.add('completed');
                        }
                        li.appendChild(subA);
                    }
                }

                ul.appendChild(li);
            }

            sectionDiv.appendChild(ul);
            sidebar.appendChild(sectionDiv);
        }
    }

    updateModalText() {
        document.getElementById('modalApiKeyTitle').textContent = this.i18n.t('modal.apiKey.title');
        document.getElementById('modalApiKeyBody1').textContent = this.i18n.t('modal.apiKey.body1');
        document.getElementById('modalApiKeyLabel').textContent = this.i18n.t('modal.apiKey.label');
        document.getElementById('modalApiKeyNote').innerHTML = '<strong>' + this.i18n.t('modal.apiKey.noteLabel') + '</strong> ' + this.i18n.t('modal.apiKey.note');
        document.getElementById('cancelApiKey').textContent = this.i18n.t('modal.apiKey.cancel');
        document.getElementById('saveApiKey').textContent = this.i18n.t('modal.apiKey.save');
        document.getElementById('modalProviderLabel').textContent = this.i18n.t('modal.apiKey.providerLabel');

        // Provider selector options
        const providerSelect = document.getElementById('modelProvider');
        providerSelect.options[0].textContent = this.i18n.t('modal.apiKey.providerAnthropic');
        providerSelect.options[1].textContent = this.i18n.t('modal.apiKey.providerDeepseek');

        this._updateModalForProvider();
    }

    _updateModalForProvider() {
        const provider = this.activeProvider;
        const linkEl = document.getElementById('modalApiKeyLink');
        const inputEl = document.getElementById('apiKeyInput');

        if (provider === 'deepseek') {
            linkEl.href = 'https://platform.deepseek.com/api_keys';
            linkEl.textContent = this.i18n.t('modal.apiKey.getKeyDeepseek');
            inputEl.placeholder = this.i18n.t('modal.apiKey.placeholderDeepseek');
        } else {
            linkEl.href = 'https://console.anthropic.com/';
            linkEl.textContent = this.i18n.t('modal.apiKey.getKeyAnthropic');
            inputEl.placeholder = this.i18n.t('modal.apiKey.placeholderAnthropic');
        }
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link, .lesson-link')) {
                e.preventDefault();
                const sectionId = e.target.getAttribute('href').substring(1);
                this.navigateToSection(sectionId);
            }
        });

        document.getElementById('prevBtn').addEventListener('click', () => this.navigatePrevious());
        document.getElementById('nextBtn').addEventListener('click', () => this.navigateNext());

        document.getElementById('apiKeyBtn').addEventListener('click', () => this.showApiKeyModal());
        document.getElementById('closeModal').addEventListener('click', () => this.hideApiKeyModal());
        document.getElementById('cancelApiKey').addEventListener('click', () => this.hideApiKeyModal());
        document.getElementById('saveApiKey').addEventListener('click', () => this.saveApiKey());

        document.getElementById('closeExerciseModal').addEventListener('click', () => this.hideExerciseModal());

        document.getElementById('apiKeyModal').addEventListener('click', (e) => {
            if (e.target.id === 'apiKeyModal') this.hideApiKeyModal();
        });
        document.getElementById('exerciseModal').addEventListener('click', (e) => {
            if (e.target.id === 'exerciseModal') this.hideExerciseModal();
        });

        // Provider selector change
        document.getElementById('modelProvider').addEventListener('change', (e) => {
            this.activeProvider = e.target.value;
            this._updateModalForProvider();
            document.getElementById('apiKeyInput').value = this.currentApiKey;
        });

        window.addEventListener('hashchange', () => {
            this.loadFromHash();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' && e.ctrlKey) this.navigatePrevious();
            if (e.key === 'ArrowRight' && e.ctrlKey) this.navigateNext();
            if (e.key === 'Escape') {
                this.hideApiKeyModal();
                this.hideExerciseModal();
            }
        });
    }

    navigateToSection(sectionId) {
        const tutorialContent = window.tutorialContent;
        if (tutorialContent[sectionId]) {
            this.currentSection = sectionId;
            window.location.hash = sectionId;
            this.loadContent(sectionId);
            this.updateNavigationState();
            this.updateActiveNavLink();
            this.markSectionAsCompleted(sectionId);
            this.saveProgress();
        }
    }

    loadFromHash() {
        const hash = window.location.hash.substring(1);
        const tutorialContent = window.tutorialContent;
        if (hash && tutorialContent[hash]) {
            this.currentSection = hash;
        }
        this.loadContent(this.currentSection);
        this.updateActiveNavLink();
    }

    navigatePrevious() {
        const contentOrder = window.contentOrder;
        const currentIndex = contentOrder.indexOf(this.currentSection);
        if (currentIndex > 0) {
            this.navigateToSection(contentOrder[currentIndex - 1]);
        }
    }

    navigateNext() {
        const contentOrder = window.contentOrder;
        const currentIndex = contentOrder.indexOf(this.currentSection);
        if (currentIndex < contentOrder.length - 1) {
            this.navigateToSection(contentOrder[currentIndex + 1]);
        }
    }

    loadContent(sectionId) {
        const localized = window.getLocalizedContent(sectionId);
        if (localized) {
            document.getElementById('content-area').innerHTML = localized.content;
            document.title = this.i18n.t('title.template', { sectionTitle: localized.title });

            if (window.Prism) {
                Prism.highlightAll();
            }

            document.getElementById('content-area').scrollTop = 0;
        }
    }

    updateNavigationState() {
        const contentOrder = window.contentOrder;
        const currentIndex = contentOrder.indexOf(this.currentSection);
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === contentOrder.length - 1;

        if (currentIndex === contentOrder.length - 1) {
            nextBtn.textContent = this.i18n.t('btn.complete');
        } else {
            nextBtn.textContent = this.i18n.t('btn.next');
        }
        prevBtn.textContent = this.i18n.t('btn.prev');
    }

    updateActiveNavLink() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + this.currentSection) {
                link.classList.add('active');
            }
        });
    }

    markSectionAsCompleted(sectionId) {
        this.completedSections.add(sectionId);
        this.updateProgress();

        const navLinks = document.querySelectorAll('a[href="#' + sectionId + '"]');
        for (const link of navLinks) {
            link.classList.add('completed');
        }
    }

    updateProgress() {
        const contentOrder = window.contentOrder;
        const totalSections = contentOrder.length;
        const completedCount = this.completedSections.size;
        const progressText = this.i18n.t('btn.progress', {
            completed: completedCount,
            total: totalSections
        });

        document.getElementById('progressText').textContent = progressText;

        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            const percentage = (completedCount / totalSections) * 100;
            progressBar.style.width = percentage + '%';
        }
    }

    saveProgress() {
        localStorage.setItem('tutorial_progress', JSON.stringify({
            currentSection: this.currentSection,
            completedSections: Array.from(this.completedSections)
        }));
    }

    loadProgress() {
        const saved = localStorage.getItem('tutorial_progress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.currentSection = progress.currentSection || 'tutorial-how-to';
            this.completedSections = new Set(progress.completedSections || []);
        }
    }

    // API Key Management
    showApiKeyModal() {
        this.updateModalText();
        const providerSelect = document.getElementById('modelProvider');
        providerSelect.value = this.activeProvider;
        document.getElementById('apiKeyInput').value = this.currentApiKey;
        document.getElementById('apiKeyModal').classList.add('show');
        document.getElementById('apiKeyInput').focus();
    }

    hideApiKeyModal() {
        document.getElementById('apiKeyModal').classList.remove('show');
    }

    saveApiKey() {
        const apiKey = document.getElementById('apiKeyInput').value.trim();
        if (apiKey) {
            this.activeProvider = document.getElementById('modelProvider').value;
            if (this.activeProvider === 'deepseek') {
                this.deepseekApiKey = apiKey;
                localStorage.setItem('deepseek_api_key', apiKey);
            } else {
                this.anthropicApiKey = apiKey;
                localStorage.setItem('anthropic_api_key', apiKey);
            }
            localStorage.setItem('active_provider', this.activeProvider);
            this.hideApiKeyModal();
            this.showAlert(this.i18n.t('alert.apiKeySaved'), 'success');
        } else {
            this.showAlert(this.i18n.t('alert.validApiKey'), 'error');
        }
    }

    // Exercise Management
    showExerciseModal(exerciseData) {
        document.getElementById('exerciseTitle').textContent = exerciseData.title;
        document.getElementById('exerciseContent').innerHTML = exerciseData.content;
        document.getElementById('exerciseModal').classList.add('show');
    }

    hideExerciseModal() {
        document.getElementById('exerciseModal').classList.remove('show');
    }

    // Unified LLM API Integration
    async callLLMAPI(prompt, options = {}) {
        const key = this.currentApiKey;
        if (!key) {
            this.showAlert(this.i18n.t('alert.noProviderKey', { provider: this.providerLabel }), 'warning');
            this.showApiKeyModal();
            return null;
        }

        try {
            let url, headers, body;

            if (this.activeProvider === 'deepseek') {
                url = 'https://api.deepseek.com/chat/completions';
                headers = {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + key
                };
                body = JSON.stringify({
                    model: 'deepseek-chat',
                    max_tokens: options.max_tokens || 1000,
                    temperature: options.temperature || 0,
                    messages: [{
                        role: 'user',
                        content: prompt
                    }]
                });
            } else {
                url = 'https://api.anthropic.com/v1/messages';
                headers = {
                    'Content-Type': 'application/json',
                    'x-api-key': key,
                    'anthropic-version': '2023-06-01'
                };
                body = JSON.stringify({
                    model: 'claude-3-haiku-20240307',
                    max_tokens: options.max_tokens || 1000,
                    temperature: options.temperature || 0,
                    messages: [{
                        role: 'user',
                        content: prompt
                    }]
                });
            }

            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: body
            });

            if (!response.ok) {
                const errText = await response.text();
                throw new Error('API Error: ' + response.status + ' ' + response.statusText + (errText ? ' - ' + errText.substring(0, 200) : ''));
            }

            const data = await response.json();

            if (this.activeProvider === 'deepseek') {
                return data.choices[0].message.content;
            } else {
                return data.content[0].text;
            }
        } catch (error) {
            console.error('LLM API Error:', error);
            this.showAlert(this.i18n.t('alert.errorApi', { message: error.message }), 'error');
            return null;
        }
    }

    // Exercise Functions (called from HTML content)
    async runExercise(exerciseId) {
        const promptInput = document.getElementById('exercise-' + exerciseId);
        const responseArea = document.getElementById('result-' + exerciseId);

        if (!promptInput || !responseArea) return;

        const prompt = promptInput.value.trim();
        if (!prompt) {
            this.showAlert(this.i18n.t('alert.enterPrompt'), 'warning');
            return;
        }

        responseArea.className = 'response-area loading';
        responseArea.innerHTML = '<div class="spinner"></div>' + this.i18n.t('exercise.loading');

        const response = await this.callLLMAPI(prompt);

        if (response) {
            responseArea.className = 'response-area success';
            responseArea.textContent = response;
            this.markSectionAsCompleted(this.currentSection);
        } else {
            responseArea.className = 'response-area error';
            responseArea.textContent = this.i18n.t('exercise.apiError');
        }
    }

    async comparePrompts(label, promptText) {
        // label is like 'A', 'B', 'A-2', 'B-4' — first char is version (A/B), rest identifies exercise
        const parts = label.split('-');
        const version = parts[0]; // 'A' or 'B'
        const exNum = parts.length > 1 ? parts[1] : '';

        if (!this._compareCache) this._compareCache = {};
        const cacheKey = 'compare_' + (exNum || '1');
        if (!this._compareCache[cacheKey]) this._compareCache[cacheKey] = {};
        const cache = this._compareCache[cacheKey];
        cache[version] = promptText;

        // Find response area
        let responseArea = document.getElementById('comparison-results-' + (exNum || '1'));
        if (!responseArea) responseArea = document.getElementById('comparison-results');
        if (!responseArea) return;

        // Need both prompts before running comparison
        if (!cache.A || !cache.B) {
            responseArea.className = 'response-area';
            responseArea.innerHTML = '<em>Click both prompts to compare them. Then come back to see results.</em>';
            return;
        }

        // Both prompts available — run comparison
        responseArea.className = 'response-area loading';
        responseArea.innerHTML = '<div class="spinner"></div>' + this.i18n.t('exercise.comparing');

        const [response1, response2] = await Promise.all([
            this.callLLMAPI(cache.A),
            this.callLLMAPI(cache.B)
        ]);

        delete this._compareCache[cacheKey];

        if (response1 && response2) {
            responseArea.className = 'response-area success';
            responseArea.innerHTML =
                '<div style="margin-bottom: 1rem;">' +
                    '<strong>' + this.i18n.t('exercise.responseVersionA') + '</strong>' +
                    '<div style="background: #f8f9fa; padding: 1rem; border-radius: 0.25rem; margin: 0.5rem 0;">' +
                        response1 +
                    '</div>' +
                '</div>' +
                '<div>' +
                    '<strong>' + this.i18n.t('exercise.responseVersionB') + '</strong>' +
                    '<div style="background: #f8f9fa; padding: 1rem; border-radius: 0.25rem; margin: 0.5rem 0;">' +
                        response2 +
                    '</div>' +
                '</div>';
            this.markSectionAsCompleted(this.currentSection);
        } else {
            responseArea.className = 'response-area error';
            responseArea.textContent = this.i18n.t('exercise.apiErrorCompare');
        }
    }

    async compareRoles(role1, role2) {
        // role1 and role2 are role+question prompt strings
        const responseArea = document.getElementById('role-comparison-results');
        if (!responseArea) return;

        responseArea.className = 'response-area loading';
        responseArea.innerHTML = '<div class="spinner"></div>' + this.i18n.t('exercise.comparingRoles');

        const [response1, response2] = await Promise.all([
            this.callLLMAPI(role1),
            this.callLLMAPI(role2)
        ]);

        if (response1 && response2) {
            responseArea.className = 'response-area success';
            responseArea.innerHTML =
                '<div style="margin-bottom: 1rem;">' +
                    '<strong>' + this.i18n.t('exercise.roleAResponse') + '</strong>' +
                    '<div style="background: #f8f9fa; padding: 1rem; border-radius: 0.25rem; margin: 0.5rem 0;">' +
                        response1 +
                    '</div>' +
                '</div>' +
                '<div>' +
                    '<strong>' + this.i18n.t('exercise.roleBResponse') + '</strong>' +
                    '<div style="background: #f8f9fa; padding: 1rem; border-radius: 0.25rem; margin: 0.5rem 0;">' +
                        response2 +
                    '</div>' +
                '</div>';
            this.markSectionAsCompleted(this.currentSection);
        } else {
            responseArea.className = 'response-area error';
            responseArea.textContent = this.i18n.t('exercise.apiErrorCompare');
        }
    }

    showHint(exerciseId) {
        const hints = window.exerciseHints[exerciseId];
        if (hints) {
            const hintText = hints.map((hint, index) => (index + 1) + '. ' + hint).join('\n');
            this.showAlert(this.i18n.t('alert.hintsFor') + '\n\n' + hintText, 'info');
        }
    }

    showAlert(message, type = 'info') {
        const alert = document.createElement('div');
        alert.className = 'alert alert-' + type;
        alert.style.position = 'fixed';
        alert.style.top = '20px';
        alert.style.right = '20px';
        alert.style.zIndex = '1001';
        alert.style.minWidth = '300px';
        alert.style.whiteSpace = 'pre-line';
        alert.textContent = message;

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.float = 'right';
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.fontSize = '1.2rem';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.marginLeft = '10px';
        closeBtn.onclick = () => alert.remove();

        alert.appendChild(closeBtn);
        document.body.appendChild(alert);

        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
}

// Global functions for exercise buttons (called from HTML content)
let app;

function runExercise(exerciseId) {
    app.runExercise(exerciseId);
}

function comparePrompts(exerciseId1, exerciseId2) {
    app.comparePrompts(exerciseId1, exerciseId2);
}

function compareRoles(exerciseId1, exerciseId2) {
    app.compareRoles(exerciseId1, exerciseId2);
}

function showHint(exerciseId) {
    app.showHint(exerciseId);
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app = new PromptEngineeringTutorial();
});

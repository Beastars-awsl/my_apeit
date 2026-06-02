export const lesson1 = {
    id: 'lesson-1',
    title: { en: 'Lesson 1: Basic Prompt Structure', zh: '第一课：基本提示结构' },
    content: {
        en: `
        <h1>Lesson 1: Basic Prompt Structure</h1>

        <p>A well-structured prompt is the foundation of effective AI interaction. Think of it like giving clear directions to a helpful assistant.</p>

        <h2>🏗️ Basic Prompt Components</h2>

        <p>Every good prompt should have these elements:</p>

        <div class="component-box">
            <h3>1. Task Description</h3>
            <p>Clearly state what you want the AI to do</p>
            <div class="example">
                <strong>Example:</strong> "Write a summary of the following article"
            </div>
        </div>

        <div class="component-box">
            <h3>2. Context (if needed)</h3>
            <p>Provide relevant background information</p>
            <div class="example">
                <strong>Example:</strong> "This is for a high school audience"
            </div>
        </div>

        <div class="component-box">
            <h3>3. Input Data</h3>
            <p>The content you want the AI to work with</p>
            <div class="example">
                <strong>Example:</strong> "Article: [your article text here]"
            </div>
        </div>

        <div class="component-box">
            <h3>4. Output Format</h3>
            <p>Specify how you want the response structured</p>
            <div class="example">
                <strong>Example:</strong> "Format as bullet points, max 5 points"
            </div>
        </div>

        <h2>📋 Template Structure</h2>

        <div class="code-block">
            <pre>
[TASK]: What you want done
[CONTEXT]: Relevant background (optional)
[INPUT]: Your data
[OUTPUT FORMAT]: How to structure the response
            </pre>
        </div>

        <h2>✅ Good vs. Poor Examples</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ Poor Prompt</h4>
                <p>"Summarize this"</p>
                <small>Too vague, no context, no format specified</small>
            </div>

            <div class="good-example">
                <h4>✅ Good Prompt</h4>
                <p>"Write a 3-sentence summary of the following news article for a general audience. Focus on the main event, key people involved, and the outcome."</p>
                <small>Clear task, context, and format</small>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>Key Takeaway:</strong> Structure helps Claude understand exactly what you need and how to deliver it effectively.</p>
        </div>

        <p>Ready to practice? Let's move on to the exercises where you'll apply these concepts!</p>
    `,
        zh: `
        <h1>第一课：基本提示结构</h1>

        <p>结构良好的提示词是有效 AI 交互的基础。可以把它想象成给一位得力助手提供清晰的指示。</p>

        <h2>🏗️ 基本提示词组成要素</h2>

        <p>每个好的提示词都应包含以下要素：</p>

        <div class="component-box">
            <h3>1. 任务描述</h3>
            <p>清晰地说明你希望 AI 做什么</p>
            <div class="example">
                <strong>示例：</strong>"Write a summary of the following article"（为以下文章写一个摘要）
            </div>
        </div>

        <div class="component-box">
            <h3>2. 上下文（按需提供）</h3>
            <p>提供相关的背景信息</p>
            <div class="example">
                <strong>示例：</strong>"This is for a high school audience"（面向高中读者）
            </div>
        </div>

        <div class="component-box">
            <h3>3. 输入数据</h3>
            <p>你希望 AI 处理的内容</p>
            <div class="example">
                <strong>示例：</strong>"Article: [your article text here]"（文章：[在此处粘贴文章内容]）
            </div>
        </div>

        <div class="component-box">
            <h3>4. 输出格式</h3>
            <p>指定你希望回复的结构方式</p>
            <div class="example">
                <strong>示例：</strong>"Format as bullet points, max 5 points"（以项目符号列出，最多 5 条）
            </div>
        </div>

        <h2>📋 模板结构</h2>

        <div class="code-block">
            <pre>
[TASK]: What you want done
[CONTEXT]: Relevant background (optional)
[INPUT]: Your data
[OUTPUT FORMAT]: How to structure the response
            </pre>
        </div>

        <h2>✅ 好提示 vs. 差提示对比</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ 差提示</h4>
                <p>"Summarize this"（总结一下这个）</p>
                <small>太模糊，没有上下文，没有指定格式</small>
            </div>

            <div class="good-example">
                <h4>✅ 好提示</h4>
                <p>"Write a 3-sentence summary of the following news article for a general audience. Focus on the main event, key people involved, and the outcome."（为以下新闻文章写一个面向普通读者的 3 句话摘要。聚焦主要事件、涉及的关键人物以及结果。）</p>
                <small>任务明确，有上下文，有格式要求</small>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>核心要点：</strong>结构能帮助 Claude 准确理解你的需求，并有效地提供结果。</p>
        </div>

        <p>准备好练习了吗？让我们进入练习环节，应用这些概念！</p>
    `
    }
}; 

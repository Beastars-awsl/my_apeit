export const tutorialHowTo = {
    id: 'tutorial-how-to',
    title: { en: 'Tutorial How-To', zh: '教程使用说明' },
    content: {
        en: `
        <h1>Tutorial How-To</h1>

        <div class="alert alert-info">
            <p><strong>Welcome to Anthropic's Prompt Engineering Interactive Tutorial!</strong></p>
            <p>This tutorial requires an API key for interaction. If you don't have an API key, you can sign up for one via the <a href="https://console.anthropic.com/" target="_blank">Anthropic Console</a>.</p>
        </div>

        <h2>How to get started</h2>

        <ol>
            <li><strong>Set up your API key</strong>
                <ul>
                    <li>Click the "🔑 API Key" button in the top right corner</li>
                    <li>Enter your Anthropic API key</li>
                    <li>Your key is stored locally and only used for direct API calls</li>
                </ul>
            </li>
            <li><strong>Navigate through the tutorial</strong>
                <ul>
                    <li>Use the sidebar navigation to jump between sections</li>
                    <li>Or use the "Previous" and "Next" buttons at the bottom</li>
                </ul>
            </li>
            <li><strong>Complete the exercises</strong>
                <ul>
                    <li>Each lesson has accompanying exercises</li>
                    <li>Try different prompts and see Claude's responses</li>
                    <li>Learn from the examples and improve your technique</li>
                </ul>
            </li>
        </ol>

        <h2>Usage Notes & Tips 💡</h2>

        <p>This course uses <strong>Claude 3 Haiku</strong> with temperature 0. We will talk more about temperature later in the course. For now, it's enough to understand that these settings yield faster and more deterministic results. All prompt engineering techniques in this course also apply to other Claude models.</p>

        <div class="alert alert-success">
            <p><strong>Interactive Features:</strong></p>
            <ul>
                <li>When you arrive at the correct answer, the response area will turn <span style="color: #059669;">GREEN</span></li>
                <li>Your progress is automatically saved as you complete sections</li>
                <li>You can return to any section at any time</li>
            </ul>
        </div>

        <h2>What You'll Learn</h2>

        <p>By the end of this tutorial, you'll master:</p>
        <ul>
            <li>Basic prompt structure and formatting</li>
            <li>How to be clear and direct in your instructions</li>
            <li>Role prompting techniques</li>
            <li>Separating data from instructions</li>
            <li>Output formatting strategies</li>
            <li>Step-by-step reasoning (precognition)</li>
            <li>Few-shot prompting with examples</li>
            <li>Techniques to avoid hallucinations</li>
            <li>Complex prompt construction</li>
            <li>Advanced topics like chaining and function calling</li>
        </ul>
    `,
        zh: `
        <h1>教程使用说明</h1>

        <div class="alert alert-info">
            <p><strong>欢迎来到 Anthropic 的 Prompt Engineering 交互式教程！</strong></p>
            <p>本教程需要 API 密钥来进行交互。如果你还没有 API 密钥，可以通过 <a href="https://console.anthropic.com/" target="_blank">Anthropic 控制台</a> 注册获取。</p>
        </div>

        <h2>如何开始</h2>

        <ol>
            <li><strong>设置你的 API 密钥</strong>
                <ul>
                    <li>点击右上角的 "🔑 API Key" 按钮</li>
                    <li>输入你的 Anthropic API 密钥</li>
                    <li>你的密钥仅存储在本地浏览器中，仅用于直接调用 API</li>
                </ul>
            </li>
            <li><strong>浏览教程</strong>
                <ul>
                    <li>使用侧边栏导航在不同章节之间跳转</li>
                    <li>或使用底部的 "上一页" 和 "下一页" 按钮</li>
                </ul>
            </li>
            <li><strong>完成练习</strong>
                <ul>
                    <li>每节课都有配套的练习</li>
                    <li>尝试不同的提示词，查看 Claude 的回复</li>
                    <li>从示例中学习，提升你的技巧</li>
                </ul>
            </li>
        </ol>

        <h2>使用说明与提示 💡</h2>

        <p>本课程使用 <strong>Claude 3 Haiku</strong> 模型，temperature 设置为 0。我们稍后会在课程中详细讨论 temperature。目前，你只需要了解这些设置可以产生更快、更确定的结果。课程中的所有提示工程技巧同样适用于其他 Claude 模型。</p>

        <div class="alert alert-success">
            <p><strong>交互功能：</strong></p>
            <ul>
                <li>当你得到正确答案时，回复区域会变为<span style="color: #059669;">绿色</span></li>
                <li>你的学习进度会在完成每个章节时自动保存</li>
                <li>你可以随时返回任何章节</li>
            </ul>
        </div>

        <h2>你将学到什么</h2>

        <p>完成本教程后，你将掌握：</p>
        <ul>
            <li>基本的提示词结构和格式</li>
            <li>如何清晰直接地表达指令</li>
            <li>角色提示技巧</li>
            <li>将数据与指令分离</li>
            <li>输出格式化策略</li>
            <li>逐步推理（预认知）</li>
            <li>使用示例的 Few-shot 提示</li>
            <li>避免幻觉的技巧</li>
            <li>复杂提示词构建</li>
            <li>链式调用和函数调用等进阶主题</li>
        </ul>
    `
    }
}; 

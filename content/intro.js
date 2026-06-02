export const intro = {
    id: 'intro',
    title: { en: 'Intro & Table of Contents', zh: '介绍与目录' },
    content: {
        en: `
        <h1>Intro & Table of Contents</h1>

        <p>This course will teach you how to engineer effective prompts. <strong>Prompt engineering</strong> is the process of designing inputs that help you get the most useful outputs from AI models.</p>

        <p>The tutorial is organized into lessons that build on each other. We recommend taking them in order, but feel free to jump around if you prefer.</p>

        <h2>📚 Course Contents</h2>

        <div class="course-contents">
            <ol class="lesson-list">
                <li><a href="#tutorial-how-to" class="lesson-link">🛠️ Tutorial How-To</a> - Setup instructions and getting started</li>
                <li><a href="#lesson-1" class="lesson-link">🏗️ Lesson 1: Basic Prompt Structure</a> - Learn the fundamental components of a well-structured prompt</li>
                <li><a href="#exercises-1" class="lesson-link">📝 Exercises 1</a> - Practice basic prompt structure</li>
                <li><a href="#lesson-2" class="lesson-link">🎯 Lesson 2: Being Clear and Direct</a> - Master the art of writing clear, unambiguous instructions</li>
                <li><a href="#exercises-2" class="lesson-link">📝 Exercises 2</a> - Practice clarity and directness</li>
                <li><a href="#lesson-3" class="lesson-link">🎭 Lesson 3: Assigning Roles</a> - Use role prompting to get more targeted responses</li>
                <li><a href="#exercises-3" class="lesson-link">📝 Exercises 3</a> - Practice role assignment</li>
                <li><a href="#lesson-4" class="lesson-link">📊 Lesson 4: Separating Data and Instructions</a> - Learn to cleanly separate your data from your instructions</li>
                <li><a href="#exercises-4" class="lesson-link">📝 Exercises 4</a> - Practice data separation</li>
                <li><a href="#lesson-5" class="lesson-link">📝 Lesson 5: Formatting Output</a> - Control how Claude structures and presents information</li>
                <li><a href="#exercises-5" class="lesson-link">📝 Exercises 5</a> - Practice output formatting</li>
                <li><a href="#lesson-6" class="lesson-link">🔮 Lesson 6: Precognition (Chain of Thought)</a> - Use step-by-step reasoning to improve accuracy</li>
                <li><a href="#exercises-6" class="lesson-link">📝 Exercises 6</a> - Practice precognition techniques</li>
                <li><a href="#lesson-7" class="lesson-link">💡 Lesson 7: Using Examples</a> - Leverage few-shot prompting for better results</li>
                <li><a href="#exercises-7" class="lesson-link">📝 Exercises 7</a> - Practice few-shot prompting</li>
            </ol>
        </div>

        <h2>🎯 Learning Objectives</h2>

        <p>After completing this tutorial, you will be able to:</p>
        <ul>
            <li>Write clear, effective prompts that consistently produce desired outputs</li>
            <li>Use advanced prompting techniques like role assignment and chain-of-thought reasoning</li>
            <li>Structure complex prompts with multiple components</li>
            <li>Avoid common pitfalls that lead to poor AI responses</li>
            <li>Apply prompt engineering principles across different domains and use cases</li>
        </ul>

        <div class="alert alert-info">
            <p><strong>Ready to get started?</strong> Click "Next" to begin with Lesson 1, or use the sidebar to jump to any section.</p>
        </div>
    `,
        zh: `
        <h1>介绍与目录</h1>

        <p>本课程将教你如何设计有效的提示词。<strong>提示工程（Prompt Engineering）</strong>是设计输入以帮助 AI 模型产生最有用输出的过程。</p>

        <p>教程由相互衔接的课程组成。我们建议按顺序学习，但你也可以随时跳转到感兴趣的部分。</p>

        <h2>📚 课程目录</h2>

        <div class="course-contents">
            <ol class="lesson-list">
                <li><a href="#tutorial-how-to" class="lesson-link">🛠️ 教程使用说明</a> - 环境设置与入门指南</li>
                <li><a href="#lesson-1" class="lesson-link">🏗️ 第一课：基本提示结构</a> - 学习结构良好的提示词的基本组成部分</li>
                <li><a href="#exercises-1" class="lesson-link">📝 练习一</a> - 练习基本提示结构</li>
                <li><a href="#lesson-2" class="lesson-link">🎯 第二课：清晰直接的表达</a> - 掌握编写清晰、明确指令的艺术</li>
                <li><a href="#exercises-2" class="lesson-link">📝 练习二</a> - 练习清晰度和直接性</li>
                <li><a href="#lesson-3" class="lesson-link">🎭 第三课：角色分配</a> - 使用角色提示获得更有针对性的回复</li>
                <li><a href="#exercises-3" class="lesson-link">📝 练习三</a> - 练习角色分配</li>
                <li><a href="#lesson-4" class="lesson-link">📊 第四课：分离数据与指令</a> - 学会将数据与指令清晰地分离</li>
                <li><a href="#exercises-4" class="lesson-link">📝 练习四</a> - 练习数据分离</li>
                <li><a href="#lesson-5" class="lesson-link">📝 第五课：格式化输出</a> - 控制 Claude 如何组织和呈现信息</li>
                <li><a href="#exercises-5" class="lesson-link">📝 练习五</a> - 练习输出格式化</li>
                <li><a href="#lesson-6" class="lesson-link">🔮 第六课：预认知（思维链）</a> - 使用逐步推理来提高准确性</li>
                <li><a href="#exercises-6" class="lesson-link">📝 练习六</a> - 练习预认知技巧</li>
                <li><a href="#lesson-7" class="lesson-link">💡 第七课：使用示例</a> - 利用 Few-shot 提示获得更好的结果</li>
                <li><a href="#exercises-7" class="lesson-link">📝 练习七</a> - 练习 Few-shot 提示</li>
            </ol>
        </div>

        <h2>🎯 学习目标</h2>

        <p>完成本教程后，你将能够：</p>
        <ul>
            <li>编写清晰、有效的提示词，持续获得期望的输出</li>
            <li>使用角色分配和思维链推理等高级提示技巧</li>
            <li>构建包含多个组件的复杂提示词</li>
            <li>避免导致 AI 回复质量差的常见陷阱</li>
            <li>在不同领域和场景中应用提示工程原则</li>
        </ul>

        <div class="alert alert-info">
            <p><strong>准备开始了吗？</strong> 点击 "下一页" 开始第一课，或使用侧边栏跳转到任何章节。</p>
        </div>
    `
    }
}; 

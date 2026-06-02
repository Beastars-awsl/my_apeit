export const exercises3 = {
    id: 'exercises-3',
    title: { en: 'Exercises 3: Assigning Roles (Role Prompting)', zh: '练习三：角色分配（角色提示）' },
    content: { en: `
        <h1>Exercises 3: Assigning Roles (Role Prompting)</h1>

        <p>Discover the power of role prompting through these practical exercises. See how different roles can dramatically change Claude's responses.</p>

        <div class="exercise-container">
            <h2>🎯 Exercise 3.1: Choose the Right Role</h2>

            <p><strong>Scenario:</strong> You need advice on investing $10,000 for retirement planning.</p>
            <p><strong>Your task:</strong> Create a prompt with an appropriate role assignment.</p>

            <div class="exercise-input">
                <label for="exercise-3-1">Your role-based prompt:</label>
                <textarea id="exercise-3-1" rows="6" placeholder="Assign a role and ask for investment advice..."></textarea>
                <button onclick="runExercise('3-1')" class="btn btn-primary">Test Your Prompt</button>
            </div>

            <div id="result-3-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Hint</summary>
                    <p>Consider what type of professional would be best qualified to give retirement investment advice. Think about their expertise, experience level, and approach.</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 3.2: Role Comparison</h2>

            <p>See how different roles affect the same question. Try both prompts and compare the responses:</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>Role A: Teacher</h4>
                    <div class="code-block">
                        <pre>You are an elementary school teacher explaining to 8-year-olds.

How does photosynthesis work?</pre>
                    </div>
                    <button onclick="compareRoles('teacher', 'You are an elementary school teacher explaining to 8-year-olds. How does photosynthesis work?')" class="btn btn-secondary">Try Teacher Role</button>
                </div>

                <div class="prompt-option">
                    <h4>Role B: Scientist</h4>
                    <div class="code-block">
                        <pre>You are a botany researcher with a PhD in plant biology.

How does photosynthesis work?</pre>
                    </div>
                    <button onclick="compareRoles('scientist', 'You are a botany researcher with a PhD in plant biology. How does photosynthesis work?')" class="btn btn-secondary">Try Scientist Role</button>
                </div>
            </div>

            <div id="role-comparison-results" class="comparison-results"></div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 3.3: Enhanced Role Prompting</h2>

            <p><strong>Challenge:</strong> Create an enhanced role prompt with detailed background and context.</p>
            <p><strong>Scenario:</strong> You need a marketing strategy for a new eco-friendly product line.</p>

            <div class="exercise-input">
                <label for="exercise-3-3">Your enhanced role prompt:</label>
                <textarea id="exercise-3-3" rows="8" placeholder="Create a detailed role with background, expertise, and approach..."></textarea>
                <button onclick="runExercise('3-3')" class="btn btn-primary">Test Your Enhanced Prompt</button>
            </div>

            <div id="result-3-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ Sample Enhanced Role</summary>
                    <div class="code-block">
                        <pre>You are a senior marketing strategist with 12 years of experience in sustainable consumer goods. Your expertise includes green marketing, millennial/Gen-Z consumer behavior, and brand positioning for eco-conscious products. Your approach combines data-driven insights with authentic storytelling that resonates with environmentally aware consumers.

Create a comprehensive marketing strategy for launching a new line of biodegradable household cleaning products targeting urban millennials aged 25-40. Include target audience analysis, key messaging, channel recommendations, and a 6-month launch timeline.</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 3.4: Multiple Perspective Analysis</h2>

            <p>Use role prompting to get multiple viewpoints on the same topic:</p>

            <div class="exercise-input">
                <label for="exercise-3-4">Your multi-perspective prompt:</label>
                <textarea id="exercise-3-4" rows="6" placeholder="Ask for analysis from multiple role perspectives..."></textarea>
                <button onclick="runExercise('3-4')" class="btn btn-primary">Test Multi-Perspective Prompt</button>
            </div>

            <div id="result-3-4" class="exercise-result"></div>

            <p><strong>Suggested topic:</strong> "Remote work policies in companies" - analyze from the perspectives of:</p>
            <ul>
                <li>An HR manager</li>
                <li>A software developer</li>
                <li>A company CEO</li>
            </ul>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 3.5: Creative Role Application</h2>

            <p>Get creative with role assignments! Try an unconventional but relevant role:</p>

            <div class="exercise-input">
                <label for="exercise-3-5">Your creative role prompt:</label>
                <textarea id="exercise-3-5" rows="6" placeholder="Try a creative or unexpected role assignment..."></textarea>
                <button onclick="runExercise('3-5')" class="btn btn-primary">Test Creative Role</button>
            </div>

            <div id="result-3-5" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Creative Role Ideas</summary>
                    <ul>
                        <li>"You are a time traveler from 2050 explaining current technology trends..."</li>
                        <li>"You are a detective investigating this business problem..."</li>
                        <li>"You are a friendly alien anthropologist studying human behavior..."</li>
                        <li>"You are a wise mentor from ancient times giving modern advice..."</li>
                    </ul>
                </details>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>Key Insights from Role Prompting:</strong></p>
            <ul>
                <li>Roles shape both content and communication style</li>
                <li>Specific roles with detailed backgrounds yield more targeted responses</li>
                <li>Different roles can reveal different aspects of the same topic</li>
                <li>Creative roles can provide fresh perspectives and engaging content</li>
                <li>Matching the role to your audience and goals improves relevance</li>
            </ul>
        </div>
    `, zh: `
        <h1>练习三：角色分配（角色提示）</h1>

        <p>通过这些实践练习来发现角色提示的力量。看看不同的角色如何显著改变 Claude 的回复。</p>

        <div class="exercise-container">
            <h2>🎯 练习 3.1：选择合适的角色</h2>

            <p><strong>场景：</strong>你需要关于投资10,000美元进行退休规划的建议。</p>
            <p><strong>你的任务：</strong>创建一个带有适当角色分配的提示。</p>

            <div class="exercise-input">
                <label for="exercise-3-1">你基于角色的提示：</label>
                <textarea id="exercise-3-1" rows="6" placeholder="Assign a role and ask for investment advice..."></textarea>
                <button onclick="runExercise('3-1')" class="btn btn-primary">测试你的提示</button>
            </div>

            <div id="result-3-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 提示</summary>
                    <p>想一想哪种专业人士最有资格提供退休投资建议。考虑他们的专业知识、经验水平和处理方式。</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 3.2：角色对比</h2>

            <p>看看不同角色如何影响同一个问题。尝试两个提示并比较回复：</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>角色 A：教师</h4>
                    <div class="code-block">
                        <pre>You are an elementary school teacher explaining to 8-year-olds.

How does photosynthesis work?</pre>
                    </div>
                    <button onclick="compareRoles('teacher', 'You are an elementary school teacher explaining to 8-year-olds. How does photosynthesis work?')" class="btn btn-secondary">尝试教师角色</button>
                </div>

                <div class="prompt-option">
                    <h4>角色 B：科学家</h4>
                    <div class="code-block">
                        <pre>You are a botany researcher with a PhD in plant biology.

How does photosynthesis work?</pre>
                    </div>
                    <button onclick="compareRoles('scientist', 'You are a botany researcher with a PhD in plant biology. How does photosynthesis work?')" class="btn btn-secondary">尝试科学家角色</button>
                </div>
            </div>

            <div id="role-comparison-results" class="comparison-results"></div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 3.3：增强型角色提示</h2>

            <p><strong>挑战：</strong>创建一个带有详细背景和上下文的增强型角色提示。</p>
            <p><strong>场景：</strong>你需要为一个新的环保产品线制定营销策略。</p>

            <div class="exercise-input">
                <label for="exercise-3-3">你的增强型角色提示：</label>
                <textarea id="exercise-3-3" rows="8" placeholder="Create a detailed role with background, expertise, and approach..."></textarea>
                <button onclick="runExercise('3-3')" class="btn btn-primary">测试你的增强型提示</button>
            </div>

            <div id="result-3-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ 增强型角色示例</summary>
                    <div class="code-block">
                        <pre>You are a senior marketing strategist with 12 years of experience in sustainable consumer goods. Your expertise includes green marketing, millennial/Gen-Z consumer behavior, and brand positioning for eco-conscious products. Your approach combines data-driven insights with authentic storytelling that resonates with environmentally aware consumers.

Create a comprehensive marketing strategy for launching a new line of biodegradable household cleaning products targeting urban millennials aged 25-40. Include target audience analysis, key messaging, channel recommendations, and a 6-month launch timeline.</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 3.4：多视角分析</h2>

            <p>使用角色提示来获取对同一主题的多个观点：</p>

            <div class="exercise-input">
                <label for="exercise-3-4">你的多视角提示：</label>
                <textarea id="exercise-3-4" rows="6" placeholder="Ask for analysis from multiple role perspectives..."></textarea>
                <button onclick="runExercise('3-4')" class="btn btn-primary">测试多视角提示</button>
            </div>

            <div id="result-3-4" class="exercise-result"></div>

            <p><strong>建议主题：</strong>"公司中的远程办公政策"——从以下视角进行分析：</p>
            <ul>
                <li>人力资源经理</li>
                <li>软件开发者</li>
                <li>公司CEO</li>
            </ul>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 3.5：创意角色应用</h2>

            <p>在角色分配上发挥创意！尝试一个非传统但相关的角色：</p>

            <div class="exercise-input">
                <label for="exercise-3-5">你的创意角色提示：</label>
                <textarea id="exercise-3-5" rows="6" placeholder="Try a creative or unexpected role assignment..."></textarea>
                <button onclick="runExercise('3-5')" class="btn btn-primary">测试创意角色</button>
            </div>

            <div id="result-3-5" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 创意角色灵感</summary>
                    <ul>
                        <li>"你是来自2050年的时间旅行者，正在解释当前的科技趋势……"</li>
                        <li>"你是一名侦探，正在调查这个商业问题……"</li>
                        <li>"你是一位友好的外星人人类学家，正在研究人类行为……"</li>
                        <li>"你是来自古代的智者导师，为现代问题提供建议……"</li>
                    </ul>
                </details>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>角色提示的关键洞察：</strong></p>
            <ul>
                <li>角色既影响内容也影响沟通风格</li>
                <li>具有详细背景的具体角色能产生更有针对性的回复</li>
                <li>不同的角色可以揭示同一主题的不同方面</li>
                <li>创意角色可以提供新鲜的视角和引人入胜的内容</li>
                <li>将角色与受众和目标相匹配可以提高相关性</li>
            </ul>
        </div>
    ` }
};

export const exerciseHints3 = {
    '3-1': {
        hint: "Think about financial professionals who specialize in retirement planning. Consider their qualifications, experience, and approach to helping clients.",
        solution: `You are a certified financial planner (CFP) with 15 years of experience specializing in retirement planning for middle-income professionals. Your approach focuses on diversified, long-term growth strategies with appropriate risk management.

I have $10,000 to invest for retirement and I'm 35 years old. What investment strategy would you recommend, considering my age, risk tolerance, and retirement timeline? Please provide specific allocation suggestions and explain your reasoning.`
    },
    '3-3': {
        hint: "Include specific years of experience, industry expertise, target demographics knowledge, and methodology. Make the role detailed enough to guide the response style and content.",
        solution: `You are a senior marketing strategist with 12 years of experience in sustainable consumer goods. Your expertise includes green marketing, millennial/Gen-Z consumer behavior, and brand positioning for eco-conscious products. Your approach combines data-driven insights with authentic storytelling that resonates with environmentally aware consumers.

Create a comprehensive marketing strategy for launching a new line of biodegradable household cleaning products targeting urban millennials aged 25-40. Include target audience analysis, key messaging, channel recommendations, and a 6-month launch timeline.`
    },
    '3-4': {
        hint: "Structure your prompt to clearly request analysis from each specified perspective. You can ask for separate sections or a comparative analysis.",
        solution: `Analyze remote work policies from three different perspectives:

1. As an HR manager responsible for employee engagement and company culture
2. As a software developer who values work-life balance and productivity
3. As a company CEO focused on business outcomes and operational efficiency

For each perspective, explain the main benefits, concerns, and ideal policy recommendations. Highlight where these viewpoints align or conflict.`
    },
    '3-5': {
        hint: "Choose a creative role that still brings relevant expertise or perspective to your topic. The role should be imaginative but purposeful.",
        solution: `You are a time traveler from the year 2050 who has seen how current technology trends played out over the next 30 years.

Looking back from 2050, explain which technology trends from 2024 (AI, renewable energy, space exploration, biotech) had the biggest impact on society, and what surprised you most about how they developed. Share insights that people in 2024 should know about preparing for the future.`
    }
};

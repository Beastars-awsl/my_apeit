export const lesson3 = {
    id: 'lesson-3',
    title: { en: 'Lesson 3: Assigning Roles (Role Prompting)', zh: '第三课：角色分配（角色提示）' },
    content: {
        en: `
        <h1>Lesson 3: Assigning Roles (Role Prompting)</h1>
        
        <p>Role prompting is a powerful technique where you assign Claude a specific role, persona, or expertise area. This helps Claude respond with the appropriate knowledge, tone, and perspective for your needs.</p>

        <h2>🎭 What is Role Prompting?</h2>
        
        <p>Role prompting means telling Claude to act as a specific type of expert, professional, or character. This primes Claude to:</p>
        <ul>
            <li>Use domain-specific knowledge and terminology</li>
            <li>Adopt appropriate tone and communication style</li>
            <li>Apply relevant frameworks and methodologies</li>
            <li>Consider context from that role's perspective</li>
        </ul>

        <h2>🎯 Basic Role Assignment</h2>

        <div class="component-box">
            <h3>Simple Role Format</h3>
            <div class="code-block">
                <pre>You are a [ROLE]. [TASK/QUESTION]</pre>
            </div>
            <div class="example">
                <strong>Example:</strong> "You are a marketing manager. Create a social media strategy for a new coffee shop."
            </div>
        </div>

        <h2>🔧 Types of Roles</h2>

        <div class="comparison">
            <div class="good-example">
                <h4>✅ Professional Roles</h4>
                <ul>
                    <li>You are a financial advisor...</li>
                    <li>You are a software engineer...</li>
                    <li>You are a teacher...</li>
                    <li>You are a doctor...</li>
                </ul>
            </div>
            
            <div class="good-example">
                <h4>✅ Expertise Areas</h4>
                <ul>
                    <li>You are an expert in cybersecurity...</li>
                    <li>You are a specialist in data analysis...</li>
                    <li>You are a consultant for small businesses...</li>
                    <li>You are an authority on renewable energy...</li>
                </ul>
            </div>
        </div>

        <div class="comparison">
            <div class="good-example">
                <h4>✅ Character Types</h4>
                <ul>
                    <li>You are a helpful tutor...</li>
                    <li>You are a creative writer...</li>
                    <li>You are a critical reviewer...</li>
                    <li>You are a supportive coach...</li>
                </ul>
            </div>
            
            <div class="good-example">
                <h4>✅ Perspective Roles</h4>
                <ul>
                    <li>You are a customer evaluating...</li>
                    <li>You are a beginner learning...</li>
                    <li>You are a manager reviewing...</li>
                    <li>You are an investor considering...</li>
                </ul>
            </div>
        </div>

        <h2>⚡ Enhanced Role Prompting</h2>

        <p>For even better results, provide more context about the role:</p>

        <div class="component-box">
            <h3>Detailed Role Format</h3>
            <div class="code-block">
                <pre>You are a [ROLE] with [EXPERIENCE/BACKGROUND]. 
Your expertise includes [SPECIFIC SKILLS/KNOWLEDGE].
Your approach is [STYLE/METHODOLOGY].

[TASK/QUESTION]</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Example: Enhanced Role</h3>
            <div class="code-block">
                <pre>You are a senior UX designer with 8 years of experience in e-commerce.
Your expertise includes user research, conversion optimization, and accessibility.
Your approach is data-driven and user-centered.

Review this checkout page design and provide improvement recommendations.</pre>
            </div>
        </div>

        <h2>🎯 Role Prompting Examples</h2>

        <div class="comparison-exercise">
            <div class="prompt-option">
                <h4>Without Role</h4>
                <div class="code-block">
                    <pre>How can I improve my website's performance?</pre>
                </div>
                <small>Generic, broad response</small>
            </div>
            
            <div class="prompt-option">
                <h4>With Role</h4>
                <div class="code-block">
                    <pre>You are a web performance specialist with expertise in Core Web Vitals optimization. 

How can I improve my e-commerce website's performance to reduce bounce rate and increase conversions?</pre>
                </div>
                <small>Specific, technical, actionable response</small>
            </div>
        </div>

        <h2>🎨 Creative Role Applications</h2>

        <div class="component-box">
            <h3>Multiple Perspectives</h3>
            <p>Ask Claude to consider multiple roles for comprehensive analysis:</p>
            <div class="example">
                "Analyze this business idea from three perspectives: as a potential customer, as an investor, and as a competitor."
            </div>
        </div>

        <div class="component-box">
            <h3>Role Evolution</h3>
            <p>Change roles within a conversation for different tasks:</p>
            <div class="example">
                "First, as a technical writer, explain this concept simply. Then, as a scientist, provide the technical details."
            </div>
        </div>

        <h2>⚠️ Role Prompting Best Practices</h2>

        <div class="alert alert-info">
            <h3>✅ Do:</h3>
            <ul>
                <li>Be specific about the role's expertise area</li>
                <li>Match the role to your task's requirements</li>
                <li>Provide context about the role's background when helpful</li>
                <li>Use roles consistently throughout a conversation</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>❌ Avoid:</h3>
            <ul>
                <li>Overly broad roles ("You are an expert in everything")</li>
                <li>Contradictory role assignments in the same prompt</li>
                <li>Roles that might encourage harmful or biased responses</li>
                <li>Assuming the role gives Claude capabilities it doesn't have</li>
            </ul>
        </div>

        <h2>🔍 Role Prompting Patterns</h2>

        <div class="code-block">
            <pre>
<strong>Pattern 1: Expert Consultant</strong>
"You are a [FIELD] consultant with [X] years of experience helping [TARGET CLIENTS]. 
[TASK/QUESTION]"

<strong>Pattern 2: Specific Professional</strong>
"You are a [JOB TITLE] at a [COMPANY TYPE] specializing in [SPECIALTY].
[TASK/QUESTION]"

<strong>Pattern 3: Teaching Role</strong>
"You are a [SUBJECT] tutor helping a [STUDENT LEVEL] student understand [TOPIC].
Explain [CONCEPT] in a way that's easy to understand."

<strong>Pattern 4: Evaluator Role</strong>
"You are a [TYPE] reviewer with expertise in [CRITERIA].
Evaluate this [ITEM] and provide constructive feedback."
            </pre>
        </div>

        <div class="alert alert-success">
            <p><strong>Pro Tip:</strong> The right role can transform a generic response into expert-level advice tailored to your specific needs!</p>
        </div>

        <p>Ready to practice role prompting? Let's move on to the exercises where you'll experiment with different roles and see their impact!</p>
    `,
        zh: `
        <h1>第三课：角色分配（角色提示）</h1>

        <p>角色提示是一种强大的技巧——你为 Claude 分配一个特定的角色、身份或专业领域。这能帮助 Claude 以适当的知识、语气和视角来回应你的需求。</p>

        <h2>🎭 什么是角色提示？</h2>

        <p>角色提示是指告诉 Claude 扮演特定类型的专家、专业人士或角色。这能让 Claude：</p>
        <ul>
            <li>使用领域特定的知识和术语</li>
            <li>采用恰当的语气和沟通风格</li>
            <li>应用相关的框架和方法论</li>
            <li>从该角色的视角考虑上下文</li>
        </ul>

        <h2>🎯 基本角色分配</h2>

        <div class="component-box">
            <h3>简单角色格式</h3>
            <div class="code-block">
                <pre>You are a [ROLE]. [TASK/QUESTION]</pre>
            </div>
            <div class="example">
                <strong>示例：</strong>"You are a marketing manager. Create a social media strategy for a new coffee shop."
            </div>
        </div>

        <h2>🔧 角色类型</h2>

        <div class="comparison">
            <div class="good-example">
                <h4>✅ 专业角色</h4>
                <ul>
                    <li>You are a financial advisor...</li>
                    <li>You are a software engineer...</li>
                    <li>You are a teacher...</li>
                    <li>You are a doctor...</li>
                </ul>
            </div>

            <div class="good-example">
                <h4>✅ 专业领域</h4>
                <ul>
                    <li>You are an expert in cybersecurity...</li>
                    <li>You are a specialist in data analysis...</li>
                    <li>You are a consultant for small businesses...</li>
                    <li>You are an authority on renewable energy...</li>
                </ul>
            </div>
        </div>

        <div class="comparison">
            <div class="good-example">
                <h4>✅ 角色类型</h4>
                <ul>
                    <li>You are a helpful tutor...</li>
                    <li>You are a creative writer...</li>
                    <li>You are a critical reviewer...</li>
                    <li>You are a supportive coach...</li>
                </ul>
            </div>

            <div class="good-example">
                <h4>✅ 视角角色</h4>
                <ul>
                    <li>You are a customer evaluating...</li>
                    <li>You are a beginner learning...</li>
                    <li>You are a manager reviewing...</li>
                    <li>You are an investor considering...</li>
                </ul>
            </div>
        </div>

        <h2>⚡ 增强角色提示</h2>

        <p>为了获得更好的效果，请提供更多关于角色的背景信息：</p>

        <div class="component-box">
            <h3>详细角色格式</h3>
            <div class="code-block">
                <pre>You are a [ROLE] with [EXPERIENCE/BACKGROUND].
Your expertise includes [SPECIFIC SKILLS/KNOWLEDGE].
Your approach is [STYLE/METHODOLOGY].

[TASK/QUESTION]</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>示例：增强角色</h3>
            <div class="code-block">
                <pre>You are a senior UX designer with 8 years of experience in e-commerce.
Your expertise includes user research, conversion optimization, and accessibility.
Your approach is data-driven and user-centered.

Review this checkout page design and provide improvement recommendations.</pre>
            </div>
        </div>

        <h2>🎯 角色提示示例对比</h2>

        <div class="comparison-exercise">
            <div class="prompt-option">
                <h4>不使用角色</h4>
                <div class="code-block">
                    <pre>How can I improve my website's performance?</pre>
                </div>
                <small>通用、宽泛的回答</small>
            </div>

            <div class="prompt-option">
                <h4>使用角色</h4>
                <div class="code-block">
                    <pre>You are a web performance specialist with expertise in Core Web Vitals optimization.

How can I improve my e-commerce website's performance to reduce bounce rate and increase conversions?</pre>
                </div>
                <small>具体、专业、可执行的回答</small>
            </div>
        </div>

        <h2>🎨 创意角色应用</h2>

        <div class="component-box">
            <h3>多重视角</h3>
            <p>让 Claude 从多个角色角度考虑问题，进行综合分析：</p>
            <div class="example">
                "Analyze this business idea from three perspectives: as a potential customer, as an investor, and as a competitor."
            </div>
        </div>

        <div class="component-box">
            <h3>角色切换</h3>
            <p>在同一对话中根据任务需要切换角色：</p>
            <div class="example">
                "First, as a technical writer, explain this concept simply. Then, as a scientist, provide the technical details."
            </div>
        </div>

        <h2>⚠️ 角色提示的最佳实践</h2>

        <div class="alert alert-info">
            <h3>✅ 应当：</h3>
            <ul>
                <li>明确指出角色的专业领域</li>
                <li>将角色与任务需求相匹配</li>
                <li>必要时提供角色背景信息</li>
                <li>在整个对话中保持一致的角色</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>❌ 避免：</h3>
            <ul>
                <li>过于宽泛的角色（"你是万事通专家"）</li>
                <li>在同一提示中分配相互矛盾的角色</li>
                <li>可能鼓励有害或有偏见回答的角色</li>
                <li>假设角色赋予 Claude 它本不具备的能力</li>
            </ul>
        </div>

        <h2>🔍 角色提示模式</h2>

        <div class="code-block">
            <pre>
<strong>Pattern 1: Expert Consultant</strong>
"You are a [FIELD] consultant with [X] years of experience helping [TARGET CLIENTS].
[TASK/QUESTION]"

<strong>Pattern 2: Specific Professional</strong>
"You are a [JOB TITLE] at a [COMPANY TYPE] specializing in [SPECIALTY].
[TASK/QUESTION]"

<strong>Pattern 3: Teaching Role</strong>
"You are a [SUBJECT] tutor helping a [STUDENT LEVEL] student understand [TOPIC].
Explain [CONCEPT] in a way that's easy to understand."

<strong>Pattern 4: Evaluator Role</strong>
"You are a [TYPE] reviewer with expertise in [CRITERIA].
Evaluate this [ITEM] and provide constructive feedback."
            </pre>
        </div>

        <div class="alert alert-success">
            <p><strong>进阶提示：</strong>合适的角色能将通用回答转变为针对你特定需求的专家级建议！</p>
        </div>

        <p>准备好练习角色提示了吗？让我们一起进入习题环节，尝试不同的角色并体验它们的实际效果！</p>
    `
    }
}; 

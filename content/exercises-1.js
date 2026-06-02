export const exercises1 = {
    id: 'exercises-1',
    title: { en: 'Exercises 1: Basic Prompt Structure', zh: '练习一：基本提示结构' },
    content: { en: `
        <h1>Exercises 1: Basic Prompt Structure</h1>

        <p>Now let's practice what you've learned! Try these exercises to master basic prompt structure.</p>

        <div class="exercise-container">
            <h2>🎯 Exercise 1.1: Structure a Basic Prompt</h2>

            <p><strong>Scenario:</strong> You want Claude to write a product description for a bluetooth speaker.</p>

            <p><strong>Your task:</strong> Write a well-structured prompt that includes all the key components we discussed.</p>

            <div class="exercise-input">
                <label for="exercise-1-1">Your prompt:</label>
                <textarea id="exercise-1-1" rows="6" placeholder="Write your structured prompt here..."></textarea>
                <button onclick="runExercise('1-1')" class="btn btn-primary">Test Your Prompt</button>
            </div>

            <div id="result-1-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Hint</summary>
                    <p>Remember the 4 components: Task description, Context, Input data, and Output format. For this exercise, think about what information you'd need to include about the speaker and how you want the description formatted.</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 1.2: Compare Prompt Structures</h2>

            <p>Let's see the difference structure makes. Try both prompts below and compare the results:</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>Prompt A (Unstructured)</h4>
                    <div class="code-block">
                        <pre>Write about dogs</pre>
                    </div>
                    <button onclick="comparePrompts('A', 'Write about dogs')" class="btn btn-secondary">Try Prompt A</button>
                </div>

                <div class="prompt-option">
                    <h4>Prompt B (Structured)</h4>
                    <div class="code-block">
                        <pre>Write a 200-word informative article about dog care for new pet owners. Include sections on feeding, exercise, and basic training. Use a friendly, helpful tone.</pre>
                    </div>
                    <button onclick="comparePrompts('B', 'Write a 200-word informative article about dog care for new pet owners. Include sections on feeding, exercise, and basic training. Use a friendly, helpful tone.')" class="btn btn-secondary">Try Prompt B</button>
                </div>
            </div>

            <div id="comparison-results" class="comparison-results"></div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 1.3: Fix the Prompt</h2>

            <p>Here's a poorly structured prompt. Can you improve it?</p>

            <div class="poor-prompt">
                <h4>❌ Poor Prompt:</h4>
                <p>"Make it better and more professional"</p>
            </div>

            <p><strong>Context:</strong> The user wants to improve this email: "hey can u send me the report thx"</p>

            <div class="exercise-input">
                <label for="exercise-1-3">Your improved prompt:</label>
                <textarea id="exercise-1-3" rows="6" placeholder="Rewrite the prompt with proper structure..."></textarea>
                <button onclick="runExercise('1-3')" class="btn btn-primary">Test Your Improved Prompt</button>
            </div>

            <div id="result-1-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ Sample Solution</summary>
                    <div class="code-block">
                        <pre>Please rewrite the following casual email to make it more professional and polite, suitable for workplace communication:

Email to rewrite: "hey can u send me the report thx"

Requirements:
- Use proper greeting and closing
- Be specific about which report
- Include a polite request
- Maintain professional tone</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>Great work!</strong> You're getting the hang of prompt structure. Clear structure leads to better, more predictable results from Claude.</p>
        </div>
    `, zh: `
        <h1>练习一：基本提示结构</h1>

        <p>现在让我们练习一下所学的内容！通过这些练习来掌握基本的提示结构。</p>

        <div class="exercise-container">
            <h2>🎯 练习 1.1：构建基本提示</h2>

            <p><strong>场景：</strong>你想让 Claude 为一款蓝牙音箱撰写产品描述。</p>

            <p><strong>你的任务：</strong>撰写一个结构良好的提示，包含我们讨论过的所有关键组成部分。</p>

            <div class="exercise-input">
                <label for="exercise-1-1">你的提示：</label>
                <textarea id="exercise-1-1" rows="6" placeholder="Write your structured prompt here..."></textarea>
                <button onclick="runExercise('1-1')" class="btn btn-primary">测试你的提示</button>
            </div>

            <div id="result-1-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 提示</summary>
                    <p>记住四个组成部分：任务描述、上下文、输入数据和输出格式。对于这个练习，想想你需要包含关于音箱的哪些信息，以及你希望描述以什么格式呈现。</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 1.2：比较提示结构</h2>

            <p>让我们看看结构带来的差异。尝试下面的两个提示，并比较结果：</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>提示 A（无结构）</h4>
                    <div class="code-block">
                        <pre>Write about dogs</pre>
                    </div>
                    <button onclick="comparePrompts('A', 'Write about dogs')" class="btn btn-secondary">尝试提示 A</button>
                </div>

                <div class="prompt-option">
                    <h4>提示 B（结构化）</h4>
                    <div class="code-block">
                        <pre>Write a 200-word informative article about dog care for new pet owners. Include sections on feeding, exercise, and basic training. Use a friendly, helpful tone.</pre>
                    </div>
                    <button onclick="comparePrompts('B', 'Write a 200-word informative article about dog care for new pet owners. Include sections on feeding, exercise, and basic training. Use a friendly, helpful tone.')" class="btn btn-secondary">尝试提示 B</button>
                </div>
            </div>

            <div id="comparison-results" class="comparison-results"></div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 1.3：修正提示</h2>

            <p>这是一个结构糟糕的提示。你能改进它吗？</p>

            <div class="poor-prompt">
                <h4>❌ 糟糕的提示：</h4>
                <p>"Make it better and more professional"</p>
            </div>

            <p><strong>上下文：</strong>用户想要改进这封邮件："hey can u send me the report thx"</p>

            <div class="exercise-input">
                <label for="exercise-1-3">你改进后的提示：</label>
                <textarea id="exercise-1-3" rows="6" placeholder="Rewrite the prompt with proper structure..."></textarea>
                <button onclick="runExercise('1-3')" class="btn btn-primary">测试你改进后的提示</button>
            </div>

            <div id="result-1-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ 示例解答</summary>
                    <div class="code-block">
                        <pre>Please rewrite the following casual email to make it more professional and polite, suitable for workplace communication:

Email to rewrite: "hey can u send me the report thx"

Requirements:
- Use proper greeting and closing
- Be specific about which report
- Include a polite request
- Maintain professional tone</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>干得好！</strong>你已经掌握了提示结构的要领。清晰的结构能让 Claude 产生更好、更可预测的结果。</p>
        </div>
    ` }
};

export const exerciseHints = {
    '1-1': {
        hint: "Try including: 1) Clear task (write product description), 2) Context (for what audience/purpose), 3) Product details, 4) Desired format/length",
        solution: `Write a compelling product description for an online store listing:

Product: Bluetooth Wireless Speaker
- 20W output power
- 12-hour battery life
- Waterproof (IPX7 rating)
- Available in black, blue, red
- Price: $79.99

Format: 2-3 paragraphs, highlight key benefits, include call-to-action, casual but persuasive tone for general consumers.`
    },
    '1-3': {
        hint: "The original prompt is too vague. What specific task needs to be done? What's the input? What should the output look like?",
        solution: `Please rewrite the following casual email to make it more professional and polite, suitable for workplace communication:

Email to rewrite: "hey can u send me the report thx"

Requirements:
- Use proper greeting and closing
- Be specific about which report
- Include a polite request
- Maintain professional tone`
    }
};

export const exercises5 = {
    id: 'exercises-5',
    title: { en: 'Exercises 5: Formatting Output & Speaking for Claude', zh: '练习五：格式化输出与替Claude表达' },
    content: { en: `
        <h1>Exercises 5: Formatting Output & Speaking for Claude</h1>

        <p>Master the art of controlling Claude's output format and using "speaking for Claude" techniques to get exactly the structure you need.</p>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.1: Specific Format Control</h2>

            <p><strong>Challenge:</strong> Get Claude to format a response in exactly the structure you specify.</p>

            <p><strong>Task:</strong> Create a prompt that will produce a product comparison in a specific table format.</p>

            <div class="exercise-input">
                <label for="exercise-5-1">Your format-controlled prompt:</label>
                <textarea id="exercise-5-1" rows="8" placeholder="Specify exact formatting requirements for a product comparison..."></textarea>
                <button onclick="runExercise('5-1')" class="btn btn-primary">Test Format Control</button>
            </div>

            <div id="result-5-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Hint</summary>
                    <p>Be very specific about: number of columns, headers, number of rows, what goes in each cell. Consider providing an example structure.</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.2: Speaking for Claude</h2>

            <p><strong>Technique Practice:</strong> Use "speaking for Claude" to guide the response format and tone.</p>

            <p><strong>Scenario:</strong> You want Claude to explain a complex topic (cryptocurrency) in a specific way.</p>

            <div class="exercise-input">
                <label for="exercise-5-2">Your "speaking for Claude" prompt:</label>
                <textarea id="exercise-5-2" rows="8" placeholder="Provide the beginning of Claude's response to guide format and tone..."></textarea>
                <button onclick="runExercise('5-2')" class="btn btn-primary">Test Speaking Technique</button>
            </div>

            <div id="result-5-2" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ Sample Speaking for Claude</summary>
                    <div class="code-block">
                        <pre>Explain cryptocurrency to a complete beginner. Start your response with:

"Think of cryptocurrency as digital money that works like this:

First, imagine..."</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.3: Template-Based Formatting</h2>

            <p><strong>Advanced Practice:</strong> Create a detailed template that Claude must follow exactly.</p>

            <p><strong>Task:</strong> Design a prompt for analyzing a business problem using a specific template structure.</p>

            <div class="exercise-input">
                <label for="exercise-5-3">Your template-based prompt:</label>
                <textarea id="exercise-5-3" rows="10" placeholder="Create a detailed template with placeholders..."></textarea>
                <button onclick="runExercise('5-3')" class="btn btn-primary">Test Template Format</button>
            </div>

            <div id="result-5-3" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Template Structure Ideas</summary>
                    <ul>
                        <li>Use **bold headers** for sections</li>
                        <li>Include [placeholder] indicators</li>
                        <li>Specify exact number of points or sentences</li>
                        <li>Add formatting like bullet points or numbering</li>
                    </ul>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.4: JSON Output Control</h2>

            <p><strong>Technical Challenge:</strong> Get Claude to output information in valid JSON format.</p>

            <p><strong>Scenario:</strong> Extract key information from a job posting and format it as JSON.</p>

            <div class="exercise-input">
                <label for="exercise-5-4">Your JSON formatting prompt:</label>
                <textarea id="exercise-5-4" rows="8" placeholder="Specify exact JSON structure and field requirements..."></textarea>
                <button onclick="runExercise('5-4')" class="btn btn-primary">Test JSON Output</button>
            </div>

            <div id="result-5-4" class="exercise-result"></div>

            <p><strong>Sample job posting:</strong> "Senior Software Engineer position at TechCorp. 5+ years experience required. Remote work available. Salary: $120,000-$150,000. Skills needed: Python, React, AWS. Apply by March 15th."</p>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.5: Multi-Format Response</h2>

            <p><strong>Complex Challenge:</strong> Request the same information in multiple formats within one response.</p>

            <div class="exercise-input">
                <label for="exercise-5-5">Your multi-format prompt:</label>
                <textarea id="exercise-5-5" rows="10" placeholder="Request information in multiple formats (summary, detailed list, etc.)..."></textarea>
                <button onclick="runExercise('5-5')" class="btn btn-primary">Test Multi-Format</button>
            </div>

            <div id="result-5-5" class="exercise-result"></div>

            <p><strong>Topic suggestion:</strong> Benefits of renewable energy (provide as: 1-sentence summary, detailed bullet points, and comparison table)</p>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 5.6: Format Comparison</h2>

            <p>See how different format specifications affect the same content:</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>Format A: Casual List</h4>
                    <div class="code-block">
                        <pre>List the main benefits of exercise in a casual, conversational way.</pre>
                    </div>
                    <button onclick="comparePrompts('A-5', 'List the main benefits of exercise in a casual, conversational way.')" class="btn btn-secondary">Try Casual Format</button>
                </div>

                <div class="prompt-option">
                    <h4>Format B: Formal Report</h4>
                    <div class="code-block">
                        <pre>Provide an analysis of exercise benefits using this format:

**EXECUTIVE SUMMARY**
[2 sentences]

**KEY BENEFITS**
1. [Benefit with 2-sentence explanation]
2. [Benefit with 2-sentence explanation]
3. [Benefit with 2-sentence explanation]

**RECOMMENDATION**
[1 sentence recommendation]</pre>
                    </div>
                    <button onclick="comparePrompts('B-5', 'Provide an analysis of exercise benefits using this format:\n\n**EXECUTIVE SUMMARY**\n[2 sentences]\n\n**KEY BENEFITS**\n1. [Benefit with 2-sentence explanation]\n2. [Benefit with 2-sentence explanation]\n3. [Benefit with 2-sentence explanation]\n\n**RECOMMENDATION**\n[1 sentence recommendation]')" class="btn btn-secondary">Try Formal Format</button>
                </div>
            </div>

            <div id="comparison-results-5" class="comparison-results"></div>
        </div>

        <div class="alert alert-success">
            <p><strong>Output Formatting Mastery:</strong></p>
            <ul>
                <li>Specific format instructions lead to consistent, professional results</li>
                <li>"Speaking for Claude" is powerful for establishing tone and structure</li>
                <li>Templates with placeholders ensure exact formatting</li>
                <li>JSON and structured data formats require precise specification</li>
                <li>Different formats serve different purposes and audiences</li>
                <li>Testing format specifications helps refine your prompting skills</li>
            </ul>
        </div>
    `, zh: `
        <h1>练习五：格式化输出与替 Claude 表达</h1>

        <p>掌握控制 Claude 输出格式的技巧，以及使用"替 Claude 表达"技术来精确获得你需要的结构。</p>

        <div class="exercise-container">
            <h2>🎯 练习 5.1：精确的格式控制</h2>

            <p><strong>挑战：</strong>让 Claude 按照你指定的精确结构来格式化回复。</p>

            <p><strong>任务：</strong>创建一个提示，以特定的表格格式生成产品对比。</p>

            <div class="exercise-input">
                <label for="exercise-5-1">你控制格式的提示：</label>
                <textarea id="exercise-5-1" rows="8" placeholder="Specify exact formatting requirements for a product comparison..."></textarea>
                <button onclick="runExercise('5-1')" class="btn btn-primary">测试格式控制</button>
            </div>

            <div id="result-5-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 提示</summary>
                    <p>要非常具体地说明：列数、表头、行数、每个单元格的内容。考虑提供一个示例结构。</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 5.2：替 Claude 表达</h2>

            <p><strong>技巧练习：</strong>使用"替 Claude 表达"来引导回复的格式和语气。</p>

            <p><strong>场景：</strong>你想让 Claude 以特定的方式解释一个复杂话题（加密货币）。</p>

            <div class="exercise-input">
                <label for="exercise-5-2">你的"替 Claude 表达"提示：</label>
                <textarea id="exercise-5-2" rows="8" placeholder="Provide the beginning of Claude's response to guide format and tone..."></textarea>
                <button onclick="runExercise('5-2')" class="btn btn-primary">测试替身表达技巧</button>
            </div>

            <div id="result-5-2" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ 替 Claude 表达示例</summary>
                    <div class="code-block">
                        <pre>Explain cryptocurrency to a complete beginner. Start your response with:

"Think of cryptocurrency as digital money that works like this:

First, imagine..."</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 5.3：基于模板的格式化</h2>

            <p><strong>进阶练习：</strong>创建一个 Claude 必须严格遵循的详细模板。</p>

            <p><strong>任务：</strong>设计一个提示，使用特定的模板结构来分析商业问题。</p>

            <div class="exercise-input">
                <label for="exercise-5-3">你基于模板的提示：</label>
                <textarea id="exercise-5-3" rows="10" placeholder="Create a detailed template with placeholders..."></textarea>
                <button onclick="runExercise('5-3')" class="btn btn-primary">测试模板格式</button>
            </div>

            <div id="result-5-3" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 模板结构思路</summary>
                    <ul>
                        <li>使用**粗体标题**来标识各部分</li>
                        <li>包含[占位符]指示符</li>
                        <li>指定精确的要点或句子数量</li>
                        <li>添加项目符号或编号等格式</li>
                    </ul>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 5.4：JSON 输出控制</h2>

            <p><strong>技术挑战：</strong>让 Claude 以有效的 JSON 格式输出信息。</p>

            <p><strong>场景：</strong>从招聘信息中提取关键信息并格式化为 JSON。</p>

            <div class="exercise-input">
                <label for="exercise-5-4">你的 JSON 格式化提示：</label>
                <textarea id="exercise-5-4" rows="8" placeholder="Specify exact JSON structure and field requirements..."></textarea>
                <button onclick="runExercise('5-4')" class="btn btn-primary">测试 JSON 输出</button>
            </div>

            <div id="result-5-4" class="exercise-result"></div>

            <p><strong>示例招聘信息：</strong>"Senior Software Engineer position at TechCorp. 5+ years experience required. Remote work available. Salary: $120,000-$150,000. Skills needed: Python, React, AWS. Apply by March 15th."</p>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 5.5：多格式回复</h2>

            <p><strong>复杂挑战：</strong>在同一个回复中以多种格式请求相同的信息。</p>

            <div class="exercise-input">
                <label for="exercise-5-5">你的多格式提示：</label>
                <textarea id="exercise-5-5" rows="10" placeholder="Request information in multiple formats (summary, detailed list, etc.)..."></textarea>
                <button onclick="runExercise('5-5')" class="btn btn-primary">测试多格式输出</button>
            </div>

            <div id="result-5-5" class="exercise-result"></div>

            <p><strong>主题建议：</strong>可再生能源的好处（以一句话摘要、详细要点列表和对比表格的形式提供）</p>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 5.6：格式对比</h2>

            <p>看看不同的格式要求如何影响相同的内容：</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>格式 A：随意列表</h4>
                    <div class="code-block">
                        <pre>List the main benefits of exercise in a casual, conversational way.</pre>
                    </div>
                    <button onclick="comparePrompts('A-5', 'List the main benefits of exercise in a casual, conversational way.')" class="btn btn-secondary">尝试随意格式</button>
                </div>

                <div class="prompt-option">
                    <h4>格式 B：正式报告</h4>
                    <div class="code-block">
                        <pre>Provide an analysis of exercise benefits using this format:

**EXECUTIVE SUMMARY**
[2 sentences]

**KEY BENEFITS**
1. [Benefit with 2-sentence explanation]
2. [Benefit with 2-sentence explanation]
3. [Benefit with 2-sentence explanation]

**RECOMMENDATION**
[1 sentence recommendation]</pre>
                    </div>
                    <button onclick="comparePrompts('B-5', 'Provide an analysis of exercise benefits using this format:\n\n**EXECUTIVE SUMMARY**\n[2 sentences]\n\n**KEY BENEFITS**\n1. [Benefit with 2-sentence explanation]\n2. [Benefit with 2-sentence explanation]\n3. [Benefit with 2-sentence explanation]\n\n**RECOMMENDATION**\n[1 sentence recommendation]')" class="btn btn-secondary">尝试正式格式</button>
                </div>
            </div>

            <div id="comparison-results-5" class="comparison-results"></div>
        </div>

        <div class="alert alert-success">
            <p><strong>输出格式掌握要点：</strong></p>
            <ul>
                <li>具体的格式指令能产生一致、专业的结果</li>
                <li>"替 Claude 表达"对于建立语气和结构非常有效</li>
                <li>带有占位符的模板可以确保精确的格式</li>
                <li>JSON 和结构化数据格式需要精确的规范</li>
                <li>不同的格式适用于不同的目的和受众</li>
                <li>测试格式规范有助于完善你的提示技巧</li>
            </ul>
        </div>
    ` }
};

export const exerciseHints5 = {
    '5-1': {
        hint: "Specify the exact table structure: number of columns, column headers, number of products to compare, and what specific information goes in each cell.",
        solution: `Create a product comparison table with exactly 4 columns: Feature, Product A, Product B, and Winner. Compare smartphones with these 5 features: Price, Battery Life, Camera Quality, Storage, and Overall Rating. Format as a clean table with clear headers.

Products to compare: iPhone 15 vs Samsung Galaxy S24`
    },
    '5-2': {
        hint: "Provide the opening words or structure that Claude should use. This guides both the tone and the format of the explanation.",
        solution: `Explain cryptocurrency to a complete beginner. Start your response with:

"Think of cryptocurrency as digital money that works like this:

First, imagine regular money but instead of physical bills and coins, everything exists only on computers..."`
    },
    '5-3': {
        hint: "Create a detailed business analysis template with specific sections, formatting requirements, and placeholder indicators for where Claude should fill in information.",
        solution: `Analyze the following business problem using exactly this template:

**PROBLEM ANALYSIS REPORT**

**Problem Statement:**
[State the core issue in 1-2 sentences]

**Impact Assessment:**
• Financial Impact: [specific impact]
• Operational Impact: [specific impact]
• Strategic Impact: [specific impact]

**Root Causes:**
1. [Primary cause with explanation]
2. [Secondary cause with explanation]
3. [Contributing factor]

**Recommended Solution:**
[Detailed solution in 2-3 sentences]

**Implementation Timeline:**
• Phase 1: [timeframe and actions]
• Phase 2: [timeframe and actions]
• Phase 3: [timeframe and actions]

**Success Metrics:**
[How to measure if the solution works]`
    },
    '5-4': {
        hint: "Specify the exact JSON structure with field names, data types, and any validation requirements. Provide the schema Claude should follow.",
        solution: `Extract information from the job posting and format as valid JSON with exactly these fields:

{
  "title": "",
  "company": "",
  "experience_required": "",
  "salary_range": "",
  "work_arrangement": "",
  "required_skills": [],
  "application_deadline": "",
  "location": ""
}

Job posting: "Senior Software Engineer position at TechCorp. 5+ years experience required. Remote work available. Salary: $120,000-$150,000. Skills needed: Python, React, AWS. Apply by March 15th."`
    },
    '5-5': {
        hint: "Structure your request to clearly separate each format requirement. Use numbered sections or clear headers to distinguish between the different output formats.",
        solution: `Explain the benefits of renewable energy in three different formats:

1. **One-Sentence Summary:** [Capture the essence in exactly one sentence]

2. **Detailed Benefits List:**
   • [Benefit 1 with 2-sentence explanation]
   • [Benefit 2 with 2-sentence explanation]
   • [Benefit 3 with 2-sentence explanation]

3. **Comparison Table:**
   | Energy Source | Cost | Environmental Impact | Reliability |
   |---------------|------|---------------------|-------------|
   | Solar         | [rating] | [impact] | [reliability] |`
    }
};

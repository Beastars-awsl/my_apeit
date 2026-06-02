export const exercises2 = {
    id: 'exercises-2',
    title: { en: 'Exercises 2: Being Clear and Direct', zh: '练习二：清晰直接的表达' },
    content: { en: `
        <h1>Exercises 2: Being Clear and Direct</h1>

        <p>Practice making your prompts clearer and more direct with these hands-on exercises.</p>

        <div class="exercise-container">
            <h2>🎯 Exercise 2.1: Clarify the Vague Prompt</h2>

            <p><strong>Challenge:</strong> The following prompt is too vague. Make it clear and specific.</p>

            <div class="poor-prompt">
                <h4>❌ Vague Prompt:</h4>
                <p>"Help me with my presentation"</p>
            </div>

            <p><strong>Context:</strong> You're preparing a 10-minute presentation about renewable energy for a high school science class.</p>

            <div class="exercise-input">
                <label for="exercise-2-1">Your clear and specific prompt:</label>
                <textarea id="exercise-2-1" rows="6" placeholder="Rewrite the prompt with specific, clear instructions..."></textarea>
                <button onclick="runExercise('2-1')" class="btn btn-primary">Test Your Prompt</button>
            </div>

            <div id="result-2-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Hint</summary>
                    <p>Think about: What specific help do you need? What's the presentation about? Who's the audience? What format do you want? How long should it be?</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 2.2: Remove Ambiguity</h2>

            <p>Identify and fix the ambiguous elements in this prompt:</p>

            <div class="poor-prompt">
                <h4>❌ Ambiguous Prompt:</h4>
                <p>"Analyze this data and tell me what it means and if there are any problems with it"</p>
            </div>

            <p><strong>Context:</strong> You have a CSV file with customer satisfaction survey results from 500 respondents.</p>

            <div class="exercise-input">
                <label for="exercise-2-2">Your clear, unambiguous prompt:</label>
                <textarea id="exercise-2-2" rows="6" placeholder="Remove all ambiguity and be specific..."></textarea>
                <button onclick="runExercise('2-2')" class="btn btn-primary">Test Your Prompt</button>
            </div>

            <div id="result-2-2" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 Hint</summary>
                    <p>What does "analyze" mean specifically? What kind of "problems"? What does "what it means" refer to? Be specific about the type of analysis and output format you want.</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 2.3: Specify Output Format</h2>

            <p>Transform this request to include clear output formatting instructions:</p>

            <div class="poor-prompt">
                <h4>❌ Unclear Format:</h4>
                <p>"Explain the benefits of exercise"</p>
            </div>

            <div class="exercise-input">
                <label for="exercise-2-3">Your prompt with clear format specifications:</label>
                <textarea id="exercise-2-3" rows="6" placeholder="Add specific formatting and structure requirements..."></textarea>
                <button onclick="runExercise('2-3')" class="btn btn-primary">Test Your Prompt</button>
            </div>

            <div id="result-2-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ Sample Solution</summary>
                    <div class="code-block">
                        <pre>Explain the benefits of regular exercise in exactly 250 words, structured as follows:

1. Introduction paragraph (50 words)
2. Three main benefit categories with headers:
   - Physical Health Benefits (70 words)
   - Mental Health Benefits (70 words)
   - Social Benefits (60 words)

Target audience: Adults aged 30-50 who are new to exercise
Tone: Encouraging and informative
Include specific examples for each benefit category.</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 Exercise 2.4: Clarity Comparison</h2>

            <p>Compare these two prompts and see the difference clarity makes:</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>Prompt A (Unclear)</h4>
                    <div class="code-block">
                        <pre>Write something about climate change that's good</pre>
                    </div>
                    <button onclick="comparePrompts('A-2', 'Write something about climate change that is good')" class="btn btn-secondary">Try Unclear Prompt</button>
                </div>

                <div class="prompt-option">
                    <h4>Prompt B (Clear)</h4>
                    <div class="code-block">
                        <pre>Write a 400-word informative article about practical solutions to climate change for homeowners. Include 5 specific actions people can take, with estimated cost and environmental impact for each. Use an optimistic, solution-focused tone suitable for a general audience.</pre>
                    </div>
                    <button onclick="comparePrompts('B-2', 'Write a 400-word informative article about practical solutions to climate change for homeowners. Include 5 specific actions people can take, with estimated cost and environmental impact for each. Use an optimistic, solution-focused tone suitable for a general audience.')" class="btn btn-secondary">Try Clear Prompt</button>
                </div>
            </div>

            <div id="comparison-results-2" class="comparison-results"></div>
        </div>

        <div class="alert alert-success">
            <p><strong>Key Takeaways:</strong></p>
            <ul>
                <li>Specific instructions lead to more useful and predictable outputs</li>
                <li>Defining scope, audience, and format prevents ambiguity</li>
                <li>Clear prompts save time by reducing the need for follow-up clarifications</li>
                <li>Active voice and concrete examples improve prompt effectiveness</li>
            </ul>
        </div>
    `, zh: `
        <h1>练习二：清晰直接的表达</h1>

        <p>通过这些实践练习，学习如何让你的提示更加清晰、更加直接。</p>

        <div class="exercise-container">
            <h2>🎯 练习 2.1：澄清模糊的提示</h2>

            <p><strong>挑战：</strong>以下提示过于模糊。让它变得清晰且具体。</p>

            <div class="poor-prompt">
                <h4>❌ 模糊的提示：</h4>
                <p>"Help me with my presentation"</p>
            </div>

            <p><strong>上下文：</strong>你正在为一堂高中科学课准备一个关于可再生能源的10分钟演讲。</p>

            <div class="exercise-input">
                <label for="exercise-2-1">你清晰具体的提示：</label>
                <textarea id="exercise-2-1" rows="6" placeholder="Rewrite the prompt with specific, clear instructions..."></textarea>
                <button onclick="runExercise('2-1')" class="btn btn-primary">测试你的提示</button>
            </div>

            <div id="result-2-1" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 提示</summary>
                    <p>想一想：你需要什么样的具体帮助？演讲主题是什么？听众是谁？你希望得到什么格式？长度应该是多少？</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 2.2：消除歧义</h2>

            <p>找出并修正这个提示中的歧义元素：</p>

            <div class="poor-prompt">
                <h4>❌ 有歧义的提示：</h4>
                <p>"Analyze this data and tell me what it means and if there are any problems with it"</p>
            </div>

            <p><strong>上下文：</strong>你有一份来自500位受访者的客户满意度调查结果CSV文件。</p>

            <div class="exercise-input">
                <label for="exercise-2-2">你清晰无歧义的提示：</label>
                <textarea id="exercise-2-2" rows="6" placeholder="Remove all ambiguity and be specific..."></textarea>
                <button onclick="runExercise('2-2')" class="btn btn-primary">测试你的提示</button>
            </div>

            <div id="result-2-2" class="exercise-result"></div>

            <div class="hint-box">
                <details>
                    <summary>💡 提示</summary>
                    <p>"分析"具体是什么意思？什么样的"问题"？"它意味着什么"指的是什么？要具体说明你想要的分析类型和输出格式。</p>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 2.3：指定输出格式</h2>

            <p>改写这个请求，使其包含清晰的输出格式说明：</p>

            <div class="poor-prompt">
                <h4>❌ 格式不清晰：</h4>
                <p>"Explain the benefits of exercise"</p>
            </div>

            <div class="exercise-input">
                <label for="exercise-2-3">你带有清晰格式要求的提示：</label>
                <textarea id="exercise-2-3" rows="6" placeholder="Add specific formatting and structure requirements..."></textarea>
                <button onclick="runExercise('2-3')" class="btn btn-primary">测试你的提示</button>
            </div>

            <div id="result-2-3" class="exercise-result"></div>

            <div class="solution-box">
                <details>
                    <summary>✅ 示例解答</summary>
                    <div class="code-block">
                        <pre>Explain the benefits of regular exercise in exactly 250 words, structured as follows:

1. Introduction paragraph (50 words)
2. Three main benefit categories with headers:
   - Physical Health Benefits (70 words)
   - Mental Health Benefits (70 words)
   - Social Benefits (60 words)

Target audience: Adults aged 30-50 who are new to exercise
Tone: Encouraging and informative
Include specific examples for each benefit category.</pre>
                    </div>
                </details>
            </div>
        </div>

        <div class="exercise-container">
            <h2>🎯 练习 2.4：清晰度对比</h2>

            <p>比较这两个提示，看看清晰度带来的差异：</p>

            <div class="comparison-exercise">
                <div class="prompt-option">
                    <h4>提示 A（不清晰）</h4>
                    <div class="code-block">
                        <pre>Write something about climate change that's good</pre>
                    </div>
                    <button onclick="comparePrompts('A-2', 'Write something about climate change that is good')" class="btn btn-secondary">尝试不清晰的提示</button>
                </div>

                <div class="prompt-option">
                    <h4>提示 B（清晰）</h4>
                    <div class="code-block">
                        <pre>Write a 400-word informative article about practical solutions to climate change for homeowners. Include 5 specific actions people can take, with estimated cost and environmental impact for each. Use an optimistic, solution-focused tone suitable for a general audience.</pre>
                    </div>
                    <button onclick="comparePrompts('B-2', 'Write a 400-word informative article about practical solutions to climate change for homeowners. Include 5 specific actions people can take, with estimated cost and environmental impact for each. Use an optimistic, solution-focused tone suitable for a general audience.')" class="btn btn-secondary">尝试清晰的提示</button>
                </div>
            </div>

            <div id="comparison-results-2" class="comparison-results"></div>
        </div>

        <div class="alert alert-success">
            <p><strong>关键要点：</strong></p>
            <ul>
                <li>具体的指令能产生更有用、更可预测的输出</li>
                <li>明确范围、受众和格式可以防止歧义</li>
                <li>清晰的提示能节省时间，减少后续澄清的需要</li>
                <li>主动语态和具体的例子能提高提示的效果</li>
            </ul>
        </div>
    ` }
};

export const exerciseHints2 = {
    '2-1': {
        hint: "Consider what specific help you need: outline creation, content suggestions, slide structure, speaker notes, or visual recommendations?",
        solution: `Create a detailed outline for a 10-minute presentation about renewable energy for high school students (ages 15-17).

Requirements:
- Include 5 main topics with 2-3 subtopics each
- Suggest engaging opening hook and strong conclusion
- Recommend 3-4 visual elements or demonstrations
- Provide timing estimates for each section
- Use language appropriate for teenagers
- Focus on practical applications and future career opportunities

Format: Structured outline with bullet points and timing notes.`
    },
    '2-2': {
        hint: "Be specific about what type of analysis (descriptive statistics, trends, correlations), what problems to look for (data quality, outliers, bias), and what format you want the results in.",
        solution: `Analyze this customer satisfaction survey data (500 respondents) and provide:

1. Descriptive statistics: mean, median, mode for all rating questions
2. Key trends: highest and lowest satisfaction areas
3. Data quality assessment: missing responses, outliers, potential bias
4. Three main insights with supporting evidence
5. Two actionable recommendations based on findings

Format: Executive summary (150 words) followed by detailed analysis with charts/tables suggestions.
Highlight any data integrity issues that could affect reliability.`
    },
    '2-3': {
        hint: "Specify word count, structure (paragraphs, bullet points, headers), target audience, tone, and what specific aspects of exercise benefits to cover.",
        solution: `Explain the benefits of regular exercise in exactly 250 words, structured as follows:

1. Introduction paragraph (50 words)
2. Three main benefit categories with headers:
   - Physical Health Benefits (70 words)
   - Mental Health Benefits (70 words)
   - Social Benefits (60 words)

Target audience: Adults aged 30-50 who are new to exercise
Tone: Encouraging and informative
Include specific examples for each benefit category.`
    }
};

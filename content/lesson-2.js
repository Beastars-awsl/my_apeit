export const lesson2 = {
    id: 'lesson-2',
    title: { en: 'Lesson 2: Being Clear and Direct', zh: '第二课：清晰直接的表达' },
    content: {
        en: `
        <h1>Lesson 2: Being Clear and Direct</h1>
        
        <p>One of the most important principles in prompt engineering is clarity. Claude performs best when instructions are specific, unambiguous, and direct.</p>

        <h2>🎯 The Power of Specificity</h2>
        
        <p>Vague instructions lead to unpredictable results. Being specific helps Claude understand exactly what you want.</p>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ Vague</h4>
                <p>"Make this better"</p>
                <small>What does "better" mean? Better how?</small>
            </div>
            
            <div class="good-example">
                <h4>✅ Specific</h4>
                <p>"Improve the readability of this text by shortening sentences, using simpler vocabulary, and adding paragraph breaks for better flow."</p>
                <small>Clear, actionable instructions</small>
            </div>
        </div>

        <h2>📝 Key Principles for Clarity</h2>

        <div class="component-box">
            <h3>1. Use Active Voice</h3>
            <p>Active voice makes instructions clearer and more direct.</p>
            <div class="example">
                <strong>Instead of:</strong> "The report should be written"<br>
                <strong>Try:</strong> "Write a report"
            </div>
        </div>

        <div class="component-box">
            <h3>2. Be Specific About Scope</h3>
            <p>Define boundaries and limitations clearly.</p>
            <div class="example">
                <strong>Instead of:</strong> "Explain machine learning"<br>
                <strong>Try:</strong> "Explain machine learning in 3 paragraphs, focusing on supervised vs unsupervised learning for beginners"
            </div>
        </div>

        <div class="component-box">
            <h3>3. Use Concrete Examples</h3>
            <p>When possible, provide specific examples of what you want.</p>
            <div class="example">
                <strong>Instead of:</strong> "Write in a professional tone"<br>
                <strong>Try:</strong> "Write in a professional tone similar to a business proposal, avoiding casual language and slang"
            </div>
        </div>

        <div class="component-box">
            <h3>4. Specify Output Format</h3>
            <p>Tell Claude exactly how to structure the response.</p>
            <div class="example">
                <strong>Instead of:</strong> "List the benefits"<br>
                <strong>Try:</strong> "List 5 benefits in bullet points, with each point being 1-2 sentences"
            </div>
        </div>

        <h2>🔍 Common Clarity Issues</h2>

        <div class="alert alert-warning">
            <h3>Ambiguous Pronouns</h3>
            <p><strong>Problem:</strong> "Analyze it and explain how it works"</p>
            <p><strong>Solution:</strong> "Analyze the customer feedback data and explain how the sentiment analysis algorithm works"</p>
        </div>

        <div class="alert alert-warning">
            <h3>Undefined Terms</h3>
            <p><strong>Problem:</strong> "Make it more engaging"</p>
            <p><strong>Solution:</strong> "Make the presentation more engaging by adding interactive elements, visual aids, and audience participation opportunities"</p>
        </div>

        <div class="alert alert-warning">
            <h3>Multiple Requests in One</h3>
            <p><strong>Problem:</strong> "Summarize this and translate it and check for errors"</p>
            <p><strong>Solution:</strong> Break into separate, clear requests or prioritize the most important task</p>
        </div>

        <h2>✨ Clarity Checklist</h2>

        <p>Before sending your prompt, ask yourself:</p>
        <ul>
            <li>✅ Is my request specific and actionable?</li>
            <li>✅ Have I defined any ambiguous terms?</li>
            <li>✅ Is the desired output format clear?</li>
            <li>✅ Are there any pronouns that could be confusing?</li>
            <li>✅ Have I set appropriate scope and boundaries?</li>
        </ul>

        <div class="alert alert-success">
            <p><strong>Pro Tip:</strong> If you can't explain what you want to a colleague in one clear sentence, your prompt probably needs more clarity!</p>
        </div>

        <h2>🎯 Practice Examples</h2>

        <div class="code-block">
            <pre>
<strong>Good Clear Prompt:</strong>

Write a 300-word product description for a wireless bluetooth speaker targeting young professionals aged 25-35. 

Key features to highlight:
- 20-hour battery life
- Waterproof design
- Premium sound quality
- Portable size

Tone: Energetic and modern
Format: 2-3 paragraphs with bullet points for key features
Include a compelling call-to-action at the end.
            </pre>
        </div>

        <p>Ready to practice? Let's move on to the exercises where you'll refine your clarity skills!</p>
    `,
        zh: `
        <h1>第二课：清晰直接的表达</h1>

        <p>提示工程中最重要的原则之一是清晰度。当指令明确、无歧义且直接时，Claude 的表现最佳。</p>

        <h2>🎯 具体性的力量</h2>

        <p>模糊的指令会导致不可预测的结果。具体明确的指令能帮助 Claude 准确理解你的需求。</p>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ 模糊</h4>
                <p>"帮我改进一下这个"</p>
                <small>"改进"是什么意思？哪方面需要改进？</small>
            </div>

            <div class="good-example">
                <h4>✅ 具体</h4>
                <p>"通过缩短句子、使用更简单的词汇、添加段落分隔来提升文本的可读性。"</p>
                <small>清晰、可执行的指令</small>
            </div>
        </div>

        <h2>📝 清晰表达的关键原则</h2>

        <div class="component-box">
            <h3>1. 使用主动语态</h3>
            <p>主动语态让指令更加清晰直接。</p>
            <div class="example">
                <strong>避免：</strong>"报告应当被撰写"<br>
                <strong>建议：</strong>"撰写一份报告"
            </div>
        </div>

        <div class="component-box">
            <h3>2. 明确限定范围</h3>
            <p>清晰地定义边界和限制条件。</p>
            <div class="example">
                <strong>避免：</strong>"解释机器学习"<br>
                <strong>建议：</strong>"用三个段落解释机器学习，面向初学者，重点介绍监督学习与无监督学习的区别"
            </div>
        </div>

        <div class="component-box">
            <h3>3. 使用具体示例</h3>
            <p>尽可能提供你想要的具体例子。</p>
            <div class="example">
                <strong>避免：</strong>"用专业的语气写"<br>
                <strong>建议：</strong>"用类似商业提案的专业语气撰写，避免使用随意的语言和俚语"
            </div>
        </div>

        <div class="component-box">
            <h3>4. 指定输出格式</h3>
            <p>明确告诉 Claude 如何组织输出内容的结构。</p>
            <div class="example">
                <strong>避免：</strong>"列出好处"<br>
                <strong>建议：</strong>"用项目符号列出5条好处，每条1-2句话"
            </div>
        </div>

        <h2>🔍 常见的清晰度问题</h2>

        <div class="alert alert-warning">
            <h3>代词指代不明</h3>
            <p><strong>问题：</strong>"分析它并解释它是如何工作的"</p>
            <p><strong>解决方案：</strong>"分析客户反馈数据，并解释情感分析算法是如何工作的"</p>
        </div>

        <div class="alert alert-warning">
            <h3>术语未定义</h3>
            <p><strong>问题：</strong>"让它更具吸引力"</p>
            <p><strong>解决方案：</strong>"通过添加互动元素、视觉辅助和观众参与环节，让演示更具吸引力"</p>
        </div>

        <div class="alert alert-warning">
            <h3>一次请求多个任务</h3>
            <p><strong>问题：</strong>"总结这段内容、翻译它并检查错误"</p>
            <p><strong>解决方案：</strong>拆分为多个独立的清晰请求，或优先处理最重要的任务</p>
        </div>

        <h2>✨ 清晰度检查清单</h2>

        <p>在发送提示之前，问自己：</p>
        <ul>
            <li>✅ 我的请求是具体且可执行的吗？</li>
            <li>✅ 我定义了所有模糊的术语吗？</li>
            <li>✅ 期望的输出格式清晰吗？</li>
            <li>✅ 有没有可能引起混淆的代词？</li>
            <li>✅ 我设定了合适的范围和边界吗？</li>
        </ul>

        <div class="alert alert-success">
            <p><strong>进阶提示：</strong>如果你不能用一句清晰的话向同事解释你想要什么，那你的提示很可能需要更清晰！</p>
        </div>

        <h2>🎯 实践示例</h2>

        <div class="code-block">
            <pre>
<strong>Good Clear Prompt:</strong>

Write a 300-word product description for a wireless bluetooth speaker targeting young professionals aged 25-35.

Key features to highlight:
- 20-hour battery life
- Waterproof design
- Premium sound quality
- Portable size

Tone: Energetic and modern
Format: 2-3 paragraphs with bullet points for key features
Include a compelling call-to-action at the end.
            </pre>
        </div>

        <p>准备好练习了吗？让我们一起进入习题环节，打磨你的清晰表达技巧！</p>
    `
    }
}; 

export const lesson4 = {
    id: 'lesson-4',
    title: { en: 'Lesson 4: Separating Data and Instructions', zh: '第四课：分离数据与指令' },
    content: {
        en: `
        <h1>Lesson 4: Separating Data and Instructions</h1>
        
        <p>One of the most powerful techniques in prompt engineering is clearly separating your instructions from the data you want Claude to work with. This prevents confusion and leads to more accurate results.</p>

        <h2>🔍 Why Separate Data and Instructions?</h2>
        
        <p>When instructions and data are mixed together, Claude might:</p>
        <ul>
            <li>Mistake data for instructions (or vice versa)</li>
            <li>Apply instructions to the wrong parts of your content</li>
            <li>Miss important data elements</li>
            <li>Produce inconsistent results</li>
        </ul>

        <h2>📝 Basic Separation Techniques</h2>

        <div class="component-box">
            <h3>Method 1: Clear Labeling</h3>
            <div class="code-block">
                <pre>Instructions: [Your task description]

Data: [The content to work with]</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Method 2: XML-style Tags</h3>
            <div class="code-block">
                <pre>&lt;instructions&gt;
[Your task description]
&lt;/instructions&gt;

&lt;data&gt;
[The content to work with]
&lt;/data&gt;</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Method 3: Triple Quotes</h3>
            <div class="code-block">
                <pre>Please analyze the following text for sentiment:

\"\"\"
[The text to analyze]
\"\"\"</pre>
            </div>
        </div>

        <h2>🎯 Practical Examples</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ Mixed Instructions and Data</h4>
                <div class="code-block">
                    <pre>Summarize this article about renewable energy. Solar panels are becoming more efficient each year. Wind turbines now generate 15% of US electricity. Please focus on key statistics. Hydroelectric power provides 6% of global energy. Make it 100 words.</pre>
                </div>
                <small>Confusing - where do instructions end and data begin?</small>
            </div>
            
            <div class="good-example">
                <h4>✅ Clear Separation</h4>
                <div class="code-block">
                    <pre>Instructions: Summarize the following article about renewable energy in exactly 100 words, focusing on key statistics.

Data:
Solar panels are becoming more efficient each year. Wind turbines now generate 15% of US electricity. Hydroelectric power provides 6% of global energy.</pre>
                </div>
                <small>Clear structure - easy to follow</small>
            </div>
        </div>

        <h2>🔧 Advanced Separation Patterns</h2>

        <div class="component-box">
            <h3>Multiple Data Sources</h3>
            <div class="code-block">
                <pre>Task: Compare these two product reviews and identify key differences.

Review A:
\"\"\"
[First review content]
\"\"\"

Review B:
\"\"\"
[Second review content]
\"\"\"</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Complex Data with Context</h3>
            <div class="code-block">
                <pre>Instructions: Analyze the customer feedback below and categorize issues by priority.

Context: This is feedback from our mobile app beta test with 500 users.

Customer Feedback:
&lt;feedback&gt;
[Feedback data here]
&lt;/feedback&gt;</pre>
            </div>
        </div>

        <h2>📊 When to Use Each Method</h2>

        <div class="component-box">
            <h3>Simple Labels (Instructions/Data)</h3>
            <p><strong>Best for:</strong> Short, straightforward tasks</p>
            <div class="example">
                Simple text analysis, basic formatting, quick summaries
            </div>
        </div>

        <div class="component-box">
            <h3>XML-style Tags</h3>
            <p><strong>Best for:</strong> Complex tasks with multiple data sources</p>
            <div class="example">
                Document comparison, multi-step analysis, structured data processing
            </div>
        </div>

        <div class="component-box">
            <h3>Triple Quotes</h3>
            <p><strong>Best for:</strong> Single data source that might contain formatting</p>
            <div class="example">
                Code analysis, email processing, text with special characters
            </div>
        </div>

        <h2>⚡ Pro Tips for Data Separation</h2>

        <div class="alert alert-info">
            <h3>✅ Best Practices:</h3>
            <ul>
                <li>Always put instructions first, data second</li>
                <li>Use consistent labeling throughout your conversation</li>
                <li>Be explicit about what each section contains</li>
                <li>Use clear visual separators (line breaks, tags, etc.)</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>❌ Common Mistakes:</h3>
            <ul>
                <li>Embedding instructions within data sections</li>
                <li>Using ambiguous separators like single dashes</li>
                <li>Forgetting to label sections clearly</li>
                <li>Mixing multiple data types without clear boundaries</li>
            </ul>
        </div>

        <h2>🎨 Creative Applications</h2>

        <div class="component-box">
            <h3>Role + Data Separation</h3>
            <div class="code-block">
                <pre>You are a professional editor reviewing a draft article.

Instructions: Check for grammar, clarity, and flow. Suggest 3 specific improvements.

Article Draft:
&lt;draft&gt;
[Article content here]
&lt;/draft&gt;</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Multi-step Processing</h3>
            <div class="code-block">
                <pre>Task: 
1. First, identify the main themes in the text
2. Then, rate each theme's importance (1-5)
3. Finally, suggest which theme to focus on

Text to analyze:
\"\"\"
[Content here]
\"\"\"</pre>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>Remember:</strong> Clear separation leads to clear results. When Claude knows exactly what to do with what data, you get much more reliable and useful responses!</p>
        </div>

        <p>Ready to practice separating data and instructions? Let's move on to the exercises!</p>
    `,
        zh: `
        <h1>第四课：分离数据与指令</h1>

        <p>提示工程中最强大的技巧之一，就是清晰地将你的指令与要交给 Claude 处理的数据分开。这能避免混淆，从而获得更准确的结果。</p>

        <h2>🔍 为什么要分离数据与指令？</h2>

        <p>当指令和数据混合在一起时，Claude 可能会：</p>
        <ul>
            <li>把数据误认为是指令（反之亦然）</li>
            <li>将指令应用到内容的错误部分</li>
            <li>遗漏重要的数据元素</li>
            <li>产生不一致的结果</li>
        </ul>

        <h2>📝 基本分离技巧</h2>

        <div class="component-box">
            <h3>方法一：清晰标签</h3>
            <div class="code-block">
                <pre>Instructions: [你的任务描述]

Data: [要处理的内容]</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>方法二：XML 风格标签</h3>
            <div class="code-block">
                <pre>&lt;instructions&gt;
[你的任务描述]
&lt;/instructions&gt;

&lt;data&gt;
[要处理的内容]
&lt;/data&gt;</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>方法三：三引号</h3>
            <div class="code-block">
                <pre>Please analyze the following text for sentiment:

\"\"\"
[The text to analyze]
\"\"\"</pre>
            </div>
        </div>

        <h2>🎯 实践示例</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ 指令与数据混在一起</h4>
                <div class="code-block">
                    <pre>Summarize this article about renewable energy. Solar panels are becoming more efficient each year. Wind turbines now generate 15% of US electricity. Please focus on key statistics. Hydroelectric power provides 6% of global energy. Make it 100 words.</pre>
                </div>
                <small>令人困惑——指令在哪里结束，数据从哪里开始？</small>
            </div>

            <div class="good-example">
                <h4>✅ 清晰分离</h4>
                <div class="code-block">
                    <pre>Instructions: Summarize the following article about renewable energy in exactly 100 words, focusing on key statistics.

Data:
Solar panels are becoming more efficient each year. Wind turbines now generate 15% of US electricity. Hydroelectric power provides 6% of global energy.</pre>
                </div>
                <small>结构清晰——一目了然</small>
            </div>
        </div>

        <h2>🔧 高级分离模式</h2>

        <div class="component-box">
            <h3>多个数据源</h3>
            <div class="code-block">
                <pre>Task: Compare these two product reviews and identify key differences.

Review A:
\"\"\"
[First review content]
\"\"\"

Review B:
\"\"\"
[Second review content]
\"\"\"</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>带上下文的复杂数据</h3>
            <div class="code-block">
                <pre>Instructions: Analyze the customer feedback below and categorize issues by priority.

Context: This is feedback from our mobile app beta test with 500 users.

Customer Feedback:
&lt;feedback&gt;
[Feedback data here]
&lt;/feedback&gt;</pre>
            </div>
        </div>

        <h2>📊 何时使用每种方法</h2>

        <div class="component-box">
            <h3>简单标签（Instructions/Data）</h3>
            <p><strong>最适合：</strong>简短、直接的任务</p>
            <div class="example">
                简单文本分析、基础格式化、快速摘要
            </div>
        </div>

        <div class="component-box">
            <h3>XML 风格标签</h3>
            <p><strong>最适合：</strong>具有多个数据源的复杂任务</p>
            <div class="example">
                文档对比、多步分析、结构化数据处理
            </div>
        </div>

        <div class="component-box">
            <h3>三引号</h3>
            <p><strong>最适合：</strong>可能包含格式的单一数据源</p>
            <div class="example">
                代码分析、邮件处理、包含特殊字符的文本
            </div>
        </div>

        <h2>⚡ 数据分离的进阶技巧</h2>

        <div class="alert alert-info">
            <h3>✅ 最佳实践：</h3>
            <ul>
                <li>始终将指令放在前面，数据放在后面</li>
                <li>在整个对话中使用一致的标签方式</li>
                <li>明确说明每个部分包含什么内容</li>
                <li>使用清晰的可视分隔符（空行、标签等）</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>❌ 常见错误：</h3>
            <ul>
                <li>在数据部分中嵌入指令</li>
                <li>使用模糊的分隔符，如单个短横线</li>
                <li>忘记清晰地标记各部分</li>
                <li>混合多种数据类型而不设明确边界</li>
            </ul>
        </div>

        <h2>🎨 创意应用</h2>

        <div class="component-box">
            <h3>角色 + 数据分离</h3>
            <div class="code-block">
                <pre>You are a professional editor reviewing a draft article.

Instructions: Check for grammar, clarity, and flow. Suggest 3 specific improvements.

Article Draft:
&lt;draft&gt;
[Article content here]
&lt;/draft&gt;</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>多步骤处理</h3>
            <div class="code-block">
                <pre>Task:
1. First, identify the main themes in the text
2. Then, rate each theme's importance (1-5)
3. Finally, suggest which theme to focus on

Text to analyze:
\"\"\"
[Content here]
\"\"\"</pre>
            </div>
        </div>

        <div class="alert alert-success">
            <p><strong>记住：</strong>清晰的分离带来清晰的结果。当 Claude 清楚地知道用什么数据做什么事时，你会获得更可靠、更有用的回应！</p>
        </div>

        <p>准备好练习分离数据与指令了吗？让我们一起进入习题环节吧！</p>
    `
    }
}; 

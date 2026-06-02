export const lesson7 = {
    id: 'lesson-7',
    title: { en: 'Lesson 7: Using Examples (Few-Shot Prompting)', zh: '第七课：使用示例（Few-Shot提示）' },
    content: {
        en: `
        <h1>Lesson 7: Using Examples (Few-Shot Prompting)</h1>

        <p>Few-shot prompting is one of the most powerful techniques in prompt engineering. By providing examples of the desired input-output pattern, you can guide Claude to understand exactly what you want, even for complex or nuanced tasks.</p>

        <h2>🎯 What is Few-Shot Prompting?</h2>

        <p>Few-shot prompting means providing a few examples of the task you want Claude to perform, showing both the input and the expected output. This helps Claude understand:</p>
        <ul>
            <li>The exact format you want</li>
            <li>The style and tone to use</li>
            <li>The level of detail expected</li>
            <li>How to handle edge cases</li>
        </ul>

        <div class="alert alert-info">
            <p><strong>Why examples work:</strong> Humans learn by example, and so do AI models. Examples provide concrete patterns that are often clearer than abstract instructions.</p>
        </div>

        <h2>🔧 Basic Few-Shot Structure</h2>

        <div class="component-box">
            <h3>Standard Pattern</h3>
            <div class="code-block">
                <pre>Here are some examples of [task]:

Example 1:
Input: [example input 1]
Output: [example output 1]

Example 2:
Input: [example input 2]
Output: [example output 2]

Now please do the same for:
Input: [your actual input]
Output:</pre>
            </div>
        </div>

        <h2>🎨 Types of Few-Shot Examples</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ No Examples (Zero-Shot)</h4>
                <div class="code-block">
                    <pre>Write a professional email response to a customer complaint.</pre>
                </div>
                <small>Vague - could produce many different styles</small>
            </div>

            <div class="good-example">
                <h4>✅ Few-Shot with Examples</h4>
                <div class="code-block">
                    <pre>Write professional email responses to customer complaints. Here are examples:

Example 1:
Complaint: "My order arrived late and damaged."
Response: "Dear [Name], I sincerely apologize for the delay and damage to your order. We're processing a full refund and expediting a replacement at no charge. I've also added a 20% discount to your account for the inconvenience. Thank you for your patience."

Example 2:
Complaint: "The product doesn't work as advertised."
Response: "Dear [Name], Thank you for bringing this to our attention. I understand your frustration when a product doesn't meet expectations. We'd like to offer you a full refund or exchange, plus complimentary return shipping. Our team will also review the product description to ensure accuracy."

Now write a response to:
Complaint: "Your customer service team was rude to me on the phone."</pre>
                </div>
                <small>Clear pattern for tone, structure, and content</small>
            </div>
        </div>

        <h2>🎯 Few-Shot Applications</h2>

        <div class="component-box">
            <h3>Data Extraction</h3>
            <div class="code-block">
                <pre>Extract key information from job postings in this format:

Example 1:
Job Posting: "Senior Developer needed at TechCorp. 5+ years experience. Remote OK. $120K-$150K. Apply by March 15."
Extracted Info: {
  "title": "Senior Developer",
  "company": "TechCorp",
  "experience": "5+ years",
  "location": "Remote",
  "salary": "$120K-$150K",
  "deadline": "March 15"
}

Example 2:
Job Posting: "Marketing Manager position at StartupXYZ in San Francisco. MBA preferred. Competitive salary."
Extracted Info: {
  "title": "Marketing Manager",
  "company": "StartupXYZ",
  "experience": "MBA preferred",
  "location": "San Francisco",
  "salary": "Competitive",
  "deadline": "Not specified"
}</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Text Classification</h3>
            <div class="code-block">
                <pre>Classify customer feedback sentiment:

Example 1:
Feedback: "Love the new features! App works perfectly now."
Sentiment: Positive
Confidence: High

Example 2:
Feedback: "It's okay, but could be better. Some bugs still exist."
Sentiment: Neutral
Confidence: Medium

Example 3:
Feedback: "Terrible update. App crashes constantly now."
Sentiment: Negative
Confidence: High</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Creative Writing Style</h3>
            <div class="code-block">
                <pre>Write product descriptions in an engaging, benefit-focused style:

Example 1:
Product: Wireless Headphones
Description: "Transform your daily commute into a concert hall. These wireless headphones deliver crystal-clear audio that makes every song feel like a live performance. With 30-hour battery life, you'll never miss a beat of your favorite playlist."

Example 2:
Product: Standing Desk
Description: "Say goodbye to afternoon energy crashes. This adjustable standing desk helps you stay alert and productive all day long. Switch between sitting and standing in seconds, and feel the difference in your focus and posture."</pre>
            </div>
        </div>

        <h2>🔍 Advanced Few-Shot Techniques</h2>

        <div class="component-box">
            <h3>Chain-of-Thought Examples</h3>
            <div class="code-block">
                <pre>Solve math word problems by showing your reasoning:

Example 1:
Problem: "A store offers 20% off, then an additional 10% off the discounted price. What's the final price of a $100 item?"
Solution:
Step 1: Apply first discount: $100 × 0.8 = $80
Step 2: Apply second discount: $80 × 0.9 = $72
Answer: $72

Example 2:
Problem: "If 3 workers can paint a fence in 4 hours, how long would it take 6 workers?"
Solution:
Step 1: Calculate total work: 3 workers × 4 hours = 12 worker-hours
Step 2: Divide by new workforce: 12 worker-hours ÷ 6 workers = 2 hours
Answer: 2 hours</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>Multi-Step Process Examples</h3>
            <div class="code-block">
                <pre>Analyze business problems using this framework:

Example 1:
Situation: "Restaurant losing customers"
Analysis:
1. Problem: Customer retention declining
2. Possible causes: Food quality, service speed, pricing, competition
3. Data needed: Customer feedback, competitor analysis, operational metrics
4. Recommendation: Survey customers, mystery shop competitors, review kitchen processes
5. Success metric: Customer retention rate improvement

Example 2:
Situation: "E-commerce site has high cart abandonment"
Analysis:
1. Problem: Users not completing purchases
2. Possible causes: Shipping costs, checkout complexity, payment options, trust issues
3. Data needed: Checkout analytics, user session recordings, customer surveys
4. Recommendation: Simplify checkout, offer multiple payment methods, display security badges
5. Success metric: Conversion rate increase</pre>
            </div>
        </div>

        <h2>💡 Example Quality Guidelines</h2>

        <div class="alert alert-success">
            <h3>Good Examples Are:</h3>
            <ul>
                <li><strong>Diverse:</strong> Show different scenarios and edge cases</li>
                <li><strong>Clear:</strong> Unambiguous input-output relationships</li>
                <li><strong>Consistent:</strong> Follow the same format and style</li>
                <li><strong>Representative:</strong> Cover the range of expected inputs</li>
                <li><strong>Complete:</strong> Show the full desired output format</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>Avoid These Example Mistakes:</h3>
            <ul>
                <li>❌ Too few examples (usually need 2-5)</li>
                <li>❌ Examples that are too similar to each other</li>
                <li>❌ Inconsistent formatting between examples</li>
                <li>❌ Examples that don't match your actual use case</li>
                <li>❌ Overly complex examples that confuse the pattern</li>
            </ul>
        </div>

        <h2>🎯 Choosing the Right Number of Examples</h2>

        <div class="component-box">
            <h3>One-Shot (1 example)</h3>
            <div class="example">
                <strong>Use when:</strong> Simple, straightforward tasks with clear patterns
                <br><strong>Example:</strong> Basic format conversion, simple classification
            </div>
        </div>

        <div class="component-box">
            <h3>Few-Shot (2-5 examples)</h3>
            <div class="example">
                <strong>Use when:</strong> Most complex tasks requiring nuance and style
                <br><strong>Example:</strong> Creative writing, analysis, complex formatting
            </div>
        </div>

        <div class="component-box">
            <h3>Many-Shot (5+ examples)</h3>
            <div class="example">
                <strong>Use when:</strong> Highly specific tasks or when dealing with many edge cases
                <br><strong>Example:</strong> Specialized data extraction, complex classification with many categories
            </div>
        </div>

        <h2>🔄 Combining Few-Shot with Other Techniques</h2>

        <div class="code-block">
            <pre>
<strong>Few-Shot + Role Prompting:</strong>
"As a professional copywriter, write product descriptions following these examples..."

<strong>Few-Shot + Step-by-Step:</strong>
"Analyze these problems step by step, following the pattern shown in these examples..."

<strong>Few-Shot + Output Formatting:</strong>
"Extract data in JSON format, as shown in these examples..."
            </pre>
        </div>

        <p>Examples are incredibly powerful for getting consistent, high-quality outputs. Let's practice creating effective few-shot prompts!</p>
    `,
        zh: `
        <h1>第七课：使用示例（Few-Shot提示）</h1>

        <p>Few-shot提示是提示工程中最强大的技巧之一。通过提供期望的输入-输出模式示例，你可以引导Claude准确理解你的需求，即使是复杂或细微的任务。</p>

        <h2>🎯 什么是Few-Shot提示？</h2>

        <p>Few-shot提示是指提供少量你想要Claude执行的任务示例，同时展示输入和期望输出。这有助于Claude理解：</p>
        <ul>
            <li>你想要的确切格式</li>
            <li>应使用的风格和语气</li>
            <li>期望的详细程度</li>
            <li>如何处理边缘情况</li>
        </ul>

        <div class="alert alert-info">
            <p><strong>为什么示例有效：</strong>人类通过示例学习，AI模型也是如此。示例提供了具体的模式，通常比抽象指令更清晰。</p>
        </div>

        <h2>🔧 基础Few-Shot结构</h2>

        <div class="component-box">
            <h3>标准模式</h3>
            <div class="code-block">
                <pre>Here are some examples of [task]:

Example 1:
Input: [example input 1]
Output: [example output 1]

Example 2:
Input: [example input 2]
Output: [example output 2]

Now please do the same for:
Input: [your actual input]
Output:</pre>
            </div>
        </div>

        <h2>🎨 Few-Shot示例的类型</h2>

        <div class="comparison">
            <div class="poor-example">
                <h4>❌ 无示例（Zero-Shot）</h4>
                <div class="code-block">
                    <pre>Write a professional email response to a customer complaint.</pre>
                </div>
                <small>模糊——可能产生多种不同风格</small>
            </div>

            <div class="good-example">
                <h4>✅ 带示例的Few-Shot</h4>
                <div class="code-block">
                    <pre>Write professional email responses to customer complaints. Here are examples:

Example 1:
Complaint: "My order arrived late and damaged."
Response: "Dear [Name], I sincerely apologize for the delay and damage to your order. We're processing a full refund and expediting a replacement at no charge. I've also added a 20% discount to your account for the inconvenience. Thank you for your patience."

Example 2:
Complaint: "The product doesn't work as advertised."
Response: "Dear [Name], Thank you for bringing this to our attention. I understand your frustration when a product doesn't meet expectations. We'd like to offer you a full refund or exchange, plus complimentary return shipping. Our team will also review the product description to ensure accuracy."

Now write a response to:
Complaint: "Your customer service team was rude to me on the phone."</pre>
                </div>
                <small>语气、结构和内容的模式清晰明确</small>
            </div>
        </div>

        <h2>🎯 Few-Shot应用场景</h2>

        <div class="component-box">
            <h3>数据提取</h3>
            <div class="code-block">
                <pre>Extract key information from job postings in this format:

Example 1:
Job Posting: "Senior Developer needed at TechCorp. 5+ years experience. Remote OK. $120K-$150K. Apply by March 15."
Extracted Info: {
  "title": "Senior Developer",
  "company": "TechCorp",
  "experience": "5+ years",
  "location": "Remote",
  "salary": "$120K-$150K",
  "deadline": "March 15"
}

Example 2:
Job Posting: "Marketing Manager position at StartupXYZ in San Francisco. MBA preferred. Competitive salary."
Extracted Info: {
  "title": "Marketing Manager",
  "company": "StartupXYZ",
  "experience": "MBA preferred",
  "location": "San Francisco",
  "salary": "Competitive",
  "deadline": "Not specified"
}</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>文本分类</h3>
            <div class="code-block">
                <pre>Classify customer feedback sentiment:

Example 1:
Feedback: "Love the new features! App works perfectly now."
Sentiment: Positive
Confidence: High

Example 2:
Feedback: "It's okay, but could be better. Some bugs still exist."
Sentiment: Neutral
Confidence: Medium

Example 3:
Feedback: "Terrible update. App crashes constantly now."
Sentiment: Negative
Confidence: High</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>创意写作风格</h3>
            <div class="code-block">
                <pre>Write product descriptions in an engaging, benefit-focused style:

Example 1:
Product: Wireless Headphones
Description: "Transform your daily commute into a concert hall. These wireless headphones deliver crystal-clear audio that makes every song feel like a live performance. With 30-hour battery life, you'll never miss a beat of your favorite playlist."

Example 2:
Product: Standing Desk
Description: "Say goodbye to afternoon energy crashes. This adjustable standing desk helps you stay alert and productive all day long. Switch between sitting and standing in seconds, and feel the difference in your focus and posture."</pre>
            </div>
        </div>

        <h2>🔍 高级Few-Shot技巧</h2>

        <div class="component-box">
            <h3>思维链示例</h3>
            <div class="code-block">
                <pre>Solve math word problems by showing your reasoning:

Example 1:
Problem: "A store offers 20% off, then an additional 10% off the discounted price. What's the final price of a $100 item?"
Solution:
Step 1: Apply first discount: $100 × 0.8 = $80
Step 2: Apply second discount: $80 × 0.9 = $72
Answer: $72

Example 2:
Problem: "If 3 workers can paint a fence in 4 hours, how long would it take 6 workers?"
Solution:
Step 1: Calculate total work: 3 workers × 4 hours = 12 worker-hours
Step 2: Divide by new workforce: 12 worker-hours ÷ 6 workers = 2 hours
Answer: 2 hours</pre>
            </div>
        </div>

        <div class="component-box">
            <h3>多步骤流程示例</h3>
            <div class="code-block">
                <pre>Analyze business problems using this framework:

Example 1:
Situation: "Restaurant losing customers"
Analysis:
1. Problem: Customer retention declining
2. Possible causes: Food quality, service speed, pricing, competition
3. Data needed: Customer feedback, competitor analysis, operational metrics
4. Recommendation: Survey customers, mystery shop competitors, review kitchen processes
5. Success metric: Customer retention rate improvement

Example 2:
Situation: "E-commerce site has high cart abandonment"
Analysis:
1. Problem: Users not completing purchases
2. Possible causes: Shipping costs, checkout complexity, payment options, trust issues
3. Data needed: Checkout analytics, user session recordings, customer surveys
4. Recommendation: Simplify checkout, offer multiple payment methods, display security badges
5. Success metric: Conversion rate increase</pre>
            </div>
        </div>

        <h2>💡 示例质量指南</h2>

        <div class="alert alert-success">
            <h3>好示例的特征：</h3>
            <ul>
                <li><strong>多样化：</strong>展示不同场景和边缘情况</li>
                <li><strong>清晰：</strong>输入-输出关系明确无歧义</li>
                <li><strong>一致：</strong>遵循相同的格式和风格</li>
                <li><strong>有代表性：</strong>覆盖预期输入的范围</li>
                <li><strong>完整：</strong>展示完整的期望输出格式</li>
            </ul>
        </div>

        <div class="alert alert-warning">
            <h3>避免以下示例错误：</h3>
            <ul>
                <li>❌ 示例太少（通常需要2-5个）</li>
                <li>❌ 示例彼此过于相似</li>
                <li>❌ 示例之间格式不一致</li>
                <li>❌ 示例与你的实际用例不匹配</li>
                <li>❌ 示例过于复杂，扰乱模式理解</li>
            </ul>
        </div>

        <h2>🎯 选择合适数量的示例</h2>

        <div class="component-box">
            <h3>单示例（1个示例）</h3>
            <div class="example">
                <strong>适用场景：</strong>模式清晰的简单直接任务
                <br><strong>示例：</strong>基本格式转换、简单分类
            </div>
        </div>

        <div class="component-box">
            <h3>少示例（2-5个示例）</h3>
            <div class="example">
                <strong>适用场景：</strong>大多数需要细微差别和风格的复杂任务
                <br><strong>示例：</strong>创意写作、分析、复杂格式化
            </div>
        </div>

        <div class="component-box">
            <h3>多示例（5个以上示例）</h3>
            <div class="example">
                <strong>适用场景：</strong>高度特定的任务或需要处理许多边缘情况
                <br><strong>示例：</strong>专业数据提取、多类别的复杂分类
            </div>
        </div>

        <h2>🔄 将Few-Shot与其他技巧结合</h2>

        <div class="code-block">
            <pre>
<strong>Few-Shot + 角色提示：</strong>
"As a professional copywriter, write product descriptions following these examples..."

<strong>Few-Shot + 逐步思考：</strong>
"Analyze these problems step by step, following the pattern shown in these examples..."

<strong>Few-Shot + 输出格式化：</strong>
"Extract data in JSON format, as shown in these examples..."
            </pre>
        </div>

        <p>示例对于获得一致、高质量的输出极为有效。让我们练习创建有效的few-shot提示吧！</p>
    `
    }
};

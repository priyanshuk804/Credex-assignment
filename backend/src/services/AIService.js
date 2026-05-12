import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export class AIService {
  static async generateSummary(auditData, recommendations) {
    try {
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key') {
        return "AI Summary is currently disabled. Please add your OpenAI API key to see personalized insights.";
      }

      const prompt = `
You are an expert AI software spending consultant. Review the following audit data and provide a ~100-word personalized summary of their spending and potential savings.

Audit Data:
Team Size: ${auditData.teamSize}
Primary Use Case: ${auditData.primaryUseCase}
Total Monthly Spend: $${auditData.totalMonthlySpend}
Total Monthly Savings Possible: $${auditData.totalMonthlySavings}

Recommendations:
${recommendations.map(r => `- ${r.toolName}: ${r.recommendationAction} (Saves $${r.savings}/mo). ${r.reasoning}`).join('\n')}

Provide a professional, encouraging, and highly concise summary (around 100 words).
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 150,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('AI Service Error:', error.message);
      return "We encountered an issue generating your AI summary. However, your savings calculations above are fully accurate and ready to implement.";
    }
  }
}

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateInsight(prompt: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Unable to generate insight at this time.";
  }
}

export async function analyzeReceipt(imageBase64: string): Promise<{
  description: string;
  amount: number;
  date: string;
  category: string;
}> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Analyze this receipt image and extract:
1. Description/merchant name
2. Total amount (just the number)
3. Date (in YYYY-MM-DD format)
4. Category (one of: food, transport, shopping, entertainment, utilities, healthcare, other)

Return ONLY a JSON object with keys: description, amount, date, category`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error("Could not parse receipt");
  } catch (error) {
    console.error("Receipt analysis error:", error);
    throw error;
  }
}

export async function generateSpendingInsights(
  expenses: any[],
  language: string = "en"
): Promise<string> {
  const totalSpending = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const categoryBreakdown = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<string, number>);

  const prompt = `Analyze this spending data and provide insights in ${language}:
Total spending: $${totalSpending}
Category breakdown: ${JSON.stringify(categoryBreakdown)}

Provide:
1. Spending pattern analysis
2. Top spending categories
3. Budget recommendations
4. Saving tips (3-5 actionable items)

Keep it concise and actionable.`;

  return await generateInsight(prompt);
}

export async function optimizeSettlements(balances: any[]): Promise<string> {
  const prompt = `Given these balances between users:
${JSON.stringify(balances)}

Calculate the most efficient settlement plan (minimum transactions).
Provide step-by-step settlement instructions.`;

  return await generateInsight(prompt);
}

export async function generateMonthlyReport(
  expenses: any[],
  settlements: any[],
  language: string = "en"
): Promise<string> {
  const prompt = `Generate a comprehensive monthly expense report in ${language}:
Expenses: ${JSON.stringify(expenses.slice(0, 10))}
Settlements: ${JSON.stringify(settlements)}

Include:
1. Executive Summary
2. Total spending and trends
3. Category analysis
4. Settlement summary
5. Recommendations for next month`;

  return await generateInsight(prompt);
}

export async function chatWithAI(
  message: string,
  context: { expenses?: any[]; balances?: any[] }
): Promise<string> {
  const prompt = `You are a financial assistant. User asks: "${message}"

Context:
- Recent expenses: ${JSON.stringify(context.expenses?.slice(0, 5) || [])}
- Current balances: ${JSON.stringify(context.balances || [])}

Provide a helpful, concise response.`;

  return await generateInsight(prompt);
}

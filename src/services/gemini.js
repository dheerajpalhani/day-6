
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent';

export const getAIInsights = async (transactions, apiKey) => {
  if (!apiKey) throw new Error('API Key is required');
  
  const prompt = `
    Analyze these personal finance transactions and provide smart, executive-level insights in JSON format.
    Return an array of 4-5 objects with fields: "title", "insight", "type" (warning, success, or info), and "impact" (high, medium, low).
    
    Data: ${JSON.stringify(transactions.slice(0, 50))}
    
    Focus on:
    1. Spending patterns.
    2. Savings opportunities.
    3. Overspending categories.
    4. Future predictions.
    
    No conversational text, only return the JSON array.
  `;

  try {
    const url = `${GEMINI_API_URL}?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'API Request failed');
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    
    // Extract JSON from potential markdown code blocks
    const jsonMatch = text.match(/\[.*\]/s);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch (error) {
    console.error('AI Insights Error:', error);
    throw error;
  }
};

import axios from 'axios';

export const getRecommendation = async (req, res) => {
  try {
    const { employees } = req.body;

    const prompt = `You are an HR analytics AI. Analyze the following employee data and provide:
1. Promotion recommendations
2. Training suggestions
3. Performance rankings
4. Feedback for each employee

Employee Data:
${JSON.stringify(employees, null, 2)}

Provide structured, actionable recommendations for each employee.`;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const aiResponse = response.data.choices[0].message.content;
    res.json({ recommendation: aiResponse });
  } catch (err) {
    console.error('AI Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'AI service error. Check API key.' });
  }
};
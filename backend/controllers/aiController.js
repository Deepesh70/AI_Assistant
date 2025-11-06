import { GoogleGenerativeAI } from "@google/generative-ai";

export async function askGemini(req, res) {
  try {
    const { prompt } = req.body;

    const SYSTEM_PROMPT = `
You are a Study Assistant AI trained ONLY for:
- Math
- Physics
- Chemistry
- Biology
- Computer Science
- Study preparation

If user asks something else, politely decline.

`;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash"
    });

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: SYSTEM_PROMPT + "\n\nUser question: " + prompt }
          ]
        }
      ]
    });

    res.json({
      success: true,
      answer: result.response.text(),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

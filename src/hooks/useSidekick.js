import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

export function useSidekick() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const explainMRI = async (text, apiKey = import.meta.env.VITE_GEMINI_API_KEY) => {
    setIsLoading(true);
    setError(null);

    try {
      if (!apiKey) {
        console.warn("No Gemini API Key provided. Using mock response.");
        await new Promise(resolve => setTimeout(resolve, 1500));
        return `<strong>[Mock Response - API Key Missing]</strong><br/><br/>
        Based on the text provided, here is a simplified explanation:<br/><br/>
        The MRI shows some "mild stenosis" at L4-L5. This means the space for your nerves is slightly narrowed, like a hose being gently squeezed. This is common with aging and often doesn't cause severe symptoms.<br/><br/>
        <em>To get real AI responses, please add VITE_GEMINI_API_KEY to your .env file.</em>`;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

      const prompt = `
        You are Spine Sidekick, an empathetic AI medical assistant.
        Explain the following MRI report text to a patient in simple, reassuring, plain English.
        Use analogies (like the garden hose for stenosis).
        Format the output with HTML tags like <strong>, <p>, <ul>, <li> for readability in a chat bubble.
        Do not provide medical diagnosis or treatment advice. Focus on education.

        MRI Report Text:
        "${text}"
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();

    } catch (err) {
      console.error("Gemini API Error:", err);
      setError(err.message || "Failed to generate explanation");
      return "I'm sorry, I had trouble processing that request. Please try again later.";
    } finally {
      setIsLoading(false);
    }
  };

  return { explainMRI, isLoading, error };
}

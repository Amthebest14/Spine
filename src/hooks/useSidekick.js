import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

export function useSidekick() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fileToGenerativePart = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result.split(',')[1];
        resolve({
          inlineData: {
            data: base64Data,
            mimeType: file.type,
          },
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const explainMRI = async (input, apiKey = import.meta.env.VITE_GEMINI_API_KEY) => {
    setIsLoading(true);
    setError(null);

    try {
      if (!apiKey) {
        throw new Error("Missing API Key");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-pro",
        systemInstruction: `You are Spine Sidekick, a supportive health advocate.
        Analyze this spinal MRI/scan.
        Identify findings like disc protrusions or stenosis and explain them in simple, empathetic English. Use analogies (like jelly donuts).
        If the image is not a spine, politely ask for one. Avoid all medical jargon.

        IMPORTANT: Your response must be in JSON format with the following structure:
        {
          "title": "A short, specific title for the scan (e.g., 'Lumbar Spine MRI', 'Cervical Scan', or 'General MRI Report' if unclear)",
          "explanation": "The empathetic explanation text, formatted with HTML tags like <strong>, <p>, <ul>, <li>."
        }
        Do not include markdown code blocks (like \`\`\`json). Just the raw JSON string.`
      });

      let contentParts = [];

      if (input instanceof File) {
          const imagePart = await fileToGenerativePart(input);
          contentParts = [imagePart];
      } else {
          contentParts = [input];
      }

      const result = await model.generateContent(contentParts);
      const responseText = await result.response.text();

      // Attempt to parse JSON
      try {
        // Clean potential markdown blocks if the model ignores the instruction
        const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        const jsonResponse = JSON.parse(cleanedText);
        return jsonResponse;
      } catch (e) {
        console.warn("Failed to parse JSON from AI response, falling back to raw text.", e);
        // Fallback object
        return {
          title: "General MRI Report",
          explanation: responseText
        };
      }

    } catch (err) {
      console.error("Gemini API Error:", err);
      setError(err.message || "Failed to generate explanation");
      return {
        title: "Error",
        explanation: "I'm sorry, I had trouble processing that image. Please ensure it is a clear spinal MRI or scan and try again."
      };
    } finally {
      setIsLoading(false);
    }
  };

  return { explainMRI, isLoading, error };
}

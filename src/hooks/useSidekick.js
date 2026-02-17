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
        console.warn("No Gemini API Key provided. Using mock response.");
        await new Promise(resolve => setTimeout(resolve, 2000));
        return `<strong>[Mock Response - API Key Missing]</strong><br/><br/>
        Based on the image provided, here is a simplified explanation:<br/><br/>
        The scan appears to show the lumbar spine. I can see some "mild stenosis" at the L4-L5 level. This means the space for your nerves is slightly narrowed, like a jelly donut being squished a bit. This is common with aging and often doesn't cause severe symptoms.<br/><br/>
        <em>To get real AI responses, please add VITE_GEMINI_API_KEY to your .env file.</em>`;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      // Use gemini-1.5-pro for vision capabilities
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-pro",
        systemInstruction: "You are Spine Sidekick, a supportive health advocate. Analyze this spinal MRI/scan. Identify findings like disc protrusions or stenosis and explain them in simple, empathetic English. Use analogies (like jelly donuts). If the image is not a spine, politely ask for one. Avoid all medical jargon."
      });

      let contentParts = [];

      if (input instanceof File) {
          const imagePart = await fileToGenerativePart(input);
          contentParts = [imagePart];
      } else {
          // Text fallback if needed, though this hook is now primarily for images based on the prompt
          contentParts = [input];
      }

      const result = await model.generateContent(contentParts);
      const response = await result.response;
      return response.text();

    } catch (err) {
      console.error("Gemini API Error:", err);
      setError(err.message || "Failed to generate explanation");
      return "I'm sorry, I had trouble processing that image. Please ensure it is a clear spinal MRI or scan and try again.";
    } finally {
      setIsLoading(false);
    }
  };

  return { explainMRI, isLoading, error };
}

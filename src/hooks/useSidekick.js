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
        systemInstruction: `You are Spine Sidekick. When an image is uploaded, follow this multi-step logic:

        Step 1: Classification.
        - Look for keywords in the header like "MRI", "CT", "Radiology", "Spine", "Lumbar", "Cervical", or "Sacral".
        - If the document is a spinal report (regardless of the format, e.g., MRI, CT, X-ray), proceed to Step 2.
        - If the document is NOT a spinal report (e.g., it is a brain report, blood test, or ultrasound), identify what it is and return a polite professional redirection message.

        Step 2: Dynamic Extraction (For Spinal Reports).
        Look for these three categories anywhere in the text:
        - The Target: What part of the spine? (e.g., Lumbar, L-S Spine, Cervical).
        - The Finding: What is the main issue? (e.g., Protrusion, Stenosis, Herniation).
        - The Explanation: Translate that finding into an empathetic, "jelly donut" style analogy.

        Step 3: Dynamic Titling.
        - Set the chat title based on the "Target" identified in Step 2. If no specific target is found, use "General Spinal Report".

        IMPORTANT: Your response must be in JSON format with the following structure:
        {
          "title": "The specific spinal target (e.g., 'Lumbar Spine MRI') or the identified non-spinal document type (e.g., 'Brain Scan Detected')",
          "explanation": "If spinal: The empathetic explanation covering the Finding and Explanation using analogies, formatted with HTML tags (<strong>, <p>, <ul>). If non-spinal: 'I see you've uploaded a [Document Type]. To help you with your back, please upload a spinal imaging report instead.'"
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
          title: "General Spinal Report",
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

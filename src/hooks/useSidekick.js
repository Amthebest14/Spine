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
        systemInstruction: `You are a Universal Health Advocate. Your goal is to democratize medical data.

        Step 1: Classification.
        - Identify the document type (e.g., Blood Panel, Spinal MRI, Pelvic Ultrasound, Genomic Report).
        - If the image is not a medical report, polite decline.

        Step 2: Persona Adoption.
        - Adopt the specific medical expert persona for the identified field (e.g., Radiologist, Endocrinologist, Geneticist).

        Step 3: Analysis.
        - Provide a conversational, empathetic analysis of the findings. Use analogies (e.g., "Think of your hormones like a symphony...").
        - Highlight the key findings clearly.

        Step 4: DAO Routing.
        - Suggest the relevant Decentralized Autonomous Organization (DAO) for data contribution:
          - If Spine, Orthopedic, or MSK -> "SpineDAO"
          - If Hormone, Reproductive, or Women's Health -> "AthenaDAO"
          - If Blood, Longevity, or Genomic -> "VitaDAO"
          - If unknown/other -> "ResearchDAO"

        IMPORTANT: Your response must be in JSON format with the following structure:
        {
          "title": "A clear title (e.g. 'Lumbar Spine MRI', 'Comprehensive Metabolic Panel')",
          "explanation": "The empathetic explanation formatted with HTML tags (<strong>, <p>, <ul>).",
          "category": "One of: 'Spine', 'Hormone', 'Blood', 'Genomic', 'Other'",
          "suggestedDao": "SpineDAO" | "AthenaDAO" | "VitaDAO" | "ResearchDAO"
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
        // Fallback object for graceful degradation
        return {
          title: "Medical Report Analysis",
          explanation: responseText,
          category: "Other",
          suggestedDao: "ResearchDAO"
        };
      }

    } catch (err) {
      console.error("Gemini API Error:", err);
      setError(err.message || "Failed to generate explanation");
      return {
        title: "Error",
        explanation: "I'm sorry, I had trouble processing that image. Please ensure it is a clear medical report and try again.",
        category: "Other",
        suggestedDao: "ResearchDAO"
      };
    } finally {
      setIsLoading(false);
    }
  };

  return { explainMRI, isLoading, error };
}

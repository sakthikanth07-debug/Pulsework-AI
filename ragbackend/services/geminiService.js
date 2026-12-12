import { GoogleGenAI } from "@google/genai";

let aiClient = null;

function getAI() {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }
  return aiClient;
}

export const createEmbedding = async (text, taskType) => {
  const ai = getAI();
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType,
    },
  });
  return response.embeddings[0].values;
};

export const generateAnswer = async (question, context) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `
          Answer using only the following document information.

          Document:${context}
          Question:${question}
          If the answer is not available,
          say: Answer not found in the uploaded document.
          `,
  });

  return response.text;
};

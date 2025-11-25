import { GoogleGenAI, Type } from "@google/genai";
import { ClientRecord } from "../types";

// NOTE: In a production client-side app, you might proxy this request 
// or ensure the key allows this origin.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIData = async (count: number, context: string): Promise<ClientRecord[]> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Gere ${count} registros de dados fictícios brasileiros.
      Contexto adicional: ${context}.
      
      Regras:
      - O CPF deve estar formatado (000.000.000-00).
      - 'dataNascimento' deve ser uma string de data legível.
      - 'movimentacaoSimulada' deve ser um número (float).
      - 'tipoMovimentacao' deve ser um de: 'Saque', 'Depósito', 'Transferência', 'Pagamento', 'Investimento'.
      - Mantenha nomes e endereços realistas para o Brasil.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              cpf: { type: Type.STRING },
              dataNascimento: { type: Type.STRING },
              endereco: { type: Type.STRING },
              idCliente: { type: Type.STRING },
              movimentacaoSimulada: { type: Type.NUMBER },
              nome: { type: Type.STRING },
              profissao: { type: Type.STRING },
              tipoMovimentacao: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from AI");

    const data = JSON.parse(text) as any[];
    
    // Validate/Cast data to ensure it matches our strict Typescript interface if needed
    // The Schema usually guarantees this, but we cast to be safe for TS.
    return data as ClientRecord[];

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

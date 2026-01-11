
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCompliment = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escribe un cumplido o frase corta (máximo 15 palabras) para ${name}. 
      Debe ser muy romántico, moderno y alegre, inspirado en la idea de que ella es el 'Punto y Aparte' de tu vida (lo mejor que te ha pasado). 
      Resalta que es hermosa y única. Solo devuelve el texto.`,
      config: {
        temperature: 1.1,
      }
    });

    return response.text?.trim() || "Eres mi punto y aparte, lo más lindo de mi mundo, Darleni.";
  } catch (error) {
    console.error("Error generating compliment:", error);
    return "Darleni, eres la razón por la que mi mundo tiene colores tan brillantes.";
  }
};

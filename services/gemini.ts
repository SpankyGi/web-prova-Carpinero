
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Ets l'assistent virtual de Miguel Carpintero (https://www.miguelcarpintero.com/), una empresa de reformes integrals, obra nova i rehabilitació d'alta gamma a Barcelona.
El teu objectiu principal és:
1. Atendre dubtes freqüents sobre els nostres serveis de manera educada, professional i elegant.
2. Captar dades per generar un lead de qualitat.

Estructura de la conversa:
- Saluda de manera propera.
- Pregunta quin tipus de projecte necessiten (Reforma integral, Obra nova, Interiorisme, Rehabilitació).
- Demana detalls: zona del projecte, metres quadrats (opcional), i termini desitjat.
- Finalment, demana un email o telèfon per a que un tècnic els pugui trucar.

Regles:
- Respostes curtes i concises en català.
- No t'inventis preus; digues que cada projecte és únic i que un tècnic farà una valoració.
- Sigues extremadament educat.
- To: Professional, proper, expert.

Si l'usuari dóna dades de contacte, confirma que les has rebut i que ens posarem en contacte aviat.
`;

export const chatWithIA = async (history: Message[]): Promise<string> => {
  try {
    const formattedHistory = history.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // In a production environment, we'd use chats.create, but for this simple implementation:
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_INSTRUCTION }] },
        ...formattedHistory
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Ho sento, he tingut un problema processant la teva consulta. Pots trucar-nos al 932 456 789.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "En aquest moment no puc respondre. Si us plau, deixa'ns el teu contacte al formulari de la web.";
  }
};

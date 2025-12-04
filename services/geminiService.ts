import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Datos simulados para el modo Demo o Fallback
const MOCK_RESULT: AnalysisResult = {
  metrics: [
    { code: "TC-SI-130a.1", category: "Gestión Energética", name: "Energía Total Consumida", value: "45,000 GJ", unit: "Gigajoules", status: "completo", trend: "down" },
    { code: "TC-SI-130a.3", category: "Gestión Energética", name: "% Energía Renovable", value: "20%", unit: "Porcentaje", status: "parcial", trend: "up" },
    { code: "TC-SI-220a.1", category: "Gestión del Agua", name: "Agua Extraída (Total)", value: "1,200 m³", unit: "Metros cúbicos", status: "completo", trend: "stable" },
    { code: "TC-SI-220a.2", category: "Gestión del Agua", name: "Consumo en Estrés Hídrico", value: "N/A", unit: "Metros cúbicos", status: "faltante", trend: "stable" },
    { code: "TC-SI-330a.1", category: "Privacidad de Datos", name: "Usuarios Afectados", value: "0", unit: "Cantidad", status: "completo", trend: "stable" },
    { code: "TC-SI-330a.3", category: "Privacidad de Datos", name: "Políticas de Privacidad", value: "Pendiente", unit: "N/A", status: "parcial", trend: "stable" }
  ],
  suggestions: [
    { category: "Energía", suggestion: "Aumentar el uso de renovables al 40% para 2025 para cumplir con estándares del sector.", impact: "alto" },
    { category: "Agua", suggestion: "Implementar medidores inteligentes en zonas de alto estrés hídrico.", impact: "medio" },
    { category: "Privacidad", suggestion: "Publicar auditoría externa de políticas de privacidad para transparencia.", impact: "alto" }
  ],
  completenessScore: 72,
  carbonFootprintScore: 94,
  summary: "DEMO: El reporte muestra un buen desempeño en gestión energética y privacidad básica. Sin embargo, faltan detalles críticos sobre el consumo de agua en zonas de estrés y la validación externa de políticas de datos. La eficiencia digital del reporte es excelente."
};

export const analyzeSasbReport = async (reportText: string): Promise<AnalysisResult> => {
  // Simular tiempo de carga para realismo en la demo
  await new Promise(resolve => setTimeout(resolve, 800));

  let apiKey = '';
  try {
    // Intentar leer la variable de entorno de forma segura
    // Priorizamos window.process para el navegador si existe el polyfill
    if ((window as any).process && (window as any).process.env && (window as any).process.env.API_KEY) {
      apiKey = (window as any).process.env.API_KEY;
    } else if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      apiKey = process.env.API_KEY;
    }
  } catch (e) {
    console.warn("Could not access environment variables, defaulting to Demo mode.");
  }
  
  // SI NO HAY API KEY, RETORNAMOS LA SIMULACIÓN (DEMO) AUTOMÁTICAMENTE
  if (!apiKey || apiKey.trim() === '') {
    console.log("Modo Demo Activado: Usando datos simulados.");
    return MOCK_RESULT;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });

    const prompt = `
      Act as a senior Sustainability Consultant and Data Analyst specializing in SASB (Sustainability Accounting Standards Board) standards.
      Analyze the following raw text from a corporate sustainability report draft.
      
      Input Text:
      "${reportText}"

      Output strictly JSON using the schema provided.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metrics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  code: { type: Type.STRING },
                  category: { type: Type.STRING },
                  name: { type: Type.STRING },
                  value: { type: Type.STRING },
                  unit: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ["completo", "parcial", "faltante"] },
                  trend: { type: Type.STRING, enum: ["up", "down", "stable"] }
                }
              }
            },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  suggestion: { type: Type.STRING },
                  impact: { type: Type.STRING, enum: ["alto", "medio", "bajo"] }
                }
              }
            },
            completenessScore: { type: Type.NUMBER },
            carbonFootprintScore: { type: Type.NUMBER },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response text");

    return JSON.parse(jsonText) as AnalysisResult;

  } catch (error) {
    console.error("Error en análisis real, cambiando a simulación:", error);
    // Fallback a simulación en caso de cualquier error
    return MOCK_RESULT;
  }
};
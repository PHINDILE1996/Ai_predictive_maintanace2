
import { GoogleGenAI, Type } from "@google/genai";
import type { Machine, MachineData, AIPrediction } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    analysis: {
      type: Type.STRING,
      description: "A brief, high-level analysis of the machine's condition based on the sensor data.",
    },
    potentialCauses: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "A list of 2-3 likely causes for the anomalous sensor readings.",
    },
    recommendedActions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "A list of 3-4 concrete, actionable steps for the maintenance team to take, prioritized by urgency.",
    },
  },
  required: ["analysis", "potentialCauses", "recommendedActions"],
};


export const getMaintenancePrediction = async (machine: Machine, data: MachineData): Promise<AIPrediction> => {
  const latestTemp = data.temperature[data.temperature.length - 1]?.value.toFixed(2);
  const latestVibration = data.vibration[data.vibration.length - 1]?.value.toFixed(2);
  const latestPressure = data.pressure[data.pressure.length - 1]?.value.toFixed(2);

  const prompt = `
    Analyze the following predictive maintenance data for an industrial machine and provide a structured response.
    
    Machine Details:
    - Name: ${machine.name}
    - Type: ${machine.type}
    - Location: ${machine.location}

    Current Sensor Readings:
    - Temperature: ${latestTemp}°C
    - Vibration: ${latestVibration} mm/s
    - Pressure: ${latestPressure} PSI

    Task:
    Based on these readings, which indicate a potential fault, provide a detailed analysis. The machine is currently in a '${machine.status}' state.
    Your response must be a JSON object adhering to the specified schema.
    - The analysis should summarize the potential risk.
    - The potential causes should be specific to this type of machine.
    - The recommended actions should be practical for a factory maintenance crew.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    // It's already validated by the API against the schema
    const prediction = JSON.parse(jsonText) as AIPrediction;
    return prediction;

  } catch (error) {
    console.error("Error fetching maintenance prediction from Gemini API:", error);
    throw new Error("Failed to get AI prediction. Please check your API key and network connection.");
  }
};

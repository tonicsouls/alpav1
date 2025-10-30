
import { GoogleGenAI } from "@google/genai";
import { MockFile, ValidationResult } from "../types";

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY not found in environment variables. Gemini API calls will be mocked.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generateMockSummary = (file: MockFile, result: ValidationResult): string => {
  if (result.success && result.user) {
    return `SUCCESS: Validated ${file.type} for user ${result.user.name} (${result.user.hash}). ${result.reason}`;
  }
  return `FAILURE: Validation failed for ${file.originalName}. Reason: ${result.reason}`;
};

export const generateSummaryLog = async (file: MockFile, result: ValidationResult): Promise<string> => {
  if (!API_KEY) {
    return generateMockSummary(file, result);
  }

  try {
    const prompt = `
      You are a log generation system for a document processing engine that uses a local CLI model.
      Generate a concise, one-line log message summarizing the validation result.
      This log message simulates the output from a local model like 'gemma'.
      Start the message with "SUCCESS:" or "FAILURE:".
      Be professional and clear.

      File Details:
      - Name: ${file.originalName}
      - Type: ${file.type}

      Validation Result:
      - Outcome: ${result.success ? 'Success' : 'Failure'}
      - User Found: ${result.user?.name || 'N/A'}
      - User Hash: ${result.user?.hash || 'N/A'}
      - Reason: ${result.reason}

      Generate the log message now.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API call failed, returning mock summary.", error);
    return generateMockSummary(file, result);
  }
};

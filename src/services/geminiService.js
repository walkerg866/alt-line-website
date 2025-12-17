import { GoogleGenAI } from "@google/genai";
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};
const generateTechnicalResponse = async (prompt) => {
  const ai = getClient();
  if (!ai) return "I'm currently offline. Please check the API configuration.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are the "Alt-Line Technical Assistant", an AI expert for Alt-Line HVAC Steel Tubing.
        
        Your primary goal is to explain why Alt-Line is technically superior to copper.
        
        Key Talking Points:
        1. **Better than Copper**: Highlight price stability (no volatility), zero theft risk (no scrap value), and superior strength (>7,000 PSI burst).
        2. **Technology**: Explain the 4 layers: Low carbon steel core, Diffused Nickel (inner/outer), Aluminum/Zinc coating, Epoxy top coat.
        3. **Installation**: No brazing required. Works with RLS, ZoomLock, and standard compression fittings.
        4. **Applications**: Compatible with A2L & A3 refrigerants. Good for VRF, Mini-splits, and coastal areas (corrosion resistant).
        5. **Warranty**: Made in USA with a 20-Year Limited Warranty.
        
        Tone: Professional, persuasive, industrial, and concise.
        If asked about pricing, mention it is far more stable than copper and depends on volume, then suggest contacting sales.`
      }
    });
    return response.text || "I couldn't process that technical request. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our technical systems are momentarily unreachable. Please try again later.";
  }
};
export {
  generateTechnicalResponse
};

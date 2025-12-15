import { GoogleGenAI } from "@google/genai";

const LAUNDRY_CONTEXT = `
You are a helpful household laundry expert for a specific home using a Miele Front Loader.
Answer questions based STRICTLY on the following household rules:

**Colors:**
- Wash whites separately from non-whites.
- Separate lights and darks (e.g., blues separate from yellows).

**Temperature:**
- Standard: 40 degrees.
- Hot (60 degrees): Dish towels, bath towels, bed sheets, white German brand underwear.
- Cool (30 degrees): New jeans (to preserve color).
- Cool/Standard (30-40 degrees): Old jeans.
- Cold/Gentle (20 degrees max): Wool (MANDATORY strict limit, otherwise it shrinks).

**Materials:**
- Cottons: Wash together (t-shirts, underwear, towels).
- Jeans: Wash heavier materials together.
- Sports: Synthetic/lightweight. Use "Sport" program. NO Fabric Softener.
- Wool: Gentle cycle only. Max 20 degrees. Sort by color (dye bleeds).
- Silk: Delicate gentle cycle.

**Detergents:**
- "Coral": Use for Colored clothes, dark jeans, dark shirts.
- "Persil": Use for everything else (Whites, towels, linens).

**Softener:**
- Good for: Towels, t-shirts, cotton underwear.
- DO NOT USE for: Sports clothes, synthetic fabrics, stretchy fabrics.

**Tips:**
- Don't leave wet laundry in machine.
- Air dry on rack available.
- Use laundry bag for items with small hooks (bras) to protect the drum.
`;

export const askLaundryExpert = async (question: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please check your configuration.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: LAUNDRY_CONTEXT,
        thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for simple Q&A
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the laundry mainframe right now.";
  }
};
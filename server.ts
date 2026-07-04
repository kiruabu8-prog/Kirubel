import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent and key
let ai: GoogleGenAI | null = null;
function getAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// REST route for match analysis using Gemini 3.5 Flash
app.post("/api/match/analyze", async (req, res) => {
  try {
    const { homeTeam, awayTeam, league, formHome, formAway, context } = req.body;

    if (!homeTeam || !awayTeam) {
      return res.status(400).json({ error: "Home team and Away team are required." });
    }

    const client = getAI();
    const systemPrompt = `You are a professional football quantitative analyst, professional sports bettor, and football tactician. Your objective is to provide a granular, objective, data-driven pre-match preview and prediction. Avoid emotional biases and sensationalism. Prioritize identifying value and consistent long-term growth (ROI/yield) over short-term intuition. Provide tactical, performance, and key battle breakdowns, and assign mathematically consistent win/draw/loss and goal probabilities.`;

    const userPrompt = `Perform a match analysis for:
Home Team: ${homeTeam}
Away Team: ${awayTeam}
League/Competition: ${league || "Unknown League"}
Home Team Current Form/Details: ${formHome || "Not provided"}
Away Team Current Form/Details: ${formAway || "Not provided"}
Additional Context/Injects: ${context || "None"}

Please evaluate team styles, squad quality, tactical setups, key battlegrounds, and mathematical probabilities. Ensure that probabilityHomeWin + probabilityDraw + probabilityAwayWin adds up to strictly 100%. Highlight why the recommended prediction aligns with long-term bankroll consistency and absolute value (risk vs. reward).`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "tacticalAnalysis",
            "keyPlayerBattle",
            "probabilityHomeWin",
            "probabilityDraw",
            "probabilityAwayWin",
            "expectedGoalsHome",
            "expectedGoalsAway",
            "suggestedBet",
            "confidence",
            "longTermEdgeReasoning",
            "predictionRationals"
          ],
          properties: {
            tacticalAnalysis: {
              type: Type.STRING,
              description: "Tactical breakdown of how both teams will set up, structural gaps, offensive and defensive transitions.",
            },
            keyPlayerBattle: {
              type: Type.STRING,
              description: "The most vital individual duel or zone combat on the pitch that could decide the flow.",
            },
            probabilityHomeWin: {
              type: Type.INTEGER,
              description: "Probability percentage of a Home Win (0 to 100).",
            },
            probabilityDraw: {
              type: Type.INTEGER,
              description: "Probability percentage of a Draw (0 to 100).",
            },
            probabilityAwayWin: {
              type: Type.INTEGER,
              description: "Probability percentage of an Away Win (0 to 100).",
            },
            expectedGoalsHome: {
              type: Type.NUMBER,
              description: "Expected Goals (xG) projection for the Home Team (e.g. 1.65).",
            },
            expectedGoalsAway: {
              type: Type.NUMBER,
              description: "Expected Goals (xG) projection for the Away Team (e.g. 1.25).",
            },
            suggestedBet: {
              type: Type.STRING,
              description: "Specific, high-value betting tip or strategy targeting long-term consistent returns (e.g., Draw no Bet Home, Under 2.5 Goals, Home AH +0.5).",
            },
            confidence: {
              type: Type.INTEGER,
              description: "Confidence rating of the suggestion in percentage (0 to 100).",
            },
            longTermEdgeReasoning: {
              type: Type.STRING,
              description: "A detailed breakdown explaining why this selection carries mathematical value, focusing on market inefficiencies and risk management.",
            },
            predictionRationals: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-4 concise, bulleted key structural reasons supporting this outcome.",
            },
          },
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Match API Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze match context." });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Configure Vite middleware in development or express.static in production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening at http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error("Vite server initialization error:", err);
});

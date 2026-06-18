/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Local definition of schema Type to avoid importing external enums that hinder Node's native typescript stripping
const Type = {
  STRING: "STRING" as const,
  NUMBER: "NUMBER" as const,
  INTEGER: "INTEGER" as const,
  BOOLEAN: "BOOLEAN" as const,
  ARRAY: "ARRAY" as const,
  OBJECT: "OBJECT" as const,
};

// Load environment variables
dotenv.config();

const PORT = 3000;
const app = express();

app.use(express.json());

// Initialize Gemini SDK lazily, with standard graceful handling if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Fallback aura generation logic for offline or missing API key cases to ensure perfect functionality
function loadDefaultAura(profile: { vibe: number; intellect: number; entropy: number; rhythm: number }) {
  const isMystic = profile.vibe > 50;
  const isLogical = profile.intellect > 50;
  const isStill = profile.entropy < 50;
  const isAmbient = profile.rhythm < 50;

  if (isMystic && isStill) {
    return {
      name: "Chamber of Cosmos",
      energyCode: "MSCA",
      colors: ["#020617", "#1E1B4B", "#4338CA"],
      soundFrequency: 228,
      title: "Silent Cosmic Bloom",
      description: "You are currently entering a state of absolute stellar stillness. Your energy resonates within deep violet frequencies, merging complex internal patterns with tranquil outward focus.",
      resonanceMetric: "97.8%",
      insights: [
        "Acknowledge the space between thoughts; that is where your current focus originates.",
        "Consider active meditation over logical problem-solving in the next hour.",
        "Your vibrational resonance suggests soft, ambient soundscapes will accelerate cognitive recovery."
      ]
    };
  } else if (!isMystic && isAmbient) {
    return {
      name: "Prismatic Waveform",
      energyCode: "LETA",
      colors: ["#312E81", "#1E1B4B", "#047857"],
      soundFrequency: 396,
      title: "Ethereal Green Resonance",
      description: "Your focus is light, structured, yet thoroughly relaxed. You hold an aesthetic visual energy that blooms in organic patterns and steady rhythmic breaths.",
      resonanceMetric: "94.2%",
      insights: [
        "Look at distant plants or green space to balance your visual strain.",
        "Incorporate a steady, slow physical stretch to release residual mechanical layout tension.",
        "A quiet hum or rhythmic tone stimulates your current high-focus light state."
      ]
    };
  } else if (isMystic && !isStill) {
    return {
      name: "Supernova Nebula",
      energyCode: "MFCC",
      colors: ["#180018", "#701A75", "#DB2777"],
      soundFrequency: 432,
      title: "Evolving Synesthetic Supernova",
      description: "A highly dynamic, moving, emotional energy. You contain multiple conflicting sparks of abstract vision and quick tempo, projecting a fluid, neon violet-pink presence.",
      resonanceMetric: "99.1%",
      insights: [
        "Empty your thoughts directly onto paper or digital canvas; expression is your highest driver today.",
        "Listen to fast, micro-structured rhythms to synchronize with your fast inner processor.",
        "Take three quick breaths followed by an ultra-slow release to stabilize the energy flow."
      ]
    };
  } else {
    // defaults to structured/active
    return {
      name: "Crystalline Logic",
      energyCode: "LSOV",
      colors: ["#0B132B", "#1C2541", "#3A506B"],
      soundFrequency: 528,
      title: "Structured Silicon Clarity",
      description: "Highly focused, analytical, ordered and active. Your mind is scanning multiple logical nodes with absolute visual clarity. Blue light waves harmonize your logical processing centers.",
      resonanceMetric: "96.5%",
      insights: [
        "Focus on singular actions sequentially; avoid the temptation to parallelize manual tasks.",
        "Perform a micro 4-count breath to align internal physiological cycles.",
        "Your focus is perfectly tuned; this is an exceptional time for structural detailing."
      ]
    };
  }
}

// REST API for Aura Analysis
app.post("/api/generate-aura", async (req, res) => {
  const { vibe, intellect, entropy, rhythm } = req.body;

  if (vibe === undefined || intellect === undefined || entropy === undefined || rhythm === undefined) {
    return res.status(400).json({ error: "Missing synesthetic coordinates" });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // No API key or fallback setup. Use high-fidelity local generation instantly.
    const fallbackData = loadDefaultAura({ vibe, intellect, entropy, rhythm });
    return res.json({ ...fallbackData, source: "synesthetic-engine-local" });
  }

  try {
    const prompt = `Analyze these synesthetic mental parameters to generate a highly detailed and evocative "Aura Profile" for the user.
Sliders coordinates (0 to 100):
- Mystic Depth vs Light Modern: ${vibe}/100.
- Intellect Structure vs Creative Abstract: ${intellect}/100.
- Order Stillness vs Chaotic Flow: ${entropy}/100.
- Rhythm Sleep vs Pulsing Movement: ${rhythm}/100.

Return an elegant, editorial, aesthetic analysis with a 4-letter energyCode, luxury gradient hex color array of exactly 3 hex values, soundFrequency in Hz (integer between 120 and 528), beautiful description, name, resonance rating, and 3 personal insights. Avoid mechanical or generic descriptions. Frame it beautifully, with vocabulary reminiscent of modern high-end lifestyle design (e.g. Apple, Stripe, Aesop, Arc browser style words).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "A beautiful, evocative editorial name for this aesthetic state of being, e.g. 'Stellar Obsidian', 'Kinetic Coral', 'Nebula Whisper'." },
            energyCode: { type: Type.STRING, description: "A 4-letter uppercase code reflecting these dimensions." },
            colors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly three high-contrast, premium hex codes that blend beautifully into a gorgeous liquid metal gradient."
            },
            soundFrequency: { type: Type.NUMBER, description: "A whole number between 120 and 528 representing a beautiful audio wave frequency in Hz." },
            title: { type: Type.STRING, description: "An elegant, short title." },
            description: { type: Type.STRING, description: "A poetically written paragraph of 2-3 sentences translating the sliders into synesthetic psychology." },
            resonanceMetric: { type: Type.STRING, description: "A beautiful percentage string, e.g. '98.7%'" },
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three concise, premium suggestions for alignment (Exactly three strings)."
            }
          },
          required: ["name", "energyCode", "colors", "soundFrequency", "title", "description", "resonanceMetric", "insights"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    const data = JSON.parse(text);
    return res.json({ ...data, source: "gemini-3.5-flash" });

  } catch (error) {
    console.error("Gemini aura generation failure, resorting to high-fidelity fallback:", error);
    const fallbackData = loadDefaultAura({ vibe, intellect, entropy, rhythm });
    return res.json({ ...fallbackData, source: "synesthetic-engine-fallback" });
  }
});


// Setup development or production environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AURA CORE] Server running at http://localhost:${PORT}`);
  });
}

startServer();

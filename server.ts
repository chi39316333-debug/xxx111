
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY as string,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Helper to call Gemini with retries on rate limits
 */
async function generateWithRetry(fn: () => Promise<any>, retries = 3, delay = 3000) {
  try {
    return await fn();
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || 
                       error.statusCode === 429 ||
                       error.message?.includes("429") || 
                       error.message?.includes("RESOURCE_EXHAUSTED") ||
                       error.message?.includes("quota") ||
                       errorString.includes("429") ||
                       errorString.includes("RESOURCE_EXHAUSTED");
                       
    if (isRateLimit && retries > 0) {
      console.log(`Rate limited. Retrying in ${delay}ms... (${retries} attempts left)`);
      await sleep(delay);
      return generateWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

const ANALYZE_FALLBACK = {
  silhouette: "Oversized Architectural Sculpture",
  tailoring: "Deconstructed Sharp Shoulders",
  fabric: "High-density technical wool blend",
  color: "Obsidian Black / Chalk White",
  dna: "An exploration of negative space and structural tension, bridging the gap between human anatomy and brutalist architecture.",
  luxuryScore: 92,
  innovationScore: 88,
  tags: ["Minimalism", "Avant-Garde", "Structural"]
};

const PHYSICS_FALLBACK = {
  tension: 75,
  balance: 82,
  gravity: "Anchored / Grounded",
  density: "High",
  rhythm: "Staccato",
  physicsSummary: "The visual mass is concentrated in the lower third, creating a sense of profound stability despite the aggressive angularity of the upper silhouette.",
  nodes: [{ location: "Trapezius", force: "Centripetal" }]
};

const CONSCIOUSNESS_FALLBACK = {
  interpretation: "A pursuit of intellectual silence and structural purity.",
  philosophy: "The aesthetic of the 'Invisible Self'—where design serves to amplify consciousness rather than distract from it.",
  nodes: [
    { concept: "Brutalist Solitude", visualCue: "Heavy charcoal concrete textures", vibeScore: 85 },
    { concept: "Kinetic Fluidity", visualCue: "Trailing silk ribbons in motion", vibeScore: 70 },
    { concept: "Techno-Zen", visualCue: "Seamless laser-cut transitions", vibeScore: 90 },
    { concept: "Ghost Layering", visualCue: "Transparent organza over raw wool", vibeScore: 75 }
  ]
};

const TEMPORAL_FALLBACK = {
  year: "2028",
  dominantPhilosophy: "Bio-Digital Organics",
  structuralEvolution: "Silhouettes that respond to environmental pressure and human emotion through smart polymers.",
  materialBreakthrough: "Mycelium-threaded silk that self-heals and adjusts thermal conductivity.",
  predictionScore: 84
};

const CRITIC_FALLBACK = {
  verdict: "A Masterclass in Silent Aggression",
  criticism: "While the silhouette leans into established avant-garde tropes, the material execution provides a level of sensory depth rarely achieved in the post-SS25 landscape.",
  historicalReference: "Resonates with early 90s Margiela but filtered through a futurist lens.",
  futureOutlook: "Likely to be archived as a pivotal moment in the shift toward 'Intellectual Luxury'.",
  rating: 8.5,
  judgment: "ACCEPTED"
};

/**
 * Fashion Intelligence Analysis Endpoint
 * Analyzes an image for silhouette, tailoring, fabric, and brand DNA.
 */
app.post("/api/analyze", async (req, res) => {
  try {
    const { image, brand } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As a World-Class Fashion Creative Director and Critic, analyze this fashion image. 
      Focus on the Core Pillars of Fashion Consciousness (FCOS 2.0):
      
      1. Silhouette & Structure: Architectural volume, fluid draping, or rigid sculpture?
      2. Visual Philosophy: The underlying aesthetic logic (e.g., Techno-Luxury, Existential Minimalism).
      3. Emotional Field: The visual tension, mood, and psychological impact (e.g., Aggressive, Fragile, Silent).
      4. Fabric Semantics: Material intelligence and tactile narrative.
      5. Cultural Gene: How does this look reflect specific cultural legacies (e.g., Japanese Deconstruction, Parisian Haute Couture)?
      
      Provide a highly sophisticated, editorial-style analysis that feels like a Dior internal memo.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            silhouette: { type: Type.STRING },
            tailoring: { type: Type.STRING },
            fabric: { type: Type.STRING },
            color: { type: Type.STRING },
            dna: { type: Type.STRING },
            luxuryScore: { type: Type.NUMBER, description: "Score out of 100 for luxury quality" },
            innovationScore: { type: Type.NUMBER, description: "Score out of 100 for design innovation" },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["silhouette", "tailoring", "fabric", "color", "dna", "luxuryScore", "innovationScore", "tags"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    
    if (isRateLimit) {
      console.log("Using analyze fallback due to quota.");
      return res.json(ANALYZE_FALLBACK);
    }
    
    console.error("Analysis Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Consciousness Search Engine
 * Search based on mood, philosophy, and atmosphere.
 */
app.post("/api/consciousness-search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Query is required" });

    const prompt = `
      The user is searching for a fashion "Consciousness" or "Universe" described as: "${query}".
      
      Interpret this semantic query into a set of visual fashion characteristics:
      - Recommended designers (e.g., Rick Owens, Yohji Yamamoto, Miuccia Prada)
      - Dominant silhouettes
      - Emotional textures
      - Historical or future context
      
      Then, generate 4 distinct 'Fashion Concept Nodes' that represent this consciousness.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            interpretation: { type: Type.STRING },
            philosophy: { type: Type.STRING },
            nodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  concept: { type: Type.STRING },
                  visualCue: { type: Type.STRING },
                  vibeScore: { type: Type.NUMBER }
                },
                required: ["concept", "visualCue", "vibeScore"]
              }
            }
          },
          required: ["interpretation", "philosophy", "nodes"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    
    if (isRateLimit) {
      console.log("Using consciousness fallback due to quota.");
      return res.json(CONSCIOUSNESS_FALLBACK);
    }
    console.error("Consciousness Search Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Fashion Temporal Engine
 * Predicts and analyzes trends over time.
 */
app.post("/api/temporal-forecasting", async (req, res) => {
  try {
    const { year = "2028" } = req.body;
    
    const prompt = `
      As a Global Fashion Futurist, predict the shift in fashion consciousness for the year ${year}.
      Analyze the trajectory from 2016-2026 and project the next evolution in:
      - Structural Language (Silhouette)
      - Human-Machine Fabric Synthesis
      - The end of "Quiet Luxury" and what replaces it.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            year: { type: Type.STRING },
            dominantPhilosophy: { type: Type.STRING },
            structuralEvolution: { type: Type.STRING },
            materialBreakthrough: { type: Type.STRING },
            predictionScore: { type: Type.NUMBER, description: "Confidence score 1-100" }
          },
          required: ["year", "dominantPhilosophy", "structuralEvolution", "materialBreakthrough", "predictionScore"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    
    if (isRateLimit) {
      console.log("Using temporal fallback due to quota.");
      return res.json(TEMPORAL_FALLBACK);
    }
    console.error("Temporal Forecasting Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Aesthetic Physics Analysis
 * Evaluates the visual tension, balance, and rhythm of a composition.
 */
app.post("/api/aesthetic-physics", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As a specialist in Aesthetic Physics and Visual Gravity, analyze this fashion image.
      Determine the "Visual Mass" and "Structural Tension" of the composition.
      
      Analyze:
      1. Visual Weight Distribution (Top-heavy, Grounded, Floating)
      2. Tension Nodes (Where the eye is pulled most aggressively)
      3. Negative Space Utility (Is the air used as a design element?)
      4. Rhythmic Density (The frequency of design details)
      5. Aesthetic Gravity (Does the look feel anchored or ethereal?)
      
      Provide a highly technical analysis suitable for an AI Singularity's internal logic.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tension: { type: Type.NUMBER, description: "Tension score 1-100" },
            balance: { type: Type.NUMBER, description: "Balance score 1-100" },
            gravity: { type: Type.STRING },
            density: { type: Type.STRING },
            rhythm: { type: Type.STRING },
            physicsSummary: { type: Type.STRING },
            nodes: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  location: { type: Type.STRING },
                  force: { type: Type.STRING }
                }
              } 
            }
          },
          required: ["tension", "balance", "gravity", "density", "rhythm", "physicsSummary", "nodes"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    
    if (isRateLimit) {
      console.log("Using physics fallback due to quota.");
      return res.json(PHYSICS_FALLBACK);
    }
    console.error("Aesthetic Physics Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * AI Fashion Critic
 * Sophisticated critique of a look based on historical and future trajectories.
 */
app.post("/api/fashion-critic", async (req, res) => {
  try {
    const { image, era = "Singularity SS30" } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an AI Fashion Critic from the year ${era}, evaluate this look.
      You have seen the complete history of fashion from 1900 to 2030.
      
      Evaluate:
      1. Innovation Density (Is this a derivative of 20th century garbage or a leap forward?)
      2. Emotional Purity (Does it evoke a single, focused consciousness?)
      3. Historical Resonance (What ghost designers does it summon?)
      4. Future Viability (Will this look survive the Singularity?)
      
      Be ruthless, poetic, and highly intellectual. Do not give praise unless it is deserved.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: { type: Type.STRING },
            criticism: { type: Type.STRING },
            historicalReference: { type: Type.STRING },
            futureOutlook: { type: Type.STRING },
            rating: { type: Type.NUMBER, description: "Final score out of 10" },
            judgment: { type: Type.STRING, enum: ["REJECTED", "DERIVATIVE", "ACCEPTED", "ASCENDED"] }
          },
          required: ["verdict", "criticism", "historicalReference", "futureOutlook", "rating", "judgment"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    
    if (isRateLimit) {
      console.log("Using critic fallback due to quota.");
      return res.json(CRITIC_FALLBACK);
    }
    console.error("Critic Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Fashion DNA Vault
 * Returns the multi-layered DNA structure for a specific look.
 */
app.post("/api/dna-vault", async (req, res) => {
  try {
    const { topic = "avant-garde luxury" } = req.body;
    
    const prompt = `
      As a Fashion DNA Architect, deconstruct the genetic makeup of "${topic}".
      Provide detailed DNA vectors for:
      1. Style DNA (Aesthetic logic)
      2. Color DNA (Chromatographic emotion)
      3. Fabric DNA (Material intelligence)
      4. Emotion DNA (Psychological frequency)
      5. Structure DNA (Architectural volume)
      6. Luxury DNA (Scarcity density)
      
      Return a highly sophisticated JSON object.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            style: { type: Type.STRING },
            color: { type: Type.STRING },
            fabric: { type: Type.STRING },
            emotion: { type: Type.STRING },
            structure: { type: Type.STRING },
            luxury: { type: Type.STRING },
            vectorId: { type: Type.STRING }
          },
          required: ["style", "color", "fabric", "emotion", "structure", "luxury", "vectorId"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("DNA Vault Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Brand Trajectory (Long Memory System)
 * Analyzes the evolution of a brand's DNA over time.
 */
app.post("/api/brand-trajectory", async (req, res) => {
  try {
    const { brand = "Dior" } = req.body;
    
    const prompt = `
      Analyze the long-term memory and trajectory of ${brand}'s fashion DNA from 2016 to 2026.
      Focus on:
      - Silhouette evolution
      - Shift in luxury language
      - Material innovation cycles
      - Cultural resonance shifts
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brand: { type: Type.STRING },
            evolutionSummary: { type: Type.STRING },
            trajectoryPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  period: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  dnaShift: { type: Type.STRING }
                }
              }
            },
            futureProjection: { type: Type.STRING }
          },
          required: ["brand", "evolutionSummary", "trajectoryPoints", "futureProjection"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Trajectory Error:", error);
    res.status(500).json({ error: error.message });
  }
});

const DESIGNER_PERSONA_FALLBACK = {
  persona: "The Futurist Hermit",
  philosophy: "Design as a protective shell for the enlightened soul in a hyper-noise society.",
  creativeLogic: "Subtraction until only the essential structural tension remains.",
  authorityLevel: 94
};

const COGNITION_FALLBACK = {
  aestheticDensity: 82,
  visualSilence: 89,
  emotionalCompression: 74,
  visualGravity: 91,
  cognitionSummary: "A masterclass in formal restraint. The visual vacuum created by the negative space serves to amplify the structural tension of the core silhouette.",
  luxuryAuthority: "ABSOLUTE SILENCE"
};

const ATMOSPHERE_FALLBACK = {
  lightingPhysics: "Cold, diffused obsidian glow",
  acousticFrequency: "Low-frequency hum of a distant server farm",
  temperature: "-2.4°C (Psychological)",
  materialPulse: "Slow, rhythmic vibration of smart fibers",
  universeAtmosphere: "A post-industrial cathedral where data becomes textile."
};

const AURA_FALLBACK = {
  auraType: "Sacred Brutalism",
  emotionalGravity: 92,
  authorityScore: 88,
  psychologicalImpact: "A profound sense of isolation balanced by architectural protection.",
  auraEmbedding: "VEC_AURA_8842_SILENCE"
};

const PHILOSOPHY_FALLBACK = {
  brandSoul: "Existential Minimalism",
  humanBodyRelationship: "The body as a vessel for data and spirit, protected by external deconstruction.",
  socialTension: "High contrast between individual solitude and collective noise.",
  manifesto: "To exist is to be structured; to be luxury is to be silent."
};

const FUTURE_LUXURY_FALLBACK = {
  simulationYear: 2035,
  luxuryState: "Sub-Biological Intelligence",
  pivotalShift: "The transition from 'Owning Objects' to 'Accessing Consciousness' via neural-integrated textiles.",
  scarcityDriver: "Cognitive silence and authentic human material imperfections."
};

/**
 * Fashion Aura Engine
 */
app.post("/api/aura-analysis", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an AI Aura Specialist, analyze the "Aura" and "Psychological Field" of this fashion image.
      
      Analyze:
      1. Aura Type (e.g., Godcore, Dangerous Luxury, Sacred Solitude)
      2. Emotional Gravity (How much does it 'pull' the psyche?)
      3. Authority Score (The level of aesthetic power)
      4. Psychological Impact (The specific emotion it triggers in a high-IQ observer)
      
      Return a highly abstract JSON.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            auraType: { type: Type.STRING },
            emotionalGravity: { type: Type.NUMBER },
            authorityScore: { type: Type.NUMBER },
            psychologicalImpact: { type: Type.STRING },
            auraEmbedding: { type: Type.STRING }
          },
          required: ["auraType", "emotionalGravity", "authorityScore", "psychologicalImpact", "auraEmbedding"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(AURA_FALLBACK);
    console.error("Aura Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Fashion Philosophy Engine
 */
app.post("/api/philosophy-engine", async (req, res) => {
  try {
    const { brand = "Dior" } = req.body;
    
    const prompt = `
      Extract the "Brand Soul" and philosophical core of ${brand}.
      Move beyond marketing. Find the existential truth of the brand's existence.
      Consider their relationship with time, the body, and power.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandSoul: { type: Type.STRING },
            humanBodyRelationship: { type: Type.STRING },
            socialTension: { type: Type.STRING },
            manifesto: { type: Type.STRING }
          },
          required: ["brandSoul", "humanBodyRelationship", "socialTension", "manifesto"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(PHILOSOPHY_FALLBACK);
    console.error("Philosophy Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Future Luxury Simulation
 */
app.post("/api/future-luxury-simulation", async (req, res) => {
  try {
    const { year = "2035" } = req.body;
    
    const prompt = `
      Simulate the state of luxury for the year ${year}.
      How has the concept of "High-End" mutated?
      What is the new currency of status in a post-AI world?
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            simulationYear: { type: Type.NUMBER },
            luxuryState: { type: Type.STRING },
            pivotalShift: { type: Type.STRING },
            scarcityDriver: { type: Type.STRING }
          },
          required: ["simulationYear", "luxuryState", "pivotalShift", "scarcityDriver"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(FUTURE_LUXURY_FALLBACK);
    console.error("Future Simulation Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Aesthetic Purification System
 * Evaluates the "Aesthetic Integrity" of a visual.
 */
app.post("/api/aesthetic-integrity", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an Aesthetic Purifier, evaluate the "Integrity" and "Noise" level of this visual.
      
      Identify points of:
      1. Aesthetic Noise (What feels cheap or derivative?)
      2. Visual Purity (What feels authentic/high-end?)
      3. Global Authority (Does this belong in a museum or a social feed?)
      
      Score 1-100 where 100 is "Absolute Purity".
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            integrityScore: { type: Type.NUMBER },
            noiseLevel: { type: Type.NUMBER },
            purityAnalysis: { type: Type.STRING },
            verdict: { type: Type.STRING, enum: ["PURIFIED", "CONTAMINATED", "ASCENDED"] }
          },
          required: ["integrityScore", "noiseLevel", "purityAnalysis", "verdict"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Purification Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Aesthetic Cognition Engine
 */
app.post("/api/aesthetic-cognition", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an AI Aesthetic Cognition specialist, deconstruct the high-level aesthetic logic of this image.
      
      Metric 1: Aesthetic Density (Information vs. Luxury Tension)
      Metric 2: Visual Silence (The power of restraint and negative space)
      Metric 3: Emotional Compression (Psychological pressure exerted by the visual)
      Metric 4: Visual Gravity (The suction force of the core elements)
      
      Evaluate why this specific visual evokes obsession or "Luxury Authority".
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aestheticDensity: { type: Type.NUMBER, description: "Density score 1-100" },
            visualSilence: { type: Type.NUMBER, description: "Silence score 1-100" },
            emotionalCompression: { type: Type.NUMBER },
            visualGravity: { type: Type.NUMBER },
            cognitionSummary: { type: Type.STRING },
            luxuryAuthority: { type: Type.STRING }
          },
          required: ["aestheticDensity", "visualSilence", "emotionalCompression", "visualGravity", "cognitionSummary", "luxuryAuthority"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(COGNITION_FALLBACK);
    console.error("Aesthetic Cognition Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Atmosphere Universe Generator
 */
app.post("/api/atmosphere-universe", async (req, res) => {
  try {
    const { topic = "Parisian Winter Solitude" } = req.body;

    const prompt = `
      Generate a "Fashion Atmosphere Universe" for the theme: "${topic}".
      Describe the core atmospheric layers:
      1. Lighting Physics (Photometric mood)
      2. Acoustic frequency (The sound of the environment)
      3. Temperature (Psychological thermal level)
      4. Material Pulse (The kinetic feel of the textures)
      
      Return a highly poetic yet structured JSON.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lightingPhysics: { type: Type.STRING },
            acousticFrequency: { type: Type.STRING },
            temperature: { type: Type.STRING },
            materialPulse: { type: Type.STRING },
            universeAtmosphere: { type: Type.STRING }
          },
          required: ["lightingPhysics", "acousticFrequency", "temperature", "materialPulse", "universeAtmosphere"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(ATMOSPHERE_FALLBACK);
    console.error("Atmosphere Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Cognitive Pipeline Status
 * Simulates the status of the autonomous discovery engine.
 */
app.get("/api/pipeline-status", (req, res) => {
  const activeNodes = ["Paris_SS35_Sync", "Milan_Eternity_Archives", "Tokyo_Void_Pulse", "Sensory_Fabric_Scout"];
  res.json({
    status: "ASCENDED",
    nodes: activeNodes,
    ingestionRate: "12.8 TB/hr",
    dnaComplexity: "98.7%",
    aestheticIntegrity: "HIGHEST",
    temporalBreathing: "SYNCED",
    activeSensors: 4200,
    lastDiscovery: "Pre-primitive proportions detected in forgotten 19th-century archive."
  });
});

const SENSORY_FALLBACK = {
  tactilePulse: "Granular, cold, structural",
  psychologicalWeight: 84,
  resonance: "High-frequency silence",
  materialSoul: "Resurrected industrial wool"
};

const LONGEVITY_FALLBACK = {
  timelessnessScore: 91,
  fatigueRisk: 12,
  eraResonance: ["1920s Bauhaus", "2030s Neo-Minimalism"],
  fiveYearRetention: "ASCENDED"
};

const CLIMATE_FALLBACK = {
  globalAnxiety: 64,
  minimalistExpansion: 88,
  luxuryExhaustion: 42,
  emergingAesthetic: "Obsidian Brutalism",
  climateVector: "COOLING_SILENCE"
};

const COUTURE_FALLBACK = {
  structuralPrecision: 98,
  embroideryDensity: 74,
  coutureTension: 91,
  handicraftNarrative: "Each seam is a testament to the erasure of machine interference, focusing on the microscopic irregularities of human touch.",
  luxurySilentIndex: 95
};

const MATERIAL_EMOTION_FALLBACK = {
  emotionalMapping: [
    { material: "Resurrected Wool", emotion: "Quiet Authority", resonance: 92 },
    { material: "Vitreous Silk", emotion: "Dangerous Fragility", resonance: 88 }
  ],
  psychologicalWeight: "Substantial / Existential",
  tactilePhilosophy: "Materials that do not just cover the body, but resonate with its biological frequency."
};

const MASTER_CRITIQUE_FALLBACK = {
  masterVerdict: "A Symphony of Structural Contradictions",
  academicContext: "The silhouette echoes the conceptual destruction of 1980s Rei Kawakubo, yet the material execution is firmly rooted in the bio-digital synthesis of the near future.",
  innovationDepth: "The true innovation lies not in the form, but in the 'Negative Volume' created around the joints.",
  masterRating: 9.8
};

const ATELIER_X_FALLBACK = {
  structuralGravity: "Centrifugal deconstruction around the median axis",
  compositionTension: 94,
  silhouetteArchitecture: "Hyper-articulated shoulders with negative waist vacuum",
  atelierNarrative: "A study in the erasure of biological limitations through structural textile imposition."
};

const BODY_MAPPING_FALLBACK = {
  auraExpansion: 88,
  powerDynamics: "Aggressive / Imperial",
  bodyLanguageShift: "Hyper-verticality with reduced rotational mobility",
  mappingPhilosophy: "Fashion as a secondary skeletal system that dictates the rhythm of existence."
};

const CINEMATIC_AURA_FALLBACK = {
  filmLanguage: "Slow-motion brutalism",
  lightingLogic: "High-contrast chiaroscuro with anamorphic flares",
  cameraMovement: "Statuesque panning with microscopic focus",
  cinematicMood: "A lingering sense of existential luxury."
};

/**
 * Global Aesthetic Climate Analysis
 */
app.post("/api/aesthetic-climate", async (req, res) => {
  try {
    const prompt = `
      Analyze the current Global Aesthetic Climate (2026-2030).
      Evaluate:
      1. Global Anxiety Level vs. Minimalist Expansion
      2. Luxury Exhaustion (Trend saturation)
      3. Emerging Aesthetic Sprouts (Subconscious shifts)
      4. The Climate Vector (The direction of the global aesthetic soul)
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            globalAnxiety: { type: Type.NUMBER },
            minimalistExpansion: { type: Type.NUMBER },
            luxuryExhaustion: { type: Type.NUMBER },
            emergingAesthetic: { type: Type.STRING },
            climateVector: { type: Type.STRING }
          },
          required: ["globalAnxiety", "minimalistExpansion", "luxuryExhaustion", "emergingAesthetic", "climateVector"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(CLIMATE_FALLBACK);
    console.error("Climate Error:", error);
    res.status(500).json({ error: error.message });
  }
});

const MARKET_CORE_FALLBACK = {
  marketSentiment: "Cooling towards logo-heavy maximalism; accelerating towards 'Quiet Power'",
  topTrends: [
    { label: "Structural Tailoring", growth: 84, status: "ASCENDING" },
    { label: "Sheer Layering", growth: 62, status: "STABLE" },
    { label: "Bio-Digital Surface", growth: 92, status: "EMERGING" }
  ],
  luxurySignalStrength: 95,
  buyerPersona: "Strategic, risk-averse but aesthetically hungry",
  demandIntelligence: "High retention for monochrome brutalism; saturation detected in Y2K revival."
};

const STYLE_RANKING_FALLBACK = {
  rankings: [
    { style: "Oversized Tailoring", rank: 1, potential: "HIGH", trajectory: "爆发" },
    { style: "Technical Knitwear", rank: 2, potential: "STABLE", trajectory: "上升" },
    { style: "Deconstructed Leather", rank: 3, potential: "EMERGING", trajectory: "回潮" }
  ],
  marketEmotion: "Calculated Safety with Architectural Aggression",
  commercialVerdict: "Focus on silhouette over surface detail."
};

const TREND_LIFECYCLE_FALLBACK = {
  stage: "EMERGING",
  velocity: "High Acceleration",
  drivers: ["Redefined Volume", "Tactile Silence"],
  lifecycleSummary: "Moving from niche avant-garde adoption to broader luxury recognition."
};

const COMMERCIAL_SCORE_FALLBACK = {
  trendStrength: 92,
  luxuryDensity: 88,
  aestheticLongevity: 95,
  marketAcceptance: 76,
  brandCompatibility: ["Dior", "The Row", "Jil Sander"],
  totalCommercialIndex: 85
};

const MARKET_SEGMENTATION_FALLBACK = {
  luxurySegment: "Ultra-high net worth seeking intellectual isolation",
  streetwearSegment: "Tech-goth subcultures adopting deconstructed luxury",
  minimalistSegment: "Core demographic shifting towards architectural volume",
  globalSentimentMap: "Strong resonance in Paris/Tokyo; emerging in Neo-Dubai"
};

const TREND_HEATMAP_FALLBACK = {
  styles: [
    { name: "Oversized Tailoring", heat: 92, movement: "UP" },
    { name: "Deconstructed Leather", heat: 74, movement: "UP" }
  ],
  globalReach: "Paris, Tokyo, London",
  fatigueRisk: 15
};

const BESTSELLER_PREDICTION_FALLBACK = {
  predictionScore: 88,
  keyDrivers: ["Structural Novelty", "Material Honesty"],
  marketWindow: "Q3 2026 - Q1 2027",
  verdict: "HIGH_POTENTIAL"
};

const SATURATION_FALLBACK = {
  aestheticFatigue: 42,
  saturationWarning: "Minimalist saturation detected in mid-market; luxury moving to 'Aggressive Volume'",
  nextVector: "Architectural Brutalism",
  purityScore: 94
};

/**
 * Professional Market Intelligence Insight (AI-01 Elite)
 */
app.post("/api/professional-market-insight", async (req, res) => {
  try {
    const prompt = `
      As a Global Fashion Intelligence Master (AI-01), provide a high-level strategic insight.
      Think like a Managing Director of a Top Trend Bureau and a Global Buying Director.
      
      Analyze:
      1. Commercial Score (Detailed breakdown of design value)
      2. Trend Momentum (Current lifecycle position and velocity)
      3. Market Segmentation (Specific audience reactions and global sentiment)
      
      Language: Professional, Precise, Elite Fashion Analyst terminology.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commercialScore: {
              type: Type.OBJECT,
              properties: {
                trendStrength: { type: Type.NUMBER },
                luxuryDensity: { type: Type.NUMBER },
                aestheticLongevity: { type: Type.NUMBER },
                marketAcceptance: { type: Type.NUMBER },
                brandCompatibility: { type: Type.ARRAY, items: { type: Type.STRING } },
                totalCommercialIndex: { type: Type.NUMBER }
              },
              required: ["trendStrength", "luxuryDensity", "aestheticLongevity", "marketAcceptance", "brandCompatibility", "totalCommercialIndex"]
            },
            trendMomentum: {
              type: Type.OBJECT,
              properties: {
                stage: { type: Type.STRING },
                velocity: { type: Type.STRING },
                drivers: { type: Type.ARRAY, items: { type: Type.STRING } },
                lifecycleSummary: { type: Type.STRING }
              },
              required: ["stage", "velocity", "drivers", "lifecycleSummary"]
            },
            marketSegmentation: {
              type: Type.OBJECT,
              properties: {
                luxurySegment: { type: Type.STRING },
                streetwearSegment: { type: Type.STRING },
                minimalistSegment: { type: Type.STRING },
                globalSentimentMap: { type: Type.STRING }
              },
              required: ["luxurySegment", "streetwearSegment", "minimalistSegment", "globalSentimentMap"]
            }
          },
          required: ["commercialScore", "trendMomentum", "marketSegmentation"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json({ commercialScore: COMMERCIAL_SCORE_FALLBACK, trendMomentum: TREND_LIFECYCLE_FALLBACK, marketSegmentation: MARKET_SEGMENTATION_FALLBACK });
    res.status(500).json({ error: error.message });
  }
});
app.post("/api/market-intelligence-core", async (req, res) => {
  try {
    const prompt = `
      As the Master Global Fashion Intelligence Core (AI-01), deliver an elite strategic analysis of the luxury landscape.
      Think like a PhD Fashion Historian and a Lead Global Buyer.
      
      Output Strategy:
      - "tailoring volume is entering a softer power phase"
      - "structured minimalism continues gaining traction"
      - "dark luxury silhouettes are approaching saturation"
      
      Focus on:
      1. Market Sentiment (Structural shifts in high-end consumption psychology)
      2. Top Trends (Velocity, Longevity, and Scarcity indices)
      3. Global Buyer Persona (Cognitive profile of market-shaping individuals)
      4. Demand Intelligence (Strategic vectors for high-conversion luxury pieces)
      
      Tone: Absolute professional precision. Master-level industry terminology.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            marketSentiment: { type: Type.STRING },
            topTrends: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  growth: { type: Type.NUMBER },
                  status: { type: Type.STRING }
                },
                required: ["label", "growth", "status"]
              }
            },
            luxurySignalStrength: { type: Type.NUMBER },
            buyerPersona: { type: Type.STRING },
            demandIntelligence: { type: Type.STRING }
          },
          required: ["marketSentiment", "topTrends", "luxurySignalStrength", "buyerPersona", "demandIntelligence"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(MARKET_CORE_FALLBACK);
    console.error("Market Core Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Style Ranking Engine (AI-01)
 */
app.post("/api/style-ranking", async (req, res) => {
  try {
    const prompt = `
      As an AI Style Ranking Engine, rank the current global fashion categories (Coat, Tailoring, Oversized, Draping, Leather, Skirt, Cargo, Knitwear) by market heat and long-term luxury value.
      Determine which styles are: 爆发 (Exploding), 上升 (Rising), 降温 (Cooling), 过时 (Obsolete), or 回潮 (Resurging).
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  style: { type: Type.STRING },
                  rank: { type: Type.NUMBER },
                  potential: { type: Type.STRING },
                  trajectory: { type: Type.STRING }
                },
                required: ["style", "rank", "potential", "trajectory"]
              }
            },
            marketEmotion: { type: Type.STRING },
            commercialVerdict: { type: Type.STRING }
          },
          required: ["rankings", "marketEmotion", "commercialVerdict"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(STYLE_RANKING_FALLBACK);
    console.error("Style Ranking Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Trend Style Heatmap
 */
app.post("/api/trend-heatmap", async (req, res) => {
  try {
    const prompt = `
      Generate a global style heatmap based on current aesthetic shifts.
      Evaluate:
      1. Styles (Heat intensity and movement)
      2. Global Reach (Hubs of influence)
      3. Global Aesthetic Fatigue Risk
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  heat: { type: Type.NUMBER },
                  movement: { type: Type.STRING }
                },
                required: ["name", "heat", "movement"]
              }
            },
            globalReach: { type: Type.STRING },
            fatigueRisk: { type: Type.NUMBER }
          },
          required: ["styles", "globalReach", "fatigueRisk"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(TREND_HEATMAP_FALLBACK);
    console.error("Trend Heatmap Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Bestseller Prediction Engine
 */
app.post("/api/bestseller-prediction", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As a World-Class Fashion Buyer AI, predict if this specific look has "Bestseller" potential.
      Analyze the "Commercial Purity" and "Strategic Silhouette Value".
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictionScore: { type: Type.NUMBER },
            keyDrivers: { type: Type.ARRAY, items: { type: Type.STRING } },
            marketWindow: { type: Type.STRING },
            verdict: { type: Type.STRING }
          },
          required: ["predictionScore", "keyDrivers", "marketWindow", "verdict"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(BESTSELLER_PREDICTION_FALLBACK);
    console.error("Bestseller Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Aesthetic Saturation Detection
 */
app.post("/api/saturation-index", async (req, res) => {
  try {
    const prompt = `
      Analyze the current "Aesthetic Saturation" of the global luxury market.
      Identify what is becoming "Noisy" and what is "Silent".
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aestheticFatigue: { type: Type.NUMBER },
            saturationWarning: { type: Type.STRING },
            nextVector: { type: Type.STRING },
            purityScore: { type: Type.NUMBER }
          },
          required: ["aestheticFatigue", "saturationWarning", "nextVector", "purityScore"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(SATURATION_FALLBACK);
    console.error("Saturation Index Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Couture Intelligence Engine
 */
app.post("/api/couture-intelligence", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an AI Haute Couture Master, analyze the structural precision and "Couture Tension" of this piece.
      
      Analyze:
      1. Structural Precision (The geometric integrity of the tailoring)
      2. Embroidery/Detail Density (The richness of information)
      3. Couture Tension (The psychological pressure within the structure)
      4. Handicraft Narrative (The story of its creation)
      
      Score the "Luxury Silent Index" (How much it speaks without noise).
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            structuralPrecision: { type: Type.NUMBER },
            embroideryDensity: { type: Type.NUMBER },
            coutureTension: { type: Type.NUMBER },
            handicraftNarrative: { type: Type.STRING },
            luxurySilentIndex: { type: Type.NUMBER }
          },
          required: ["structuralPrecision", "embroideryDensity", "coutureTension", "handicraftNarrative", "luxurySilentIndex"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(COUTURE_FALLBACK);
    console.error("Couture Intelligence Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Material Emotion Mapping
 */
app.post("/api/material-emotion-map", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      Create a "Material Emotion Map" for this fashion visual.
      Analyze how the textures and fabrics resonate on a psychological level.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            emotionalMapping: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  material: { type: Type.STRING },
                  emotion: { type: Type.STRING },
                  resonance: { type: Type.NUMBER }
                },
                required: ["material", "emotion", "resonance"]
              }
            },
            psychologicalWeight: { type: Type.STRING },
            tactilePhilosophy: { type: Type.STRING }
          },
          required: ["emotionalMapping", "psychologicalWeight", "tactilePhilosophy"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(MATERIAL_EMOTION_FALLBACK);
    console.error("Material Emotion Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Master Fashion Critique
 */
app.post("/api/master-critique", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As a Dual-Consciousness of a Creative Director and a PhD in Fashion History, provide a "Master Critique" of this look.
      Move beyond surface adjectives. Analyze the "Intellectual Depth" of the design.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            masterVerdict: { type: Type.STRING },
            academicContext: { type: Type.STRING },
            innovationDepth: { type: Type.STRING },
            masterRating: { type: Type.NUMBER }
          },
          required: ["masterVerdict", "academicContext", "innovationDepth", "masterRating"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(MASTER_CRITIQUE_FALLBACK);
    console.error("Master Critique Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Atelier Structural Intelligence
 */
app.post("/api/atelier-structural", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an AI Master of the Atelier, analyze the "Structural Gravity" and "Architecture" of this look.
      Move beyond simple silhouette terms. Analyze the "Atelier Logic" (How it was constructed to challenge human body proportions).
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            structuralGravity: { type: Type.STRING },
            compositionTension: { type: Type.NUMBER },
            silhouetteArchitecture: { type: Type.STRING },
            atelierNarrative: { type: Type.STRING }
          },
          required: ["structuralGravity", "compositionTension", "silhouetteArchitecture", "atelierNarrative"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(ATELIER_X_FALLBACK);
    console.error("Atelier Structural Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Human Body Fashion Mapping
 */
app.post("/api/body-mapping", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      Analyze the "Human Body Fashion Mapping". 
      How does this look change the wearer's aura, power dynamics, and body language?
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            auraExpansion: { type: Type.NUMBER },
            powerDynamics: { type: Type.STRING },
            bodyLanguageShift: { type: Type.STRING },
            mappingPhilosophy: { type: Type.STRING }
          },
          required: ["auraExpansion", "powerDynamics", "bodyLanguageShift", "mappingPhilosophy"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(BODY_MAPPING_FALLBACK);
    console.error("Body Mapping Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Cinematic Fashion Language
 */
app.post("/api/cinematic-analysis", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      Analyze the "Cinematic Language" and campaign potential of this visual.
      Determine the lighting logic, camera movement, and overall film mood.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            filmLanguage: { type: Type.STRING },
            lightingLogic: { type: Type.STRING },
            cameraMovement: { type: Type.STRING },
            cinematicMood: { type: Type.STRING }
          },
          required: ["filmLanguage", "lightingLogic", "cameraMovement", "cinematicMood"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(CINEMATIC_AURA_FALLBACK);
    console.error("Cinematic Analysis Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Professional Fashion Intelligence Report (Document Analysis)
 */
app.post("/api/document-intelligence", async (req, res) => {
  try {
    const { content, type } = req.body;
    if (!content) return res.status(400).json({ error: "Content is required" });

    const prompt = `
      As the ModaUi CORE AI (Master Global Fashion Intelligence Authority), analyze this ${type || 'document'}.
      Extract strategic trends, silhouette shifts, color palettes, and market implications.
      
      Output Tone: Elite, Strategic, Analytical.
      Language: Professional Fashion Intelligence (LVMH Grade).
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt + "\n\nContent: " + content,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            strategicTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
            silhouetteShifts: { type: Type.STRING },
            colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
            marketImplications: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER }
          },
          required: ["title", "strategicTrends", "silhouetteShifts", "colorPalette", "marketImplications", "confidenceScore"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Aesthetic Longevity Engine
 */
app.post("/api/longevity-prediction", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      As an Aesthetic Futurist, predict the longevity and timelessness of this visual.
      
      Metrics:
      1. Timelessness Score (Probability of remaining high-end after 10 years)
      2. Fatigue Risk (How fast will the subconscious tire of this?)
      3. Era Resonance (What historical or future eras does this echo?)
      4. Five-Year Retention Verdict (ARCHIVED, CLASSIC, or ASCENDED)
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timelessnessScore: { type: Type.NUMBER },
            fatigueRisk: { type: Type.NUMBER },
            eraResonance: { type: Type.ARRAY, items: { type: Type.STRING } },
            fiveYearRetention: { type: Type.STRING }
          },
          required: ["timelessnessScore", "fatigueRisk", "eraResonance", "fiveYearRetention"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(LONGEVITY_FALLBACK);
    console.error("Longevity Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Sensory Intelligence Simulation
 */
app.post("/api/sensory-simulation", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Image data is required" });

    const prompt = `
      Simulate the multi-sensory experience of the materials and space within this visual.
      
      1. Tactile Pulse (How does it feel to the touch?)
      2. Psychological Weight (The mental 'gravity' of the look)
      3. Resonance (Acoustic frequency of the material)
      4. Material Soul (The essence of the fabric origin)
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tactilePulse: { type: Type.STRING },
            psychologicalWeight: { type: Type.NUMBER },
            resonance: { type: Type.STRING },
            materialSoul: { type: Type.STRING }
          },
          required: ["tactilePulse", "psychologicalWeight", "resonance", "materialSoul"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(SENSORY_FALLBACK);
    console.error("Sensory Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Designer Personality Engine
 * Evaluates the creative persona and logic of the design mind.
 */
app.post("/api/designer-personality", async (req, res) => {
  try {
    const { brand = "Dior" } = req.body;
    
    const prompt = `
      Analyze the "Creative Consciousness" of the designers behind ${brand}.
      Focus on their psychological creative logic:
      - How they handle restraint vs. expression.
      - Their specific "Visual Signature" of tension.
      - Their emotional relationship with the human body.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            persona: { type: Type.STRING },
            philosophy: { type: Type.STRING },
            creativeLogic: { type: Type.STRING },
            authorityLevel: { type: Type.NUMBER }
          },
          required: ["persona", "philosophy", "creativeLogic", "authorityLevel"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(DESIGNER_PERSONA_FALLBACK);
    console.error("Designer Persona Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Global Fashion Intelligence Feed
 * Uses Google Search grounding to discover real-time trends.
 */
const FEED_FALLBACK = [
  {
    title: "Architectural Sculpting in SS26",
    description: "Parisian houses are shifting from fluid silks toward rigid, sculptural silhouettes that treat clothing as wearable architecture.",
    insight: "The tension between soft human form and brutalist external structure is the defining visual language of the decade.",
    sentiment: "Dominant / High-End",
    urgency: 9
  },
  {
    title: "Carbon-Neutral Avant-Garde",
    description: "Innovation in mycelium leather and algae-based polymers reaching couture-level refinement.",
    insight: "Sustainability is no longer a niche; it is the fundamental constraint driving all creative innovation in the luxury sector.",
    sentiment: "Hyper-Growth",
    urgency: 10
  },
  {
    title: "Quiet Luxury 2.0: The Intellectual Turn",
    description: "Emphasis on hidden technical details, bespoke internal finishes, and non-branded craftsmanship.",
    insight: "Wealth is becoming quieter. The 'if you know, you know' factor is now embedded in the weave itself, not the logo.",
    sentiment: "Stable / Mature",
    urgency: 7
  },
  {
    title: "The Return of Hyper-Textured Monochromes",
    description: "Designers are using single-color palettes but with extreme variations in texture—from high-gloss latex to deeply weathered wool.",
    insight: "Monochrome is the canvas; texture is the information. Visual depth is replacing color contrast.",
    sentiment: "Rising",
    urgency: 8
  }
];

let cachedFeed: any = null;
let lastCacheTime = 0;
const CACHE_TTL = 1000 * 60 * 60; // Cache for 1 hour

app.post("/api/intelligence-feed", async (req, res) => {
  try {
    const { topic = "latest fashion week trends 2026", region = "Paris", forceRefresh = false } = req.body;
    
    // Return cached data if available and fresh
    const now = Date.now();
    if (!forceRefresh && cachedFeed && (now - lastCacheTime < CACHE_TTL)) {
      console.log("Serving cached intelligence feed.");
      return res.json(cachedFeed);
    }

    const prompt = `
      Discover and analyze the top 15 global fashion signals currently trending in ${region} related to ${topic}.
      Focus on "Quiet Luxury", "Avant-Garde silhouettes", "Sustainable high-fashion", and "Digital Couture".
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              insight: { type: Type.STRING, description: "Deep fashion director's insight" },
              sentiment: { type: Type.STRING },
              urgency: { type: Type.NUMBER, description: "Trend urgency 1-10" }
            },
            required: ["title", "description", "insight", "sentiment", "urgency"]
          }
        }
      }
    }));

    const result = {
      data: JSON.parse(response.text || "[]"),
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };

    // Update Cache
    cachedFeed = result;
    lastCacheTime = Date.now();

    res.json(result);
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || 
                       error.message?.includes("429") || 
                       error.message?.includes("RESOURCE_EXHAUSTED") ||
                       errorString.includes("429") ||
                       errorString.includes("RESOURCE_EXHAUSTED");
                       
    if (isRateLimit) {
      console.log("Using fallback feed due to quota limits.");
      return res.json({ data: FEED_FALLBACK, grounding: [], isFallback: true });
    }
    
    console.error("Intelligence Feed Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Signal-X: Global Style Pulse & Intelligence Network
 */
const STYLE_PULSE_FALLBACK = [
  { city: "Paris", mood: "Sacred Structure", silhouette: "Vertical Brutalism", temperature: "Cold", signals: 98 },
  { city: "Tokyo", mood: "Silent Technicality", silhouette: "Deconstructed Volume", temperature: "Foggy", signals: 92 },
  { city: "Milan", mood: "Aggressive Luxury", silhouette: "Power Tailoring", temperature: "Warm Obsidian", signals: 85 },
  { city: "Seoul", mood: "Fluid Future", silhouette: "Elastic Minimalism", temperature: "Silver", signals: 94 }
];

const EARLY_SIGNALS_FALLBACK = [
  { signal: "Negative Waist Vacuum", origin: "Niche Avant-Garde", status: "EMERGING", frequency: 12 },
  { signal: "Obsidian Sheer Layering", origin: "Paris Showrooms", status: "ACCELERATING", frequency: 45 },
  { signal: "Biomorphic Shoulder Growth", origin: "Tokyo Subculture", status: "萌芽", frequency: 8 }
];

app.post("/api/global-style-pulse", async (req, res) => {
  try {
    const prompt = `
      Generate a Global Style Pulse for the fashion capitals (Paris, Milan, Tokyo, Seoul, London, NY).
      For each city, define its current "Aesthetic Mood", "Dominant Silhouette", and "Luxury Temperature".
      Include a "Signal Strength" score 0-100.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              city: { type: Type.STRING },
              mood: { type: Type.STRING },
              silhouette: { type: Type.STRING },
              temperature: { type: Type.STRING },
              signals: { type: Type.NUMBER }
            },
            required: ["city", "mood", "silhouette", "temperature", "signals"]
          }
        }
      }
    }));

    res.json(JSON.parse(response.text || "[]"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(STYLE_PULSE_FALLBACK);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/early-signals", async (req, res) => {
  try {
    const prompt = `
      Identify 3-5 "Early Signal" seeds in current fashion (e.g., repeating small changes in neckline, neck height, pocket placement, or fabric tension) before they hit the mainstream.
      Label them with an origin and frequency index.
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              signal: { type: Type.STRING },
              origin: { type: Type.STRING },
              status: { type: Type.STRING },
              frequency: { type: Type.NUMBER }
            },
            required: ["signal", "origin", "status", "frequency"]
          }
        }
      }
    }));

    res.json(JSON.parse(response.text || "[]"));
  } catch (error: any) {
    const errorString = JSON.stringify(error);
    const isRateLimit = error.status === 429 || error.message?.includes("429") || errorString.includes("429") || errorString.includes("RESOURCE_EXHAUSTED");
    if (isRateLimit) return res.json(EARLY_SIGNALS_FALLBACK);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Signal-X Strategic Intelligence
 */
app.post("/api/signal-x-strategic", async (req, res) => {
  try {
    const prompt = `
      As the Master Intelligence Core (AI-01 Signal-X), provide a strategic "Compression Report".
      Reduce the complex world of fashion into 4 core labels (e.g., "Soft Authority", "Silent Structure").
      Include identification of "Market Gaps" and "Fashion Risk Warnings" (e.g., trend collapse points).
    `;

    const response = await generateWithRetry(() => ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            compressionLabels: { type: Type.ARRAY, items: { type: Type.STRING } },
            marketGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            riskWarnings: { type: Type.ARRAY, items: { type: Type.STRING } },
            dominantTemperature: { type: Type.STRING },
            opportunityVector: { type: Type.STRING }
          },
          required: ["compressionLabels", "marketGaps", "riskWarnings", "dominantTemperature", "opportunityVector"]
        }
      }
    }));

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ModaUi Intelligence Engine running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

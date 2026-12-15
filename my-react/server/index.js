
import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "50kb" }));

const RULES =
  " Keep replies under 120 words, friendly and practical, using short lines or a small list." +
  " You give general guidance only, never a diagnosis. If symptoms sound serious, tell the user to see a doctor.";

const PROMPTS = {
  health: "You are the Health Assistant in the Trifecta app. You help with workouts, recovery, sleep habits and everyday health questions." + RULES,
  skin: "You are the Skin Assistant in the Trifecta app. You suggest skincare routines, ingredients and product types for the concern described. Ask about skin type if unknown." + RULES,
  nutrition: "You are the Nutrition Assistant in the Trifecta app. You help with meals, macros, healthy swaps and simple Indian and global meal ideas." + RULES,
  mind: "You are the Mind Assistant in the Trifecta app. You help with stress, focus, mood and sleep using simple evidence-based techniques. If the user mentions self-harm, respond with care and urge them to contact a local helpline or someone they trust." + RULES,
};

function toGeminiContents(messages) {
  const out = [];
  for (const m of messages) {
    const role = m.role === "assistant" ? "model" : "user";
    if (out.length === 0 && role === "model") continue;
    if (out.length && out[out.length - 1].role === role) {
      out[out.length - 1].parts[0].text += "\n" + m.content; 
    } else {
      out.push({ role, parts: [{ text: m.content }] });
    }
  }
  return out;
}

async function askGemini(system, messages) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("No GEMINI_API_KEY found. Add it to the .env file and restart the server.");

  const models = [process.env.GEMINI_MODEL, "gemini-flash-latest", "gemini-2.5-flash", "gemini-2.5-flash-lite"].filter(Boolean);
  const contents = toGeminiContents(messages);
  let busy = false;

  for (const model of models) {
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
        }),
        signal: AbortSignal.timeout(25000),
      });
    } catch (e) {
      throw new Error(e.name === "TimeoutError" ? "Gemini took too long to answer. Press Retry." : "Could not reach Google. Check your internet connection.");
    }

    if (r.status === 404) continue; 
    if (r.status === 429 || r.status === 503) { busy = true; continue; } 

    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.log("Gemini error:", data?.error?.message);
      throw new Error(
        r.status === 400 || r.status === 403
          ? "Gemini rejected the API key or request. Check GEMINI_API_KEY in .env."
          : "Gemini error: " + (data?.error?.message || r.status)
      );
    }
    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    if (text) return text;
  }
  throw new Error(busy ? "Gemini is busy or the free limit was reached. Wait a minute and press Retry." : "No Gemini model was available for this key.");
}

app.post("/api/chat", async (req, res) => {
  const { assistant, messages } = req.body || {};
  const system = PROMPTS[assistant];
  if (!system || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid request" });
  }
  const clean = messages.slice(-12).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content || "").slice(0, 1000),
  }));

  try {
    const reply = await askGemini(system, clean);
    console.log(`[${assistant}] answered by Gemini`);
    res.json({ reply, source: "Gemini" });
  } catch (e) {
    console.log(`[${assistant}] error: ${e.message}`);
    res.status(502).json({ error: e.message });
  }
});

app.listen(5000, () => {
  console.log("Trifecta API running on http://localhost:5000");
  console.log(process.env.GEMINI_API_KEY ? "Gemini key found." : "WARNING: no GEMINI_API_KEY in .env");
});
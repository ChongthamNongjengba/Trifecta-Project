import "dotenv/config";

const key = process.env.GEMINI_API_KEY;
console.log("Key length:", key?.length, "| starts with:", key?.slice(0, 4));

const start = Date.now();
try {
  const r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Say hello in 5 words" }] }] }),
      signal: AbortSignal.timeout(60000),
    }
  );
  console.log("Status:", r.status, "after", Date.now() - start, "ms");
  console.log((await r.text()).slice(0, 500));
} catch (e) {
  console.log("FAILED:", e.name, "-", e.message, "-", e.cause?.code || e.cause?.message || "");
}
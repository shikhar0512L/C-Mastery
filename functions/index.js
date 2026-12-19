const { onRequest } = require("firebase-functions/v2/https");
const fetch = require("node-fetch");

const ONLINE_COMPILER_API_KEY = process.env.ONLINECOMPILER_API_KEY;

exports.api = onRequest(async (req, res) => {
  // CORS headers (optional, same-origin hosting ke liye zaroori nahi par safe hai)
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!ONLINE_COMPILER_API_KEY) {
    res.status(500).json({ error: "Compiler API key not configured" });
    return;
  }

  try {
    const upstream = await fetch("https://api.onlinecompiler.io/api/run-code-sync/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: ONLINE_COMPILER_API_KEY,
      },
      body: JSON.stringify(req.body),
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(502).json({ error: "Compiler upstream failed" });
  }
});
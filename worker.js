const GEMINI_MODELS = new Set([
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash"
]);

const OPENAI_MODELS = new Set([
  "gpt-4o-mini",
  "gpt-4o",
  "gpt-4.1-mini"
]);

function toGeminiPayload(openAiPayload) {
  const msgs = Array.isArray(openAiPayload?.messages) ? openAiPayload.messages : [];
  const systemParts = [];
  const contents = [];

  for (const m of msgs) {
    if (!m) continue;
    if (m.role === "system") {
      if (typeof m.content === "string" && m.content.trim()) {
        systemParts.push({ text: m.content });
      }
      continue;
    }
    const role = m.role === "assistant" ? "model" : "user";
    const parts = [];
    if (typeof m.content === "string") {
      parts.push({ text: m.content });
    } else if (Array.isArray(m.content)) {
      for (const item of m.content) {
        if (item?.type === "text" && item.text) {
          parts.push({ text: item.text });
        } else if (item?.type === "image_url" && item.image_url?.url) {
          const match = String(item.image_url.url).match(/^data:([^;]+);base64,(.+)$/);
          if (match) {
            parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
          }
        }
      }
    }
    if (parts.length) contents.push({ role, parts });
  }

  const out = {
    contents,
    generationConfig: {
      temperature: openAiPayload?.temperature ?? 0.65,
      maxOutputTokens: openAiPayload?.max_tokens ?? 2048
    }
  };
  if (systemParts.length) {
    out.systemInstruction = { parts: systemParts };
  }
  return out;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowOrigin =
      origin === "https://mohamed-emad-2027.github.io" ||
      origin.startsWith("http://localhost") ||
      origin.startsWith("http://127.0.0.1")
        ? origin
        : "https://mohamed-emad-2027.github.io";

    const corsHeaders = {
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
    }

    const body = await request.json();
    const payload = body?.payload || {};
    const wantStream = Boolean(body?.stream);

    // 1) If GEMINI_API_KEY is stored in Cloudflare Secrets, route to Google Gemini
    if (env.GEMINI_API_KEY) {
      const safeGeminiModel = GEMINI_MODELS.has(body?.model) ? body.model : "gemini-2.5-flash";
      const geminiBody = payload?.contents ? payload : toGeminiPayload(payload);
      if (safeGeminiModel === "gemini-2.5-flash") {
        geminiBody.generationConfig = {
          ...(geminiBody.generationConfig || {}),
          thinkingConfig: { thinkingBudget: 0 }
        };
      }

      const action = wantStream ? "streamGenerateContent?alt=sse" : "generateContent";
      const gHeaders = {
        "Content-Type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY
      };
      const gBody = JSON.stringify(geminiBody);
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${safeGeminiModel}:${action}`;
      let geminiRes = await fetch(geminiUrl, { method: "POST", headers: gHeaders, body: gBody });
      if (!geminiRes.ok && env.GEMINI_API_KEY.startsWith("AQ.") && (geminiRes.status === 401 || geminiRes.status === 403 || geminiRes.status === 404)) {
        const vertexUrl = `https://aiplatform.googleapis.com/v1beta1/publishers/google/models/${safeGeminiModel}:${action}`;
        geminiRes = await fetch(vertexUrl, { method: "POST", headers: gHeaders, body: gBody });
      }

      const headers = new Headers(corsHeaders);
      headers.set("Content-Type", geminiRes.headers.get("Content-Type") || "application/json");
      return new Response(geminiRes.body, { status: geminiRes.status, headers });
    }

    // 2) If OPENAI_API_KEY is stored in Cloudflare Secrets, route to OpenAI
    if (env.OPENAI_API_KEY) {
      const safeOpenAiModel = OPENAI_MODELS.has(body?.model) ? body.model : "gpt-4o-mini";
      const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({ ...payload, model: safeOpenAiModel, stream: wantStream })
      });

      const headers = new Headers(corsHeaders);
      headers.set("Content-Type", openaiRes.headers.get("Content-Type") || "application/json");
      return new Response(openaiRes.body, { status: openaiRes.status, headers });
    }

    // 3) Keyless server-side fallback race (bypasses browser CORS when no secret key is set yet)
    const freePayload = {
      model: "gpt-4o-mini",
      messages: payload.messages || [],
      temperature: payload.temperature ?? 0.65,
      stream: false
    };

    try {
      const freeRes = await Promise.any([
        fetch("https://api.llm7.io/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(freePayload)
        }).then(r => (r.ok ? r : Promise.reject(r.status))),
        fetch("https://text.pollinations.ai/openai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...freePayload, model: "openai" })
        }).then(r => (r.ok ? r : Promise.reject(r.status))),
        fetch("https://ai.hackclub.com/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...freePayload, model: "qwen/qwen3-32b" })
        }).then(r => (r.ok ? r : Promise.reject(r.status)))
      ]);

      const headers = new Headers(corsHeaders);
      headers.set("Content-Type", "application/json");
      return new Response(freeRes.body, { status: freeRes.status, headers });
    } catch (_) {
      return new Response(
        JSON.stringify({ error: { message: "All upstream AI servers are busy. Add GEMINI_API_KEY or OPENAI_API_KEY in Cloudflare Secrets." } }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
  }
};

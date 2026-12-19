const MODEL_MAP = {
  "gemini-2.5-flash": "gemini-3.5-flash-lite",
  "gemini-2.5-pro": "gemini-3.8-flash",
  "gemini-2.0-flash": "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite": "gemini-3.5-flash-lite",
  "gemini-3.5-flash-lite": "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite": "gemini-3.1-flash-lite",
  "gemini-3.8-flash": "gemini-3.8-flash"
};

const FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-2.5-flash-lite"
];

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
        if (item?.type === "text" && item.text) parts.push({ text: item.text });
        else if (item?.type === "image_url" && item.image_url?.url) {
          const match = String(item.image_url.url).match(/^data:([^;]+);base64,(.+)$/);
          if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
        }
      }
    }
    if (parts.length) contents.push({ role, parts });
  }

  const out = {
    contents,
    generationConfig: {
      maxOutputTokens: openAiPayload?.max_tokens ?? 2048
    }
  };
  if (systemParts.length) out.systemInstruction = { parts: systemParts };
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
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const apiKey = String(env.GEMINI_API_KEY || "").trim();

    if (request.method === "GET") {
      if (!apiKey) {
        return Response.json({ ok: false, error: "GEMINI_API_KEY missing" }, { headers: corsHeaders });
      }
      for (const m of FALLBACK_MODELS) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({ contents: [{ parts: [{ text: "Say OK" }] }] })
        });
        const text = await r.text();
        if (r.ok) {
          return new Response(JSON.stringify({ ok: true, model: m, status: r.status }, null, 2), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" }
          });
        }
        if (r.status !== 404 && r.status !== 400 && r.status !== 403) {
          return new Response(JSON.stringify({ ok: false, model: m, status: r.status, response: text.slice(0, 300) }, null, 2), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" }
          });
        }
      }
      return Response.json({ ok: false, error: "No active model accepted the request" }, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
    }

    if (!apiKey) {
      return Response.json({ error: { message: "No GEMINI_API_KEY configured." } }, { status: 500, headers: corsHeaders });
    }

    const body = await request.json();
    const payload = body?.payload || {};
    const wantStream = Boolean(body?.stream);
    const primary = MODEL_MAP[body?.model] || "gemini-3.5-flash-lite";
    const modelsToTry = [primary, ...FALLBACK_MODELS.filter(m => m !== primary)];

    const geminiBody = payload?.contents ? { ...payload } : toGeminiPayload(payload);
    if (geminiBody.generationConfig) {
      delete geminiBody.generationConfig.thinkingConfig;
    }

    const gHeaders = { "Content-Type": "application/json", "x-goog-api-key": apiKey };
    const gBody = JSON.stringify(geminiBody);
    const actions = wantStream ? ["streamGenerateContent?alt=sse", "generateContent"] : ["generateContent"];

    let lastRes = null;
    for (const modelName of modelsToTry) {
      for (const action of actions) {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:${action}`, {
          method: "POST",
          headers: gHeaders,
          body: gBody
        });
        lastRes = res;
        if (res.ok) {
          const headers = new Headers(corsHeaders);
          headers.set("Content-Type", res.headers.get("Content-Type") || "application/json");
          return new Response(res.body, { status: res.status, headers });
        }
        if (res.status !== 404 && res.status !== 403 && res.status !== 400) break;
      }
    }

    const headers = new Headers(corsHeaders);
    headers.set("Content-Type", lastRes?.headers.get("Content-Type") || "application/json");
    return new Response(lastRes ? lastRes.body : JSON.stringify({ error: { message: "Upstream failed" } }), {
      status: lastRes ? lastRes.status : 502,
      headers
    });
  }
};

// Optional: turns the assistant into a hosted generative model (Cloudflare Worker).
// 1) Create a Worker, paste this file, add secret ANTHROPIC_API_KEY, and bind KNOWLEDGE as a text var
//    containing assistant/KNOWLEDGE.md. 2) In index.html, before js/assistant.js add:
//    <script>window.SONARE_AI={endpoint:"https://YOUR-WORKER.workers.dev"}</script>
// If the Worker fails or is slow (9 s), the site silently uses the built-in answers. Never put the API key in the website.
const ALLOW = "https://YOUR-SITE-DOMAIN"; // restrict to the real site
const cors = o => ({ "Access-Control-Allow-Origin": o === ALLOW ? o : ALLOW, "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" });
export default {
  async fetch(req, env) {
    const o = req.headers.get("Origin") || "";
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(o) });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
    const { question = "", history = [], name = "" } = await req.json().catch(() => ({}));
    if (!question || question.length > 300) return new Response("Bad request", { status: 400, headers: cors(o) });
    const system = `You are the website assistant for Dr. Hemant Shyam Sonare. Answer ONLY from the knowledge below. Be warm, concise (under 120 words), plain text, no markdown. If the answer is not in the knowledge, say you do not have it and suggest WhatsApp 98609 30380. Never invent facts, fees or dates. Give no political opinions or personal-life details. You are not Dr. Sonare.${name ? " The visitor's name is " + name + "." : ""}\n\nKNOWLEDGE:\n${env.KNOWLEDGE}`;
    const messages = history.slice(-8).filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").map(m => ({ role: m.role, content: m.content.slice(0, 1200) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") messages.push({ role: "user", content: question });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: env.MODEL || "claude-sonnet-5-5", max_tokens: 400, system, messages })
    });
    if (!r.ok) return new Response("Upstream error", { status: 502, headers: cors(o) });
    const j = await r.json();
    const answer = (j.content || []).filter(c => c.type === "text").map(c => c.text).join("\n\n");
    return new Response(JSON.stringify({ answer }), { headers: { ...cors(o), "Content-Type": "application/json" } });
  }
};

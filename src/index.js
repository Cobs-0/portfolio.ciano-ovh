const ALLOWED_ORIGIN = "https://portfolio.ciano.ovh";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (url.pathname !== "/api/contact") {
      return new Response("Not found", { status: 404, headers: corsHeaders() });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: corsHeaders() });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400, headers: corsHeaders() });
    }

    if (String(body.website || "").trim()) {
      return Response.json({ ok: true }, { status: 200, headers: corsHeaders() });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const topic = String(body.topic || "General").trim();
    const message = String(body.message || "").trim();
    const mode = body.mode === "film" ? "film" : "cs";

    if (!name || !email || !message || !EMAIL_RE.test(email)) {
      return Response.json({ error: "Invalid form fields" }, { status: 400, headers: corsHeaders() });
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <contact@mail.ciano.ovh>",
        to: ["cianob7@gmail.com"],
        reply_to: email,
        subject: `[portfolio.ciano.ovh · ${mode}] ${topic} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Mode: ${mode}`,
          `Topic: ${topic}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!resendRes.ok) {
      return Response.json({ error: "Upstream mail error" }, { status: 502, headers: corsHeaders() });
    }

    return Response.json({ ok: true }, { status: 200, headers: corsHeaders() });
  },
};

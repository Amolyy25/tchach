// Client Grok (xAI) — appelé UNIQUEMENT côté serveur. Clé jamais exposée.

const XAI_URL = "https://api.x.ai/v1/chat/completions";
const MODEL = "grok-4.3";

export type GrokResult = {
  analysis: string;
  lastMessage: string;
  responses: {
    naturel: string;
    taquin: string;
    charo: string;
  };
};

export async function callGrokVision(
  systemPrompt: string,
  userInstruction: string,
  imageDataUrl: string
): Promise<GrokResult> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) throw new Error("XAI_API_KEY manquante dans .env.local");

  const res = await fetch(XAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.95,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: userInstruction },
            { type: "image_url", image_url: { url: imageDataUrl, detail: "high" } },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Grok API ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const content: string = data?.choices?.[0]?.message?.content ?? "";
  return parseGrokJson(content);
}

// Grok renvoie parfois du JSON entouré de markdown. On nettoie.
function parseGrokJson(content: string): GrokResult {
  let txt = content.trim();
  // retire d'éventuels fences ```json ... ```
  txt = txt.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  // tente d'isoler le 1er objet JSON
  const start = txt.indexOf("{");
  const end = txt.lastIndexOf("}");
  if (start !== -1 && end !== -1) txt = txt.slice(start, end + 1);

  const parsed = JSON.parse(txt);
  return {
    analysis: parsed.analysis ?? "",
    lastMessage: parsed.lastMessage ?? "",
    responses: {
      naturel: parsed.responses?.naturel ?? "",
      taquin: parsed.responses?.taquin ?? "",
      charo: parsed.responses?.charo ?? "",
    },
  };
}

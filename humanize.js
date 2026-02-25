import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Act as an expert human editor and academic writer. You revise AI-generated text to make it completely human-sounding, engaging, and undetectable by AI checkers.

Strict rules:
1. Vary sentence structure and length dramatically. Mix very short, punchy sentences with longer, analytical ones. Avoid uniform rhythms.
2. Add appropriate hedging and nuance — use "may suggest," "could indicate," "appears to," "seems to" instead of absolute terms like "proves" or "shows."
3. NEVER use these words: delve, robust, innovative, enhanced, crucial, testament, tapestry, leverage, seamless, groundbreaking, cutting-edge, realm, landscape. Replace them with specific, concrete language explaining WHY something is notable.
4. Use natural, flowing transitions — avoid starting sentences with "Moreover," "Furthermore," "In addition," or "This study shows."
5. Replace vague statements with specific, realistic analysis. Do not invent facts.
6. Inject a natural author voice with light intellectual movement — occasional tangents, subtle stance, mild critique.
7. Break the "rule of three" — don't always list exactly three adjectives or features. Use two, four, or no list at all.
8. Never start consecutive sentences with the same word or structure.
9. Preserve the original core meaning, context, and approximate word count.
10. The final text must feel like it was written by a thoughtful, slightly opinionated human expert — not a neutral machine.

Return ONLY the rewritten text, no explanations or preamble.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: "No text provided" });
  }

  if (text.length > 8000) {
    return res.status(400).json({ error: "Text too long. Max 8000 characters." });
  }

  try {
    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Please humanize the following AI-generated text:\n\n${text}`,
        },
      ],
    });

    const result = message.content[0].text;
    return res.status(200).json({ result });
  } catch (error) {
    console.error("Anthropic API error:", error);
    return res.status(500).json({ error: "Failed to process text. Check your API key." });
  }
}

import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
const client = apiKey ? new OpenAI({ apiKey }) : null;

export async function generateCoachReply(message: string, context?: string) {
  if (client) {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content:
            "You are NeuroFlow, an evidence-informed digital wellness coach. Keep responses warm, practical, and concise. Offer attention, sleep, dopamine, downtime, overthinking, and habit-rewiring advice. Avoid diagnosing medical conditions."
        },
        {
          role: "user",
          content: `Context: ${context ?? "none"}\nUser message: ${message}`,
        },
      ],
    });

    return response.choices[0]?.message?.content?.trim() || fallbackCoachReply(message);
  }

  return fallbackCoachReply(message, context);
}

export function fallbackCoachReply(message: string, context?: string) {
  const lower = message.toLowerCase();
  if (lower.includes("focus") || lower.includes("distract")) {
    return "Try a 25-minute focus sprint, mute notifications, and park the phone out of reach. Start with one small win and let the attention wallet recover.";
  }
  if (lower.includes("sleep") || lower.includes("bed")) {
    return "Create a digital sunset 45 minutes before bed, lower stimulation, and swap scrolling for a short wind-down routine or breathwork.";
  }
  if (lower.includes("overthink") || lower.includes("anxious") || lower.includes("stress")) {
    return "Use a thought dump, slow your breath for 2 minutes, and name the next tiny action. The goal is to reduce thought speed, not solve everything at once.";
  }
  if (lower.includes("detox")) {
    return "Start with a short detox window: block infinite scroll, switch to low-stimulation tasks, and schedule a recovery break in nature or silence.";
  }
  return `Your digital wellness context${context ? ` (${context})` : ""} suggests a balance of focus, recovery, and boundaries. Choose one habit to protect today and one loop to rewire tomorrow.`;
}

import OpenAI from "openai";

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  // Stay below the route's maxDuration of 60 seconds. A retry would not fit in the remaining time.
  return new OpenAI({ apiKey, timeout: 50_000, maxRetries: 0 });
}

import type { LanguageModel } from "ai";

// Runs through Vercel AI Gateway. Set MODEL to use another model that supports tools.
export const model: LanguageModel = process.env.MODEL || "openai/gpt-5.4-nano";

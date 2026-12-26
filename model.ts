import type { LanguageModel } from "ai";

// Runs through Vercel AI Gateway. Set MODEL to use another model that supports tools.
export const model: LanguageModel = process.env.MODEL || "anthropic/claude-haiku-5.5";

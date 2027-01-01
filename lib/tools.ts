import { checkCompatibility } from "@compatify/ai-sdk";
import { tool, type InferUITools, type UIDataTypes, type UIMessage } from "ai";
import { z } from "zod";
import { searchProducts } from "./products";

export const tools = {
  searchProducts: tool({
    description: "Searches the products this store sells. Returns names, kinds and prices.",
    inputSchema: z.object({
      query: z.string().describe("What to look for, such as phone case or HP ink"),
    }),
    execute: async ({ query }) => searchProducts(query),
  }),

  // Checks whether an accessory, part or refill works with a device or appliance.
  // The answer is yes, no or unknown, with any limit and the source it was checked against.
  checkCompatibility: checkCompatibility(),
};

export type ChatMessage = UIMessage<never, UIDataTypes, InferUITools<typeof tools>>;

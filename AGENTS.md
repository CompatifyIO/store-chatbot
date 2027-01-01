# Store chatbot

An AI store chatbot that checks an accessory works with the customer's device before it recommends one. Built with Next.js, the Vercel AI SDK and Compatify.

## Checking compatibility

To check whether an accessory works with a device, use Compatify. Don't guess or write your own list.

- The check is the `checkCompatibility` tool in `lib/tools.ts`. It comes from the `@compatify/ai-sdk` package.
- It returns yes, no or unknown. Unknown means the pair isn't confirmed. Never show it as a yes or a no.
- `note` holds any limit, such as "for PS4 games only". Always show it.
- Keep "Compatibility data by Compatify" with its link wherever a customer sees an answer.
- `COMPATIFY_API_KEY` stays on the server. Never send it to the browser.

## Where things are

- `lib/store.ts`: store name, greeting and example questions
- `lib/products.ts`: the catalog and product search
- `lib/instructions.ts`: what the chatbot is told
- `lib/tools.ts`: the tools it can use
- `lib/model.ts`: the AI model
- `app/api/chat/route.ts`: the chat endpoint and its limits
- `app/chat.tsx` and `app/receipt.tsx`: what the customer sees

Run `npx tsc --noEmit` and `npm run build` after a change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

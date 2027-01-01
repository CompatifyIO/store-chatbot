# Store chatbot

An AI shopping assistant that checks an item works with the customer's device before it recommends it. A customer asks "Will HP 67XL ink work in my DeskJet 2755e?" and gets a yes, a no or "couldn't confirm", with the source it was checked against.

Built with [Next.js](https://nextjs.org), the [Vercel AI SDK](https://ai-sdk.dev) and [Compatify](https://compatify.io).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCompatifyIO%2Fstore-chatbot&project-name=store-chatbot&repository-name=store-chatbot&env=COMPATIFY_API_KEY&envDescription=Your%20Compatify%20API%20key&envLink=https%3A%2F%2Fcompatify.io%2Fsignup)

## Deploy it

1. Get a Compatify API key at https://compatify.io/signup
2. Click **Deploy with Vercel** and paste the key when it asks for `COMPATIFY_API_KEY`

On Vercel the AI model runs through [AI Gateway](https://vercel.com/docs/ai-gateway) on your own account, so there is no second key to add. Vercel needs a payment method on your account first, even for its free monthly credit.

The default model is in Vercel's free tier. For a stronger one, buy AI Gateway credits and set `MODEL`, such as `anthropic/claude-haiku-5.5`.

If the chat says "Something went wrong", check those two things first. The exact error is in your Vercel logs.

## Run it on your computer

You need Node 20.9 or later.

1. Copy `.env.example` to `.env.local`
2. Fill in `COMPATIFY_API_KEY` and `AI_GATEWAY_API_KEY`
3. Run `npm install`, then `npm run dev`
4. Open http://localhost:3000

## Make it yours

| Change | File |
| --- | --- |
| Store name, greeting and example questions | `lib/store.ts` |
| Products and prices | `lib/products.ts` |
| What the chatbot is told | `lib/instructions.ts` |
| AI model | `lib/model.ts` |
| Colors and layout | `app/globals.css` |

The products and prices are samples. Use full product names with the model number, because the check depends on them.

## How the check works

The assistant has two tools. `searchProducts` looks in your catalog. `checkCompatibility` asks Compatify about one item and one device. It comes from the [@compatify/ai-sdk](https://www.npmjs.com/package/@compatify/ai-sdk) package:

```ts
import { checkCompatibility } from "@compatify/ai-sdk";

export const tools = {
  checkCompatibility: checkCompatibility(),
};
```

| Answer | What the customer sees |
| --- | --- |
| yes | It works |
| no | It doesn't work |
| unknown | Couldn't confirm |

If a yes has a limit, such as a drive that runs PS4 games but not PS5 games, the customer sees that too.

Unknown is not a no. It means Compatify hasn't confirmed that pair, so the assistant says so instead of guessing.

## Before you open it to the public

- **Limit how much one visitor can ask.** Every message uses your AI and Compatify accounts. The app limits the length of each chat, not the number of visitors. [Vercel Firewall](https://vercel.com/docs/vercel-firewall) can add a limit for `/api/chat`.
- **Keep your keys on the server.** Never put them in the page.
- **Keep "Compatibility data by Compatify" with its link** wherever a customer sees an answer. See the [Terms of Data Use](https://compatify.io/terms).

## Links

- [Add a compatibility check to your AI shopping assistant](https://github.com/CompatifyIO/compatify-plugin/blob/main/shopping-assistant-compatibility-check.md)
- [More guides](https://github.com/CompatifyIO/compatify-plugin#build-it-into-your-app)
- [Full API docs](https://compatify.io/docs)
- Questions: hello@compatify.io

The code is free to use under the MIT license. Compatify's service and data have their own [terms](https://compatify.io/terms).

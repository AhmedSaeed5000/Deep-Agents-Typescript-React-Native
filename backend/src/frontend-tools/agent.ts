// Frontend Tools and Components as Tools, step "Wire CopilotKit middleware into your agent", TypeScript tab
// (https://docs.copilotkit.ai/react-native/deepagents/frontend-tools, .../generative-ui/tool-based), verbatim:
import { createMiddleware } from "langchain";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { z } from "zod";

export const yourStateMiddleware = createMiddleware({
  name: "YourAgentState",
  stateSchema: z.object({
    yourAdditionalProperty: z.string().optional(),
  }),
});

// Pass both middlewares when constructing the agent:
// createDeepAgent({ middleware: [yourStateMiddleware, copilotkitMiddleware], ... })

// ADDED: the TypeScript tab stops at the comment above: no createDeepAgent call, no model and no system
// prompt (FINDINGS.md #10). The call below follows that comment; the model is the one every other
// TypeScript tab uses, and SYSTEM_PROMPT is the page's step "Tell the model when to call it" (a Python block).
import { createDeepAgent } from "deepagents"; // ADDED:

// ADDED: from the page's agent.py block "Tell the model when to call it"
const SYSTEM_PROMPT = `
You are a data visualization assistant.

When the user asks for a chart, call \`render_bar_chart\` with a concise
title and a \`data\` array of \`{label, value}\` items.

Keep chat responses brief and let the chart do the talking.
`;

export const agent = createDeepAgent({ // ADDED:
  model: "openai:gpt-6-luna", // ADDED:
  middleware: [yourStateMiddleware, copilotkitMiddleware], // ADDED: as the doc's comment says
  systemPrompt: SYSTEM_PROMPT, // ADDED:
}); // ADDED:

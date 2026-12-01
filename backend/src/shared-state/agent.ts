// Shared State and State Rendering, "Declare the shared state on your Deep Agent", TypeScript tab
// (https://docs.copilotkit.ai/react-native/deepagents/shared-state, .../generative-ui/state-rendering:
// the same block on both pages), verbatim.
import { createMiddleware } from "langchain";
import {
  createCopilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import { createDeepAgent } from "deepagents";
import { z } from "zod";

// Define the state as a middleware. The default flows through automatically.
export const languageStateMiddleware = createMiddleware({
  name: "AgentState",
  stateSchema: z.object({
    language: zodState(z.enum(["english", "spanish"]).default("english")),
  }),
});

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  middleware: [
    languageStateMiddleware,
    createCopilotkitMiddleware({ exposeState: ["language"] }),
  ],
  systemPrompt:
    "You are a helpful assistant. Current agent state contains " +
    "language. Always answer in that language.",
});

// Tool Call Rendering, "Give your Deep Agent a tool to call", TypeScript tab
// (https://docs.copilotkit.ai/react-native/deepagents/generative-ui/tool-rendering), verbatim.
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { z } from "zod";

const getWeather = tool(
  (args) => {
    return `The weather for ${args.location} is 70 degrees.`;
  },
  {
    name: "get_weather",
    description: "Get the weather for a given location.",
    schema: z.object({
      location: z.string().describe("The location to get weather for"),
    }),
  }
);

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  systemPrompt: "You are a helpful assistant.",
});

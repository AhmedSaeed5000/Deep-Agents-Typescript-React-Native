# Findings: CopilotKit docs, Deep Agents (TypeScript) + React Native

Open doc defects for https://docs.copilotkit.ai/react-native/deepagents, TypeScript tab only. Statuses and results come from the team's status document ("Deep Agents TS React Native Guides"); this harness was not probed. Entries quote that document's reason and the doc text.

Stack: `@copilotkit/react-native` 1.92.0, `@copilotkit/runtime` 1.92.0, `@ag-ui/client` 1.0.5, `@ag-ui/langgraph` 0.0.48, React Native 0.88.1 (React Native CLI), React 19.3.0, Expo 58.0.26 (Expo modules), `react-native-streamdown` 0.3.0, `react-native-worklets` 0.14.1, `@babel/core` 7.29.13 (pinned, see #17), `zod` 3.25.76 · backend: `deepagents` 1.17.2, `langchain` 1.6.11, `@langchain/langgraph` 1.7.8, `@langchain/core` 1.5.4, `@langchain/openai` 1.8.7, `@copilotkit/sdk-js` 1.92.0, `@langchain/langgraph-cli` 1.10.0, `zod` 3.25.76 · Node 24.21.0, npm 11.19.0 · Android emulator (x86_64) · Microsoft Windows 11 Pro · docs snapshot 2026-12-10.

## Dev blockers

### [State Rendering](https://docs.copilotkit.ai/react-native/deepagents/generative-ui/state-rendering)

**#1** The frontend and the backend describe different state. `ResearchProgress` reads `status`, `draft`, `completed` and `total` from an agent called `researcher` (`<CopilotChat agentName="researcher" />`); the only agent on the page (TypeScript tab) declares a `language` field and nothing else. No researcher agent is given.
- **Doc:** `language: zodState(z.enum(["english", "spanish"]).default("english"))` · `useAgent({ agentId: "researcher", ... })`
- **Result (status document):** "Frontend defines researchProgress and backend defines language"; the progress view stays `Idle` / `0 of ? complete`.

### [State Streaming](https://docs.copilotkit.ai/react-native/deepagents/shared-state/streaming)

**#2** The page's frontends and its agent don't match, and the React Native example has no backend. The TypeScript agent streams `searches` into state; the first frontend ("Render the state in the UI") is a React web snippet (`app/page.tsx`, `@copilotkit/react-core/v2`, `<div>`); the React Native `DocumentView` reads `document`, and the `write_document` agent it depends on ("`write_document.document` here") is never shown ("Not available for Langchain DeepAgents yet").
- **Result (status document):** "The first example contains react snippet and the second one's backend implementation is missing"; nothing streams onto the React Native screen.

### [Governed Action Approval UI](https://docs.copilotkit.ai/react-native/deepagents/human-in-the-loop/governed-actions)

**#3** The interrupt path's only backend is LangGraph Python (`agent.py`); the TypeScript tab gives no backend for the page.
- **Result (status document):** "Backend is Langgraph Python". (The document's row links `prebuilt-components`; matched by title to this page.)

### [WebMCP](https://docs.copilotkit.ai/react-native/deepagents/webmcp)

**#4** The page's feature does nothing on React Native: "React Native does not expose `document.modelContext`, so WebMCP registration is a no-op there." Its only code (`webmcp.ts`) is browser code, and `searchOrders` is never defined.
- **Result (status document):** "No-Op on React Native".
- **Page gone (docs 2026-12-10):** out of the sidebar, and its URL redirects to the quickstart. Kept until the owner closes it.

### [Sub-agents](https://docs.copilotkit.ai/react-native/deepagents/multi-agent/subagents)

**#5** The page gives no code: it opens with "Not available for Langchain DeepAgents yet", and "Define one agent per role", "Exposing sub-agents as tools" and "Rendering a live delegation log" are followed by no code block.
- **Result (status document):** "No Code provided".

## Minor notes

- **#6** Quickstart: works, but `server.ts` configures CopilotKit's built-in agent (`new BuiltInAgent(...)`), never a Deep Agent (status document). No page says how to install or serve a TypeScript Deep Agent or register it in the runtime; the harness serves the pages' agents with `langgraphjs dev` (`backend/langgraph.json`) and `LangGraphAgent` by `graphId` (`MyCopilotApp/runtime/pages-server.ts`, `ADDED:`).
- **#7** Shared State: functional, but the `NotesCard` example lacks a tool definition for adding a note (status document); the page's agent only shares `language`.
- **#8** Render agent state in your app: the agent state is rendered correctly, but the agent does not respond accordingly (status document).
- **#9** Pausing the Agent for Input: the first example ("Handle the interrupt in your frontend") is a React web snippet, and the second one's backend (`schedule_meeting`, "Not available for Langchain DeepAgents yet") is missing (status document); the page runs on the TypeScript tab's `agentNameMiddleware` agent.
- **#10** Frontend Tools and Components as Tools: the TypeScript tab stops at a comment (`// createDeepAgent({ middleware: [yourStateMiddleware, copilotkitMiddleware], ... })`), with no model and no system prompt; `SYSTEM_PROMPT` is given only as a Python block. The harness adds the `createDeepAgent` call the comment describes (`backend/src/frontend-tools/agent.ts`, `ADDED:`).
- **#11** Frontend Tools: the system prompt names `render_bar_chart`, never `filter_tasks`, so it is inconsistent with the page's example; "Register a tool in the browser" is React web code (`page.tsx`, `@copilotkit/react-core/v2`, `alert`) (status document).
- **#12** Components as Tools: the page also gives React web code ("Register a tool in the browser", `@copilotkit/react-core/v2`) (status document).
- **#13** HITL Overview: the page also gives React web code (`app/page.tsx` `useInterrupt` with `<form>`), and its backend example is the agent-name interrupt agent, not one for the page's `useHumanInTheLoop` card (status document); the harness runs the card on the CopilotKit-middleware agent.
- **#14** Agent Read-Only Context, Headless Interrupts and Programmatic Control give no agent ("The setup above shows the code for your framework" on Agent Read-Only Context shows none); the harness uses the Frontend Tools agent, and the Pausing the Agent for Input agent under `interrupt-headless`.
- **#15** Guide pages set `runtimeUrl = "http://localhost:8200/api/copilotkit"`; on the Android emulator `localhost` is the device (the comment points to the quickstart's `10.0.2.2`).
- **#16** `@copilotkit/sdk-js` 1.92.0 takes `zod` ^3 and `typescript` ^5 as peers (npm ERESOLVE with `typescript` 6), while `deepagents` 1.17.2 depends on `zod` 4; no page gives an install line for the backend. The harness installs `zod` 3.25 and no `typescript`.
- **#17** Prebuilt Components / Markdown: `react-native-streamdown` needs `react-native-worklets` Bundle Mode (Babel plugin, Metro config, a Metro patch), only described in that library's own guide. The app keeps the reference harness's Babel pin (7.29.13 / 7.29.14).

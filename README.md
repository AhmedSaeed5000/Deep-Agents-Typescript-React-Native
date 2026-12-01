# Deep Agents (TypeScript) + React Native: CopilotKit docs QA harness

QA harness for https://docs.copilotkit.ai/react-native/deepagents, **TypeScript tab only** (the `deepagents` npm package; the Python tab is covered by `copilotkit-deepagents-react-native`). Every reachable doc page is a screen in a real React Native app (Android), with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:` or `ADDED:`. Statuses come from the team's status document (no probing).

## Layout

```
MyCopilotApp/   the app from the quickstart's `npx @react-native-community/cli init MyCopilotApp`
  index.js, server.ts         the quickstart, verbatim (server.ts = the quickstart's Copilot Runtime, 8481)
  App.tsx, pages/index.ts     harness router: copilotqa://page/<id> opens pages/<id>/App.tsx
  pages/<id>/                 one folder per doc page (its App.tsx and src/ files)
  runtime/pages-server.ts     page runtimes (8482): each guide page's Deep Agent as a LangGraphAgent (graphId)
backend/        Deep Agents (TypeScript) agents from the pages' TypeScript tabs (src/<agent>/agent.ts),
                served by the LangGraph JS dev server (`langgraphjs dev`, langgraph.json) on 8483
autorecorder/   clip recorder: doc + code in Chromium, demo on the emulator (actions/android.actions.ts)
tools/          probe-android.mts + probe-prompts.json (Android probe), build-apk.sh, ci/*.sh
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. Keys: `backend/.env` and `MyCopilotApp/.env` with `OPENAI_API_KEY=...` (see `.env.example`).
2. `cd MyCopilotApp && npm install`, `cd backend && npm install`, `cd autorecorder && npm install`.
3. Start an Android emulator (x86_64), then `bash tools/build-apk.sh` (builds and installs the debug APK, app id `com.mycopilotapp.dpats`). On Windows both the SDK path and the build mirror must be short and space-free, e.g. `ANDROID_HOME='C:\Android\Sdk' QA_BUILD_DIR=/c/rsd bash tools/build-apk.sh` (see the comment in the script). On an API 37 emulator grant the app `android.permission.ACCESS_LOCAL_NETWORK` (`adb shell pm grant ...`) or it cannot reach Metro.
4. `bash start-all.sh` (Metro 8480, runtimes 8481/8482, Deep Agents server 8483 (health `/ok`); it boots the emulator and installs the APK unless `NO_EMU=1`).
5. Open a page: `adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp.dpats`.
6. Film a ✅ page: `cd autorecorder && npm run record -- --pages=<id>` (starts the device mirror on 8489).

Local Metro bundle: if it fails with `Failed to get the SHA-1 for ... react-native-worklets/.worklets/...`, run `bash tools/ci/patch-metro-worklets.sh` and bundle with `--reset-cache` (Metro's transform cache is shared with other harnesses on the same machine).

// ADDED: the Sub-agents page gives no code at all for Deep Agents: it opens with "Not available for
// Langchain DeepAgents yet", and "Define one agent per role" / "Exposing sub-agents as tools" /
// "Rendering a live delegation log" are followed by no code block (FINDINGS.md #5). Nothing to build;
// this screen only says so, so the route exists.
import { Text, View } from "react-native";

export default function App() {
  return (
    <View style={{ flex: 1, paddingTop: 48, paddingHorizontal: 16 }}>
      <Text>Sub-agents: the page gives no agent and no frontend code for Deep Agents.</Text>
    </View>
  );
}

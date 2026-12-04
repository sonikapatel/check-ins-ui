// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-77
// source=src/components/Chat/ChatComposer.tsx
// component=ChatComposer
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");
// Focus and Typing are live states in code; only Disabled is a prop.
const disabled = instance.getEnum("State", { Default: false, Focus: false, Typing: false, Disabled: true });

export default {
  example: figma.code`<ChatComposer text="${text}" onSend={(message) => {}}${disabled ? " disabled" : ""} />`,
  imports: ['import { ChatComposer } from "@check-ins/ui"'],
  id: "chat-composer",
  metadata: { nestable: true },
};

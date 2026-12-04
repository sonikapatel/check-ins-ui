// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-53
// source=src/components/Chat/ChatMessage.tsx
// component=ChatMessage
import figma from "figma";
const instance = figma.selectedInstance;

const message = instance.getString("Message");
const sender = instance.getEnum("Sender", { Bot: "bot", User: "user" });

export default {
  example: figma.code`<ChatMessage sender="${sender}" message="${message}" />`,
  imports: ['import { ChatMessage } from "@check-ins/ui"'],
  id: "chat-message",
  metadata: { nestable: true },
};

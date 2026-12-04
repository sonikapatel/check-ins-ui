// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-626
// source=src/components/Chat/ThreadParts.tsx
// component=QuickReplies
import figma from "figma";
const instance = figma.selectedInstance;

const buttons = instance.findConnectedInstances((n) => n.codeConnectId() === "button");
const count = instance.getBoolean("Show reply 3") ? 3 : 2;
const replies = buttons
  .slice(0, count)
  .map((b) => b.executeTemplate().metadata?.props?.label)
  .filter((l) => typeof l === "string");

export default {
  example: figma.code`<QuickReplies replies={${JSON.stringify(replies)}} onSelect={(reply) => {}} />`,
  imports: ['import { QuickReplies } from "@check-ins/ui"'],
  id: "quick-replies",
  metadata: { nestable: true },
};

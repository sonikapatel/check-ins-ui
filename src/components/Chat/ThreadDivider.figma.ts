// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-621
// source=src/components/Chat/ThreadParts.tsx
// component=ThreadDivider
import figma from "figma";
const instance = figma.selectedInstance;

let label;
const b = instance.findConnectedInstance("badge");
if (b && b.type === "INSTANCE") label = b.executeTemplate().metadata?.props?.label;

export default {
  example: figma.code`<ThreadDivider label="${label}" />`,
  imports: ['import { ThreadDivider } from "@check-ins/ui"'],
  id: "thread-divider",
  metadata: { nestable: true },
};

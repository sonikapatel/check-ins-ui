// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-375
// source=src/components/GreetingHeader/GreetingHeader.tsx
// component=GreetingHeader
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const showAvatar = instance.getBoolean("Show avatar");

export default {
  example: figma.code`<GreetingHeader title="${title}" subtitle="${subtitle}"${showAvatar ? "" : " showAvatar={false}"} />`,
  imports: ['import { GreetingHeader } from "@check-ins/ui"'],
  id: "greeting-header",
  metadata: { nestable: true },
};

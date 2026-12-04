// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-487
// source=src/components/Charts/Sparkline.tsx
// component=Sparkline
import figma from "figma";
const instance = figma.selectedInstance;

const trend = instance.getEnum("Trend", { Up: "up", Down: "down" });

export default {
  example: figma.code`<Sparkline trend="${trend}" data={[/* values, oldest first */]} />`,
  imports: ['import { Sparkline } from "@check-ins/ui"'],
  id: "sparkline",
  metadata: { nestable: true, props: { trend } },
};

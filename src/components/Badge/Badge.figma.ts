// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-485
// source=src/components/Badge/Badge.tsx
// component=Badge
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const tone = instance.getEnum("Tone", { Info: "info", Neutral: "neutral", Success: "success", Warning: "warning", Error: "error" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });

export default {
  example: figma.code`<Badge label="${label}" tone="${tone}" size="${size}" />`,
  imports: ['import { Badge } from "@check-ins/ui"'],
  id: "badge",
  metadata: { nestable: true, props: { label } },
};

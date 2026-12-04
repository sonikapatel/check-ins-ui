// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-115
// source=src/components/Charts/ChartTooltip.tsx
// component=ChartTooltip
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const body = instance.getString("Body");
const showAction = instance.getBoolean("Show action");
let actionLabel;
if (showAction) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") actionLabel = b.executeTemplate().metadata?.props?.label;
}

export default {
  example: figma.code`<ChartTooltip
  title="${title}"
  subtitle="${subtitle}"
  body="${body}"${showAction ? (actionLabel && actionLabel !== "View summary" ? figma.code`
  actionLabel="${actionLabel}"` : "") : figma.code`
  showAction={false}`}
/>`,
  imports: ['import { ChartTooltip } from "@check-ins/ui"'],
  id: "chart-tooltip",
  metadata: { nestable: true, props: { title, subtitle, body, showAction } },
};

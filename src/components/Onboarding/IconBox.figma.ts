// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-59
// source=src/components/Onboarding/Onboarding.tsx
// component=IconBox
import figma from "figma";
const instance = figma.selectedInstance;

const tone = instance.getEnum("Tone", { Info: "info", Success: "success", Error: "error", Warning: "warning" });
let icon;
const i = instance.getInstanceSwap("Icon");
if (i && i.type === "INSTANCE") icon = i.executeTemplate().metadata?.props?.name;

export default {
  example: figma.code`<IconBox icon="${icon ?? "circle-check"}" tone="${tone}" />`,
  imports: ['import { IconBox } from "@check-ins/ui"'],
  id: "icon-box",
  metadata: { nestable: true, props: { icon, tone } },
};

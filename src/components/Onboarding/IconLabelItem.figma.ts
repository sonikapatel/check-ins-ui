// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-101
// source=src/components/Onboarding/Onboarding.tsx
// component=IconLabelItem
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
let icon;
const i = instance.getInstanceSwap("Icon");
if (i && i.type === "INSTANCE") icon = i.executeTemplate().metadata?.props?.name;

export default {
  example: figma.code`<IconLabelItem icon="${icon ?? "circle-check"}" label="${label}" />`,
  imports: ['import { IconLabelItem } from "@check-ins/ui"'],
  id: "icon-label-item",
  metadata: { nestable: true, props: { icon, label } },
};

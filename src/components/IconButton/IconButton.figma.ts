// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-463
// source=src/components/IconButton/IconButton.tsx
// component=IconButton
import figma from "figma";
const instance = figma.selectedInstance;

const variant = instance.getEnum("Variant", { Primary: "primary", Secondary: "secondary", Ghost: "ghost" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Disabled: true });
let icon;
const swap = instance.getInstanceSwap("Icon");
if (swap && swap.type === "INSTANCE") icon = swap.executeTemplate().metadata?.props?.name;

export default {
  // aria-label is not in Figma: describe what the button does.
  example: figma.code`<IconButton
  icon="${icon}"
  aria-label="Describe the action"
  variant="${variant}"
  size="${size}"${disabled ? figma.code`
  disabled` : ""}
/>`,
  imports: ['import { IconButton } from "@check-ins/ui"'],
  id: "icon-button",
  metadata: { nestable: true },
};

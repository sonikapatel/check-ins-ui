// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-287
// source=src/components/Onboarding/Onboarding.tsx
// component=OptionCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });
let icon;
const i = instance.getInstanceSwap("Icon");
if (i && i.type === "INSTANCE") icon = i.executeTemplate().metadata?.props?.name;

export default {
  example: figma.code`<OptionCard
  title="${title}"
  description="${description}"
  icon="${icon ?? "link"}"${selected ? figma.code`
  selected` : ""}
  onSelect={() => {}}
/>`,
  imports: ['import { OptionCard } from "@check-ins/ui"'],
  id: "option-card",
  metadata: { nestable: true },
};

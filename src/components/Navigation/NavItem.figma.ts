// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-84
// source=src/components/Navigation/Navigation.tsx
// component=NavItem
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
let icon;
const i = instance.getInstanceSwap("Icon");
if (i && i.type === "INSTANCE") icon = i.executeTemplate().metadata?.props?.name;
const count = instance.getBoolean("Show count") ? instance.getString("Count") : undefined;
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });

export default {
  example: figma.code`<NavItem label="${label}" icon="${icon ?? "circle-check"}" href="#"${count ? figma.code` count={${count}}` : ""}${selected ? " selected" : ""} />`,
  imports: ['import { NavItem } from "@check-ins/ui"'],
  id: "nav-item",
  metadata: { nestable: true },
};

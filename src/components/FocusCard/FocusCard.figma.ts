// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-382
// source=src/components/FocusCard/FocusCard.tsx
// component=FocusCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const body = instance.getString("Body");
const showAction = instance.getBoolean("Show action");
const showMenu = instance.getBoolean("Show menu");
let actionLabel;
if (showAction) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") actionLabel = b.executeTemplate().metadata?.props?.label;
}

export default {
  example: figma.code`<FocusCard
  title="${title}"
  body="${body}"${showAction ? (actionLabel && actionLabel !== "Check in with Bo" ? figma.code`
  actionLabel="${actionLabel}"` : "") : figma.code`
  showAction={false}`}${showMenu ? figma.code`
  showMenu` : ""}
/>`,
  imports: ['import { FocusCard } from "@check-ins/ui"'],
  id: "focus-card",
  metadata: { nestable: true },
};

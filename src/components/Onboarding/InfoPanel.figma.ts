// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-106
// source=src/components/Onboarding/Onboarding.tsx
// component=InfoPanel
import figma from "figma";
const instance = figma.selectedInstance;

const intro = instance.getString("Intro");
const items = instance
  .findConnectedInstances((n) => n.codeConnectId() === "icon-label-item")
  .map((n) => n.executeTemplate().metadata?.props ?? {});
const item = (i: number) =>
  items[i] ? figma.code`
    { icon: "${String(items[i].icon ?? "circle-check")}", label: "${String(items[i].label)}" },` : "";

export default {
  example: figma.code`<InfoPanel
  intro="${intro}"
  items={[${item(0)}${item(1)}${item(2)}${item(3)}
  ]}
/>`,
  imports: ['import { InfoPanel } from "@check-ins/ui"'],
  id: "info-panel",
  metadata: { nestable: true },
};

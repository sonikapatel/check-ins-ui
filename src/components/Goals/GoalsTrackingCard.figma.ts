// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-568
// source=src/components/Goals/Goals.tsx
// component=GoalsTrackingCard
import figma from "figma";
const instance = figma.selectedInstance;

let title: string = "Goals Tracking";
let meta: string | undefined;
const h = instance.findInstance("Section Header");
if (h && h.type === "INSTANCE") {
  const p = h.executeTemplate().metadata?.props;
  if (p?.title) title = String(p.title);
  meta = p?.meta ? String(p.meta) : undefined;
}
const tiles = instance.findConnectedInstances((n) => n.codeConnectId() === "goal-tile");
const g = tiles.map((t) => t.executeTemplate().metadata?.props ?? {});
const goal = (i: number) => g[i] ? figma.code`
    { goal: "${g[i].goal}", date: "${g[i].date}"${g[i].status ? figma.code`, status: "${g[i].status}"` : ""} },` : "";
const sel = g.findIndex((p) => p.selected);

export default {
  example: figma.code`<GoalsTrackingCard${title !== "Goals Tracking" ? figma.code`
  title="${title}"` : ""}${meta ? figma.code`
  meta="${meta}"` : ""}
  goals={[${goal(0)}${goal(1)}${goal(2)}${goal(3)}
  ]}${sel >= 0 ? figma.code`
  selectedIndex={${sel}}` : ""}
/>`,
  imports: ['import { GoalsTrackingCard } from "@check-ins/ui"'],
  id: "goals-tracking-card",
  metadata: { nestable: true },
};

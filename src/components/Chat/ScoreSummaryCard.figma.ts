// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-729
// source=src/components/Chat/Score.tsx
// component=ScoreSummaryCard
import figma from "figma";
const instance = figma.selectedInstance;

const state = instance.getEnum("State", { Review: "review", Confirmed: "confirmed" });
const why = instance.getString("Why");
const confirmedNote = instance.getString("Confirmed note");
const scores = instance
  .findConnectedInstances((n) => n.codeConnectId() === "metric-tile")
  .map((t) => t.executeTemplate().metadata?.props);
let meta;
const h = instance.findConnectedInstance("section-header");
if (h && h.type === "INSTANCE") meta = h.executeTemplate().metadata?.props?.meta;

export default {
  example: figma.code`<ScoreSummaryCard
  state="${state}"${meta ? figma.code`
  meta="${meta}"` : ""}
  scores={${JSON.stringify(scores)}}
  why="${why}"
  confirmedNote="${confirmedNote}"
  onConfirm={() => {}}
  onAdjust={() => {}}
/>`,
  imports: ['import { ScoreSummaryCard } from "@check-ins/ui"'],
  id: "score-summary-card",
  metadata: { nestable: true },
};

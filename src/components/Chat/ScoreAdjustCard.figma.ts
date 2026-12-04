// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-808
// source=src/components/Chat/Score.tsx
// component=ScoreAdjustCard
import figma from "figma";
const instance = figma.selectedInstance;

const note = instance.getString("Note");
const scales = instance.findConnectedInstances((n) => n.codeConnectId() === "score-scale");
const s1 = scales[0]?.executeTemplate().example;
const s2 = scales[1]?.executeTemplate().example;
const s3 = scales[2]?.executeTemplate().example;
let meta;
const h = instance.findConnectedInstance("section-header");
if (h && h.type === "INSTANCE") meta = h.executeTemplate().metadata?.props?.meta;

export default {
  example: figma.code`<ScoreAdjustCard${meta ? figma.code` meta="${meta}"` : ""} note="${note}" onSave={() => {}} onCancel={() => {}}>
  ${s1}${s2 ? figma.code`
  ${s2}` : ""}${s3 ? figma.code`
  ${s3}` : ""}
</ScoreAdjustCard>`,
  imports: ['import { ScoreAdjustCard, ScoreScale } from "@check-ins/ui"'],
  id: "score-adjust-card",
  metadata: { nestable: true },
};

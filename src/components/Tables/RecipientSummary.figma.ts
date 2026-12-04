// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-720
// source=src/components/Tables/Tables.tsx
// component=RecipientSummary
import figma from "figma";
const instance = figma.selectedInstance;

const count = instance.getString("Count");
const detail = instance.getString("Detail");
let progress: unknown = 0;
const r = instance.findInstance("Progress Ring");
if (r && r.type === "INSTANCE") progress = r.executeTemplate().metadata?.props?.progress ?? 0;

export default {
  example: figma.code`<RecipientSummary
  count="${count}"
  detail="${detail}"
  progress={${String(progress)}}
  onAction={() => {}}
/>`,
  imports: ['import { RecipientSummary } from "@check-ins/ui"'],
  id: "recipient-summary",
  metadata: { nestable: true },
};

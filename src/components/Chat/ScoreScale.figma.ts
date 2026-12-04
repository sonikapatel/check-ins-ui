// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-664
// source=src/components/Chat/Score.tsx
// component=ScoreScale
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hint = instance.getBoolean("Show hint") ? instance.getString("Hint") : undefined;
const selected = instance.getEnum("Selected", { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5" });

export default {
  example: figma.code`<ScoreScale label="${label}"${hint ? figma.code` hint="${hint}"` : ""} selected={${selected}} onChange={(score) => {}} />`,
  imports: ['import { ScoreScale } from "@check-ins/ui"'],
  id: "score-scale",
  metadata: { nestable: true },
};

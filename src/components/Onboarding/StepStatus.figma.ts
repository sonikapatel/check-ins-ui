// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-99
// source=src/components/Onboarding/Onboarding.tsx
// component=StepStatus
import figma from "figma";
const instance = figma.selectedInstance;

const complete = instance.getEnum("Type", { Incomplete: false, Complete: true });
const c = instance.findText("Count");
const d = instance.findText("Detail");
const count = "textContent" in c ? c.textContent : "";
const detail = "textContent" in d ? d.textContent : "";

export default {
  example: figma.code`<StepStatus count="${count}" detail="${detail}"${complete ? " complete" : ""} />`,
  imports: ['import { StepStatus } from "@check-ins/ui"'],
  id: "step-status",
  metadata: { nestable: true, props: { count, detail, complete } },
};

// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-297
// source=src/components/Onboarding/Onboarding.tsx
// component=StepProgress
import figma from "figma";
const instance = figma.selectedInstance;

const step = instance.getEnum("Step", { "1 of 4": 1, "2 of 4": 2, "3 of 4": 3, "4 of 4": 4 });

export default {
  example: figma.code`<StepProgress step={${step}} totalSteps={4} />`,
  imports: ['import { StepProgress } from "@check-ins/ui"'],
  id: "step-progress",
  metadata: { nestable: true, props: { step } },
};

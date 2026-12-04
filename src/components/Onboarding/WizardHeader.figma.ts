// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-710
// source=src/components/Onboarding/Onboarding.tsx
// component=WizardHeader
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const showClose = instance.getBoolean("Show close");
let step: unknown;
const p = instance.findInstance("Step Progress");
if (p && p.type === "INSTANCE") step = p.executeTemplate().metadata?.props?.step;

export default {
  example: figma.code`<WizardHeader
  title="${title}"
  subtitle="${subtitle}"${step ? figma.code`
  step={${String(step)}}` : ""}${showClose ? figma.code`
  onClose={() => {}}` : ""}
/>`,
  imports: ['import { WizardHeader } from "@check-ins/ui"'],
  id: "wizard-header",
  metadata: { nestable: true },
};

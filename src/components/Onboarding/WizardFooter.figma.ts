// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-329
// source=src/components/Onboarding/Onboarding.tsx
// component=WizardFooter
import figma from "figma";
const instance = figma.selectedInstance;

const showBack = instance.getBoolean("Show back");
const disabled = instance.getEnum("State", { Default: false, "Continue disabled": true });

export default {
  example: figma.code`<WizardFooter${showBack ? " onBack={() => {}}" : ""} onContinue={() => {}}${disabled ? " continueDisabled" : ""} />`,
  imports: ['import { WizardFooter } from "@check-ins/ui"'],
  id: "wizard-footer",
  metadata: { nestable: true },
};

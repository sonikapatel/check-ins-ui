// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-574
// source=src/components/Merchandising/Merchandising.tsx
// component=LearnMoreModal
import figma from "figma";
const instance = figma.selectedInstance;

const step = instance.getEnum("Step", { "1": 1, "2": 2, "3": 3 });

export default {
  example: figma.code`<LearnMoreModal
  open={open}
  onOpenChange={setOpen}
  step={${step}}
  onStepChange={setStep}
  steps={[
    { heading: "How It Works", bullets: [/* … */], quote: { quote: "…", attribution: "…" } },
    { heading: "Why You Need It", bullets: [/* … */], quote: { quote: "…", attribution: "…" } },
    { heading: "What You Can Expect", bullets: [/* … */], quote: { quote: "…", attribution: "…" } },
  ]}
  onPreview={() => {}}
  finalActions={
    <>
      <Button label="Contact us" variant="secondary" />
      <Button label="Start pilot" />
    </>
  }
/>`,
  imports: ['import { Button, LearnMoreModal } from "@check-ins/ui"'],
  id: "learn-more-modal",
  metadata: { nestable: false },
};

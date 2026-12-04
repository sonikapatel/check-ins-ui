// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-245
// source=src/components/Onboarding/Onboarding.tsx
// component=SetupStatusPanel
import figma from "figma";
const instance = figma.selectedInstance;

const ready = instance.getEnum("Ready", { No: false, Yes: true });
let progress: unknown = 0;
const r = instance.findInstance("Progress Ring");
if (r && r.type === "INSTANCE") progress = r.executeTemplate().metadata?.props?.progress ?? 0;
const text = (name: string) =>
  instance.findLayers((n) => n.name === name).map((n) => ("textContent" in n ? n.textContent : ""));
const steps = text("Step");
const values = text("Value");
const row = (i: number) => (steps[i] ? figma.code`
    { step: "${steps[i]}", value: "${values[i] ?? "—"}" },` : "");

export default {
  example: figma.code`<SetupStatusPanel
  progress={${String(progress)}}
  rows={[${row(0)}${row(1)}${row(2)}${row(3)}${row(4)}
  ]}${ready ? figma.code`
  ready` : ""}
  onLaunch={() => {}}
/>`,
  imports: ['import { SetupStatusPanel } from "@check-ins/ui"'],
  id: "setup-status-panel",
  metadata: { nestable: true },
};

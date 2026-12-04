import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  IconBox, InfoPanel, OptionCard, ProgressRing, SetupAccordion, SetupStatusPanel,
  StepProgress, StepStatus, WizardFooter, WizardHeader,
} from "./Onboarding";
import { Button } from "../Button";

const U = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";
const info = {
  intro: "Employees selected will be prompted to engage in weekly reflection with Bo.",
  items: [
    { icon: "route", label: "Reflect on experiences" },
    { icon: "magnifying-glass", label: "Identify patterns & opportunities" },
    { icon: "comments", label: "Prepare for manager conversations" },
  ] as const,
};

const meta = {
  title: "Onboarding/SetupAccordion",
  component: SetupAccordion,
  parameters: { design: { type: "figma", url: U + "32-187" } },
  args: { title: "Who receives Weekly Check-ins?", subtitle: "32 employees", icon: "chart-line", count: "1 of 3 complete", detail: "About 4 minutes" },
  decorators: [(S) => <div className="grid w-full grid-cols-3 gap-24"><div className="col-span-2"><S /></div></div>],
} satisfies Meta<typeof SetupAccordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const CollapsedComplete: Story = { args: { complete: true, count: "3 of 3 complete", detail: "Complete" } };
export const Expanded: Story = {
  args: {
    defaultOpen: true,
    description: "Choose participants for structured weekly reflection. You can change this any time.",
    children: <InfoPanel {...info} items={[...info.items]} />,
    actions: (
      <>
        <Button label="Preview Check-Ins" variant="secondary" size="sm" />
        <Button label="Edit Recipients" variant="primary" size="sm" />
      </>
    ),
  },
};

export const SetupPage: Story = {
  decorators: [(S) => <div className="w-full"><S /></div>],
  render: () => (
    <div className="grid grid-cols-3 gap-24">
      <div className="col-span-2 flex flex-col gap-16">
        <SetupAccordion title="Org Setup" subtitle="10,000 employees" icon="building" tone="success" count="3 of 3 complete" detail="Complete" complete />
        <SetupAccordion title="Who receives Weekly Check-ins?" subtitle="104 employees" icon="chart-line" count="1 of 3 complete" detail="About 4 minutes" defaultOpen description="Choose participants for structured weekly reflection." actions={<Button label="Edit Recipients" size="sm" />}>
          <InfoPanel {...info} items={[...info.items]} />
        </SetupAccordion>
        <SetupAccordion title="Who receives reports?" subtitle="Not started" icon="user" tone="error" count="0 of 2 complete" detail="About 2 minutes" />
      </div>
      <SetupStatusPanel
        progress={25}
        rows={[
          { step: "Org Setup", value: "10,000 employees" },
          { step: "Who receives Check-Ins?", value: "104 employees" },
          { step: "Who receives reports?", value: "—" },
        ]}
      />
    </div>
  ),
};

export const Parts: Story = {
  parameters: { design: { type: "figma", url: U + "31-59" } },
  render: () => (
    <div className="flex flex-col gap-24">
      <div className="flex gap-12">
        <IconBox icon="chart-line" tone="info" />
        <IconBox icon="building" tone="success" />
        <IconBox icon="user" tone="error" />
        <IconBox icon="clipboard-list" tone="warning" />
      </div>
      <div className="flex gap-24">
        {[0, 25, 50, 75, 100].map((p) => <ProgressRing key={p} progress={p} />)}
      </div>
      <div className="flex gap-24">
        <StepStatus count="1 of 3 complete" detail="About 4 minutes" />
        <StepStatus count="3 of 3 complete" detail="Complete" complete />
      </div>
    </div>
  ),
};

export const Options: Story = {
  parameters: { design: { type: "figma", url: U + "32-287" } },
  render: function Render() {
    const [sel, setSel] = useState("HRIS Integration");
    const opts = [
      { title: "HRIS Integration", icon: "link", description: "Automatically sync employees, managers, and departments from your HR system." },
      { title: "Manual Entry", icon: "keyboard", description: "Add people one by one. Best for small teams or pilots." },
      { title: "CSV Upload", icon: "file-csv", description: "Upload a spreadsheet of employees and reporting lines." },
    ] as const;
    return (
      <div className="grid grid-cols-3 gap-16">
        {opts.map((o) => <OptionCard key={o.title} {...o} selected={sel === o.title} onSelect={() => setSel(o.title)} />)}
      </div>
    );
  },
};

export const Wizard: Story = {
  parameters: { design: { type: "figma", url: U + "52-710" } },
  decorators: [(S) => <div className="w-full"><S /></div>],
  render: function Render() {
    const [step, setStep] = useState(2);
    return (
      <div className="flex flex-col overflow-hidden rounded-12 border border-border-subtle">
        <WizardHeader title="Who receives Weekly Check-Ins?" subtitle="280 employees" step={step} onClose={() => {}} />
        <div className="h-120 bg-surface-primary" />
        <WizardFooter onBack={step > 1 ? () => setStep(step - 1) : undefined} onContinue={() => setStep(Math.min(4, step + 1))} continueDisabled={step === 4} />
      </div>
    );
  },
};

export const Progress: Story = {
  parameters: { design: { type: "figma", url: U + "32-297" } },
  render: () => (
    <div className="flex flex-col gap-16">
      {[1, 2, 3, 4].map((s) => <StepProgress key={s} step={s} />)}
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { PageDots } from "./PageDots";

const meta = {
  title: "Merchandising/PageDots",
  component: PageDots,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-368" } },
  args: { active: 1 },
  argTypes: { active: { control: { type: "inline-radio" }, options: [1, 2, 3] } },
} satisfies Meta<typeof PageDots>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Step1: Story = {};
export const Step2: Story = { args: { active: 2 } };
export const Step3: Story = { args: { active: 3 } };
export const Clickable: Story = {
  render: function Render() {
    const [step, setStep] = useState(1);
    return <PageDots active={step} onSelect={setStep} />;
  },
};

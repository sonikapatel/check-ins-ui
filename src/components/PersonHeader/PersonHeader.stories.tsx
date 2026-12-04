import type { Meta, StoryObj } from "@storybook/react-vite";
import { PersonHeader } from "./PersonHeader";

const meta = {
  title: "Cards/PersonHeader",
  component: PersonHeader,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-559" } },
  args: { name: "Krishna Desai", role: "Sales Manager", detail: "On par for a promotion on Q1 2026", status: "on-track" },
} satisfies Meta<typeof PersonHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AtRisk: Story = { args: { status: "at-risk", detail: "Needs support on the analytics rollout" } };

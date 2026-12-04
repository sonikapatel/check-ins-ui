import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetricTile } from "./MetricTile";

const meta = {
  title: "Cards/MetricTile",
  component: MetricTile,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-113" } },
  args: { metric: "Check-ins Completion", value: "50%", trend: "neutral" },
  argTypes: { trend: { control: "inline-radio", options: ["neutral", "up", "down"] } },
  decorators: [(S) => <div className="w-full max-w-sm">{S()}</div>],
} satisfies Meta<typeof MetricTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Up: Story = { args: { trend: "up", value: "78%" } };
export const Down: Story = { args: { trend: "down", value: "42%" } };

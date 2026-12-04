import type { Meta, StoryObj } from "@storybook/react-vite";
import { SummaryCard } from "./SummaryCard";

const meta = {
  title: "Chat/SummaryCard",
  component: SummaryCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-181" } },
  args: {
    title: "Summary for Sam",
    recipient: "Sam",
    summaryPoints: ["Launch shipped Thursday.", "Blocked: waiting on data eng for analytics access."],
    status: "pending",
  },
  argTypes: { status: { control: "inline-radio", options: ["pending", "sent", "private"] } },
  decorators: [(S) => <div className="max-w-3xl">{S()}</div>],
} satisfies Meta<typeof SummaryCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Sent: Story = { args: { status: "sent", sentAt: "Shared Thursday, 4:12 PM" } };
export const Private: Story = { args: { status: "private" } };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { QuickReplies, ThreadDivider, ThreadNote } from "./ThreadParts";

const meta = {
  title: "Chat/Thread parts",
  component: ThreadDivider,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-621" } },
  decorators: [(S) => <div className="max-w-3xl">{S()}</div>],
} satisfies Meta<typeof ThreadDivider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Divider: Story = { args: { label: "About you" } };
export const Replies: Story = {
  render: () => <QuickReplies replies={["Too much work", "Hard, but in a good way", "Something else"]} />,
};
export const Note: Story = {
  render: () => (
    <ThreadNote text="Your check-in is complete for week of 12/10/2025.">
      <a className="text-text-action" href="#">Return to dashboard</a>
    </ThreadNote>
  ),
};

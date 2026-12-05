import type { Meta, StoryObj } from "@storybook/react-vite";
import { NoticeBar } from "./NoticeBar";

const meta = {
  title: "Chat/NoticeBar",
  component: NoticeBar,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-87" } },
  args: { privacy: "shared", description: "Your manager sees the summary you approve, never the full conversation." },
  argTypes: { privacy: { control: "inline-radio", options: ["shared", "private"] } },
} satisfies Meta<typeof NoticeBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Shared: Story = {};
export const Private: Story = {
  args: { privacy: "private", description: "Only you can see this check-in." },
};

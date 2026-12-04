import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatHeader } from "./ChatHeader";

const meta = {
  title: "Chat/ChatHeader",
  component: ChatHeader,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-89" } },
  args: {
    title: "Weekly Check-In",
    privacy: "shared",
    badgeLabel: "Shared with Sam",
    description: "You’ll review a summary before anything is sent to Sam, your manager.",
  },
  argTypes: { privacy: { control: "inline-radio", options: ["shared", "private"] } },
} satisfies Meta<typeof ChatHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Shared: Story = {};
export const Private: Story = {
  args: { privacy: "private", badgeLabel: "Private", description: "Only you can see this conversation." },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { GreetingHeader } from "./GreetingHeader";

const meta = {
  title: "Cards/GreetingHeader",
  component: GreetingHeader,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-375" } },
  args: {
    title: "Happy Monday, Medhaswi!",
    subtitle: "Let’s set the tone for a great week. What matters most to you right now?",
    showAvatar: true,
  },
} satisfies Meta<typeof GreetingHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoAvatar: Story = { args: { showAvatar: false } };

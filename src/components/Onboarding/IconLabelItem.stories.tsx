import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconLabelItem } from "./Onboarding";

const meta = {
  title: "Onboarding/IconLabelItem",
  component: IconLabelItem,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=31-101" } },
  args: { icon: "users", label: "Invite your whole team in one step" },
} satisfies Meta<typeof IconLabelItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageHeader } from "./PageHeader";
import { Button } from "../Button/Button";

const meta = {
  title: "Cards/PageHeader",
  component: PageHeader,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-515" } },
  args: { title: "Team overview", size: "large" },
  argTypes: { size: { control: "inline-radio", options: ["large", "medium"] } },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Medium: Story = { args: { size: "medium" } };
export const Everything: Story = {
  args: {
    overline: "HI AMY,",
    subtitle: "Here’s how your team is doing this week.",
    action: <Button label="Export" variant="secondary" size="md" />,
  },
};

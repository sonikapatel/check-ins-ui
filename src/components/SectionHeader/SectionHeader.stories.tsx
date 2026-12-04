import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeader } from "./SectionHeader";
import { Button } from "../Button/Button";
import { Tab, TabBar } from "../Tabs/Tabs";

const meta = {
  title: "Cards/SectionHeader",
  component: SectionHeader,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-558" } },
  args: { title: "Weekly Check-In Activity", size: "small" },
  argTypes: { size: { control: "inline-radio", options: ["small", "large"] } },
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};
export const Large: Story = { args: { size: "large" } };
export const WithTagAndMeta: Story = { args: { tag: "Powered by AI", meta: "Week of Dec 8 – 12" } };
export const WithAction: Story = { args: { action: <Button label="Need help?" variant="ghost" size="md" /> } };
export const WithTabs: Story = {
  args: {
    tabs: (
      <TabBar aria-label="Range">
        <Tab label="Overview" active />
        <Tab label="Check-ins" />
        <Tab label="Goals" />
      </TabBar>
    ),
  },
};

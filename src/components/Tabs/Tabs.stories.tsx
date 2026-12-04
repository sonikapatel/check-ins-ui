import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tab, TabBar } from "./Tabs";

const meta = {
  title: "Basics/TabBar",
  component: TabBar,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-180" } },
  args: { "aria-label": "Dashboard views" },
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

const views = ["Overview", "Check-ins", "Goals"];
export const Default: Story = {
  render: (args) => {
    const [active, setActive] = useState(views[0]);
    return (
      <TabBar {...args}>
        {views.map((v) => (
          <Tab key={v} label={v} active={v === active} onClick={() => setActive(v)} />
        ))}
      </TabBar>
    );
  },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { GoalTile, GoalsTrackingCard } from "./Goals";

const goals = [
  { goal: "Design Systems", date: "Week of 11/1", status: "completed" as const },
  { goal: "UX Research Study", date: "Week of 11/10", status: "in-progress" as const },
  { goal: "Lead a Team Flex Meeting", date: "Week of 11/25", status: "not-started" as const },
];

const meta = {
  title: "Cards/Goals",
  component: GoalsTrackingCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-568" } },
  args: { meta: "Product Designer → Senior Product Designer", goals },
} satisfies Meta<typeof GoalsTrackingCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TrackingCard: Story = {};
export const Selectable: Story = {
  render: function Render(args) {
    const [sel, setSel] = useState(0);
    return <GoalsTrackingCard {...args} selectedIndex={sel} onSelectGoal={setSel} />;
  },
};
/** Figma: Goal Tile, State = Default / Hover (hover the middle one) / Selected. */
export const TileStates: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-99" } },
  render: () => (
    <div className="flex gap-24">
      <GoalTile className="flex-1" goal="Design Systems" date="Week of 11/1" />
      <GoalTile className="flex-1" goal="UX Research Study" date="Week of 11/10" onClick={() => {}} />
      <GoalTile className="flex-1" goal="Lead a Team Flex Meeting" date="Week of 11/25" selected onClick={() => {}} />
    </div>
  ),
};

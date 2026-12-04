import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FocusCard, MantraCard } from "./FocusCard";

const meta = {
  title: "Cards/FocusCard",
  component: FocusCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-382" } },
  args: {
    title: "This week’s focus",
    body: "Unblock the Beta launch: get sign-off on the check-ins flow and share the plan with the team.",
  },
} satisfies Meta<typeof FocusCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithMenu: Story = { args: { showMenu: true } };
export const NoAction: Story = { args: { showAction: false } };

/** Figma layout: Focus (8 columns, 792) beside Mantra (4 columns, 384). */
export const WithMantra: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(2);
    return (
      <div className="grid w-full grid-cols-3 gap-24">
        <FocusCard {...args} className="col-span-2" />
        <MantraCard
          title="Weekly mantra"
          mantra="Progress over perfection. Ship the smallest useful thing."
          page={page}
          onPageChange={setPage}
        />
      </div>
    );
  },
};

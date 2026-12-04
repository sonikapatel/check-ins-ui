import type { Meta, StoryObj } from "@storybook/react-vite";
import { PersonStatusCard } from "./PersonStatusCard";

const meta = {
  title: "Cards/PersonStatusCard",
  component: PersonStatusCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-514" } },
  args: {
    name: "Jordan Lee | VP of Engineering",
    initials: "JL",
    description: "Engagement up 3 weeks running · 4 of 4 check-ins in",
    duration: "10 WEEKS",
    sentiment: "SENTIMENT 4.6 / 5",
  },
  decorators: [(S) => <div className="grid w-full grid-cols-3 gap-24"><S /></div>],
} satisfies Meta<typeof PersonStatusCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OnTrack: Story = {};
export const NotAchieving: Story = {
  args: { status: "not-achieving", description: "Engagement down 2 weeks · 2 of 4 check-ins in", sentiment: "SENTIMENT 2.9 / 5" },
};

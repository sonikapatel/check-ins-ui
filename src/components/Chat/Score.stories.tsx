import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScoreAdjustCard, ScoreScale, ScoreSummaryCard } from "./Score";
import type { Score } from "./Score";

const meta = {
  title: "Chat/Scores",
  component: ScoreSummaryCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=72-729" } },
  args: {
    state: "review",
    meta: "Week of Dec 8 – 12",
    scores: [
      { metric: "Mood", value: "4 / 5", trend: "up" },
      { metric: "Progress", value: "3 / 5", trend: "down" },
      { metric: "Support needed", value: "1 blocker", trend: "neutral" },
    ],
    why: "Why: Mood is up because Monday’s design review felt energizing. Progress dipped because staging was down two days.",
  },
  argTypes: { state: { control: "inline-radio", options: ["review", "confirmed"] } },
  decorators: [(S) => <div className="max-w-3xl">{S()}</div>],
} satisfies Meta<typeof ScoreSummaryCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Review: Story = {};
export const Confirmed: Story = { args: { state: "confirmed" } };

export const Adjust: Story = {
  render: () => {
    const [mood, setMood] = useState<Score>(4);
    const [progress, setProgress] = useState<Score>(2);
    return (
      <ScoreAdjustCard meta="Week of Dec 8 – 12" note="Support needed stays at 1 blocker (analytics access). You can also tell Bo why in the chat.">
        <ScoreScale label="Mood" hint="Bo suggested 4 · unchanged" selected={mood} onChange={setMood} />
        <ScoreScale label="Progress" hint={`Changed from 3 · Bo suggested 3`} selected={progress} onChange={setProgress} />
      </ScoreAdjustCard>
    );
  },
};

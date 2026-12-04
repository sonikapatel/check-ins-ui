import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { LearnMoreModal, PromoBanner, TestimonialQuote } from "./Merchandising";
import type { LearnMoreStep } from "./Merchandising";
import { Button } from "../Button";

const U = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";
const steps: LearnMoreStep[] = [
  {
    heading: "How It Works",
    bullets: [
      "End-of-Week: Employees get emailed and complete a 2 minute check-in",
      "Following Completion: Coach Bo processes the responses",
      "Monday Insights: Managers receive email reports and conversation summaries",
    ],
    quote: { quote: "I shared personal challenges with Bo and my manager reached out the same day.", attribution: "Team Member — Criteria Corp" },
  },
  {
    heading: "Why You Need It",
    bullets: [
      "No more ‘How was your week?’ guesswork",
      "Catch issues before they become crises",
      "Works in the tools you use everyday (email currently with Slack/Teams coming soon)",
    ],
    quote: { quote: "In the first week, I learned things my department leaders hadn’t heard yet.", attribution: "Josh Millet, CEO — Criteria" },
  },
  {
    heading: "What You Can Expect",
    bullets: [
      "Have meaningful 1:1’s instead of status updates",
      "50%+ weekly participation across teams",
      "Issues identified 2-4 weeks earlier than traditional methods",
    ],
    quote: { quote: "We’ve seen 20X more engagement and can build a proactive people strategy.", attribution: "Jillian Phelan, CPO — Criteria" },
  },
];

const meta = {
  title: "Merchandising/PromoBanner",
  component: PromoBanner,
  parameters: { design: { type: "figma", url: U + "42-456" } },
  args: {
    overline: "WEEKLY MANAGER CHECK-INS",
    badge: { label: "BETA", tone: "info" },
    title: "Turn Weekly Check-ins into Career Acceleration",
    body: "AI-powered coaching that helps you understand your strengths, track your growth, and have better conversations with your manager.",
  },
  decorators: [(S) => <div className="w-full"><S /></div>],
} satisfies Meta<typeof PromoBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Employee: Story = {};
export const Manager: Story = {
  args: {
    audience: "manager",
    badge: { label: "New", tone: "success" },
    title: "Turn Weekly Check-ins Into Management Superpowers",
    body: "AI-powered weekly conversations that give managers early signals and better 1:1s.",
  },
};

export const Quote: Story = {
  parameters: { design: { type: "figma", url: U + "42-369" } },
  render: () => <TestimonialQuote {...steps[0]!.quote!} />,
};

/** Promo Banner "Learn more" opens the 3-step Learn More Modal. */
export const WithLearnMoreModal: Story = {
  parameters: { design: { type: "figma", url: U + "42-574" } },
  render: function Render(args) {
    const [open, setOpen] = useState(true);
    return (
      <>
        <PromoBanner {...args} onLearnMore={() => setOpen(true)} />
        <LearnMoreModal
          open={open}
          onOpenChange={setOpen}
          steps={steps}
          onPreview={() => {}}
          finalActions={
            <>
              <Button label="Contact us" variant="secondary" />
              <Button label="Start pilot" />
            </>
          }
        />
      </>
    );
  },
};

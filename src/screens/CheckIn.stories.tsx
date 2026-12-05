import { useState } from "react";
import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, NavItem, SideNavigation } from "@/components/Navigation";
import type { NavMode } from "@/components/Navigation";
import {
  ChatComposer,
  ChatHeader,
  ChatMessage,
  QuickReplies,
  ScoreAdjustCard,
  ScoreScale,
  ScoreSummaryCard,
  SummaryCard,
  ThreadNote,
} from "@/components/Chat";
import type { Score } from "@/components/Chat";
import "./chat-motion.css";

/**
 * Weekly check-in with Bo. Figma section "Chat" (44:45): nine 1728 × 1117 screens.
 * Built only from @check-ins/ui components and tokens.
 */
const FIGMA = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";

const navItems = [
  { label: "Dashboard", icon: "table-cells-large" },
  { label: "Insights", icon: "chart-simple" },
  { label: "Projects", icon: "folder" },
  { label: "Team", icon: "users" },
  { label: "Messages", icon: "comment" },
  { label: "Settings", icon: "gear" },
] as const;

const PRIVATE_IC = "Only you can see this check-in. Nothing is shared unless you choose to.";

type Turn = [sender: "bot" | "user", message: string];

/** Shared chat layout: header on top, thread centered in the 728 column, composer pinned to the bottom. */
function CheckInScreen({
  description = PRIVATE_IC,
  composer,
  footer,
  children,
}: {
  description?: string;
  composer: string;
  /** Optional note under the composer (Chat 1). */
  footer?: ReactNode;
  children: ReactNode;
}) {
  const [mode, setMode] = useState<NavMode>("collapsed");
  return (
    <AppShell
      nav={
        <SideNavigation mode={mode} onModeChange={setMode}>
          {navItems.map((i) => (
            <NavItem key={i.label} {...i} href="#" selected={i.label === "Dashboard"} />
          ))}
        </SideNavigation>
      }
    >
      {/* Column = 728 (13 × spacing-56); height fills the viewport minus the shell's py-48. */}
      <div
        className="mx-auto flex w-full flex-col gap-24"
        style={{ maxWidth: "calc(var(--spacing-56) * 13)", height: "calc(100vh - var(--spacing-48) * 2)" }}
      >
        <ChatHeader title="Weekly Check-In" privacy="private" description={description} />
        {/* chat-thread: entrance motion, see chat-motion.css. */}
        <div className="chat-thread flex flex-1 flex-col justify-center gap-16 overflow-auto">{children}</div>
        <div className="flex flex-col gap-8">
          <ChatComposer text={composer} />
          {footer}
        </div>
      </div>
    </AppShell>
  );
}

function Turns({ turns }: { turns: Turn[] }) {
  return (
    <>
      {turns.map(([sender, message]) => (
        <ChatMessage key={message} sender={sender} message={message} />
      ))}
    </>
  );
}

const meta = {
  title: "Screens/Check-in",
  parameters: { layout: "fullscreen", a11y: { config: { rules: [{ id: "heading-order", enabled: false }] } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const figma = (node: string) => ({ design: { type: "figma", url: FIGMA + node } });

/** Chat 1 (44:46): a finished check-in. */
export const Chat1: Story = {
  parameters: figma("44-46"),
  render: () => (
    <CheckInScreen
      composer="Type your response…"
      footer={
        <ThreadNote className="text-center" text="Your check-in is complete for week of 12/10/2025. Return to">
          <a href="#" className="underline hover:text-text-secondary">
            dashboard
          </a>{" "}
          to view your progress.
        </ThreadNote>
      }
    >
      <Turns
        turns={[
          ["bot", "Sounds like you’ve had a productive week getting back into the flow! Are you facing any challenges or blockers with these projects?"],
          ["user", "I’ve been catching up on a couple things after coming back from vacation. I’m currently working on implementing onboarding features for the Project X launch. I’m also putting together a testing plan for our new features."],
          ["user", "No challenges or blockers at the moment."],
          ["bot", "Great to hear that things are moving smoothly! Looking ahead to next week, what support would be most helpful for you?"],
          ["user", "Reviewing and handing off design-ready tickets are the only piece of support needed."],
          ["bot", "Got it! I’ll make sure your team leader knows that reviewing and handing off design-ready tickets would be helpful for you next week. Thanks for sharing these updates, Wilson—sounds like you’re making solid progress after your vacation. Have a great weekend!"],
        ]}
      />
    </CheckInScreen>
  ),
};

/** Flow 01 (44:146): first check-in, explains who sees what. */
export const FirstCheckIn: Story = {
  name: "Flow 01 · IC first check-in",
  parameters: figma("44-146"),
  render: () => (
    <CheckInScreen composer="Type your response…">
      <ChatMessage message={"Hi Maya, I’m Bo.\nEach week I’ll ask a few quick questions to help you reflect on your work and get ready for your 1:1s."} />
      <SummaryCard
        title="Your check-ins are private by default"
        status="pending"
        showActions={false}
        summaryPoints={[
          "You — Everything you write",
          "Your manager — Nothing, unless you choose to share a summary",
          "HR and leadership — Never your answers. Only grouped trends.",
        ]}
      />
    </CheckInScreen>
  ),
};

function SummaryForSam({ points }: { points: string[] }) {
  const [status, setStatus] = useState<"pending" | "sent" | "private">("pending");
  return (
    <SummaryCard
      title="Summary for Sam"
      recipient="Sam"
      status={status}
      sentAt="Shared just now"
      summaryPoints={points}
      onSend={() => setStatus("sent")}
      onKeepPrivate={() => setStatus("private")}
    />
  );
}

/** Flow 02 (44:251): a blocker goes into the manager summary, after review. */
export const SharingABlocker: Story = {
  name: "Flow 02 · Sharing a blocker",
  parameters: figma("44-251"),
  render: () => (
    <CheckInScreen composer="Add anything else, or send your summary…">
      <Turns
        turns={[
          ["bot", "Last week you mentioned the launch was slipping. How did it land?"],
          ["user", "Shipped Thursday! But I’m still waiting on data eng for access to the analytics events."],
          ["bot", "That’s been open for two weeks now. Want me to add it to Sam’s summary so it comes up in your 1:1?"],
          ["user", "Yes please."],
        ]}
      />
      <SummaryForSam points={["Launch shipped Thursday.", "Blocked: waiting on data eng for analytics access (2 weeks)."]} />
    </CheckInScreen>
  ),
};

/** Check-in · IC (66:2308). */
export const IC: Story = {
  name: "Check-in · IC",
  parameters: figma("66-2308"),
  render: () => (
    <CheckInScreen composer="Add anything else, or send your summary…">
      <Turns
        turns={[
          ["bot", "Hi Medhaswi — last week you planned to finish onboarding steps 2–3 for Project X. How did that go?"],
          ["user", "Step 1 shipped! Steps 2–3 are still in progress — I got stuck waiting on analytics access."],
          ["bot", "That access request has been open for 2 weeks. When did you feel most energized this week, and when did it dip?"],
          ["user", "Monday’s design review felt great. Tuesday dipped — I couldn’t move forward without the data."],
          ["bot", "What are your top 1–2 priorities next week, and what would help? Want me to add this to Sam’s summary for your 1:1?"],
          ["user", "Finish steps 2–3 by Friday and prep for my compensation conversation. Yes, add it."],
        ]}
      />
      <SummaryForSam
        points={[
          "Shipped onboarding step 1 for Project X.",
          "Blocked: analytics access from data eng (2 weeks).",
          "Next week: finish steps 2–3; prep compensation conversation.",
        ]}
      />
      <ThreadNote text="Your check-in is complete for the week of Dec 8. Return to your dashboard to see your progress." />
    </CheckInScreen>
  ),
};

/** Check-in · Manager (66:2444): team insights are grouped. */
export const Manager: Story = {
  name: "Check-in · Manager",
  parameters: figma("66-2444"),
  render: () => (
    <CheckInScreen
      description="Only you can see this check-in. Team insights are grouped — you only see what people choose to share."
      composer="Ask Bo about your team…"
    >
      <Turns
        turns={[
          ["bot", "Hi Amy — workload came up in 4 of 7 check-ins this week. Does that match what you’re seeing?"],
          ["user", "Yes. The Q1 roadmap shuffle landed on the same three people."],
          ["bot", "Jordan has flagged workload 3 weeks running and shared a summary with you. Want talking points for your 1:1?"],
          ["user", "Please — I want to lead with what we can take off their plate."],
          ["bot", "Maya is still waiting on data eng access. Is that something you can escalate this week? And how are you holding up with the rebalance?"],
          ["user", "I’ll raise it with the data eng lead on Tuesday. Honestly, I’m stretched too — I need to talk to my manager about scope."],
        ]}
      />
      <SummaryCard
        title="Your plan this week"
        status="private"
        summaryPoints={[
          "1:1 with Jordan: lead with what comes off their plate.",
          "Escalate Maya’s analytics access with data eng (Tue).",
          "Recognize Priya — engagement up 3 weeks running.",
          "For you: raise team scope with your manager.",
        ]}
      />
      <ThreadNote text="Team trends only show when 3 or more people contribute." />
    </CheckInScreen>
  ),
};

/** Check-in · Executive (66:2606): org insights grouped by team, never by person. */
export const Executive: Story = {
  name: "Check-in · Executive",
  parameters: figma("66-2606"),
  render: () => (
    <CheckInScreen
      description="Only you can see this check-in. Org insights are grouped by team — never by person."
      composer="Ask Bo about your organization…"
    >
      <Turns
        turns={[
          ["bot", "Hi Jordan — participation in Engineering dropped to 61% after the reorg. Is that what you expected?"],
          ["user", "Some dip, yes, but not that much. I want to understand it before the QBR."],
          ["bot", "Priya’s org shows workload strain, while Lena’s has the highest mood in the company. Where do you want to spend 1:1 time this week?"],
          ["user", "Priya first. Then ask Lena to share what’s working with the other VPs."],
          ["bot", "Which 2–3 health signals should go in your QBR notes?"],
          ["user", "Participation by department, the readiness trend, and teams at risk."],
        ]}
      />
      <SummaryCard
        title="Draft QBR notes"
        status="private"
        summaryPoints={[
          "Participation 82% overall; Engineering at 61% after the reorg.",
          "Readiness 3.6 / 5, down 0.2 over 30 days.",
          "3 of 24 teams at risk: Engineering, Support, Sales West.",
          "Next: recovery plan with Priya; share CS peer recognition with all VPs.",
        ]}
      />
      <ThreadNote text="Insights reflect grouped team data only — never individual answers." />
    </CheckInScreen>
  ),
};

const support = { metric: "Support needed", value: "1 blocker", trend: "neutral", trendLabel: "Analytics access · 2 wks" } as const;

/** Check-in · IC · Score confirmation (70:2671): Bo suggests scores; the person confirms. */
export const ScoreConfirmation: Story = {
  name: "Check-in · IC · Score confirmation",
  parameters: figma("70-2671"),
  render: () => (
    <CheckInScreen composer="Tell Bo what to change…">
      <Turns
        turns={[
          ["user", "Finish steps 2–3 by Friday and prep for my compensation conversation. Yes, add it."],
          ["bot", "Thanks, Medhaswi — your check-in is done. Based on what you shared, here’s how I’d score your week. Does this look right?"],
        ]}
      />
      <ScoreSummaryCard
        meta="Week of Dec 8 – 12"
        scores={[
          { metric: "Mood", value: "4 / 5", trend: "up", trendLabel: "+1 since last week" },
          { metric: "Progress", value: "3 / 5", trend: "down", trendLabel: "-1 since last week" },
          support,
        ]}
        why="Why: Mood is up because Monday’s design review felt energizing. Progress dipped because steps 2–3 slipped while you waited on analytics access. Scores come only from your answers this week."
      />
      <ThreadNote text="Only you see these scores. Your dashboard updates after you confirm — Sam sees them only if you share." />
    </CheckInScreen>
  ),
};

/** Check-in · IC · Adjust scores (71:2986). */
export const AdjustScores: Story = {
  name: "Check-in · IC · Adjust scores",
  parameters: figma("71-2986"),
  render: () => {
    const [mood, setMood] = useState<Score>(4);
    const [progress, setProgress] = useState<Score>(2);
    return (
      <CheckInScreen composer="Tell Bo why a score should change…">
        <Turns
          turns={[
            ["user", "Adjust scores"],
            ["bot", "No problem — pick a new score, or tell me in your own words what felt off."],
          ]}
        />
        <ScoreAdjustCard
          meta="Week of Dec 8 – 12"
          note="Support needed stays at 1 blocker (analytics access). You can also tell Bo why in the chat below."
        >
          <ScoreScale label="Mood" hint="Bo suggested 4 · unchanged" selected={mood} onChange={setMood} />
          <ScoreScale label="Progress" hint="Changed from 3 · Bo suggested 3" selected={progress} onChange={setProgress} />
        </ScoreAdjustCard>
        <Turns
          turns={[
            ["user", "Progress felt more like a 2 — I lost most of Tuesday and Wednesday to the access blocker."],
            ["bot", "Got it. I’ll use 2 for progress and note that two days were lost to the access blocker. Tap Save scores when you’re ready."],
          ]}
        />
      </CheckInScreen>
    );
  },
};

/** Check-in · IC · Scores confirmed (72:3371). */
export const ScoresConfirmed: Story = {
  name: "Check-in · IC · Scores confirmed",
  parameters: figma("72-3371"),
  render: () => (
    <CheckInScreen composer="Ask Bo anything about your week…">
      <Turns
        turns={[
          ["user", "Save scores"],
          ["bot", "Saved — here’s your week as you confirmed it."],
        ]}
      />
      <ScoreSummaryCard
        state="confirmed"
        meta="Week of Dec 8 – 12"
        scores={[
          { metric: "Mood", value: "4 / 5", trend: "up", trendLabel: "+1 since last week" },
          { metric: "Progress", value: "2 / 5", trend: "neutral", trendLabel: "Adjusted by you · was 3" },
          support,
        ]}
        why="Why: Mood is up because Monday’s design review felt energizing. Progress is 2 because you lost two days to the analytics access blocker — adjusted by you."
      />
      <ChatMessage message="Your dashboard now shows this week’s scores. Want to include them in Sam’s summary for your 1:1?" />
      <QuickReplies replies={["Share with Sam", "Keep private"]} />
      <ThreadNote text="Check-in complete for the week of Dec 8 · View your progress on the dashboard." />
    </CheckInScreen>
  ),
};

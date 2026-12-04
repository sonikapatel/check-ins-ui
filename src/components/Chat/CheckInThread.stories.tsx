import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatComposer, ChatHeader, ChatMessage, QuickReplies, SummaryCard, ThreadDivider, ThreadNote } from "./index";

/**
 * A full check-in built only from library components. It shows Bo's privacy model:
 * the conversation stays private, and only the reviewed summary is shared, after an explicit choice.
 */
const meta = { title: "Chat/Examples/Check-in thread", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

export const Thread: StoryObj = {
  render: () => {
    const [status, setStatus] = useState<"pending" | "sent" | "private">("pending");
    return (
      <div className="flex max-w-3xl flex-col gap-24">
        <ChatHeader
          title="Weekly Check-In"
          privacy="shared"
          badgeLabel="Shared with Sam"
          description="You’ll review a summary before anything is sent to Sam, your manager."
        />
        <ThreadDivider label="About your week" />
        <ChatMessage message="Last week you mentioned the launch was slipping. How did it land?" />
        <ChatMessage sender="user" message="It shipped Thursday! Still waiting on analytics access though." />
        <ChatMessage message="Nice work getting it out. How did the week feel overall?" />
        <QuickReplies replies={["Too much work", "Hard, but in a good way", "Something else"]} />
        <SummaryCard
          title="Summary for Sam"
          recipient="Sam"
          status={status}
          sentAt="Shared just now"
          summaryPoints={["Launch shipped Thursday.", "Blocked: waiting on data eng for analytics access."]}
          onSend={() => setStatus("sent")}
          onKeepPrivate={() => setStatus("private")}
        />
        {status !== "pending" && <ThreadNote text="Your check-in is complete for this week." />}
        <ChatComposer disabled={status !== "pending"} />
      </div>
    );
  },
};

// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-181
// source=src/components/Chat/SummaryCard.tsx
// component=SummaryCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
// Figma keeps the points as one text block with "•" bullets; code takes a list.
const points = instance
  .getString("Summary points")
  .split("\n")
  .map((s) => s.replace(/^\s*•\s*/, "").trim())
  .filter((s) => s.length > 0);
const status = instance.getEnum("Status", { Pending: "pending", Sent: "sent", Private: "private" });
const showActions = instance.getBoolean("Show actions");

export default {
  example: figma.code`<SummaryCard
  title="${title}"
  summaryPoints={${JSON.stringify(points)}}
  status="${status}"
  recipient="Sam"${showActions ? "" : figma.code`
  showActions={false}`}
  onSend={() => {}}
  onEdit={() => {}}
  onKeepPrivate={() => {}}
/>`,
  imports: ['import { SummaryCard } from "@check-ins/ui"'],
  id: "summary-card",
  metadata: { nestable: true },
};

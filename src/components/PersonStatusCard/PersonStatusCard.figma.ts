// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-514
// source=src/components/PersonStatusCard/PersonStatusCard.tsx
// component=PersonStatusCard
import figma from "figma";
const instance = figma.selectedInstance;

const name = instance.getString("Name");
const initials = instance.getString("Initials");
const description = instance.getString("Description");
const duration = instance.getString("Duration");
const sentiment = instance.getString("Sentiment");
const status = instance.getEnum("Status", { "On track": "on-track", "Not achieving": "not-achieving" });

export default {
  example: figma.code`<PersonStatusCard
  name="${name}"
  initials="${initials}"
  description="${description}"
  duration="${duration}"
  sentiment="${sentiment}"
  status="${status}"
  trendData={[/* grouped weekly values */]}
/>`,
  imports: ['import { PersonStatusCard } from "@check-ins/ui"'],
  id: "person-status-card",
  metadata: { nestable: true },
};

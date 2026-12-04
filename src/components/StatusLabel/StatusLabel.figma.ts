// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-66
// source=src/components/StatusLabel/StatusLabel.tsx
// component=StatusLabel
import figma from "figma";
const instance = figma.selectedInstance;

const status = instance.getEnum("Status", {
  "On track": "on-track",
  Completed: "completed",
  "At risk": "at-risk",
  "Off track": "off-track",
  "In progress": "in-progress",
  "Not started": "not-started",
});
const showLabel = instance.getBoolean("Show label");

export default {
  example: figma.code`<StatusLabel status="${status}"${showLabel ? "" : " showLabel={false}"} />`,
  imports: ['import { StatusLabel } from "@check-ins/ui"'],
  id: "status-label",
  metadata: { nestable: true, props: { status } },
};

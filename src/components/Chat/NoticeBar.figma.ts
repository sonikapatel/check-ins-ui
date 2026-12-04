// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-87
// source=src/components/Chat/NoticeBar.tsx
// component=NoticeBar
import figma from "figma";
const instance = figma.selectedInstance;

const privacy = instance.getEnum("Privacy", { Shared: "shared", Private: "private" });
const description = instance.getString("Description");
let badgeLabel;
const b = instance.findConnectedInstance("badge");
if (b && b.type === "INSTANCE") badgeLabel = b.executeTemplate().metadata?.props?.label;

export default {
  example: figma.code`<NoticeBar privacy="${privacy}" badgeLabel="${badgeLabel}" description="${description}" />`,
  imports: ['import { NoticeBar } from "@check-ins/ui"'],
  id: "notice-bar",
  metadata: { nestable: true, props: { privacy, description, badgeLabel } },
};

// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-89
// source=src/components/Chat/ChatHeader.tsx
// component=ChatHeader
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
let privacy, description, badgeLabel;
const n = instance.findConnectedInstance("notice-bar");
if (n && n.type === "INSTANCE") {
  const p = n.executeTemplate().metadata?.props;
  privacy = p?.privacy;
  description = p?.description;
  badgeLabel = p?.badgeLabel;
}

export default {
  example: figma.code`<ChatHeader
  title="${title}"
  privacy="${privacy}"
  badgeLabel="${badgeLabel}"
  description="${description}"
/>`,
  imports: ['import { ChatHeader } from "@check-ins/ui"'],
  id: "chat-header",
  metadata: { nestable: true },
};

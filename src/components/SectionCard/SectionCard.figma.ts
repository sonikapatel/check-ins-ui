// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-68
// source=src/components/SectionCard/SectionCard.tsx
// component=SectionCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const body = instance.getString("Body");
const overline = instance.getBoolean("Show overline") ? instance.getString("Overline") : undefined;
const showFooter = instance.getBoolean("Show footer");
const detail = showFooter ? instance.getString("Detail") : undefined;
const link = showFooter && instance.getBoolean("Show link") ? instance.getString("Link") : undefined;
const slot = instance.getBoolean("Show content slot");

export default {
  example: figma.code`<SectionCard
  title="${title}"
  body="${body}"${overline ? figma.code`
  overline="${overline}"` : ""}${detail ? figma.code`
  detail="${detail}"` : ""}${link ? figma.code`
  link={{ label: "${link}", href: "#" }}` : ""}
>${slot ? figma.code`
  {/* chart or custom content */}` : ""}
</SectionCard>`,
  imports: ['import { SectionCard } from "@check-ins/ui"'],
  id: "section-card",
  metadata: { nestable: true },
};

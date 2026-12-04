// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-400
// source=src/components/FocusCard/FocusCard.tsx
// component=MantraCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const mantra = instance.getString("Mantra");
const showPager = instance.getBoolean("Show pager");
let page;
if (showPager) {
  const d = instance.findInstance("Page Dots");
  if (d && d.type === "INSTANCE") page = d.executeTemplate().metadata?.props?.active;
}

export default {
  example: figma.code`<MantraCard
  title="${title}"
  mantra="${mantra}"${showPager ? (page ? figma.code`
  page={${page}}` : "") : figma.code`
  showPager={false}`}
/>`,
  imports: ['import { MantraCard } from "@check-ins/ui"'],
  id: "mantra-card",
  metadata: { nestable: true },
};

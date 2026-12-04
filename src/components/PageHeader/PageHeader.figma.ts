// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-515
// source=src/components/PageHeader/PageHeader.tsx
// component=PageHeader
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const size = instance.getEnum("Size", { Large: "large", Medium: "medium" });
const overline = instance.getBoolean("Show overline") ? instance.getString("Overline") : undefined;
const subtitle = instance.getBoolean("Show subtitle") ? instance.getString("Subtitle") : undefined;
let action;
if (instance.getBoolean("Show action")) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") action = b.executeTemplate().example;
}

export default {
  example: figma.code`<PageHeader
  title="${title}"
  size="${size}"${overline ? figma.code`
  overline="${overline}"` : ""}${subtitle ? figma.code`
  subtitle="${subtitle}"` : ""}${action ? figma.code`
  action={${action}}` : ""}
/>`,
  imports: ['import { PageHeader } from "@check-ins/ui"'],
  id: "page-header",
  metadata: { nestable: true },
};

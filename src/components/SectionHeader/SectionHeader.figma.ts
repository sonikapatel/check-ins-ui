// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-558
// source=src/components/SectionHeader/SectionHeader.tsx
// component=SectionHeader
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const size = instance.getEnum("Size", { Small: "small", Large: "large" });
const meta = instance.getBoolean("Show meta") ? instance.getString("Meta") : undefined;
let tag;
if (instance.getBoolean("Show tag")) {
  const t = instance.findInstance("Tag");
  if (t && t.type === "INSTANCE") tag = t.executeTemplate().metadata?.props?.label;
}
let action;
if (instance.getBoolean("Show action")) {
  const b = instance.findInstance("Button");
  if (b && b.type === "INSTANCE") action = b.executeTemplate().example;
}
let tabs;
if (instance.getBoolean("Show tabs")) {
  const t = instance.findInstance("Tab Bar");
  if (t && t.type === "INSTANCE") tabs = t.executeTemplate().example;
}

export default {
  example: figma.code`<SectionHeader
  title="${title}"
  size="${size}"${tag ? figma.code`
  tag="${tag}"` : ""}${meta ? figma.code`
  meta="${meta}"` : ""}${action ? figma.code`
  action={${action}}` : ""}${tabs ? figma.code`
  tabs={${tabs}}` : ""}
/>`,
  imports: ['import { SectionHeader } from "@check-ins/ui"'],
  id: "section-header",
  metadata: { nestable: true, props: { title, meta } },
};

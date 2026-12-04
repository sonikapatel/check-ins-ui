// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-761
// source=src/components/Career/Career.tsx
// component=ProjectCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const link1 = instance.getString("Link 1");
const link2 = instance.getBoolean("Show link 2") ? instance.getString("Link 2") : undefined;
const showThumbnail = instance.getBoolean("Show thumbnail");
let tag;
const t = instance.findInstance("Tag");
if (t && t.type === "INSTANCE") tag = t.executeTemplate().metadata?.props?.label;

export default {
  example: figma.code`<ProjectCard
  title="${title}"
  links={["${link1}"${link2 ? figma.code`, "${link2}"` : ""}]}${tag ? figma.code`
  tag="${tag}"` : ""}${showThumbnail ? figma.code`
  showThumbnail
  thumbnail={<img src="…" alt="" />}` : ""}
/>`,
  imports: ['import { ProjectCard } from "@check-ins/ui"'],
  id: "project-card",
  metadata: { nestable: true },
};

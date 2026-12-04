// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=32-187
// source=src/components/Onboarding/Onboarding.tsx
// component=SetupAccordion
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const subtitle = instance.getString("Subtitle");
const open = instance.getEnum("Open", { Collapsed: false, Expanded: true });
const complete = instance.getEnum("Progress", { Incomplete: false, Complete: true });
let box: Record<string, unknown> = {};
const b = instance.findInstance("Icon Box");
if (b && b.type === "INSTANCE") box = b.executeTemplate().metadata?.props ?? {};
let status: Record<string, unknown> = {};
const s = instance.findInstance("Step Status");
if (s && s.type === "INSTANCE") status = s.executeTemplate().metadata?.props ?? {};
let description = "";
let info;
let a1;
let a2;
if (open) {
  const d = instance.findText("Description");
  if ("textContent" in d) description = d.textContent;
  const p = instance.findInstance("Info Panel");
  if (p && p.type === "INSTANCE") info = p.executeTemplate().example;
  const buttons = instance.findConnectedInstances((n) => n.codeConnectId() === "button");
  a1 = buttons[0]?.executeTemplate().example;
  a2 = buttons[1]?.executeTemplate().example;
}

export default {
  example: figma.code`<SetupAccordion
  title="${title}"
  subtitle="${subtitle}"
  icon="${String(box.icon ?? "chart-line")}"
  tone="${String(box.tone ?? "info")}"
  count="${String(status.count ?? "")}"
  detail="${String(status.detail ?? "")}"${complete ? figma.code`
  complete` : ""}${open ? figma.code`
  defaultOpen
  description="${description}"${a1 ? figma.code`
  actions={
    <>
      ${a1}${a2 ? figma.code`
      ${a2}` : ""}
    </>
  }` : ""}
>${info ? figma.code`
  ${info}` : ""}
</SetupAccordion>` : figma.code`
/>`}`,
  imports: ['import { SetupAccordion } from "@check-ins/ui"'],
  id: "setup-accordion",
  metadata: { nestable: true },
};

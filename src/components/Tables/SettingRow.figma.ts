// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-735
// source=src/components/Tables/Tables.tsx
// component=SettingRow
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const body = instance.getString("Body");
let action;
const b = instance.findInstance("Button");
if (b && b.type === "INSTANCE") action = b.executeTemplate().example;

export default {
  example: figma.code`<SettingRow
  title="${title}"
  body="${body}"${action ? figma.code`
  action={${action}}` : ""}
/>`,
  imports: ['import { SettingRow } from "@check-ins/ui"'],
  id: "setting-row",
  metadata: { nestable: true },
};

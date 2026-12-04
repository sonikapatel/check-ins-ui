// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-267
// source=src/components/Navigation/Navigation.tsx
// component=AppShell
import figma from "figma";
const instance = figma.selectedInstance;

let nav;
const n = instance.findInstance("Side Navigation");
if (n && n.type === "INSTANCE") nav = n.executeTemplate().example;

export default {
  example: figma.code`<AppShell
  nav={${nav}}
>
  {/* page content (max 1200) */}
</AppShell>`,
  imports: ['import { AppShell } from "@check-ins/ui"'],
  id: "app-shell",
  metadata: { nestable: false },
};

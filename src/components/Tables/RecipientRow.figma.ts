// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-667
// source=src/components/Tables/Tables.tsx
// component=RecipientRow
import figma from "figma";
const instance = figma.selectedInstance;

const name = instance.getString("Name");
const title = instance.getString("Title");
const team = instance.getString("Team");
const enabled = instance.getBoolean("Enabled");

export default {
  example: figma.code`<RecipientRow name="${name}" title="${title}" team="${team}"${enabled ? " enabled" : ""} />`,
  imports: ['import { RecipientRow } from "@check-ins/ui"'],
  id: "recipient-row",
  metadata: { nestable: true },
};

// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-657
// source=src/components/Tables/Tables.tsx
// component=SearchField
import figma from "figma";
const instance = figma.selectedInstance;

const placeholder = instance.getString("Placeholder");

export default {
  example: figma.code`<SearchField placeholder="${placeholder}" value={query} onValueChange={setQuery} />`,
  imports: ['import { SearchField } from "@check-ins/ui"'],
  id: "search-field",
  metadata: { nestable: true },
};

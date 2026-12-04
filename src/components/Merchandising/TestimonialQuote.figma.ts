// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-369
// source=src/components/Merchandising/Merchandising.tsx
// component=TestimonialQuote
import figma from "figma";
const instance = figma.selectedInstance;

const quote = instance.getString("Quote");
const attribution = instance.getString("Attribution");

export default {
  example: figma.code`<TestimonialQuote quote="${quote}" attribution="${attribution}" />`,
  imports: ['import { TestimonialQuote } from "@check-ins/ui"'],
  id: "testimonial-quote",
  metadata: { nestable: true, props: { quote, attribution } },
};

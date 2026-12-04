import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a text style and a text color together", () => {
    expect(cn("text-label-2-semibold text-text-action")).toBe("text-label-2-semibold text-text-action");
  });
  it("resolves conflicts within a token scale", () => {
    expect(cn("p-8 p-16")).toBe("p-16");
    expect(cn("rounded-12 rounded-full")).toBe("rounded-full");
    expect(cn("text-body-3 text-body-4")).toBe("text-body-4");
    expect(cn("text-text-primary text-text-action")).toBe("text-text-action");
  });
});

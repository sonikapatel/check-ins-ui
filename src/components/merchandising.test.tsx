import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LearnMoreModal, PromoBanner } from "./Merchandising";

const steps = [1, 2, 3].map((n) => ({ heading: `Step ${n}`, bullets: [`b${n}`] }));

describe("Merchandising", () => {
  it("PromoBanner shows Book demo only for managers", () => {
    const { rerender } = render(<PromoBanner title="T" body="B" />);
    expect(screen.queryByRole("button", { name: "Book demo" })).toBeNull();
    rerender(<PromoBanner audience="manager" title="T" body="B" />);
    expect(screen.getByRole("button", { name: "Book demo" })).toBeInTheDocument();
  });

  it("LearnMoreModal steps through and shows final actions on the last step", async () => {
    const onOpenChange = vi.fn();
    render(<LearnMoreModal open onOpenChange={onOpenChange} steps={steps} finalActions={<button>Start pilot</button>} />);
    const dialog = screen.getByRole("dialog", { name: "Learn more about Weekly Check-Ins" });
    expect(dialog).toHaveTextContent("Step 1");
    expect(screen.queryByRole("button", { name: "Previous" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(dialog).toHaveTextContent("Step 3");
    expect(screen.getByRole("button", { name: "Start pilot" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders the label as an accessible button", () => {
    render(<Button label="Check in" />);
    expect(screen.getByRole("button", { name: "Check in" })).toHaveAttribute("type", "button");
  });

  it("applies Figma defaults: primary, sm, rounded", () => {
    render(<Button label="Go" />);
    const cls = screen.getByRole("button").className;
    expect(cls).toContain("bg-surface-action");
    expect(cls).toContain("text-label-3-semibold");
    expect(cls).toContain("rounded-12");
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(<Button label="Go" disabled onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("hides decorative icons from screen readers", () => {
    const { container } = render(<Button label="Add" leadingIcon="plus" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
  });
});

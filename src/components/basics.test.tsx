import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Badge, IconButton, StatusLabel, Tab, TabBar, Tag } from "@/index";

describe("Basics", () => {
  it("IconButton exposes its aria-label", () => {
    render(<IconButton icon="arrow-up" aria-label="Send message" />);
    expect(screen.getByRole("button", { name: "Send message" })).toBeInTheDocument();
  });

  it("Badge and Tag render their labels with tone colors", () => {
    render(<><Badge label="Private" tone="neutral" /><Tag label="23 check-ins" tone="success" /></>);
    expect(screen.getByText("Private").className).toContain("bg-surface-neutral");
    expect(screen.getByText("23 check-ins").className).toContain("bg-surface-success-hover");
  });

  it("StatusLabel keeps the status readable when the label is hidden", () => {
    render(<StatusLabel status="at-risk" showLabel={false} />);
    expect(screen.getByText("At risk")).toHaveClass("sr-only");
  });

  it("TabBar moves focus with arrow keys and marks the active tab", async () => {
    render(
      <TabBar aria-label="Views">
        <Tab label="Overview" active />
        <Tab label="Goals" />
      </TabBar>,
    );
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    screen.getByRole("tab", { name: "Overview" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Goals" })).toHaveFocus();
  });
});

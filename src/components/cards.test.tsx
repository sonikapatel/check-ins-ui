import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PageDots } from "./PageDots";
import { FocusCard, MantraCard } from "./FocusCard";
import { GoalsTrackingCard } from "./Goals";
import { AddProjectSlot, ProjectCard } from "./Career";

describe("Cards", () => {
  it("PageDots announces the step and can jump", async () => {
    const onSelect = vi.fn();
    const { rerender } = render(<PageDots active={2} />);
    expect(screen.getByRole("img", { name: "Step 2 of 3" })).toBeInTheDocument();
    rerender(<PageDots active={2} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "Go to step 3" }));
    expect(onSelect).toHaveBeenCalledWith(3);
  });

  it("FocusCard shows the CTA by default and the menu on request", async () => {
    const onAction = vi.fn();
    render(<FocusCard title="Focus" body="Ship it" onAction={onAction} showMenu />);
    await userEvent.click(screen.getByRole("button", { name: "Check in with Bo" }));
    expect(onAction).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "More options" })).toBeInTheDocument();
  });

  it("MantraCard hides the pager when asked", () => {
    render(<MantraCard title="Mantra" mantra="Keep going" showPager={false} />);
    expect(screen.queryByRole("img", { name: /Step/ })).toBeNull();
  });

  it("GoalsTrackingCard marks the selected goal", async () => {
    const onSelect = vi.fn();
    render(
      <GoalsTrackingCard
        goals={[{ goal: "A", date: "d1" }, { goal: "B", date: "d2" }]}
        selectedIndex={0}
        onSelectGoal={onSelect}
      />,
    );
    const [a, b] = screen.getAllByRole("button");
    expect(a).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(b!);
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it("ProjectCard renders links and tag; AddProjectSlot is a button", () => {
    render(
      <>
        <ProjectCard title="P" links={["One", { label: "Two", href: "/two" }]} tag="S/O Aiyu Chen" />
        <AddProjectSlot />
      </>,
    );
    expect(screen.getByRole("link", { name: "Two" })).toHaveAttribute("href", "/two");
    expect(screen.getByText("S/O Aiyu Chen")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add completed project" })).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { OptionCard, ProgressRing, SetupAccordion, SetupStatusPanel, StepProgress, WizardFooter } from "./Onboarding";

describe("Onboarding", () => {
  it("ProgressRing reports its value", () => {
    render(<ProgressRing progress={50} showLabel={false} />);
    const bar = screen.getByRole("progressbar", { name: "50% complete" });
    expect(bar).toHaveAttribute("aria-valuenow", "50");
  });

  it("SetupAccordion toggles its content", async () => {
    render(<SetupAccordion title="Recipients" icon="users" count="1 of 3 complete" description="Choose people" />);
    const trigger = screen.getByRole("button", { name: /Recipients/ });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Choose people")).toBeNull();
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Recipients" })).toHaveTextContent("Choose people");
  });

  it("SetupStatusPanel keeps Launch disabled until ready", () => {
    const { rerender } = render(<SetupStatusPanel progress={25} rows={[{ step: "Org", value: "—" }]} />);
    expect(screen.getByRole("button", { name: "Launch Check-Ins" })).toBeDisabled();
    rerender(<SetupStatusPanel progress={100} rows={[{ step: "Org", value: "10" }]} ready />);
    expect(screen.getByRole("button", { name: "Launch Check-Ins" })).toBeEnabled();
  });

  it("OptionCard announces selection", async () => {
    const onSelect = vi.fn();
    render(<OptionCard title="CSV Upload" description="d" icon="file-csv" onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "Select: CSV Upload" }));
    expect(onSelect).toHaveBeenCalled();
  });

  it("StepProgress and WizardFooter", () => {
    render(
      <>
        <StepProgress step={2} />
        <WizardFooter onContinue={() => {}} continueDisabled />
      </>,
    );
    expect(screen.getByRole("progressbar", { name: "Step 2 of 4" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });
});

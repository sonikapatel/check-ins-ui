import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ChatComposer, ScoreScale, SummaryCard } from "./index";
import type { Score } from "./index";

describe("Chat", () => {
  it("ChatComposer only enables Send when there is text, then clears", async () => {
    const onSend = vi.fn();
    render(<ChatComposer onSend={onSend} />);
    const send = screen.getByRole("button", { name: "Send" });
    expect(send).toBeDisabled();
    await userEvent.type(screen.getByRole("textbox", { name: "Message Bo" }), "  Shipped it  {Enter}");
    expect(onSend).toHaveBeenCalledWith("Shipped it");
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("SummaryCard asks before sharing and hides the choice once made", async () => {
    const onSend = vi.fn();
    const { rerender } = render(<SummaryCard title="Summary for Sam" recipient="Sam" summaryPoints={["A"]} onSend={onSend} />);
    await userEvent.click(screen.getByRole("button", { name: "Send to Sam" }));
    expect(onSend).toHaveBeenCalled();
    rerender(<SummaryCard title="Summary for Sam" recipient="Sam" summaryPoints={["A"]} status="sent" />);
    expect(screen.queryByRole("button", { name: "Send to Sam" })).toBeNull();
    expect(screen.getByText("Sent to Sam")).toBeInTheDocument();
  });

  it("ScoreScale is a radio group that arrow keys change", async () => {
    function Harness() {
      const [s, setS] = useState<Score>(3);
      return <ScoreScale label="Mood" selected={s} onChange={setS} />;
    }
    render(<Harness />);
    expect(screen.getByRole("radiogroup", { name: "Mood" })).toBeInTheDocument();
    screen.getByRole("radio", { name: "3" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "4" })).toHaveAttribute("aria-checked", "true");
  });
});

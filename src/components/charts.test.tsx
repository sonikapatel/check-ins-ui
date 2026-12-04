import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AreaChart, ChartCard, LineChart } from "./Charts";
import { PersonStatusCard } from "./PersonStatusCard";

describe("Charts", () => {
  it("LineChart exposes its values as a screen-reader table", () => {
    render(<LineChart caption="Team scores" labels={["W1", "W2"]} series={[{ label: "Mood", data: [3, 4] }]} />);
    const table = screen.getByRole("table", { name: "Team scores" });
    expect(within(table).getByRole("columnheader", { name: "Mood" })).toBeInTheDocument();
    expect(within(table).getByRole("cell", { name: "4" })).toBeInTheDocument();
  });

  it("AreaChart shows the tooltip only for a highlighted point", () => {
    const tip = { title: "Week of 11/8", body: "Dip" };
    const { rerender } = render(<AreaChart labels={["a", "b"]} data={[1, 2]} tooltip={tip} />);
    expect(screen.queryByRole("group", { name: "Week of 11/8" })).toBeNull();
    rerender(<AreaChart labels={["a", "b"]} data={[1, 2]} tooltip={tip} highlightIndex={1} />);
    expect(screen.getByRole("group", { name: "Week of 11/8" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "View summary" })).toBeInTheDocument();
  });

  it("ChartCard shows the summary when given", () => {
    render(<ChartCard title="Energy" summaryOverline="Over 4 weeks" summary="Steady"><div /></ChartCard>);
    expect(screen.getByRole("heading", { name: "Energy" })).toBeInTheDocument();
    expect(screen.getByText("Steady")).toBeInTheDocument();
  });

  it("PersonStatusCard maps status to its headline", () => {
    render(<PersonStatusCard name="Jordan" initials="JL" description="d" status="not-achieving" />);
    expect(screen.getByText("Not achieving")).toBeInTheDocument();
  });
});

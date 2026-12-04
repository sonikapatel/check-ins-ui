import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Pagination, RecipientRow, SearchField, SelectionPanel, TableHeaderRow } from "./Tables";

describe("Tables", () => {
  it("rows expose table semantics", () => {
    render(
      <div role="table" aria-label="Recipients">
        <TableHeaderRow />
        <RecipientRow name="Pam" title="Sales" team={1} enabled />
      </div>,
    );
    const table = screen.getByRole("table", { name: "Recipients" });
    expect(within(table).getAllByRole("columnheader")).toHaveLength(4);
    expect(within(table).getByRole("img", { name: "On" })).toBeInTheDocument();
  });

  it("SearchField reports typing", async () => {
    function Demo() {
      const [q, setQ] = useState("");
      return <><SearchField placeholder="Search people" value={q} onValueChange={setQ} /><output>{q}</output></>;
    }
    render(<Demo />);
    await userEvent.type(screen.getByRole("searchbox", { name: "Search people" }), "jim");
    expect(screen.getByRole("status")).toHaveTextContent("jim");
  });

  it("Pagination moves between pages and disables at the edges", async () => {
    function Demo() {
      const [p, setP] = useState(1);
      return <Pagination page={p} pageCount={3} onPageChange={setP} />;
    }
    render(<Demo />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(screen.getByRole("button", { name: "Page 3" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });

  it("SelectionPanel lists tags", () => {
    render(<SelectionPanel heading="Managers" tags={["Jim · 4", "Stan · 3"]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

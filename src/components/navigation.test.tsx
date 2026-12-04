import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppShell, NavItem, SideNavigation } from "./Navigation";

describe("Navigation", () => {
  it("collapsed items keep their label as the accessible name and mark the current page", () => {
    render(
      <SideNavigation>
        <NavItem label="Dashboard" icon="table-cells-large" href="/" selected />
        <NavItem label="Messages" icon="comment" href="/m" count={3} />
      </SideNavigation>,
    );
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Messages , 3" })).toBeInTheDocument();
  });

  it("collapse and expand controls call onModeChange", async () => {
    const onModeChange = vi.fn();
    const { rerender } = render(<SideNavigation mode="expanded" onModeChange={onModeChange}><NavItem label="A" icon="gear" href="#" /></SideNavigation>);
    await userEvent.click(screen.getByRole("button", { name: "Collapse navigation" }));
    expect(onModeChange).toHaveBeenCalledWith("collapsed");
    rerender(<SideNavigation mode="collapsed" onModeChange={onModeChange}><NavItem label="A" icon="gear" href="#" /></SideNavigation>);
    await userEvent.click(screen.getByRole("button", { name: /expand navigation/ }));
    expect(onModeChange).toHaveBeenCalledWith("expanded");
  });

  it("AppShell renders nav and main content", () => {
    render(<AppShell nav={<SideNavigation><NavItem label="A" icon="gear" href="#" /></SideNavigation>}>Hello</AppShell>);
    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("Hello");
  });
});

import {
  IconChartBar,
  IconHome,
  IconPackage,
  IconReceipt,
  IconShoppingCart,
} from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Sidebar } from "./Sidebar";

/** Resolves a semantic token to the color the browser computes for it. */
function resolveToken(near: HTMLElement, token: string, property: "color" | "backgroundColor") {
  const probe = document.createElement("span");
  probe.style[property] = `var(${token})`;
  near.after(probe);
  const value = getComputedStyle(probe)[property];
  probe.remove();
  return value;
}

const meta = preview.meta({
  title: "Modules/App shell/Sidebar",
  component: Sidebar,
  subcomponents: {
    "Sidebar.Item": Sidebar.Item,
    "Sidebar.Collapsible": Sidebar.Collapsible,
    "Sidebar.SubItem": Sidebar.SubItem,
    "Sidebar.Group": Sidebar.Group,
  },
  parameters: { padded: false },
  args: { style: { height: "28rem" }, onCollapsedChange: fn() },
  render: (args) => (
    <Sidebar {...args}>
      <Sidebar.Nav>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.Item href="#dashboard" current icon={IconHome}>
            Dashboard
          </Sidebar.Item>
          <Sidebar.Item href="#orders" icon={IconReceipt} badge="12">
            Orders
          </Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Catalogue</Sidebar.GroupLabel>
          <Sidebar.Item href="#products" icon={IconPackage}>
            Products
          </Sidebar.Item>
          <Sidebar.Collapsible icon={IconShoppingCart} label="Webshop">
            <Sidebar.SubItem href="#cms">CMS</Sidebar.SubItem>
            <Sidebar.SubItem href="#campaigns" current>
              Campaigns
            </Sidebar.SubItem>
            <Sidebar.SubItem href="#redirects">Redirects</Sidebar.SubItem>
          </Sidebar.Collapsible>
          <Sidebar.Item href="#categories" icon={IconChartBar}>
            Categories
          </Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Nav>
      <Sidebar.Footer>
        <Sidebar.CollapseToggle />
      </Sidebar.Footer>
    </Sidebar>
  ),
});

export const Default = meta.story();

export const CurrentItemIsMarked = meta.story({
  play: async ({ canvas }) => {
    const current = canvas.getByRole("link", { name: "Dashboard" });
    const other = canvas.getByRole("link", { name: "Products" });
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(other).not.toHaveAttribute("aria-current");
    await expect(getComputedStyle(current).color).toBe(
      resolveToken(current, "--color-primary", "color"),
    );
    await expect(getComputedStyle(current).backgroundColor).toBe(
      resolveToken(current, "--color-primary-muted", "backgroundColor"),
    );
    await expect(getComputedStyle(other).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
});

export const GroupOpensAndCloses = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText("Webshop").closest("summary")!;
    const details = trigger.closest("details")!;
    const panel = trigger.nextElementSibling as HTMLElement;
    await expect(details.open).toBe(false);
    // The closed group holds the current sub-item, so its trigger marks the location.
    await expect(getComputedStyle(trigger).color).toBe(
      resolveToken(trigger, "--color-primary", "color"),
    );
    await expect(canvas.getByRole("link", { name: "CMS" })).not.toBeVisible();

    await userEvent.click(trigger);
    await expect(details.open).toBe(true);
    await waitFor(() => expect(panel.getBoundingClientRect().height).toBeGreaterThan(40));
    await expect(canvas.getByRole("link", { name: "CMS" })).toBeVisible();
    // Open, the current sub-item carries the mark and the trigger drops it.
    await waitFor(() => expect(getComputedStyle(trigger).backgroundColor).toBe("rgba(0, 0, 0, 0)"));
    await expect(canvas.getByRole("link", { name: "Campaigns" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await userEvent.click(trigger);
    await expect(details.open).toBe(false);
    await waitFor(() => expect(canvas.getByRole("link", { name: "CMS" })).not.toBeVisible());
  },
});

export const CollapsedRailKeepsIcons = meta.story({
  args: { collapsed: true },
  play: async ({ canvas }) => {
    const sidebar = canvas.getByRole("complementary");
    await expect(sidebar).toHaveAttribute("data-collapsed");
    await waitFor(() => expect(sidebar.getBoundingClientRect().width).toBeLessThan(80));

    const orders = canvas.getByRole("link", { name: /Orders/ });
    const icon = orders.firstElementChild as HTMLElement;
    await expect(icon.getBoundingClientRect().width).toBeGreaterThan(8);
    // The label stays for assistive tech but takes no room.
    await expect(canvas.getByText("Orders").getBoundingClientRect().width).toBeLessThanOrEqual(1);
    await expect(canvas.getByText("12")).not.toBeVisible();
    await expect(canvas.getByText("Workspace")).not.toBeVisible();
    // The collapsible's panel is gone in the rail.
    await expect(canvas.getByText("CMS")).not.toBeVisible();
  },
});

export const LongLabelTruncates = meta.story({
  args: { style: { height: "12rem" } },
  render: (args) => (
    <Sidebar {...args}>
      <Sidebar.Nav>
        <Sidebar.Item href="#long" icon={IconReceipt} badge="3">
          Outstanding purchase orders awaiting supplier confirmation
        </Sidebar.Item>
      </Sidebar.Nav>
    </Sidebar>
  ),
  play: async ({ canvas }) => {
    const sidebar = canvas.getByRole("complementary");
    const label = canvas.getByText(/Outstanding purchase orders/);
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    await expect(getComputedStyle(label).textOverflow).toBe("ellipsis");
    await expect(label.closest("a")!.getBoundingClientRect().right).toBeLessThanOrEqual(
      sidebar.getBoundingClientRect().right,
    );
    // The badge keeps its width while the label gives way.
    await expect(canvas.getByText("3").getBoundingClientRect().width).toBeGreaterThanOrEqual(20);
  },
});

export const KeyboardFocusRing = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const first = canvas.getByRole("link", { name: "Dashboard" });
    await expect(first).toHaveFocus();
    await expect(first.matches(":focus-visible")).toBe(true);
    await expect(getComputedStyle(first).outlineStyle).not.toBe("none");
    await expect(getComputedStyle(first).outlineWidth).toBe("2px");
  },
});

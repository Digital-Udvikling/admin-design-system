import { IconHome, IconReceipt } from "@tabler/icons-react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { AppShell } from "./AppShell";
import { BrandTile } from "./BrandTile";
import { Button } from "./Button";
import { Menu } from "./Menu";
import { Navbar } from "./Navbar";

const ACCENT = "light-dark(var(--color-purple-600), var(--color-purple-400))";

const meta = preview.meta({
  title: "Modules/App shell/Navbar",
  component: Navbar,
  subcomponents: {
    "Navbar.Brand": Navbar.Brand,
    "Navbar.Item": Navbar.Item,
    "Navbar.Dropdown": Navbar.Dropdown,
    "Navbar.Actions": Navbar.Actions,
    "Navbar.MobileToggle": Navbar.MobileToggle,
  },
  parameters: { padded: false },
  args: { systemAccent: ACCENT },
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Brand>
        <BrandTile monogram="A" />
        <span>Acme</span>
      </Navbar.Brand>
      <Navbar.Items>
        <Navbar.Item href="#dashboard" current icon={IconHome}>
          Dashboard
        </Navbar.Item>
        <Navbar.Item href="#orders" icon={IconReceipt}>
          Orders
        </Navbar.Item>
        <Navbar.Item href="#customers">Customers</Navbar.Item>
        <Navbar.Dropdown label="Products">
          <Menu.Item href="#catalogue" aria-current="page">
            Catalogue
          </Menu.Item>
          <Menu.Item>Categories</Menu.Item>
          <Menu.Separator />
          <Menu.Item>Imports</Menu.Item>
        </Navbar.Dropdown>
      </Navbar.Items>
      <Navbar.Actions>
        <Button variant="ghost" size="sm">
          Sign out
        </Button>
      </Navbar.Actions>
    </Navbar>
  ),
});

export const Default = meta.story();

export const CurrentItemIsMarked = meta.story({
  play: async ({ canvas }) => {
    const current = canvas.getByRole("link", { name: "Dashboard" });
    const other = canvas.getByRole("link", { name: "Orders" });
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(getComputedStyle(current).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(getComputedStyle(other).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
});

export const ItemsScrollBeforeBrandTruncates = meta.story({
  render: (args) => (
    <div style={{ width: "22rem" }}>
      <Navbar {...args}>
        <Navbar.Brand>
          <BrandTile monogram="A" />
          <span>Acme Retail Group International</span>
        </Navbar.Brand>
        <Navbar.Items>
          <Navbar.Item href="#dashboard">Dashboard</Navbar.Item>
          <Navbar.Item href="#orders">Orders</Navbar.Item>
          <Navbar.Item href="#customers">Customers</Navbar.Item>
          <Navbar.Item href="#reports">Reports</Navbar.Item>
        </Navbar.Items>
        <Navbar.Actions>
          <Button variant="ghost" size="sm">
            Sign out
          </Button>
        </Navbar.Actions>
      </Navbar>
    </div>
  ),
  play: async ({ canvas }) => {
    const header = canvas.getByRole("banner");
    const items = header.querySelector("nav")!;
    const name = canvas.getByText("Acme Retail Group International");
    await expect(items.scrollWidth).toBeGreaterThan(items.clientWidth);
    await expect(getComputedStyle(items).overflowX).toBe("auto");
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
    await expect(getComputedStyle(name).textOverflow).toBe("ellipsis");
    // The actions keep their size and stay inside the row.
    const actions = canvas.getByRole("button", { name: "Sign out" }).getBoundingClientRect();
    await expect(actions.right).toBeLessThanOrEqual(header.getBoundingClientRect().right);
    // The row itself does not overflow.
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth);
  },
});

export const DropdownOpensUnderItsTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Products" });
    // A dropdown whose menu holds the current page marks its trigger.
    await expect(getComputedStyle(trigger).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await userEvent.click(trigger);
    const menu = await canvas.findByRole("menu");
    await waitFor(() => {
      const popup = menu.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      expect(popup.top).toBeGreaterThanOrEqual(anchor.bottom - 1);
      expect(Math.abs(popup.left - anchor.left)).toBeLessThan(24);
    });
    await expect(canvas.getByRole("menuitem", { name: "Catalogue" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

const withToggle: typeof meta.input.render = (args) => (
  <AppShell>
    <Navbar {...args}>
      <Navbar.MobileToggle />
      <Navbar.Brand>
        <BrandTile monogram="A" />
        <span>Acme</span>
      </Navbar.Brand>
    </Navbar>
  </AppShell>
);

export const MobileToggleHiddenOnDesktop = meta.story({
  render: withToggle,
  play: async ({ canvas }) => {
    // Tests run at desktop width: the toggle is not rendered there.
    await expect(window.innerWidth).toBeGreaterThanOrEqual(768);
    await expect(canvas.getByLabelText("Open menu")).not.toBeVisible();
  },
});

export const MobileToggleVisibleBelow48rem = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: withToggle,
  play: async ({ canvas }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768));
    const toggle = canvas.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(toggle.getBoundingClientRect().width).toBeGreaterThanOrEqual(32);
  },
});

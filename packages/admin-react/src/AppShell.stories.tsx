import { IconHome, IconReceipt, IconUsers } from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import { setByRender } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { AppShell } from "./AppShell";
import { BrandTile } from "./BrandTile";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

const meta = preview.meta({
  title: "Modules/App shell/AppShell",
  component: AppShell,
  subcomponents: { "AppShell.Main": AppShell.Main },
  parameters: { padded: false },
  args: {
    systemAccent: "light-dark(var(--color-purple-600), var(--color-purple-400))",
    onMobileDrawerOpenChange: fn(),
  },
  argTypes: setByRender("children"),
  render: (args) => (
    <AppShell {...args} style={{ minHeight: "100vh" }}>
      <Navbar>
        <Navbar.MobileToggle />
        <Navbar.Brand>
          <BrandTile monogram="A" />
          <span>Acme</span>
        </Navbar.Brand>
      </Navbar>
      <Sidebar>
        <Sidebar.Header>
          <BrandTile monogram="A" />
          <Sidebar.Label>Acme</Sidebar.Label>
        </Sidebar.Header>
        <Sidebar.Nav>
          <Sidebar.Item href="#" current icon={IconHome}>
            Dashboard
          </Sidebar.Item>
          <Sidebar.Item href="#" icon={IconReceipt}>
            Orders
          </Sidebar.Item>
          <Sidebar.Item href="#" icon={IconUsers}>
            Customers
          </Sidebar.Item>
        </Sidebar.Nav>
        <Sidebar.Footer>
          <Sidebar.CollapseToggle />
        </Sidebar.Footer>
      </Sidebar>
      <AppShell.Main style={{ padding: "1rem" }}>
        <h1>Dashboard</h1>
        {Array.from({ length: 40 }, (_, i) => (
          <p key={i}>Row {i + 1}</p>
        ))}
      </AppShell.Main>
      <Footer>
        <Footer.Meta>© Acme</Footer.Meta>
      </Footer>
    </AppShell>
  ),
});

export const Default = meta.story();

export const SidebarSitsBesideMain = meta.story({
  play: async ({ canvas }) => {
    const banner = canvas.getByRole("banner").getBoundingClientRect();
    const sidebar = canvas.getByRole("complementary").getBoundingClientRect();
    const main = canvas.getByRole("main").getBoundingClientRect();
    await expect(banner.width).toBe(window.innerWidth);
    await expect(sidebar.top).toBeGreaterThanOrEqual(banner.bottom - 1);
    await expect(main.left).toBeGreaterThanOrEqual(sidebar.right - 1);
  },
});

export const CollapsesToARail = meta.story({
  play: async ({ canvas, userEvent }) => {
    const sidebar = canvas.getByRole("complementary");
    const expanded = sidebar.getBoundingClientRect().width;
    // The checkbox is visually hidden; its label is the control.
    const toggle = canvas.getByRole("checkbox", { name: "Toggle sidebar" });
    await userEvent.click(toggle.closest("label")!);
    await expect(sidebar).toHaveAttribute("data-collapsed");
    await waitFor(() => expect(sidebar.getBoundingClientRect().width).toBeLessThan(expanded / 2));
    // The icons stay; the labels leave the rail.
    await expect(canvas.getByRole("link", { name: "Orders" })).toBeVisible();
  },
});

export const StickyHeader = meta.story({
  args: { stickyHeader: true },
  play: async ({ canvas }) => {
    const banner = canvas.getByRole("banner");
    window.scrollTo(0, 600);
    await waitFor(() => expect(window.scrollY).toBeGreaterThan(0));
    await expect(banner.getBoundingClientRect().top).toBe(0);
    window.scrollTo(0, 0);
  },
});

export const MobileDrawer = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768));
    const toggle = canvas.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);

    const drawer = await canvas.findByRole("dialog", { name: "Navigation" });
    await expect(drawer).toBeVisible();
    await expect(args.onMobileDrawerOpenChange).toHaveBeenLastCalledWith(true);

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(toggle).toHaveFocus();

    // The close button sits in the header row, beside the brand, and closes the drawer.
    await userEvent.click(toggle);
    const close = await canvas.findByRole("button", { name: "Close menu" });
    const header = close.parentElement as HTMLElement;
    const brand = header.firstElementChild as HTMLElement;
    const closeBox = close.getBoundingClientRect();
    const brandBox = brand.getBoundingClientRect();
    await expect(header.getBoundingClientRect().height).toBe(48);
    await expect(
      Math.abs(closeBox.top + closeBox.height / 2 - (brandBox.top + brandBox.height / 2)),
    ).toBeLessThan(1);
    await userEvent.click(close);
    await waitFor(() => expect(canvas.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(args.onMobileDrawerOpenChange).toHaveBeenLastCalledWith(false);
  },
});

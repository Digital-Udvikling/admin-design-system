import { IconChevronRight, IconHome } from "@tabler/icons-react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Breadcrumbs } from "./Breadcrumbs";

const meta = preview.meta({
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  subcomponents: { "Breadcrumbs.Item": Breadcrumbs.Item },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item href="#home" icon={IconHome}>
        Home
      </Breadcrumbs.Item>
      <Breadcrumbs.Item href="#users">Users</Breadcrumbs.Item>
      <Breadcrumbs.Item current>Detail</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
});

export const Default = meta.story();

export const SeparatorsAndCurrentItem = meta.story({
  play: async ({ canvas }) => {
    const list = canvas.getByRole("list");
    await expect(list.querySelectorAll("[class*='breadcrumb-separator']")).toHaveLength(2);
    // The default separator is a slash drawn by CSS.
    const separator = list.querySelector("[class*='breadcrumb-separator']")!;
    await expect(getComputedStyle(separator, "::before").content).toBe('"/"');

    const current = canvas.getByText("Detail");
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(getComputedStyle(current).fontWeight).toBe("500");
    // The current item is not interactive.
    await expect(getComputedStyle(current).pointerEvents).toBe("none");
    await expect(canvas.getByRole("link", { name: "Users" })).not.toHaveAttribute("aria-current");
  },
});

export const ChevronSeparator = meta.story({
  args: { separator: <IconChevronRight size={14} /> },
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("list").querySelector("[class*='breadcrumb-separator']")!;
    // A child icon replaces the slash.
    await expect(getComputedStyle(separator, "::before").content).not.toBe('"/"');
    await expect(separator.querySelector("svg")!.getBoundingClientRect().width).toBeCloseTo(14, 0);
  },
});

export const WrapsOnANarrowRow = meta.story({
  render: (args) => (
    <div style={{ width: "16rem" }}>
      <Breadcrumbs {...args}>
        <Breadcrumbs.Item href="#home">Home</Breadcrumbs.Item>
        <Breadcrumbs.Item href="#orgs">Organisations</Breadcrumbs.Item>
        <Breadcrumbs.Item href="#acme">Acme Inc.</Breadcrumbs.Item>
        <Breadcrumbs.Item href="#projects">Projects</Breadcrumbs.Item>
        <Breadcrumbs.Item current>Settings-0123456789abcdef0123456789abcdef</Breadcrumbs.Item>
      </Breadcrumbs>
    </div>
  ),
  play: async ({ canvas }) => {
    const nav = canvas.getByRole("navigation", { name: "Breadcrumb" });
    const home = canvas.getByRole("link", { name: "Home" }).getBoundingClientRect();
    const last = canvas.getByText(/^Settings/).getBoundingClientRect();
    // The row wraps instead of overflowing, and a long trailing ID breaks.
    await expect(last.top).toBeGreaterThan(home.bottom - 1);
    await expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);
  },
});

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const home = canvas.getByRole("link", { name: "Home" });
    await expect(home).toHaveFocus();
    await expect(home.matches(":focus-visible")).toBe(true);
    await expect(getComputedStyle(home).outlineStyle).not.toBe("none");
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Users" })).toHaveFocus();
    // The current item is not a link, so it is not a tab stop.
    await userEvent.tab();
    await expect(canvas.getByText("Detail")).not.toHaveFocus();
  },
});

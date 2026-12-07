import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { AdminRoot } from "./AdminRoot";
import { Select } from "./Select";

/** Resolves a semantic token to the color the browser computes for it inside `scope`. */
function resolveToken(scope: Element, token: string) {
  const probe = document.createElement("span");
  probe.style.backgroundColor = `var(${token})`;
  scope.append(probe);
  const value = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return value;
}

const meta = preview.meta({
  title: "Getting started/React/AdminRoot",
  component: AdminRoot,
  argTypes: {
    theme: { control: "inline-radio", options: [undefined, "light", "dark"] },
    systemAccent: { control: "text" },
  },
  render: (args) => (
    <AdminRoot {...args} data-testid="nested" style={{ padding: "1rem" }}>
      <p>Content inside a nested AdminRoot.</p>
    </AdminRoot>
  ),
});

export const Default = meta.story({
  args: { theme: "dark" },
});

export const ForcedThemeScopesToItsSubtree = meta.story({
  render: (args) => (
    <>
      <AdminRoot theme="light" data-testid="light">
        <p>Light</p>
      </AdminRoot>
      <AdminRoot theme="dark" data-testid="dark">
        <p>Dark</p>
      </AdminRoot>
      <AdminRoot {...args} data-testid="inherit">
        <p>Inherits</p>
      </AdminRoot>
    </>
  ),
  play: async ({ canvas }) => {
    const light = canvas.getByTestId("light");
    const dark = canvas.getByTestId("dark");
    await expect(light).toHaveAttribute("data-theme", "light");
    await expect(dark).toHaveAttribute("data-theme", "dark");
    await expect(getComputedStyle(light).colorScheme).toBe("light");
    await expect(getComputedStyle(dark).colorScheme).toBe("dark");
    // The semantic tokens flip with it, so the same token resolves differently per subtree.
    await expect(resolveToken(dark, "--color-surface")).not.toBe(
      resolveToken(light, "--color-surface"),
    );
    await expect(resolveToken(dark, "--color-text")).not.toBe(resolveToken(light, "--color-text"));
    // Without `theme` the root sets no attribute and follows the OS, even inside a forced one.
    await expect(canvas.getByTestId("inherit")).not.toHaveAttribute("data-theme");
    await expect(getComputedStyle(canvas.getByTestId("inherit")).colorScheme).toBe("light dark");
  },
});

export const SystemAccentSetsTheToken = meta.story({
  args: { systemAccent: "rgb(0, 128, 0)" },
  play: async ({ canvas }) => {
    const root = canvas.getByTestId("nested");
    await expect(root.style.getPropertyValue("--color-system-accent")).toBe("rgb(0, 128, 0)");
    await expect(resolveToken(root, "--color-system-accent")).toBe("rgb(0, 128, 0)");
  },
});

export const PopupsPortalIntoTheNearestRoot = meta.story({
  render: (args) => (
    <AdminRoot {...args} data-testid="nested" style={{ padding: "1rem" }}>
      <Select defaultValue="a" items={{ a: "Alpha", b: "Beta" }}>
        <Select.Trigger aria-label="Letter">
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Popup>
          <Select.Item value="a">Alpha</Select.Item>
          <Select.Item value="b">Beta</Select.Item>
        </Select.Popup>
      </Select>
    </AdminRoot>
  ),
  play: async ({ canvas, userEvent }) => {
    const root = canvas.getByTestId("nested");
    await userEvent.click(canvas.getByRole("combobox", { name: "Letter" }));
    const listbox = await canvas.findByRole("listbox");
    // Inside the nested root, not at the story root and not in `document.body`.
    await expect(root).toContainElement(listbox);
    await expect(listbox.closest("._ao-admin-root")).toBe(root);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
  },
});

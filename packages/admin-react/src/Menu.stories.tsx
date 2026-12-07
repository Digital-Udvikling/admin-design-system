import { IconCopy, IconDeviceFloppy, IconPencil, IconTrash } from "@tabler/icons-react";
import { expect, fn, waitFor, type within } from "storybook/test";
import preview from "../.storybook/preview";
import { Menu } from "./Menu";

// Base UI's focus guards are `aria-hidden` yet focusable while a menu is open, so axe flags the
// open state (`aria-hidden-focus`). Stories that open a menu close it before they finish.
async function closeMenu(
  canvas: ReturnType<typeof within>,
  userEvent: { keyboard(keys: string): Promise<void> },
) {
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(canvas.queryByRole("menu")).not.toBeInTheDocument());
}

const onSave = fn();
const onDisabledClick = fn();

const meta = preview.meta({
  title: "Components/Menus",
  component: Menu,
  subcomponents: {
    "Menu.Trigger": Menu.Trigger,
    "Menu.Popup": Menu.Popup,
    "Menu.Item": Menu.Item,
    "Menu.RadioGroup": Menu.RadioGroup,
    "Menu.RadioItem": Menu.RadioItem,
  },
  args: { onOpenChange: fn() },
  render: (args) => (
    <Menu {...args}>
      <Menu.Trigger>Open menu</Menu.Trigger>
      <Menu.Popup>
        <Menu.Item icon={IconPencil}>Edit</Menu.Item>
        <Menu.Item icon={IconCopy}>Duplicate</Menu.Item>
        <Menu.Separator />
        <Menu.Item icon={IconTrash} danger>
          Delete
        </Menu.Item>
      </Menu.Popup>
    </Menu>
  ),
});

export const Default = meta.story();

export const KeyboardNavigation = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    const menu = await canvas.findByRole("menu");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());
    await waitFor(() => expect(menu).toBeVisible());
    await expect(canvas.getAllByRole("menuitem")).toHaveLength(3);

    // Opening from the keyboard focuses the first item.
    await waitFor(() => expect(canvas.getByRole("menuitem", { name: "Edit" })).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("menuitem", { name: "Duplicate" })).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    // Typeahead jumps to the item starting with the typed letters.
    await userEvent.keyboard("del");
    await waitFor(() => expect(canvas.getByRole("menuitem", { name: "Delete" })).toHaveFocus());

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

export const PopupAnchorsToTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    const menu = await canvas.findByRole("menu");
    // Below the trigger, left edges aligned, with the default 4px gap.
    await waitFor(() => {
      const popup = menu.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      expect(Math.abs(popup.left - anchor.left)).toBeLessThan(2);
      expect(popup.top - anchor.bottom).toBeGreaterThanOrEqual(3);
      expect(popup.top - anchor.bottom).toBeLessThan(8);
    });
    await closeMenu(canvas, userEvent);
  },
});

export const EndAlignedPopup = meta.story({
  render: (args) => (
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <Menu {...args}>
        <Menu.Trigger>Open menu</Menu.Trigger>
        <Menu.Popup align="end">
          <Menu.Item>Edit</Menu.Item>
          <Menu.Item>Duplicate</Menu.Item>
          <Menu.Item>A longer action label</Menu.Item>
        </Menu.Popup>
      </Menu>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    const menu = await canvas.findByRole("menu");
    await waitFor(() => {
      const popup = menu.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      expect(Math.abs(popup.right - anchor.right)).toBeLessThan(2);
      expect(popup.width).toBeGreaterThan(anchor.width);
    });
    await closeMenu(canvas, userEvent);
  },
});

export const ClosesOnOutsidePress = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
    await canvas.findByRole("menu");
    await userEvent.click(document.body);
    await waitFor(() => expect(canvas.queryByRole("menu")).not.toBeInTheDocument());
  },
});

export const ItemClosesTheMenu = meta.story({
  render: (args) => (
    <Menu {...args}>
      <Menu.Trigger>Open menu</Menu.Trigger>
      <Menu.Popup>
        <Menu.Item onClick={fn()}>Edit</Menu.Item>
      </Menu.Popup>
    </Menu>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    await userEvent.click(await canvas.findByRole("menuitem", { name: "Edit" }));
    await waitFor(() => expect(canvas.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

export const CheckableItemsStayOpen = meta.story({
  render: (args) => (
    <Menu {...args}>
      <Menu.Trigger>View</Menu.Trigger>
      <Menu.Popup>
        <Menu.Item defaultChecked>Show grid</Menu.Item>
        <Menu.Item defaultChecked={false}>Show ruler</Menu.Item>
        <Menu.Separator />
        <Menu.RadioGroup defaultValue="comfortable">
          <Menu.GroupLabel>Density</Menu.GroupLabel>
          <Menu.RadioItem value="comfortable">Comfortable</Menu.RadioItem>
          <Menu.RadioItem value="compact">Compact</Menu.RadioItem>
        </Menu.RadioGroup>
      </Menu.Popup>
    </Menu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }));
    const ruler = await canvas.findByRole("menuitemcheckbox", { name: "Show ruler" });
    await expect(ruler).toHaveAttribute("aria-checked", "false");
    await userEvent.click(ruler);
    await waitFor(() => expect(ruler).toHaveAttribute("aria-checked", "true"));
    await userEvent.click(canvas.getByRole("menuitemradio", { name: "Compact" }));
    await waitFor(() =>
      expect(canvas.getByRole("menuitemradio", { name: "Compact" })).toHaveAttribute(
        "aria-checked",
        "true",
      ),
    );
    await waitFor(() => expect(canvas.getByRole("menu")).toBeVisible());
    // The checkmark gutter is reserved on every row, so labels line up.
    const gutterLeft = (name: string, role: "menuitemcheckbox" | "menuitemradio") =>
      canvas.getByRole(role, { name }).firstElementChild!.getBoundingClientRect().left;
    await expect(gutterLeft("Show grid", "menuitemcheckbox")).toBe(
      gutterLeft("Show ruler", "menuitemcheckbox"),
    );
    await closeMenu(canvas, userEvent);
  },
});

export const HotkeyWhileClosed = meta.story({
  render: (args) => {
    return (
      <Menu {...args}>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Popup>
          <Menu.Item icon={IconDeviceFloppy} hotkey="mod+s" onClick={onSave}>
            Save
          </Menu.Item>
        </Menu.Popup>
      </Menu>
    );
  },
  play: async ({ userEvent }) => {
    onSave.mockClear();
    await userEvent.keyboard("{Control>}s{/Control}");
    await expect(onSave).toHaveBeenCalledOnce();
  },
});

export const Disabled = meta.story({
  render: (args) => (
    <Menu {...args}>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Popup>
        <Menu.Item onClick={onDisabledClick} disabled>
          Duplicate
        </Menu.Item>
      </Menu.Popup>
    </Menu>
  ),
  play: async ({ canvas, userEvent }) => {
    onDisabledClick.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }));
    const item = await canvas.findByRole("menuitem", { name: "Duplicate" });
    await expect(item).toHaveAttribute("aria-disabled", "true");
    await expect(getComputedStyle(item).pointerEvents).toBe("none");
    // Still reachable by keyboard, but activating it does nothing.
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await closeMenu(canvas, userEvent);
  },
});

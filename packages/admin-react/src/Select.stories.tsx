import { expect, fn, waitFor, within } from "storybook/test";
import preview from "../.storybook/preview";
import { Select } from "./Select";

const STATUSES = { open: "Open", "in-progress": "In progress", closed: "Closed" };

const meta = preview.meta({
  title: "Components/Forms/Selects",
  component: Select,
  subcomponents: {
    "Select.Trigger": Select.Trigger,
    "Select.Popup": Select.Popup,
    "Select.Item": Select.Item,
  },
  args: { name: "status", items: STATUSES, onValueChange: fn() },
  argTypes: {
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  render: (args) => (
    <Select {...args}>
      <Select.Trigger aria-label="Status">
        <Select.Value placeholder="Select a status…" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Popup>
        {Object.entries(STATUSES).map(([value, label]) => (
          <Select.Item key={value} value={value}>
            {label}
            <Select.ItemIndicator />
          </Select.Item>
        ))}
      </Select.Popup>
    </Select>
  ),
});

export const Default = meta.story();

export const PicksWithTheKeyboard = meta.story({
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Status" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    // The popup portals into AdminRoot, so it is inside the canvas and the scope.
    const listbox = await canvas.findByRole("listbox");
    await expect(canvasElement.querySelector("._ao-admin-root")).toContainElement(listbox);
    await expect(within(listbox).getAllByRole("option")).toHaveLength(3);

    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(trigger).toHaveFocus();
  },
});

export const PopupAnchorsToTheTrigger = meta.story({
  args: { defaultValue: "in-progress" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Status" });
    await expect(trigger).toHaveTextContent("In progress");
    await userEvent.click(trigger);

    const listbox = await canvas.findByRole("listbox");
    await expect(within(listbox).getByRole("option", { name: "In progress" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    // Positioned by the browser against the trigger, not left at the origin.
    await waitFor(() => {
      const popup = listbox.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      expect(Math.abs(popup.left - anchor.left)).toBeLessThan(24);
      expect(popup.width).toBeGreaterThanOrEqual(anchor.width - 1);
    });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "open" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Status" });
    await expect(trigger).toBeDisabled();
    await userEvent.tab();
    await expect(trigger).not.toHaveFocus();
    await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
  },
});

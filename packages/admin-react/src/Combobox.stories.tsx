import { expect, fn, waitFor, within } from "storybook/test";
import preview from "../.storybook/preview";
import { Combobox } from "./Combobox";

const SUPPLIERS = ["Aarhus Flise", "Bygma", "Davidsen", "Stark", "XL-Byg"];

const meta = preview.meta({
  title: "Components/Forms/Combobox",
  component: Combobox,
  subcomponents: {
    "Combobox.Control": Combobox.Control,
    "Combobox.Input": Combobox.Input,
    "Combobox.Popup": Combobox.Popup,
    "Combobox.Item": Combobox.Item,
  },
  args: { items: SUPPLIERS, onValueChange: fn() },
  argTypes: { disabled: { control: "boolean" } },
  render: (args) => (
    <div style={{ maxWidth: "20rem" }}>
      <Combobox {...args}>
        <Combobox.Control>
          <Combobox.Input aria-label="Supplier" placeholder="Search suppliers" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Popup>
          <Combobox.Empty>No supplier matches.</Combobox.Empty>
          <Combobox.List>
            {(supplier: string) => (
              <Combobox.Item key={supplier} value={supplier}>
                {supplier}
                <Combobox.ItemIndicator />
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox>
    </div>
  ),
});

export const Default = meta.story();

export const FiltersWhileTyping = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await userEvent.click(input);
    const listbox = await canvas.findByRole("listbox");
    await expect(within(listbox).getAllByRole("option")).toHaveLength(5);

    await userEvent.type(input, "byg");
    await waitFor(() => expect(within(listbox).getAllByRole("option")).toHaveLength(2));
    await expect(within(listbox).getByRole("option", { name: "Bygma" })).toBeVisible();
    await expect(within(listbox).getByRole("option", { name: "XL-Byg" })).toBeVisible();

    await userEvent.click(within(listbox).getByRole("option", { name: "XL-Byg" }));
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(input).toHaveValue("XL-Byg");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
  },
});

export const EmptyState = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await userEvent.type(input, "zzz");
    // The popup fades in, and the status region fills as the filter settles.
    await waitFor(() => expect(canvas.getByText("No supplier matches.")).toBeVisible());
    await expect(canvas.queryAllByRole("option")).toHaveLength(0);
  },
});

export const PopupAnchorsToTheControl = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await userEvent.click(input);
    const listbox = await canvas.findByRole("listbox");
    const control = input.closest("._ao-combobox")!;
    await expect(control).toBeInTheDocument();
    // Below the whole control (not just the input), aligned to its start edge.
    await waitFor(() => {
      const popup = listbox.closest("._ao-popup-layer")!.getBoundingClientRect();
      const anchor = control.getBoundingClientRect();
      expect(Math.abs(popup.left - anchor.left)).toBeLessThan(2);
      expect(popup.top).toBeGreaterThanOrEqual(anchor.bottom);
      expect(popup.top - anchor.bottom).toBeLessThan(16);
    });
  },
});

export const EscapeClosesAndKeepsFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await userEvent.click(input);
    await canvas.findByRole("listbox");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
    await expect(input).toHaveFocus();
  },
});

export const KeyboardSelection = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await canvas.findByRole("listbox");
    // Opening highlights the first item; ArrowDown moves to the second.
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(input).toHaveValue("Bygma");
    await waitFor(() => expect(canvas.queryByRole("listbox")).not.toBeInTheDocument());
  },
});

export const ClearButton = meta.story({
  args: { defaultValue: "Stark" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await expect(input).toHaveValue("Stark");
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");
  },
});

export const Multiple = meta.story({
  args: { multiple: true, defaultValue: ["Bygma"] },
  render: (args) => (
    <div style={{ maxWidth: "24rem" }}>
      <Combobox {...args}>
        <Combobox.Control>
          <Combobox.Chips>
            <Combobox.Value>
              {(labels: string[]) => (
                <>
                  {labels.map((label) => (
                    <Combobox.Chip key={label}>
                      {label}
                      <Combobox.ChipRemove aria-label={`Remove ${label}`} />
                    </Combobox.Chip>
                  ))}
                  <Combobox.Input
                    aria-label="Suppliers"
                    placeholder={labels.length === 0 ? "Add suppliers" : undefined}
                  />
                </>
              )}
            </Combobox.Value>
          </Combobox.Chips>
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Popup>
          <Combobox.List>
            {(supplier: string) => (
              <Combobox.Item key={supplier} value={supplier}>
                {supplier}
                <Combobox.ItemIndicator />
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Bygma")).toBeVisible();
    await userEvent.click(canvas.getByRole("combobox", { name: "Suppliers" }));
    const listbox = await canvas.findByRole("listbox");
    await userEvent.click(within(listbox).getByRole("option", { name: "Stark" }));
    await expect(await canvas.findByRole("button", { name: "Remove Stark" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Remove Stark" }));
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Remove Stark" })).toBeNull());
    await expect(document.querySelectorAll("._ao-combobox-chip")).toHaveLength(1);
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Supplier" });
    await expect(input).toBeDisabled();
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
    await expect(canvas.queryByRole("listbox")).not.toBeInTheDocument();
  },
});

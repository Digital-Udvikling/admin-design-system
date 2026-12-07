import { IconDeviceFloppy } from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { Tooltip } from "./Tooltip";

const meta = preview.meta({
  title: "Components/Tooltips",
  component: Tooltip,
  subcomponents: { "Tooltip.Provider": Tooltip.Provider, "Tooltip.Popup": Tooltip.Popup },
  args: {
    content: "Save",
    delay: 0,
    onOpenChange: fn(),
    children: <Button aria-label="Save" icon={IconDeviceFloppy} />,
  },
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  // Room on every side so the popup is not flipped by the viewport edge.
  render: (args) => (
    <div style={{ padding: "6rem", display: "flex", justifyContent: "center" }}>
      <Tooltip {...args} />
    </div>
  ),
});

export const Default = meta.story();

export const OpensOnHover = meta.story({
  play: async ({ canvas, args }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const trigger = canvas.getByRole("button", { name: "Save" });
    await expect(canvas.queryByRole("tooltip")).not.toBeInTheDocument();
    await keys.hover(trigger);
    const tooltip = await canvas.findByRole("tooltip");
    await waitFor(() => expect(tooltip).toBeVisible());
    await expect(tooltip).toHaveTextContent("Save");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());

    await keys.unhover(trigger);
    await waitFor(() => expect(canvas.queryByRole("tooltip")).not.toBeInTheDocument());
  },
});

export const OpensOnKeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const trigger = canvas.getByRole("button", { name: "Save" });
    await keys.tab();
    await expect(trigger).toHaveFocus();
    const tooltip = await canvas.findByRole("tooltip");
    await waitFor(() => expect(tooltip).toBeVisible());

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("tooltip")).not.toBeInTheDocument());
    // Dismissing the hint leaves focus where it was.
    await expect(trigger).toHaveFocus();
  },
});

export const AboveTheTriggerByDefault = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Save" });
    await userEvent.hover(trigger);
    const tooltip = await canvas.findByRole("tooltip");
    await waitFor(() => {
      const popup = tooltip.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      expect(popup.bottom).toBeLessThanOrEqual(anchor.top);
      expect(anchor.top - popup.bottom).toBeLessThan(12);
      // Centered on the trigger.
      expect(
        Math.abs(popup.left + popup.width / 2 - (anchor.left + anchor.width / 2)),
      ).toBeLessThan(2);
    });
    await expect(tooltip).toHaveAttribute("data-side", "top");
  },
});

export const BelowTheTrigger = meta.story({
  args: { side: "bottom" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Save" });
    await userEvent.hover(trigger);
    const tooltip = await canvas.findByRole("tooltip");
    await waitFor(() => {
      expect(tooltip.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        trigger.getBoundingClientRect().bottom,
      );
    });
    await expect(tooltip).toHaveAttribute("data-side", "bottom");
  },
});

export const BesideTheTrigger = meta.story({
  args: { side: "right", content: "Save changes" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Save" });
    await userEvent.hover(trigger);
    const tooltip = await canvas.findByRole("tooltip");
    await waitFor(() => {
      expect(tooltip.getBoundingClientRect().left).toBeGreaterThanOrEqual(
        trigger.getBoundingClientRect().right,
      );
    });
    await expect(tooltip).toHaveAttribute("data-side", "right");
  },
});

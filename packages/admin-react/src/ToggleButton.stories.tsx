import { expect, fn, waitFor } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { ToggleButton } from "./ToggleButton";

const meta = preview.meta({
  title: "Components/Buttons/ToggleButton",
  component: ToggleButton,
  args: { children: "Auto-refresh", onPressedChange: fn() },
  argTypes: {
    icon: iconControl,
    iconTrailing: iconControl,
    variant: {
      control: "select",
      options: ["default", "primary", "ghost", "muted", "danger", "danger-ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
});

export const Default = meta.story();

export const PressedState = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Auto-refresh" });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    const idle = getComputedStyle(button).backgroundColor;
    await expect(getComputedStyle(button, "::before").content).not.toBe("none");
    const thumbIdle = getComputedStyle(button, "::before").backgroundPositionX;

    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(args.onPressedChange).toHaveBeenCalledWith(true, expect.anything());
    // Pressed fill is the muted primary tone and the mini switch thumb moves to the end.
    await waitFor(() => expect(getComputedStyle(button).backgroundColor).not.toBe(idle));
    await waitFor(() =>
      expect(getComputedStyle(button, "::before").backgroundPositionX).not.toBe(thumbIdle),
    );
  },
});

export const KeyboardToggle = meta.story({
  args: { defaultPressed: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Auto-refresh" });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await expect(button).toHaveFocus();
  },
});

export const Hotkey = meta.story({
  args: { hotkey: "mod+e", children: "Preview", defaultPressed: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: /Preview/ });
    await userEvent.keyboard("{Control>}e{/Control}");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Auto-refresh" });
    await expect(button).toBeDisabled();
    await expect(getComputedStyle(button).pointerEvents).toBe("none");
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
    await expect(args.onPressedChange).not.toHaveBeenCalled();
  },
});

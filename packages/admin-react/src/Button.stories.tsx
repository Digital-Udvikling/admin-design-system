import { IconArrowRight, IconPlus } from "@tabler/icons-react";
import { expect, fn } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Components/Buttons/Button",
  component: Button,
  args: { children: "Save", onClick: fn() },
  argTypes: {
    icon: iconControl,
    iconTrailing: iconControl,
    variant: {
      control: "select",
      options: ["default", "primary", "ghost", "muted", "danger", "danger-ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    // Inherited from Base UI; docgen drops it.
    disabled: { control: "boolean" },
  },
});

export const Default = meta.story();

export const WithIcons = meta.story({
  args: { variant: "primary", icon: IconPlus, iconTrailing: IconArrowRight, children: "Add" },
});

/** Proves the scoped bundle and its tokens reached the canvas. */
export const CssCheck = meta.story({
  args: { variant: "primary" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--color-primary)";
    button.after(probe);
    const primary = getComputedStyle(probe).backgroundColor;
    probe.remove();
    await expect(primary).not.toBe("rgba(0, 0, 0, 0)");
    await expect(getComputedStyle(button).backgroundColor).toBe(primary);
  },
});

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button.matches(":focus-visible")).toBe(true);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Loading = meta.story({
  args: { loading: true, icon: IconPlus },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const Hotkey = meta.story({
  args: { hotkey: "mod+s" },
  play: async ({ userEvent, args }) => {
    await userEvent.keyboard("{Control>}s{/Control}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

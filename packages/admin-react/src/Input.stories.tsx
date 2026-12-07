import { IconCopy, IconSearch } from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Input, PasswordInput } from "./Input";

/** Resolves a semantic token to the computed color the browser paints. */
function resolveColor(host: Element, token: string): string {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  host.after(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

const meta = preview.meta({
  title: "Components/Forms/Inputs/Input",
  component: Input,
  subcomponents: { "Input.Action": Input.Action },
  args: { "aria-label": "Search", type: "search", placeholder: "Search…", icon: IconSearch },
  argTypes: {
    icon: iconControl,
    iconTrailing: iconControl,
    variant: { control: "inline-radio", options: ["bordered", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
});

export const Default = meta.story();

export const ClearableEmptiesAndRefocuses = meta.story({
  args: { defaultValue: "report", clearable: true, onClear: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole<HTMLInputElement>("searchbox", { name: "Search" });
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");
    await expect(input).toHaveFocus();
    await expect(args.onClear).toHaveBeenCalledOnce();
    // The button is gone once the field is empty, and returns with the first keystroke.
    await expect(canvas.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
    await userEvent.type(input, "a");
    await expect(input).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Clear" })).toBeVisible();
  },
});

export const PasswordReveal = meta.story({
  render: () => <PasswordInput aria-label="Password" defaultValue="hunter2" />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText<HTMLInputElement>("Password");
    const toggle = canvas.getByRole("button", { name: "Show password" });
    await expect(input.type).toBe("password");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(toggle);
    await expect(input.type).toBe("text");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    // The reveal button sits inside the field, in its right half.
    const box = input.getBoundingClientRect();
    const button = toggle.getBoundingClientRect();
    await expect(button.right).toBeLessThanOrEqual(box.right);
    await expect(button.left).toBeGreaterThan(box.left + box.width / 2);
    await userEvent.click(toggle);
    await expect(input.type).toBe("password");
  },
});

export const ReadOnlyWithAction = meta.story({
  render: () => (
    <Input
      readOnly
      defaultValue="sk_live_4f9a2c"
      aria-label="API key"
      type="text"
      action={<Input.Action icon={IconCopy} aria-label="Copy" onClick={fn()} />}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText<HTMLInputElement>("API key");
    const copy = canvas.getByRole("button", { name: "Copy" });
    await userEvent.type(input, "x");
    await expect(input).toHaveValue("sk_live_4f9a2c");
    // Reserved padding keeps the value clear of the action button.
    await expect(parseFloat(getComputedStyle(input).paddingRight)).toBeGreaterThanOrEqual(
      copy.getBoundingClientRect().width,
    );
  },
});

export const UserInvalidAfterBlur = meta.story({
  args: { type: "email", "aria-label": "Email", placeholder: "you@example.com", icon: undefined },
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const input = canvas.getByLabelText<HTMLInputElement>("Email");
    const neutral = getComputedStyle(input).borderTopColor;
    const danger = resolveColor(input, "--color-danger");
    await keys.click(input);
    await keys.type(input, "not-an-email");
    // :user-invalid waits for the user to leave the field.
    await expect(input.matches(":user-invalid")).toBe(false);
    await keys.tab();
    await expect(input.matches(":user-invalid")).toBe(true);
    // The border color transitions over 150ms.
    await waitFor(() => expect(getComputedStyle(input).borderTopColor).toBe(danger));
    await expect(danger).not.toBe(neutral);
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "locked", clearable: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Search");
    await expect(input).toBeDisabled();
    await expect(getComputedStyle(input).opacity).toBe("0.5");
    await expect(getComputedStyle(input).cursor).toBe("not-allowed");
    await expect(canvas.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
  },
});

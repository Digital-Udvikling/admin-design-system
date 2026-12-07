import { IconCopy, IconEye } from "@tabler/icons-react";
import { expect, fn } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Input } from "./Input";
import { InputAction } from "./InputAction";

const meta = preview.meta({
  title: "Components/Forms/Inputs/InputAction",
  component: InputAction,
  args: { icon: IconCopy, "aria-label": "Copy", onClick: fn() },
  argTypes: {
    icon: iconControl,
  },
  // The action is absolutely positioned against `.input-icon`, so it only renders inside an Input.
  render: (args) => (
    <Input
      readOnly
      aria-label="API key"
      type="text"
      defaultValue="sk_live_4f9a2c"
      action={<InputAction {...args} />}
    />
  ),
});

export const Default = meta.story();

export const SitsInsideTheField = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByLabelText("API key");
    const action = canvas.getByRole("button", { name: "Copy" });
    await expect(action).toHaveAttribute("type", "button");
    const field = input.getBoundingClientRect();
    const box = action.getBoundingClientRect();
    await expect(box.right).toBeLessThanOrEqual(field.right);
    await expect(box.top).toBeGreaterThanOrEqual(field.top);
    await expect(box.bottom).toBeLessThanOrEqual(field.bottom);
    // Centered vertically, and at least the 24px WCAG target.
    const offset = box.top + box.height / 2 - (field.top + field.height / 2);
    await expect(Math.abs(offset)).toBeLessThan(1);
    await expect(box.width).toBeGreaterThanOrEqual(24);
    await userEvent.click(action);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const DisabledFieldBlocksClicks = meta.story({
  args: { icon: IconEye, "aria-label": "Reveal" },
  render: (args) => (
    <Input
      disabled
      aria-label="Token"
      type="text"
      defaultValue="secret"
      action={<InputAction {...args} />}
    />
  ),
  play: async ({ canvas }) => {
    const action = canvas.getByRole("button", { name: "Reveal" });
    await expect(getComputedStyle(action).pointerEvents).toBe("none");
    await expect(getComputedStyle(action).opacity).toBe("0.5");
  },
});

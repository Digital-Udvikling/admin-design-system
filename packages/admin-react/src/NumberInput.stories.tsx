import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { NumberInput } from "./NumberInput";

const meta = preview.meta({
  title: "Components/Forms/Number inputs",
  component: NumberInput,
  args: {
    defaultValue: 3,
    min: 0,
    max: 10,
    inputAriaLabel: "Quantity",
    onValueChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["bordered", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
});

export const Default = meta.story();

export const SteppersAndArrowKeys = meta.story({
  args: { step: 2 },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await expect(input).toHaveValue("5");
    await userEvent.click(canvas.getByRole("button", { name: "Decrease" }));
    await expect(input).toHaveValue("3");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    await expect(input).toHaveValue("5");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(input).toHaveValue("1");
    await expect(args.onValueChange).toHaveBeenCalled();
  },
});

export const ClampsAtTheBounds = meta.story({
  args: { defaultValue: 9, max: 10 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    const increase = canvas.getByRole("button", { name: "Increase" });
    await userEvent.click(increase);
    await expect(input).toHaveValue("10");
    await expect(increase).toBeDisabled();
    await expect(getComputedStyle(increase).opacity).toBe("0.5");
    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.type(input, "99");
    await userEvent.tab();
    await expect(input).toHaveValue("10");
  },
});

export const GroupDrawsTheFocusRing = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    const group = input.closest<HTMLElement>("._ao-number-input")!;
    // The steppers are out of the tab order, so one Tab reaches the field.
    await keys.tab();
    await expect(input).toHaveFocus();
    await expect(input.matches(":focus-visible")).toBe(true);
    // The field draws no outline of its own; the group rings it.
    await expect(getComputedStyle(input).outlineStyle).toBe("none");
    await expect(getComputedStyle(group).outlineStyle).not.toBe("none");
    await expect(getComputedStyle(group).outlineWidth).toBe("2px");
  },
});

export const InvalidTurnsTheGroupDanger = meta.story({
  args: { "aria-invalid": true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Quantity" });
    const group = input.closest<HTMLElement>("._ao-number-input")!;
    const probe = document.createElement("span");
    probe.style.color = "var(--color-danger)";
    group.after(probe);
    const danger = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(group).borderTopColor).toBe(danger);
  },
});

// Base UI renders the control as a <span role>, which the lint rule can't see inside the label.
/* oxlint-disable jsx-a11y/label-has-associated-control */
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Checkbox } from "./Checkbox";

const meta = preview.meta({
  title: "Components/Forms/Checkboxes",
  component: Checkbox,
  subcomponents: { "Checkbox.Indicator": Checkbox.Indicator },
  args: { "aria-label": "Subscribe", onCheckedChange: fn() },
  argTypes: {
    disabled: { control: "boolean" },
    indeterminate: { control: "boolean" },
  },
});

export const Default = meta.story();

export const WithLabel = meta.story({
  args: { "aria-label": undefined, name: "newsletter" },
  render: (args) => (
    <label>
      <Checkbox {...args} />
      Subscribe to the newsletter
    </label>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Subscribe to the newsletter"));
    await expect(canvas.getByRole("checkbox")).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
  },
});

export const SpaceTogglesAndKeepsFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const box = canvas.getByRole("checkbox", { name: "Subscribe" });
    await userEvent.tab();
    await expect(box).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(box).toBeChecked();
    await expect(box).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(box).not.toBeChecked();
    await expect(box).toHaveFocus();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2);
  },
});

export const CheckedFill = meta.story({
  args: { defaultChecked: true },
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Subscribe" });
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--color-primary)";
    box.after(probe);
    const primary = getComputedStyle(probe).backgroundColor;
    probe.remove();
    await expect(getComputedStyle(box).backgroundColor).toBe(primary);
    const { width, height } = box.getBoundingClientRect();
    await expect(width).toBe(height);
  },
});

export const Indeterminate = meta.story({
  args: { "aria-label": "Select all", indeterminate: true },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Select all" });
    await expect(box).toHaveAttribute("aria-checked", "mixed");
    await expect(box).toHaveAttribute("data-indeterminate");
    const indicator = box.querySelector("._ao-checkbox-indicator");
    await expect(indicator).toBeInTheDocument();
    await expect(indicator!.getBoundingClientRect().width).toBeGreaterThan(0);
    // The mixed state is drawn as a filled box, like a checked one.
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--color-primary)";
    box.after(probe);
    const primary = getComputedStyle(probe).backgroundColor;
    probe.remove();
    await expect(getComputedStyle(box).backgroundColor).toBe(primary);
    // `indeterminate` is controlled by the prop: a click doesn't clear it.
    await userEvent.click(box);
    await expect(box).toHaveAttribute("aria-checked", "mixed");
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const box = canvas.getByRole("checkbox", { name: "Subscribe" });
    await userEvent.tab();
    await expect(box).not.toHaveFocus();
    await userEvent.click(box);
    await expect(box).not.toBeChecked();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
    await expect(Number(getComputedStyle(box).opacity)).toBeLessThan(1);
  },
});

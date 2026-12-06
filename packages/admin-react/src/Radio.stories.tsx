// Base UI renders the control as a <span role>, which the lint rule can't see inside the label.
/* oxlint-disable jsx-a11y/label-has-associated-control */
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Radio, RadioGroup } from "./Radio";

const meta = preview.meta({
  title: "Components/Forms/Radios",
  component: RadioGroup,
  subcomponents: { Radio, "Radio.Indicator": Radio.Indicator },
  args: { name: "size", defaultValue: "md", "aria-label": "Size", onValueChange: fn() },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    disabled: { control: "boolean" },
  },
  render: (args) => (
    <RadioGroup {...args}>
      <label>
        <Radio value="sm" /> Small
      </label>
      <label>
        <Radio value="md" /> Medium
      </label>
      <label>
        <Radio value="lg" /> Large
      </label>
    </RadioGroup>
  ),
});

export const Default = meta.story();

export const ArrowKeysRoveFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const small = canvas.getByRole("radio", { name: "Small" });
    const medium = canvas.getByRole("radio", { name: "Medium" });
    const large = canvas.getByRole("radio", { name: "Large" });

    // Only the checked radio is in the tab order.
    await expect(medium).toHaveAttribute("tabindex", "0");
    await expect(small).toHaveAttribute("tabindex", "-1");
    await userEvent.tab();
    await expect(medium).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect(large).toHaveFocus();
    await expect(large).toBeChecked();
    await userEvent.keyboard("{ArrowRight}");
    await expect(small).toHaveFocus();
    await expect(small).toBeChecked();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(large).toHaveFocus();
    await expect(medium).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledTimes(3);
  },
});

export const Vertical = meta.story({
  args: { orientation: "vertical", name: "plan", defaultValue: "free" },
  render: (args) => (
    <RadioGroup {...args}>
      <label>
        <Radio value="free" /> Free
      </label>
      <label>
        <Radio value="pro" /> Pro
      </label>
      <label>
        <Radio value="enterprise" /> Enterprise
      </label>
    </RadioGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const free = canvas.getByRole("radio", { name: "Free" });
    const pro = canvas.getByRole("radio", { name: "Pro" });
    // Stacked: each option sits below the previous one.
    await expect(pro.getBoundingClientRect().top).toBeGreaterThan(
      free.getBoundingClientRect().bottom - 1,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await expect(pro).toHaveFocus();
    await expect(pro).toBeChecked();
  },
});

export const ClickingTheLabelSelects = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Large"));
    await expect(canvas.getByRole("radio", { name: "Large" })).toBeChecked();
    await expect(canvas.getByRole("radio", { name: "Medium" })).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("lg", expect.anything());
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "md" },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("radio", { name: "Medium" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(canvas.getByRole("radio", { name: "Small" }));
    await expect(canvas.getByRole("radio", { name: "Small" })).not.toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
});

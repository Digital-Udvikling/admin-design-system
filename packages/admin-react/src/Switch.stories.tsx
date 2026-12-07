// Base UI renders the control as a <span role>, which the lint rule can't see inside the label.
/* oxlint-disable jsx-a11y/label-has-associated-control */
import { expect, fn, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Switch } from "./Switch";

const meta = preview.meta({
  title: "Components/Forms/Switches",
  component: Switch,
  subcomponents: { "Switch.Thumb": Switch.Thumb },
  args: { "aria-label": "Email notifications", onCheckedChange: fn() },
  argTypes: { disabled: { control: "boolean" } },
});

export const Default = meta.story();

export const WithLabel = meta.story({
  args: { "aria-label": undefined, defaultChecked: true },
  render: (args) => (
    <label>
      <Switch {...args} />
      Email notifications
    </label>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Email notifications"));
    await expect(canvas.getByRole("switch")).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
  },
});

export const SpaceTogglesAndKeepsFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("switch", { name: "Email notifications" });
    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(toggle).toBeChecked();
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(toggle).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2);
  },
});

export const ThumbSlides = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Email notifications" });
    const thumb = toggle.querySelector("._ao-switch-thumb")!;
    const offset = () => thumb.getBoundingClientRect().left - toggle.getBoundingClientRect().left;
    const off = offset();
    await userEvent.click(toggle);
    // The thumb travels 1rem along the track once its transition ends.
    await waitFor(() => expect(offset() - off).toBeGreaterThan(12));
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("switch", { name: "Email notifications" });
    await userEvent.tab();
    await expect(toggle).not.toHaveFocus();
    await userEvent.click(toggle);
    await expect(toggle).not.toBeChecked();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
    await expect(Number(getComputedStyle(toggle).opacity)).toBeLessThan(1);
  },
});

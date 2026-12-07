import { expect, fn } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Badge } from "./Badge";

const meta = preview.meta({
  title: "Components/Badges",
  component: Badge,
  args: { children: "Active", variant: "success" },
  argTypes: {
    icon: iconControl,
    variant: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "danger", "primary"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
});

export const Default = meta.story();

export const SizesStepHeight = meta.story({
  render: () => (
    <>
      <Badge size="sm">SM</Badge>
      <Badge>MD</Badge>
      <Badge size="lg">LG</Badge>
    </>
  ),
  play: async ({ canvas }) => {
    const height = (text: string) => canvas.getByText(text).getBoundingClientRect().height;
    await expect(height("SM")).toBeLessThan(height("MD"));
    await expect(height("MD")).toBeLessThan(height("LG"));
    await expect(getComputedStyle(canvas.getByText("MD")).borderRadius).not.toBe("0px");
  },
});

export const Removable = meta.story({
  args: { onRemove: fn(), removeLabel: "Remove Active", children: "Active" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    const remove = canvas.getByRole("button", { name: "Remove Active" });
    await expect(remove).toHaveFocus();
    // The ring shows for keyboard focus.
    await expect(remove.matches(":focus-visible")).toBe(true);
    await expect(getComputedStyle(remove).outlineStyle).not.toBe("none");
    await userEvent.keyboard("{Enter}");
    await expect(args.onRemove).toHaveBeenCalledOnce();
  },
});

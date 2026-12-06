import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Progress } from "./Progress";

const meta = preview.meta({
  title: "Components/Progress",
  component: Progress,
  args: { value: 18, "aria-label": "Disk usage" },
  argTypes: {
    variant: { control: "select", options: ["info", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
});

export const Default = meta.story();

export const Determinate = meta.story({
  args: { value: 30, max: 120 },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar", { name: "Disk usage" });
    await expect(bar).toHaveAttribute("value", "30");
    await expect((bar as HTMLProgressElement).position).toBeCloseTo(0.25, 5);
    await expect(bar.matches(":indeterminate")).toBe(false);
    await expect(bar.getAnimations()).toHaveLength(0);
    await expect(bar.getBoundingClientRect().height).toBeCloseTo(6, 0);
  },
});

export const Indeterminate = meta.story({
  args: { value: undefined },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar", { name: "Disk usage" });
    await expect(bar.matches(":indeterminate")).toBe(true);
    await expect(bar.getAnimations().length).toBeGreaterThan(0);
    await expect(getComputedStyle(bar).animationIterationCount).toBe("infinite");
  },
});

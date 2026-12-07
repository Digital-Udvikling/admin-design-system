import { expect } from "storybook/test";
import { setByRender } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Spinner } from "./Spinner";

const meta = preview.meta({
  title: "Components/Spinners",
  component: Spinner,
});

export const Default = meta.story();

export const Spinning = meta.story({
  args: { size: "lg", "aria-label": "Indlæser" },
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole("status", { name: "Indlæser" });
    await expect(spinner.getAnimations().length).toBeGreaterThan(0);
    await expect(getComputedStyle(spinner).animationIterationCount).toBe("infinite");
    const box = spinner.getBoundingClientRect();
    await expect(box.width).toBeCloseTo(24, 0);
    await expect(box.height).toBeCloseTo(24, 0);
  },
});

export const InheritsTextColor = meta.story({
  argTypes: setByRender("size"),
  render: (args) => (
    <span style={{ color: "var(--color-danger)" }}>
      <Spinner {...args} size="sm" /> Retrying connection
    </span>
  ),
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole("status", { name: "Loading" });
    const probe = document.createElement("span");
    probe.style.color = "var(--color-danger)";
    spinner.after(probe);
    const danger = getComputedStyle(probe).color;
    probe.remove();
    // The rotating arc is the top border, drawn in currentColor.
    await expect(getComputedStyle(spinner).borderTopColor).toBe(danger);
  },
});

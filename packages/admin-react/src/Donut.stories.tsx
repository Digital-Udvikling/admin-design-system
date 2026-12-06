import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Donut } from "./Donut";

const meta = preview.meta({
  title: "Components/Charts/Donut",
  component: Donut,
  args: {
    legend: true,
    centerLabel: "100",
    data: [
      { label: "A", value: 50 },
      { label: "B", value: 30 },
      { label: "C", value: 20 },
    ],
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
});

export const Default = meta.story();

const ringOf = (chart: HTMLElement) =>
  chart.querySelector<HTMLElement>("[style*='--donut-segments']")!;

export const GradientReflectsValues = meta.story({
  play: async ({ canvas }) => {
    const chart = canvas.getByRole("img", { name: "Donut chart. A: 50, B: 30, C: 20." });
    const ring = ringOf(chart);
    const style = getComputedStyle(ring);
    await expect(style.backgroundImage).toContain("conic-gradient");
    // 50% / 80% of 360deg are the stop boundaries.
    await expect(style.backgroundImage).toContain("180deg");
    await expect(style.backgroundImage).toContain("288deg");
    await expect(style.maskImage).toContain("radial-gradient");
    const box = ring.getBoundingClientRect();
    await expect(box.width).toBeCloseTo(box.height, 0);
  },
});

export const CenterLabelOverlaysRing = meta.story({
  play: async ({ canvas }) => {
    const label = canvas.getByText("100");
    const ring = ringOf(canvas.getByRole("img"));
    const l = label.getBoundingClientRect();
    const r = ring.getBoundingClientRect();
    await expect(l.left + l.width / 2).toBeCloseTo(r.left + r.width / 2, 0);
    await expect(l.top + l.height / 2).toBeCloseTo(r.top + r.height / 2, 0);
  },
});

export const LegendSwatches = meta.story({
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    await expect(items).toHaveLength(3);
    const colors = items.map((li) => getComputedStyle(li, "::before").backgroundColor);
    for (const c of colors) await expect(c).not.toBe("rgba(0, 0, 0, 0)");
    await expect(new Set(colors).size).toBe(3);
    await expect(items[0]).toHaveAttribute("title", "A: 50");
  },
});

export const Pie = meta.story({
  args: { pie: true, centerLabel: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName("Pie chart. A: 50, B: 30, C: 20.");
  },
});

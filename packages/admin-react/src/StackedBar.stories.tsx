import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { StackedBar } from "./StackedBar";

const meta = preview.meta({
  title: "Components/Charts/StackedBar",
  component: StackedBar,
  args: {
    legend: true,
    data: [
      { label: "Done", value: 60, color: "var(--color-success)" },
      { label: "Pending", value: 30, color: "var(--color-warning)" },
      { label: "Failed", value: 10, color: "var(--color-danger)" },
    ],
  },
});

export const Default = meta.story();

export const SegmentsFillTrack = meta.story({
  play: async ({ canvas }) => {
    const chart = canvas.getByRole("img", {
      name: "Proportion bar. Done: 60, Pending: 30, Failed: 10.",
    });
    const segments = [...chart.querySelectorAll<HTMLElement>("[class*='chart-segment']")];
    await expect(segments).toHaveLength(3);
    const track = segments[0]!.parentElement!.getBoundingClientRect().width;
    const widths = segments.map((s) => s.getBoundingClientRect().width);
    await expect(widths.reduce((a, b) => a + b, 0)).toBeCloseTo(track, 0);
    await expect(widths[0]! / track).toBeCloseTo(0.6, 1);
    await expect(widths[1]! / track).toBeCloseTo(0.3, 1);
    await expect(widths[2]! / track).toBeCloseTo(0.1, 1);
  },
});

export const SegmentColors = meta.story({
  play: async ({ canvas }) => {
    const segments = [
      ...canvas.getByRole("img").querySelectorAll<HTMLElement>("[class*='chart-segment']"),
    ];
    const colors = segments.map((s) => getComputedStyle(s).backgroundColor);
    for (const c of colors) await expect(c).not.toBe("rgba(0, 0, 0, 0)");
    await expect(new Set(colors).size).toBe(3);
    // The legend swatches use the same colours.
    const swatches = canvas
      .getAllByRole("listitem")
      .map((li) => getComputedStyle(li, "::before").backgroundColor);
    await expect(swatches).toEqual(colors);
  },
});

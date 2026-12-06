import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { BarChart } from "./BarChart";

const week = [
  { label: "Mon", value: 80 },
  { label: "Tue", value: 52 },
  { label: "Wed", value: 95 },
  { label: "Thu", value: 70 },
];

const meta = preview.meta({
  title: "Components/Charts/BarChart",
  component: BarChart,
  args: { showValues: true, data: week.slice(0, 3) },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["info", "success", "warning", "danger"] },
  },
});

export const Default = meta.story();

export const HorizontalProportions = meta.story({
  play: async ({ canvas }) => {
    const chart = canvas.getByRole("img");
    await expect(chart).toHaveAccessibleName("Bar chart. Mon: 80, Tue: 52, Wed: 95.");
    const fills = [...chart.querySelectorAll<HTMLElement>("[class*='chart-bar-fill']")];
    await expect(fills).toHaveLength(3);
    const widths = fills.map((f) => f.getBoundingClientRect().width);
    const track = fills[0]!.parentElement!.getBoundingClientRect().width;
    // The largest value defines 100% of the track.
    await expect(widths[2]).toBeCloseTo(track, 0);
    await expect(widths[0]! / widths[2]!).toBeCloseTo(80 / 95, 1);
    await expect(widths[1]! / widths[2]!).toBeCloseTo(52 / 95, 1);
  },
});

export const ExplicitMax = meta.story({
  args: { max: 200, data: [{ label: "Half", value: 100 }] },
  play: async ({ canvas }) => {
    const fill = canvas.getByRole("img").querySelector<HTMLElement>("[class*='chart-bar-fill']")!;
    const track = fill.parentElement!.getBoundingClientRect().width;
    await expect(fill.getBoundingClientRect().width).toBeCloseTo(track / 2, 0);
  },
});

export const VerticalProportions = meta.story({
  args: { orientation: "vertical", data: week },
  play: async ({ canvas }) => {
    const chart = canvas.getByRole("img");
    const fills = [...chart.querySelectorAll<HTMLElement>("[class*='chart-bar-fill']")];
    const heights = fills.map((f) => f.getBoundingClientRect().height);
    const track = fills[2]!.parentElement!.getBoundingClientRect().height;
    await expect(heights[2]).toBeCloseTo(track - 1, 0);
    await expect(heights[1]! / heights[2]!).toBeCloseTo(52 / 95, 1);
    // Fills grow from the baseline.
    await expect(fills[1]!.getBoundingClientRect().bottom).toBeCloseTo(
      fills[2]!.getBoundingClientRect().bottom,
      0,
    );
  },
});

export const CategoryColors = meta.story({
  args: {
    data: [
      { label: "A", value: 30, color: "var(--color-category-blue)" },
      { label: "B", value: 50, color: "var(--color-category-green)" },
      { label: "C", value: 20, color: "var(--color-category-orange)" },
    ],
  },
  play: async ({ canvas }) => {
    const fills = [
      ...canvas.getByRole("img").querySelectorAll<HTMLElement>("[class*='chart-bar-fill']"),
    ];
    const colors = fills.map((f) => getComputedStyle(f).backgroundColor);
    for (const c of colors) await expect(c).not.toBe("rgba(0, 0, 0, 0)");
    await expect(new Set(colors).size).toBe(3);
  },
});

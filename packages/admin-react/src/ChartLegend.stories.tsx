import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { ChartLegend } from "./ChartLegend";

const meta = preview.meta({
  title: "Components/Charts/ChartLegend",
  component: ChartLegend,
  args: {
    "aria-label": "Chart legend",
    data: [
      { label: "Done", value: 60 },
      { label: "Pending", value: 30 },
      { label: "Failed", value: 10, color: "var(--color-danger)" },
    ],
  },
});

export const Default = meta.story();

export const SwatchesCycleSeries = meta.story({
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    await expect(items.map((i) => i.textContent)).toEqual(["Done", "Pending", "Failed"]);
    const colors = items.map((li) => getComputedStyle(li, "::before").backgroundColor);
    for (const c of colors) await expect(c).not.toBe("rgba(0, 0, 0, 0)");
    await expect(new Set(colors).size).toBe(3);
    // The explicit colour wins over the series cycle.
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--color-danger)";
    items[2]!.after(probe);
    const danger = getComputedStyle(probe).backgroundColor;
    probe.remove();
    await expect(colors[2]).toBe(danger);
    await expect(items[1]).toHaveAttribute("title", "Pending: 30");
  },
});

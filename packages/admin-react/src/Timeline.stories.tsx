import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Timeline } from "./Timeline";

const meta = preview.meta({
  title: "Components/Timeline",
  component: Timeline,
  subcomponents: { "Timeline.Item": Timeline.Item },
  argTypes: { orientation: { control: "inline-radio", options: ["vertical", "horizontal"] } },
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Item
        status="success"
        title="Order shipped"
        time="14:32 · today"
        description="Handed to DHL, tracking 1Z999AA1."
      />
      <Timeline.Item title="Payment captured" time="14:30 · today" />
      <Timeline.Item title="Order placed" time="14:28 · today" />
    </Timeline>
  ),
});

export const Default = meta.story();

export const VerticalConnector = meta.story({
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    await expect(items).toHaveLength(3);
    for (const item of items.slice(0, -1)) {
      const rect = item.getBoundingClientRect();
      const connector = getComputedStyle(item, "::before");
      await expect(connector.width).toBe("2px");
      // Runs from this dot's centre to the next one's.
      await expect(parseFloat(connector.height)).toBeCloseTo(rect.height, 0);
      const dot = item
        .querySelector(".timeline-dot, [class*='timeline-dot']")!
        .getBoundingClientRect();
      await expect(dot.left + dot.width / 2 - rect.left).toBeCloseTo(12, 0);
    }
    await expect(getComputedStyle(items.at(-1)!, "::before").content).toBe("none");
  },
});

export const HorizontalConnector = meta.story({
  args: { orientation: "horizontal", numbered: true },
  render: (args) => (
    <Timeline {...args}>
      <Timeline.Item status="success" marker="1" title="Cart" />
      <Timeline.Item status="current" marker="2" title="Shipping" />
      <Timeline.Item marker="3" title="Payment" />
      <Timeline.Item marker="4" title="Confirm" />
    </Timeline>
  ),
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    const rects = items.map((item) => item.getBoundingClientRect());
    // Equal columns on one row.
    for (const rect of rects) {
      await expect(rect.top).toBeCloseTo(rects[0]!.top, 0);
      await expect(rect.width).toBeCloseTo(rects[0]!.width, 0);
    }
    for (const [i, item] of items.slice(0, -1).entries()) {
      // Centre to centre: one column wide.
      await expect(parseFloat(getComputedStyle(item, "::before").width)).toBeCloseTo(
        rects[i]!.width,
        0,
      );
    }
    await expect(getComputedStyle(items.at(-1)!, "::before").content).toBe("none");
    await expect(canvas.getByRole("listitem", { current: "step" })).toHaveTextContent("Shipping");
  },
});

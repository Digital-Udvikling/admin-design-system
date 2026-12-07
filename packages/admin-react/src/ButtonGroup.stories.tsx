import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "./Button";
import { ButtonGroup } from "./ButtonGroup";

const meta = preview.meta({
  title: "Components/Buttons/ButtonGroup",
  component: ButtonGroup,
  args: { "aria-label": "Range" },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    fullWidth: { control: "boolean" },
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Day</Button>
      <Button>Week</Button>
      <Button>Month</Button>
    </ButtonGroup>
  ),
});

export const Default = meta.story();

export const JoinedHorizontally = meta.story({
  play: async ({ canvas }) => {
    const [a, b, c] = canvas.getAllByRole("button") as [HTMLElement, HTMLElement, HTMLElement];
    // Borders overlap by 1px, so the strip has no gap or double border.
    await expect(b.getBoundingClientRect().left).toBeCloseTo(
      a.getBoundingClientRect().right - 1,
      0,
    );
    await expect(c.getBoundingClientRect().left).toBeCloseTo(
      b.getBoundingClientRect().right - 1,
      0,
    );
    await expect(a.getBoundingClientRect().top).toBe(b.getBoundingClientRect().top);
    // Only the outer corners are rounded.
    await expect(getComputedStyle(a).borderTopLeftRadius).not.toBe("0px");
    await expect(getComputedStyle(a).borderTopRightRadius).toBe("0px");
    await expect(getComputedStyle(b).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(b).borderTopRightRadius).toBe("0px");
    await expect(getComputedStyle(c).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(c).borderTopRightRadius).not.toBe("0px");
  },
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  play: async ({ canvas }) => {
    const [up, mid, down] = canvas.getAllByRole("button") as [
      HTMLElement,
      HTMLElement,
      HTMLElement,
    ];
    await expect(mid.getBoundingClientRect().top).toBeCloseTo(
      up.getBoundingClientRect().bottom - 1,
      0,
    );
    await expect(down.getBoundingClientRect().top).toBeCloseTo(
      mid.getBoundingClientRect().bottom - 1,
      0,
    );
    // The cells stretch to one width.
    await expect(mid.getBoundingClientRect().width).toBeCloseTo(
      up.getBoundingClientRect().width,
      0,
    );
    await expect(getComputedStyle(up).borderTopLeftRadius).not.toBe("0px");
    await expect(getComputedStyle(up).borderBottomLeftRadius).toBe("0px");
    await expect(getComputedStyle(mid).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(down).borderBottomLeftRadius).not.toBe("0px");
    await expect(getComputedStyle(down).borderTopLeftRadius).toBe("0px");
  },
});

export const FullWidth = meta.story({
  args: { fullWidth: true },
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Range" });
    const widths = canvas
      .getAllByRole("button")
      .map((button) => button.getBoundingClientRect().width);
    await expect(group.getBoundingClientRect().width).toBeGreaterThan(300);
    await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(2);
    const total = widths.reduce((sum, width) => sum + width, 0);
    await expect(Math.abs(group.getBoundingClientRect().width - total)).toBeLessThan(4);
  },
});

export const FocusedButtonStacksAboveNeighbours = meta.story({
  play: async ({ canvas, userEvent }) => {
    const [, week] = canvas.getAllByRole("button");
    await userEvent.tab();
    await userEvent.tab();
    await expect(week).toHaveFocus();
    await expect(getComputedStyle(week!).zIndex).toBe("10");
  },
});

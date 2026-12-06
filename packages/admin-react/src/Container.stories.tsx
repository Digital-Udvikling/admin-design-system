import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Card } from "./Card";
import { Container } from "./Container";

const meta = preview.meta({
  title: "Components/Container",
  component: Container,
  parameters: { padded: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg", "fluid"] } },
  render: (args) => (
    <Container {...args}>
      <Card
        title="Overview"
        description="The container centers this column and spaces the sections within it."
      />
      <Card title="Activity" description="A second section, evenly spaced from the first." />
    </Container>
  ),
});

export const Default = meta.story();

export const CapsAndCentresTheColumn = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const container = canvas.getByText("Overview").closest("[class*='container']") as HTMLElement;
    const box = container.getBoundingClientRect();
    const root = canvasElement.querySelector("._ao-admin-root")!.getBoundingClientRect();
    // A desktop viewport is wider than 90rem only on large screens; the cap holds either way.
    await expect(box.width).toBeLessThanOrEqual(90 * rem + 1);
    await expect(box.left - root.left).toBeCloseTo(root.right - box.right, 0);
    await expect(getComputedStyle(container).paddingLeft).toBe(`${rem}px`);
  },
});

export const CustomMaxWidth = meta.story({
  args: { maxWidth: "40rem" },
  play: async ({ canvas, canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const container = canvas.getByText("Overview").closest("[class*='container']") as HTMLElement;
    const box = container.getBoundingClientRect();
    const root = canvasElement.querySelector("._ao-admin-root")!.getBoundingClientRect();
    await expect(box.width).toBeCloseTo(40 * rem, 0);
    await expect(box.left - root.left).toBeCloseTo(root.right - box.right, 0);
  },
});

export const CompactTightensTheRhythm = meta.story({
  args: { compact: true },
  play: async ({ canvas }) => {
    const container = canvas.getByText("Overview").closest("[class*='container']") as HTMLElement;
    await expect(getComputedStyle(container).rowGap).toBe("16px");
    await expect(getComputedStyle(container).paddingTop).toBe("16px");
  },
});

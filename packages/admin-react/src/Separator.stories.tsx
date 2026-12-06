import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Separator } from "./Separator";

const meta = preview.meta({
  title: "Components/Separator",
  component: Separator,
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
});

export const Default = meta.story();

export const Horizontal = meta.story({
  render: (args) => (
    <div>
      <p>Above</p>
      <Separator {...args} />
      <p>Below</p>
    </div>
  ),
  play: async ({ canvas }) => {
    const sep = canvas.getByRole("separator");
    const box = sep.getBoundingClientRect();
    await expect(box.height).toBeCloseTo(1, 0);
    await expect(box.width).toBe(sep.parentElement!.getBoundingClientRect().width);
    await expect(getComputedStyle(sep).marginTop).toBe("0px");
  },
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <span>Edit</span>
      <Separator {...args} />
      <span>Duplicate</span>
      <Separator {...args} />
      <span>Delete</span>
    </div>
  ),
  play: async ({ canvas }) => {
    const seps = canvas.getAllByRole("separator");
    await expect(seps).toHaveLength(2);
    for (const sep of seps) {
      await expect(sep).toHaveAttribute("aria-orientation", "vertical");
      const box = sep.getBoundingClientRect();
      await expect(box.width).toBeCloseTo(1, 0);
      await expect(box.height).toBeGreaterThan(box.width * 8);
    }
  },
});

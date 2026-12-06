import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Code } from "./Code";

const meta = preview.meta({
  title: "Components/Code blocks/Code",
  component: Code,
  args: { children: "prod-eu-db" },
  render: (args) => (
    <p>
      Type <Code {...args} /> to confirm. Its 3 replicas are deleted with it.
    </p>
  ),
});

export const Default = meta.story();

export const InlineChip = meta.story({
  play: async ({ canvas }) => {
    const code = canvas.getByText("prod-eu-db");
    const chip = getComputedStyle(code);
    const para = getComputedStyle(code.parentElement!);
    await expect(chip.fontFamily).not.toBe(para.fontFamily);
    await expect(chip.fontFamily).toContain("mono");
    await expect(Number.parseFloat(chip.fontSize)).toBeLessThan(Number.parseFloat(para.fontSize));
    await expect(chip.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(chip.display).toBe("inline");
  },
});

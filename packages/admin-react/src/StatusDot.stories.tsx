import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { StatusDot, type StatusDotVariant } from "./StatusDot";

const meta = preview.meta({
  title: "Components/Indicator/StatusDot",
  component: StatusDot,
  args: { variant: "success", "aria-label": "Online" },
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "danger", "primary"],
    },
  },
});

export const Default = meta.story();

const tones: [StatusDotVariant, string][] = [
  ["neutral", "--color-text-muted"],
  ["info", "--color-info"],
  ["success", "--color-success"],
  ["warning", "--color-warning"],
  ["danger", "--color-danger"],
  ["primary", "--color-primary"],
];

export const ToneColors = meta.story({
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      {tones.map(([variant]) => (
        <span key={variant}>
          <StatusDot variant={variant} aria-label={`${variant} status`} /> {variant}
        </span>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const seen = new Set<string>();
    for (const [variant, token] of tones) {
      const dot = canvas.getByRole("status", { name: `${variant} status` });
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${token})`;
      dot.after(probe);
      const expected = getComputedStyle(probe).backgroundColor;
      probe.remove();
      await expect(expected).not.toBe("rgba(0, 0, 0, 0)");
      await expect(getComputedStyle(dot).backgroundColor).toBe(expected);
      seen.add(expected);
    }
    await expect(seen.size).toBeGreaterThanOrEqual(5);
  },
});

export const RoundAndUnlabelled = meta.story({
  render: (args) => (
    <span>
      <StatusDot variant={args.variant} data-testid="dot" /> Online
    </span>
  ),
  play: async ({ canvas }) => {
    const dot = canvas.getByTestId("dot");
    await expect(dot).toHaveAttribute("aria-hidden", "true");
    const box = dot.getBoundingClientRect();
    await expect(box.width).toBeCloseTo(8, 0);
    await expect(box.height).toBeCloseTo(8, 0);
    await expect(getComputedStyle(dot).borderTopLeftRadius).not.toBe("0px");
  },
});

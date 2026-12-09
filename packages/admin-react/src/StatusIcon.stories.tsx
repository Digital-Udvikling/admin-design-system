import {
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleX,
  IconClock,
  IconInfoCircle,
} from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { StatusIcon, type StatusIconVariant } from "./StatusIcon";

const meta = preview.meta({
  title: "Components/Indicator/StatusIcon",
  component: StatusIcon,
  args: { icon: IconCircleCheck, variant: "success", label: "Valid" },
  argTypes: { icon: iconControl },
});

export const Default = meta.story();

const tones: [StatusIconVariant, typeof IconClock, string][] = [
  ["neutral", IconClock, "--color-dot-neutral"],
  ["info", IconInfoCircle, "--color-info"],
  ["success", IconCircleCheck, "--color-dot-success"],
  ["warning", IconAlertTriangle, "--color-dot-warning"],
  ["danger", IconCircleX, "--color-danger"],
];

export const ToneColors = meta.story({
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      {tones.map(([variant, icon]) => (
        <span key={variant}>
          <StatusIcon icon={icon} variant={variant} label={`${variant} status`} /> {variant}
        </span>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const seen = new Set<string>();
    for (const [variant, , token] of tones) {
      const icon = canvas.getByRole("img", { name: `${variant} status` });
      const probe = document.createElement("span");
      probe.style.color = `var(${token})`;
      icon.after(probe);
      const expected = getComputedStyle(probe).color;
      probe.remove();
      await expect(getComputedStyle(icon).color).toBe(expected);
      seen.add(expected);
    }
    await expect(seen.size).toBe(tones.length);
  },
});

/** The glyph is 1.125rem and its middle sits on the middle of the capitals beside it. */
export const CentredOnTheCapHeight = meta.story({
  render: (args) => (
    <p style={{ fontSize: "0.875rem", lineHeight: 1.5 }}>
      <span data-testid="text">Heat pumps</span> <StatusIcon {...args} />
    </p>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByRole("img", { name: "Valid" }).getBoundingClientRect();
    await expect(icon.width).toBeCloseTo(18, 0);
    await expect(icon.height).toBeCloseTo(18, 0);
    // A zero-width inline-block on the text's baseline finds the baseline; cap height from the font.
    const text = canvas.getByTestId("text");
    const marker = document.createElement("span");
    marker.style.display = "inline-block";
    text.append(marker);
    const baseline = marker.getBoundingClientRect().bottom;
    marker.style.height = "1cap";
    const capTop = baseline - marker.getBoundingClientRect().height;
    marker.remove();
    const capMiddle = (baseline + capTop) / 2;
    await expect(Math.abs((icon.top + icon.bottom) / 2 - capMiddle)).toBeLessThan(1);
  },
});

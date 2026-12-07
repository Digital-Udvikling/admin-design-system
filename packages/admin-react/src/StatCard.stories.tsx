import { IconShoppingBag } from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { StatCard } from "./StatCard";

const meta = preview.meta({
  title: "Components/Stat cards",
  component: StatCard,
  args: { label: "Total generations", value: "1,234", detail: "42 completed / 12 pending" },
  argTypes: {
    icon: iconControl,
    variant: {
      control: "select",
      options: ["default", "muted", "primary", "info", "success", "warning", "danger"],
    },
  },
});

export const Default = meta.story();

export const StacksLabelValueDetail = meta.story({
  args: { icon: IconShoppingBag, label: "Orders today", value: "128", detail: "14 awaiting" },
  play: async ({ canvas }) => {
    const label = canvas.getByText("Orders today");
    const value = canvas.getByText("128");
    const detail = canvas.getByText("14 awaiting");
    await expect(label.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      value.getBoundingClientRect().top + 1,
    );
    await expect(value.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      detail.getBoundingClientRect().top + 1,
    );
    await expect(getComputedStyle(value).fontVariantNumeric).toContain("tabular-nums");
    // The icon hangs in the label's padding, so it sits left of the text.
    const icon = label.querySelector("svg")!;
    await expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(
      value.getBoundingClientRect().left + parseFloat(getComputedStyle(label).paddingInlineStart),
    );
  },
});

export const TrendIntentIsIndependentOfDirection = meta.story({
  render: () => (
    <>
      <StatCard label="Revenue" value="€12k" trend={{ value: "+12.4%", direction: "up" }} />
      <StatCard
        label="Error rate"
        value="0.4%"
        trend={{ value: "-0.2%", direction: "down", intent: "positive" }}
      />
      <StatCard label="Churn" value="3%" trend={{ value: "+0.5%", intent: "negative" }} />
    </>
  ),
  play: async ({ canvas }) => {
    const color = (text: string) => getComputedStyle(canvas.getByText(text)).color;
    await expect(canvas.getByText("+12.4%")).toHaveAttribute("data-trend", "up");
    await expect(canvas.getByText("-0.2%")).toHaveAttribute("data-trend", "down");
    // A falling error rate reads as good: same tone as the rising revenue.
    await expect(color("-0.2%")).toBe(color("+12.4%"));
    await expect(color("+0.5%")).not.toBe(color("+12.4%"));
    // The caret is drawn from borders: up points with a bottom border, down with a top one.
    const up = getComputedStyle(canvas.getByText("+12.4%"), "::before");
    const down = getComputedStyle(canvas.getByText("-0.2%"), "::before");
    await expect(parseFloat(up.borderBottomWidth)).toBeGreaterThan(0);
    await expect(parseFloat(up.borderTopWidth)).toBe(0);
    await expect(parseFloat(down.borderTopWidth)).toBeGreaterThan(0);
    await expect(parseFloat(down.borderBottomWidth)).toBe(0);
  },
});

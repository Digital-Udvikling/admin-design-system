import { IconInbox } from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Button } from "./Button";
import { Indicator } from "./Indicator";

const meta = preview.meta({
  title: "Components/Indicator/Indicator",
  component: Indicator,
  args: {
    label: "3",
    variant: "danger",
    children: (
      <Button variant="primary" icon={IconInbox}>
        Inbox
      </Button>
    ),
  },
  argTypes: {
    icon: iconControl,
    placement: {
      control: "select",
      options: [
        "top-start",
        "top-center",
        "top-end",
        "middle-start",
        "middle-center",
        "middle-end",
        "bottom-start",
        "bottom-center",
        "bottom-end",
      ],
    },
  },
});

export const Default = meta.story();

export const SitsOnCorner = meta.story({
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Inbox" }).getBoundingClientRect();
    const badge = canvas.getByText("3").getBoundingClientRect();
    // Centre on the top-end corner, pulled 2px toward the button by the auto-offset.
    await expect(badge.left + badge.width / 2).toBeCloseTo(button.right - 2, 0);
    await expect(badge.top + badge.height / 2).toBeCloseTo(button.top + 2, 0);
  },
});

export const BottomStart = meta.story({
  args: { placement: "bottom-start" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Inbox" }).getBoundingClientRect();
    const badge = canvas.getByText("3").getBoundingClientRect();
    await expect(badge.left + badge.width / 2).toBeCloseTo(button.left + 2, 0);
    await expect(badge.top + badge.height / 2).toBeCloseTo(button.bottom - 2, 0);
  },
});

export const CountOverflow = meta.story({
  args: { label: 128, max: 99, "aria-label": "128 unread" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status", { name: "128 unread" })).toHaveTextContent("99+");
  },
});

export const StatusDotForm = meta.story({
  args: { label: undefined, variant: "success", "aria-label": "Online" },
  play: async ({ canvas }) => {
    const dot = canvas.getByRole("status", { name: "Online" });
    const box = dot.getBoundingClientRect();
    await expect(box.width).toBeCloseTo(8, 0);
    await expect(box.height).toBeCloseTo(8, 0);
    await expect(getComputedStyle(dot).borderTopLeftRadius).not.toBe("0px");
    const button = canvas.getByRole("button", { name: "Inbox" }).getBoundingClientRect();
    await expect(box.left + box.width / 2).toBeCloseTo(button.right - 2, 0);
  },
});

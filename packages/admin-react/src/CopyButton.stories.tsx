import { IconLink } from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { CopyButton } from "./CopyButton";

const writeText = fn(async (_text: string) => {});

const meta = preview.meta({
  title: "Components/Copy button/CopyButton",
  component: CopyButton,
  args: { value: "4005176923197", timeout: 400 },
  argTypes: {
    icon: iconControl,
    variant: {
      control: "select",
      options: ["default", "primary", "ghost", "muted", "danger", "danger-ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
  // Headless Chromium denies clipboard-write without a permission grant, so stub it.
  beforeEach: () => {
    const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    writeText.mockClear();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    return () => {
      if (original) Object.defineProperty(navigator, "clipboard", original);
      else Reflect.deleteProperty(navigator, "clipboard");
    };
  },
});

export const Default = meta.story();

export const CopiesAndResets = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Copy" });
    await expect(button).not.toHaveAttribute("data-copied");
    const idleGlyph = button.innerHTML;
    // Icon-only: a square button.
    const { width, height } = button.getBoundingClientRect();
    await expect(width).toBeCloseTo(height, 0);

    await userEvent.click(button);
    await expect(writeText).toHaveBeenCalledWith("4005176923197");
    await waitFor(() => expect(button).toHaveAttribute("data-copied"));
    await expect(button.innerHTML).not.toBe(idleGlyph);
    // The polite live region announces it outside the button.
    await expect(await canvas.findByRole("status")).toHaveTextContent("Copied");

    await waitFor(() => expect(button).not.toHaveAttribute("data-copied"));
    await expect(button.innerHTML).toBe(idleGlyph);
    await expect(canvas.getByRole("status")).toBeEmptyDOMElement();
  },
});

export const WithLabel = meta.story({
  args: {
    value: "https://example.com/orders/1042",
    icon: IconLink,
    variant: "default",
    size: "sm",
    copiedLabel: "Link copied",
    children: "Copy link",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy link" }));
    await expect(writeText).toHaveBeenCalledWith("https://example.com/orders/1042");
    await expect(await canvas.findByRole("status")).toHaveTextContent("Link copied");
  },
});

export const KeyboardActivation = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Copy" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(writeText).toHaveBeenCalledOnce();
    await waitFor(() => expect(button).toHaveAttribute("data-copied"));
  },
});

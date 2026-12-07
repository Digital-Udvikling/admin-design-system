import { IconDownload, IconHome } from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Link } from "./Link";

const meta = preview.meta({
  title: "Components/Links",
  component: Link,
  args: { href: "#order", children: "View order" },
  argTypes: {
    icon: iconControl,
    iconTrailing: iconControl,
  },
});

export const Default = meta.story();

export const ExternalOpensANewTab = meta.story({
  args: { href: "https://example.com", external: true, children: "Open in inRiver" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Open in inRiver" });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    // The trailing arrow is painted by CSS into the padding.
    const after = getComputedStyle(link, "::after");
    await expect(after.maskImage).not.toBe("none");
    await expect(parseFloat(after.paddingInlineStart)).toBeGreaterThan(8);
  },
});

export const ExplicitTargetWinsOverExternal = meta.story({
  args: { href: "https://example.com", external: true, target: "_self", rel: "me" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "View order" });
    await expect(link).toHaveAttribute("target", "_self");
    await expect(link).toHaveAttribute("rel", "me");
  },
});

export const WithIcons = meta.story({
  args: { icon: IconHome, iconTrailing: IconDownload, children: "Export" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Export" });
    // Icons switch the link to an inline flex row, leading and trailing around the text.
    await expect(getComputedStyle(link).display).toBe("inline-flex");
    await expect(link.querySelectorAll("svg")).toHaveLength(2);
    const [first, last] = Array.from(link.querySelectorAll("svg"));
    await expect(first!.getBoundingClientRect().right).toBeLessThanOrEqual(
      last!.getBoundingClientRect().left,
    );
  },
});

export const RendersAsAnotherElement = meta.story({
  args: {
    render: <button type="button" aria-label="Copy link" />,
    href: undefined,
    children: "Copy link",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Copy link" });
    await expect(button.className).toContain("link");
    await expect(button.tagName).toBe("BUTTON");
  },
});

export const KeyboardFocusRing = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const link = canvas.getByRole("link", { name: "View order" });
    await expect(link).toHaveFocus();
    await expect(link.matches(":focus-visible")).toBe(true);
    await expect(getComputedStyle(link).outlineStyle).not.toBe("none");
    await expect(getComputedStyle(link).outlineWidth).toBe("2px");
  },
});

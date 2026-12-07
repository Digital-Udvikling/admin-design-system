import { IconShoppingCart } from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { BrandTile } from "./BrandTile";

const meta = preview.meta({
  title: "Components/Brand tile",
  component: BrandTile,
  args: { monogram: "OR" },
  argTypes: {
    icon: iconControl,
    variant: {
      control: "select",
      options: ["accent", "info", "success", "warning", "danger"],
    },
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
});

export const Default = meta.story();

export const FollowsTheSystemAccent = meta.story({
  render: (args) => (
    <div
      style={{ display: "flex", gap: "1rem", ["--color-system-accent" as string]: "rebeccapurple" }}
    >
      <BrandTile {...args} data-testid="inherited" />
      <BrandTile {...args} data-testid="own" systemAccent="rgb(0, 128, 0)" />
    </div>
  ),
  play: async ({ canvas }) => {
    // An accent set on an ancestor reaches the tile; one set on the tile wins.
    await expect(getComputedStyle(canvas.getByTestId("inherited")).backgroundColor).toBe(
      "rgb(102, 51, 153)",
    );
    await expect(getComputedStyle(canvas.getByTestId("own")).backgroundColor).toBe(
      "rgb(0, 128, 0)",
    );
  },
});

export const GlyphContrastFlipsWithTheFill = meta.story({
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <BrandTile {...args} data-testid="dark" systemAccent="rgb(20, 20, 20)" />
      <BrandTile {...args} data-testid="light" systemAccent="rgb(250, 250, 200)" />
    </div>
  ),
  play: async ({ canvas }) => {
    // Normalise whatever color syntax the browser reports to an 8-bit red channel.
    const channel = (el: HTMLElement) => {
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.fillStyle = getComputedStyle(el).color;
      ctx.fillRect(0, 0, 1, 1);
      return ctx.getImageData(0, 0, 1, 1).data[0]!;
    };
    // A dark fill gets a light glyph, a light fill a dark one.
    await expect(channel(canvas.getByTestId("dark"))).toBeGreaterThan(200);
    await expect(channel(canvas.getByTestId("light"))).toBeLessThan(80);
  },
});

export const SizesAndIconGlyph = meta.story({
  args: { icon: IconShoppingCart, size: "lg", "data-testid": "tile" } as never,
  play: async ({ canvas }) => {
    const tile = canvas.getByTestId("tile");
    await expect(tile.getBoundingClientRect().width).toBe(40);
    await expect(tile.querySelector("svg")!.getBoundingClientRect().width).toBeCloseTo(20, 0);
  },
});

export const ImageTileIsBordered = meta.story({
  args: {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23888'/%3E%3C/svg%3E",
    alt: "Acme logo",
  },
  play: async ({ canvas }) => {
    const img = canvas.getByRole("img", { name: "Acme logo" });
    const tile = img.parentElement!;
    // The accent fill gives way to a bordered surface.
    await expect(getComputedStyle(tile).borderTopWidth).toBe("1px");
    await expect(getComputedStyle(img).objectFit).toBe("contain");
  },
});

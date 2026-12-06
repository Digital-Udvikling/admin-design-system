import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Kbd } from "./Kbd";

const meta = preview.meta({
  title: "Components/Kbd",
  component: Kbd,
  args: { keys: "mod+s" },
});

export const Default = meta.story();

export const ChordRendersOneChipPerKey = meta.story({
  args: { keys: "mod+shift+k" },
  play: async ({ canvasElement }) => {
    const chips = Array.from(canvasElement.querySelectorAll("kbd"));
    await expect(chips).toHaveLength(3);
    // The chips sit side by side on one line.
    const tops = new Set(chips.map((chip) => Math.round(chip.getBoundingClientRect().top)));
    await expect(tops.size).toBe(1);
    const [first, second] = chips as [HTMLElement, HTMLElement];
    await expect(second.getBoundingClientRect().left).toBeGreaterThan(
      first.getBoundingClientRect().right,
    );
    await expect(chips.at(-1)).toHaveTextContent("K");
  },
});

export const ModFollowsThePlatform = meta.story({
  play: async ({ canvasElement }) => {
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    const labels = Array.from(canvasElement.querySelectorAll("kbd")).map(
      (chip) => chip.textContent,
    );
    await expect(labels).toEqual([apple ? "⌘" : "Ctrl", "S"]);
  },
});

export const OnlyTheFirstAlternativeRenders = meta.story({
  args: { keys: ["mod+s", "mod+enter"] },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("kbd")).toHaveLength(2);
  },
});

export const LiteralChip = meta.story({
  args: { keys: undefined, children: "Esc" },
  play: async ({ canvas }) => {
    const chip = canvas.getByText("Esc");
    await expect(chip.tagName).toBe("KBD");
    // Styled as a key cap: bordered and set in a monospace face.
    await expect(parseFloat(getComputedStyle(chip).borderTopWidth)).toBeGreaterThan(0);
    await expect(getComputedStyle(chip).fontFamily).toMatch(/mono|monospace/i);
  },
});

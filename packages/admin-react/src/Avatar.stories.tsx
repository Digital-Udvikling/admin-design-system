import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Avatar, AvatarGroup } from "./Avatar";

// A 1x1 PNG: loads without the network.
const pixel =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

const meta = preview.meta({
  title: "Components/Avatar",
  component: Avatar,
  subcomponents: { AvatarGroup },
  args: { initials: "OR" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
});

export const Default = meta.story();

export const FallsBackToInitialsOnError = meta.story({
  args: { src: "/does-not-exist.png", alt: "Alan Turing", initials: "AT" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("AT")).toBeVisible();
    await waitFor(() => expect(canvas.queryByRole("img")).not.toBeInTheDocument());
  },
});

export const ImageReplacesInitialsOnLoad = meta.story({
  args: { src: pixel, alt: "Ada Lovelace", initials: "AL" },
  play: async ({ canvas }) => {
    const img = await canvas.findByRole("img", { name: "Ada Lovelace" });
    await waitFor(() => expect(canvas.queryByText("AL")).not.toBeInTheDocument());
    const avatar = img.parentElement!.getBoundingClientRect();
    await expect(img.getBoundingClientRect().width).toBeCloseTo(avatar.width, 0);
    await expect(getComputedStyle(img.parentElement!).borderRadius).not.toBe("0px");
  },
});

export const GroupOverlaps = meta.story({
  render: () => (
    <AvatarGroup max={3} size="lg" data-testid="group">
      <Avatar initials="AL" />
      <Avatar initials="GH" />
      <Avatar initials="AT" />
      <Avatar initials="LP" />
      <Avatar initials="KJ" />
    </AvatarGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByTestId("group");
    const tiles = Array.from(group.children) as HTMLElement[];
    // Three avatars and the surplus tile.
    await expect(tiles).toHaveLength(4);
    await expect(canvas.getByRole("img", { name: "+2 more" })).toHaveTextContent("+2");
    for (let i = 1; i < tiles.length; i++) {
      const prev = tiles[i - 1]!.getBoundingClientRect();
      const next = tiles[i]!.getBoundingClientRect();
      await expect(next.left).toBeLessThan(prev.right);
      await expect(next.left).toBeGreaterThan(prev.left);
    }
    // The group's size reaches avatars that set none: 40px.
    await expect(tiles[0]!.getBoundingClientRect().width).toBeCloseTo(40, 0);
    // The overlapped region belongs to the later avatar.
    const a = tiles[0]!.getBoundingClientRect();
    const b = tiles[1]!.getBoundingClientRect();
    const hit = document.elementFromPoint((a.right + b.left) / 2, b.top + b.height / 2);
    await expect(tiles[1]!.contains(hit)).toBe(true);
  },
});

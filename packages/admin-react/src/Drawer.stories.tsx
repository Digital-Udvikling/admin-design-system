import { expect, fn, waitFor, type within } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { Drawer } from "./Drawer";

const meta = preview.meta({
  title: "Components/Drawers",
  component: Drawer,
  args: {
    id: "story-drawer",
    title: "Filters",
    children: <p>Refine the results.</p>,
    onOpenChange: fn(),
  },
  argTypes: {
    icon: iconControl,
    // The render below sets the footer buttons.
    actions: { control: false },
    side: { control: "inline-radio", options: ["start", "end", "bottom"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    closedby: { control: "inline-radio", options: ["any", "closerequest", "none"] },
  },
  // Opened by an invoker command, as a consumer would.
  render: (args) => (
    <>
      <Button variant="primary" commandfor={args.id} command="show-modal">
        Open drawer
      </Button>
      <Drawer
        {...args}
        actions={
          <>
            <Button variant="ghost" commandfor={args.id} command="close">
              Reset
            </Button>
            <Button variant="primary" commandfor={args.id} command="close">
              Apply
            </Button>
          </>
        }
      />
    </>
  ),
});

export const Default = meta.story();

async function openDrawer(
  canvas: ReturnType<typeof within>,
  userEvent: { click(element: Element): Promise<void> },
) {
  await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
  const drawer = canvas.getByRole("dialog", { name: "Filters" });
  // The entry transition starts at opacity 0.
  await waitFor(() => expect(drawer).toBeVisible());
  return drawer;
}

export const SlidesInFromTheEnd = meta.story({
  play: async ({ canvas, userEvent }) => {
    const drawer = await openDrawer(canvas, userEvent);
    // The slide ends with the panel flush against the viewport edge.
    await waitFor(() => {
      const rect = drawer.getBoundingClientRect();
      expect(Math.round(rect.right)).toBe(document.documentElement.clientWidth);
      expect(Math.round(rect.height)).toBe(window.innerHeight);
      expect(rect.width).toBeLessThanOrEqual(448);
    });
  },
});

export const SlidesInFromTheStart = meta.story({
  args: { side: "start" },
  play: async ({ canvas, userEvent }) => {
    const drawer = await openDrawer(canvas, userEvent);
    await waitFor(() => expect(Math.round(drawer.getBoundingClientRect().left)).toBe(0));
  },
});

export const BottomSheet = meta.story({
  args: { side: "bottom" },
  play: async ({ canvas, userEvent }) => {
    const drawer = await openDrawer(canvas, userEvent);
    await waitFor(() => {
      const rect = drawer.getBoundingClientRect();
      expect(Math.round(rect.bottom)).toBe(window.innerHeight);
      expect(Math.round(rect.width)).toBe(document.documentElement.clientWidth);
      expect(rect.height).toBeLessThanOrEqual(window.innerHeight * 0.85 + 1);
    });
  },
});

export const SizeSetsTheWidth = meta.story({
  args: { size: "sm" },
  play: async ({ canvas, userEvent }) => {
    const drawer = await openDrawer(canvas, userEvent);
    await waitFor(() => expect(drawer.getBoundingClientRect().width).toBeLessThanOrEqual(320));
  },
});

export const EscapeReturnsFocus = meta.story({
  play: async ({ canvas, args }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const trigger = canvas.getByRole("button", { name: "Open drawer" });
    trigger.focus();
    await keys.keyboard("{Enter}");

    const drawer = canvas.getByRole("dialog", { name: "Filters" });
    await waitFor(() => expect(drawer).toBeVisible());
    await expect(drawer.matches(":modal")).toBe(true);
    await expect(drawer.contains(document.activeElement)).toBe(true);

    await keys.keyboard("{Escape}");
    await waitFor(() => expect(drawer).not.toBeVisible());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
    await expect(trigger).toHaveFocus();
  },
});

export const CloseButtonDismisses = meta.story({
  play: async ({ canvas, userEvent }) => {
    const drawer = await openDrawer(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(drawer).not.toBeVisible());
  },
});

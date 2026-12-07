import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { Dialog } from "./Dialog";

const meta = preview.meta({
  title: "Components/Dialogs/Dialog",
  component: Dialog,
  args: {
    id: "story-dialog",
    title: "Invite teammate",
    description: "They'll receive an email with a sign-up link.",
    children: "Pick a role after they accept.",
    onOpenChange: fn(),
  },
  argTypes: {
    icon: iconControl,
    // The render below sets the footer buttons.
    actions: { control: false },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "auto"] },
    closedby: { control: "inline-radio", options: ["any", "closerequest", "none"] },
  },
  // Opened by an invoker command, as a consumer would.
  render: (args) => (
    <>
      <Button variant="primary" commandfor={args.id} command="show-modal">
        Open dialog
      </Button>
      <Dialog
        {...args}
        actions={
          <>
            <Button variant="ghost" commandfor={args.id} command="close">
              Cancel
            </Button>
            <Button variant="primary" commandfor={args.id} command="close">
              Send invite
            </Button>
          </>
        }
      />
    </>
  ),
});

export const Default = meta.story();

export const OpensAndClosesFromTheKeyboard = meta.story({
  play: async ({ canvas, args }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const trigger = canvas.getByRole("button", { name: "Open dialog" });
    trigger.focus();
    await keys.keyboard("{Enter}");

    const dialog = canvas.getByRole("dialog", { name: "Invite teammate" });
    // The entry transition starts at opacity 0.
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog.matches(":modal")).toBe(true);
    await expect(dialog).toHaveAccessibleDescription(
      "They'll receive an email with a sign-up link.",
    );
    await expect(dialog.contains(document.activeElement)).toBe(true);

    await keys.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeVisible());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
    await expect(trigger).toHaveFocus();
  },
});

export const CloseButton = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
    const dialog = canvas.getByRole("dialog");
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(dialog).not.toBeVisible());
  },
});

// Chromium's own `closedby`. Dialog.test.tsx covers the fallback for a browser without it.
export const BackdropClickCloses = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const pointer = await trustedInput();
    if (!pointer) return;
    await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
    const dialog = canvas.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await pointer.click(canvas.getByText("Pick a role after they accept."));
    await expect(dialog).toBeVisible();
    // The backdrop is the dialog's own hit area, outside its box.
    await pointer.click(dialog, { position: { x: -24, y: -24 } });
    await waitFor(() => expect(dialog).not.toBeVisible());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
});

export const CloseRequestIgnoresTheBackdrop = meta.story({
  args: { closedby: "closerequest" },
  play: async ({ canvas, userEvent }) => {
    const pointer = await trustedInput();
    if (!pointer) return;
    await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
    const dialog = canvas.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await pointer.click(dialog, { position: { x: -24, y: -24 } });
    await expect(dialog).toBeVisible();
    await pointer.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeVisible());
  },
});

export const NotDismissible = meta.story({
  args: { closedby: "none", dismissible: false },
  play: async ({ canvas, userEvent }) => {
    const keys = await trustedInput();
    if (!keys) return;
    await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
    const dialog = canvas.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await keys.keyboard("{Escape}");
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(dialog).not.toBeVisible());
  },
});

export const Controlled = meta.story({
  render: function ControlledDialog(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        <Dialog
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            args.onOpenChange?.(next);
          }}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
    const dialog = canvas.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(dialog).not.toBeVisible());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
});

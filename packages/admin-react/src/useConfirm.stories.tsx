import { useState } from "react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { useConfirm, usePrompt, type ConfirmOptions } from "./useConfirm";

type DemoProps = { variant?: ConfirmOptions["variant"] };

function ConfirmDemo({ variant = "danger" }: DemoProps) {
  const confirm = useConfirm();
  const prompt = usePrompt();
  const [result, setResult] = useState("none");
  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button
        variant="danger"
        onClick={async () => {
          const ok = await confirm({
            title: "Archive Nordic Fittings?",
            description: "Open purchase orders stay open. The supplier is hidden from new orders.",
            confirmLabel: "Archive",
            variant,
          });
          setResult(ok ? "confirmed" : "cancelled");
        }}
      >
        Archive supplier
      </Button>
      <Button
        onClick={async () => {
          const value = await prompt({
            title: "Rename supplier",
            label: "Name",
            defaultValue: "Nordic Fittings",
            required: true,
          });
          setResult(value === null ? "cancelled" : `renamed:${value}`);
        }}
      >
        Rename supplier
      </Button>
      <output aria-label="Result">{result}</output>
    </div>
  );
}

const meta = preview.meta({
  title: "Components/Dialogs/useConfirm",
  component: ConfirmDemo,
  argTypes: { variant: { control: "inline-radio", options: ["default", "danger"] } },
});

export const Default = meta.story();

export const ConfirmResolvesTrue = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Archive supplier" }));
    const dialog = await canvas.findByRole("alertdialog", { name: "Archive Nordic Fittings?" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog.matches(":modal")).toBe(true);
    await userEvent.click(canvas.getByRole("button", { name: "Archive" }));
    await waitFor(() => expect(canvas.getByLabelText("Result")).toHaveTextContent("confirmed"));
    await waitFor(() => expect(canvas.queryByRole("alertdialog")).not.toBeInTheDocument());
  },
});

export const CancelResolvesFalse = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Archive supplier" });
    await userEvent.click(trigger);
    await canvas.findByRole("alertdialog");
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(canvas.getByLabelText("Result")).toHaveTextContent("cancelled"));
    await waitFor(() => expect(canvas.queryByRole("alertdialog")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

export const DangerFocusesCancel = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Archive supplier" }));
    await canvas.findByRole("alertdialog");
    await expect(canvas.getByRole("button", { name: "Cancel" })).toHaveFocus();
  },
});

export const DefaultFocusesConfirm = meta.story({
  args: { variant: "default" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Archive supplier" }));
    await canvas.findByRole("alertdialog");
    await expect(canvas.getByRole("button", { name: "Archive" })).toHaveFocus();
  },
});

export const EscapeResolvesFalseAndReturnsFocus = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const trigger = canvas.getByRole("button", { name: "Archive supplier" });
    await keys.click(trigger);
    const dialog = await canvas.findByRole("alertdialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await keys.keyboard("{Escape}");
    await waitFor(() => expect(canvas.getByLabelText("Result")).toHaveTextContent("cancelled"));
    await waitFor(() => expect(canvas.queryByRole("alertdialog")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

export const PromptRequiresAValue = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rename supplier" }));
    const dialog = await canvas.findByRole("dialog", { name: "Rename supplier" });
    const input = canvas.getByRole("textbox", { name: "Name" });
    await waitFor(() => expect(input).toHaveFocus());
    await expect(input).toHaveValue("Nordic Fittings");

    // Native validation blocks the submit while the field is empty.
    await userEvent.clear(input);
    await userEvent.click(canvas.getByRole("button", { name: "Confirm" }));
    await expect(input.matches(":invalid")).toBe(true);
    await expect(canvas.getByLabelText("Result")).toHaveTextContent("none");
    await waitFor(() => expect(dialog).toBeVisible());

    await userEvent.type(input, "Nordic Pipes{Enter}");
    await waitFor(() =>
      expect(canvas.getByLabelText("Result")).toHaveTextContent("renamed:Nordic Pipes"),
    );
  },
});

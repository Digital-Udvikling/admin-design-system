import { expect, fn, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "./Button";
import { useCopy, type UseCopyOptions } from "./useCopy";

const writeText = fn(async (_text: string) => {});

function CopyOrderId({ timeout, text = "PO-1042" }: UseCopyOptions & { text?: string }) {
  const { copied, copy } = useCopy({ timeout });
  return (
    <>
      <Button size="sm" onClick={() => void copy(text)}>
        {copied ? `Copied ${text}` : `Copy ${text}`}
      </Button>
      <Button size="sm" onClick={() => void copy("")}>
        Copy nothing
      </Button>
    </>
  );
}

const meta = preview.meta({
  title: "Components/Copy button/useCopy",
  component: CopyOrderId,
  args: { timeout: 400 },
  // Headless Chromium denies clipboard-write without a permission grant, so stub it.
  beforeEach: () => {
    const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    writeText.mockReset();
    writeText.mockImplementation(async () => {});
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

export const CopiedFlagResets = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy PO-1042" }));
    await expect(writeText).toHaveBeenCalledWith("PO-1042");
    await expect(await canvas.findByRole("button", { name: "Copied PO-1042" })).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("button", { name: "Copy PO-1042" })).toBeVisible());
  },
});

export const CopyingAgainRestartsTheWindow = meta.story({
  args: { timeout: 600 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy PO-1042" }));
    await canvas.findByRole("button", { name: "Copied PO-1042" });
    await new Promise((resolve) => setTimeout(resolve, 400));
    await userEvent.click(canvas.getByRole("button", { name: "Copied PO-1042" }));
    await new Promise((resolve) => setTimeout(resolve, 400));
    // 800ms after the first copy but only 400ms after the second: still copied.
    await expect(canvas.getByRole("button", { name: "Copied PO-1042" })).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("button", { name: "Copy PO-1042" })).toBeVisible());
    await expect(writeText).toHaveBeenCalledTimes(2);
  },
});

export const RejectedWriteIsNotCopied = meta.story({
  play: async ({ canvas, userEvent }) => {
    writeText.mockRejectedValueOnce(new Error("denied"));
    await userEvent.click(canvas.getByRole("button", { name: "Copy PO-1042" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledOnce());
    await new Promise((resolve) => setTimeout(resolve, 100));
    await expect(canvas.getByRole("button", { name: "Copy PO-1042" })).toBeVisible();
  },
});

export const EmptyTextIsIgnored = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy nothing" }));
    await expect(writeText).not.toHaveBeenCalled();
    await expect(canvas.getByRole("button", { name: "Copy PO-1042" })).toBeVisible();
  },
});

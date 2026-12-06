import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { FileInput } from "./FileInput";

const meta = preview.meta({
  title: "Components/Forms/File inputs",
  component: FileInput,
  args: { "aria-label": "Invoice", onChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["bordered", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
});

export const Default = meta.story();

export const UploadReachesOnChange = meta.story({
  args: { accept: "image/*", multiple: true, "aria-label": "Images" },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByLabelText<HTMLInputElement>("Images");
    const files = [
      new File(["a"], "one.png", { type: "image/png" }),
      new File(["b"], "two.png", { type: "image/png" }),
    ];
    await userEvent.upload(input, files);
    await expect(args.onChange).toHaveBeenCalled();
    await expect(input.files).toHaveLength(2);
    await expect(input.files?.[0]?.name).toBe("one.png");
    await expect(input.accept).toBe("image/*");
  },
});

export const FilePickerButtonIsStyled = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Invoice");
    const button = getComputedStyle(input, "::file-selector-button");
    await expect(parseFloat(button.paddingLeft)).toBeGreaterThan(0);
    await expect(parseFloat(button.borderRightWidth)).toBeGreaterThan(0);
    await expect(button.cursor).toBe("pointer");
    await expect(input.getBoundingClientRect().height).toBe(32);
  },
});

export const Disabled = meta.story({
  args: { disabled: true, "aria-label": "Attachment" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Attachment");
    await expect(input).toBeDisabled();
    await expect(getComputedStyle(input).opacity).toBe("0.5");
    await expect(getComputedStyle(input).cursor).toBe("not-allowed");
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
  },
});

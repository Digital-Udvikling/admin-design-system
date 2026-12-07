import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Textarea } from "./Textarea";

const meta = preview.meta({
  title: "Components/Forms/Textareas",
  component: Textarea,
  args: { "aria-label": "Notes", placeholder: "Bordered (default)" },
  argTypes: {
    variant: { control: "inline-radio", options: ["bordered", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
});

export const Default = meta.story();

export const AutoResizeGrowsWithContent = meta.story({
  args: { autoResize: true, rows: 4, placeholder: "Grows as you type" },
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText<HTMLTextAreaElement>("Notes");
    await expect(getComputedStyle(textarea).fieldSizing).toBe("content");
    await expect(getComputedStyle(textarea).resize).toBe("none");
    const initial = textarea.getBoundingClientRect().height;
    // The `rows` floor: four lines plus padding and border.
    const lineHeight = parseFloat(getComputedStyle(textarea).lineHeight);
    await expect(initial).toBeGreaterThanOrEqual(4 * lineHeight);
    await userEvent.click(textarea);
    await userEvent.type(
      textarea,
      "one{Enter}two{Enter}three{Enter}four{Enter}five{Enter}six{Enter}seven",
    );
    await expect(textarea.getBoundingClientRect().height).toBeGreaterThan(initial + lineHeight);
    await userEvent.clear(textarea);
    await expect(textarea.getBoundingClientRect().height).toBeCloseTo(initial, 0);
  },
});

export const FixedBoxScrollsInstead = meta.story({
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText<HTMLTextAreaElement>("Notes");
    await expect(getComputedStyle(textarea).resize).toBe("vertical");
    const initial = textarea.getBoundingClientRect().height;
    await userEvent.click(textarea);
    await userEvent.type(textarea, "1{Enter}2{Enter}3{Enter}4{Enter}5{Enter}6{Enter}7{Enter}8");
    await expect(textarea.getBoundingClientRect().height).toBe(initial);
    await expect(textarea.scrollHeight).toBeGreaterThan(textarea.clientHeight);
  },
});

export const UserInvalidAfterBlur = meta.story({
  args: { required: true, minLength: 10 },
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const textarea = canvas.getByLabelText<HTMLTextAreaElement>("Notes");
    const probe = document.createElement("span");
    probe.style.color = "var(--color-danger)";
    textarea.after(probe);
    const danger = getComputedStyle(probe).color;
    probe.remove();
    await keys.click(textarea);
    await keys.type(textarea, "too short");
    await expect(textarea.matches(":user-invalid")).toBe(false);
    await keys.tab();
    await expect(textarea.matches(":user-invalid")).toBe(true);
    // The border color transitions over 150ms.
    await waitFor(() => expect(getComputedStyle(textarea).borderTopColor).toBe(danger));
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Disabled" },
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText("Notes");
    await expect(getComputedStyle(textarea).opacity).toBe("0.5");
    await expect(getComputedStyle(textarea).cursor).toBe("not-allowed");
    await userEvent.tab();
    await expect(textarea).not.toHaveFocus();
  },
});

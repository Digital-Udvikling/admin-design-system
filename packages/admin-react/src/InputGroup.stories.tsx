import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { Input } from "./Input";
import { InputGroup } from "./InputGroup";

const meta = preview.meta({
  title: "Components/Forms/Input groups",
  component: InputGroup,
  subcomponents: { "InputGroup.Addon": InputGroup.Addon },
  render: (args) => (
    <InputGroup {...args}>
      <InputGroup.Addon>https://</InputGroup.Addon>
      <Input aria-label="Domain" placeholder="example.com" />
      <Button>Check</Button>
    </InputGroup>
  ),
});

export const Default = meta.story();

export const SegmentsJoinIntoOneBar = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Domain");
    const button = canvas.getByRole("button", { name: "Check" });
    const addon = canvas.getByText("https://");
    const a = addon.getBoundingClientRect();
    const i = input.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    // Borders overlap by 1px instead of doubling, and the row shares one height.
    await expect(i.left).toBe(a.right - 1);
    await expect(b.left).toBe(i.right - 1);
    await expect(i.height).toBe(a.height);
    await expect(b.height).toBe(i.height);
    // Only the outer corners are rounded.
    await expect(getComputedStyle(addon).borderTopLeftRadius).not.toBe("0px");
    await expect(getComputedStyle(addon).borderTopRightRadius).toBe("0px");
    await expect(getComputedStyle(input).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(input).borderTopRightRadius).toBe("0px");
    await expect(getComputedStyle(button).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(button).borderTopRightRadius).not.toBe("0px");
    // The input takes the remaining width; addon and button keep their content width.
    await expect(i.width).toBeGreaterThan(a.width + b.width);
  },
});

export const FocusedFieldStacksAboveNeighbours = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const input = canvas.getByLabelText("Domain");
    const button = canvas.getByRole("button", { name: "Check" });
    await keys.tab();
    await expect(input).toHaveFocus();
    await expect(input.matches(":focus-visible")).toBe(true);
    await expect(getComputedStyle(input).zIndex).toBe("10");
    await expect(getComputedStyle(button).zIndex).toBe("auto");
    await expect(getComputedStyle(input).outlineStyle).not.toBe("none");
  },
});

export const InvalidBorderPaintsOverNeighbour = meta.story({
  render: (args) => (
    <InputGroup {...args}>
      <InputGroup.Addon>$</InputGroup.Addon>
      <Input aria-label="Amount" aria-invalid type="number" defaultValue="-1" />
      <InputGroup.Addon>USD</InputGroup.Addon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Amount");
    await expect(getComputedStyle(input).zIndex).toBe("2");
    await expect(getComputedStyle(input).position).toBe("relative");
  },
});

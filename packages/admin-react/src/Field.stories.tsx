import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Field } from "./Field";
import { Input } from "./Input";

const meta = preview.meta({
  title: "Components/Forms/Fields",
  component: Field,
  subcomponents: {
    "Field.Container": Field.Container,
    "Field.Label": Field.Label,
    "Field.Description": Field.Description,
    "Field.Error": Field.Error,
  },
  args: {
    name: "email",
    label: "Email",
    description: "We'll never share your email.",
  },
  argTypes: { disabled: { control: "boolean" } },
  render: (args) => (
    <Field {...args}>
      <Input type="email" placeholder="you@example.com" />
    </Field>
  ),
});

export const Default = meta.story();

export const LabelClickFocusesTheControl = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Email");
    await expect(input).toHaveAccessibleDescription("We'll never share your email.");
    await userEvent.click(canvas.getByText("Email"));
    await expect(input).toHaveFocus();
  },
});

export const ErrorMarksTheControlInvalid = meta.story({
  args: {
    name: "username",
    label: "Username",
    description: undefined,
    error: "This username is taken.",
  },
  render: (args) => (
    <Field {...args}>
      <Input defaultValue="admin" />
    </Field>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText("Username");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("This username is taken.");
    const probe = document.createElement("span");
    probe.style.color = "var(--color-danger)";
    input.after(probe);
    const danger = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(input).borderTopColor).toBe(danger);
    await expect(getComputedStyle(canvas.getByText("This username is taken.")).color).toBe(danger);
  },
});

export const ValidationErrorsAppearAfterBlur = meta.story({
  render: () => (
    <Field.Container name="username" validationMode="onBlur">
      <Field.Label>Username</Field.Label>
      <Input required minLength={3} placeholder="At least 3 characters" />
      <Field.Error match="valueMissing">Username is required.</Field.Error>
      <Field.Error match="tooShort">Must be at least 3 characters.</Field.Error>
    </Field.Container>
  ),
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const input = canvas.getByLabelText<HTMLInputElement>("Username");
    await expect(input).not.toHaveAttribute("aria-invalid", "true");
    await keys.click(input);
    await keys.type(input, "ab");
    await keys.tab();
    await expect(await canvas.findByText("Must be at least 3 characters.")).toBeVisible();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.queryByText("Username is required.")).not.toBeInTheDocument();
    await keys.click(input);
    await keys.type(input, "c");
    await keys.tab();
    await expect(canvas.queryByText("Must be at least 3 characters.")).not.toBeInTheDocument();
    await expect(input).not.toHaveAttribute("aria-invalid", "true");
  },
});

export const RequiredAddsAsterisk = meta.story({
  args: { description: undefined },
  render: (args) => (
    <Field {...args}>
      <Input type="email" required />
    </Field>
  ),
  play: async ({ canvas }) => {
    const label = canvas.getByText("Email");
    await expect(getComputedStyle(label, "::after").content).toBe('" *"');
  },
});

export const DisabledDimsLabelAndControl = meta.story({
  args: { disabled: true, name: "sku", label: "SKU", description: undefined },
  render: (args) => (
    <Field {...args}>
      <Input defaultValue="AO-10432" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("SKU");
    await expect(input).toBeDisabled();
    await expect(getComputedStyle(canvas.getByText("SKU")).opacity).toBe("0.5");
    await userEvent.click(canvas.getByText("SKU"));
    await expect(input).not.toHaveFocus();
  },
});

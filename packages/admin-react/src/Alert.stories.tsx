import { IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import { expect, fn } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Alert } from "./Alert";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Components/Alerts",
  component: Alert,
  subcomponents: { "Alert.Title": Alert.Title, "Alert.Description": Alert.Description },
  args: {
    variant: "danger",
    title: "Form has errors",
    description: "Please fix the issues below before submitting.",
  },
  argTypes: {
    icon: iconControl,
    variant: { control: "inline-radio", options: ["info", "success", "warning", "danger"] },
  },
});

export const Default = meta.story();

export const RolesFollowUrgency = meta.story({
  render: () => (
    <>
      <Alert variant="info">Backups run nightly.</Alert>
      <Alert variant="success">Changes saved.</Alert>
      <Alert variant="warning">Double-check before submitting.</Alert>
      <Alert variant="danger">Something went wrong.</Alert>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("status")).toHaveLength(2);
    const alerts = canvas.getAllByRole("alert");
    await expect(alerts.map((el) => el.textContent)).toEqual([
      "Double-check before submitting.",
      "Something went wrong.",
    ]);
  },
});

export const ActionAndDismissLayout = meta.story({
  args: { onDismiss: fn() },
  render: (args) => (
    <Alert
      {...args}
      variant="warning"
      icon={IconAlertTriangle}
      title="Queue is backing up"
      description="2 price lines were skipped."
      action={<Button size="sm">Review</Button>}
      data-testid="alert"
    />
  ),
  play: async ({ canvas, userEvent, args }) => {
    const alert = canvas.getByTestId("alert");
    const box = alert.getBoundingClientRect();
    const icon = alert.querySelector("svg")!.getBoundingClientRect();
    const text = canvas.getByText("Queue is backing up").getBoundingClientRect();
    const review = canvas.getByRole("button", { name: "Review" }).getBoundingClientRect();
    const dismiss = canvas.getByRole("button", { name: "Dismiss" }).getBoundingClientRect();
    // Icon | text | action | dismiss, left to right, inside the alert.
    await expect(icon.right).toBeLessThanOrEqual(text.left);
    await expect(text.right).toBeLessThanOrEqual(review.left);
    await expect(review.right).toBeLessThanOrEqual(dismiss.left);
    await expect(dismiss.right).toBeLessThanOrEqual(box.right);

    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
});

export const DismissByKeyboard = meta.story({
  args: { onDismiss: fn(), variant: "info", icon: IconInfoCircle, title: undefined },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    const dismiss = canvas.getByRole("button", { name: "Dismiss" });
    await expect(dismiss).toHaveFocus();
    await expect(dismiss.matches(":focus-visible")).toBe(true);
    await userEvent.keyboard("{Enter}");
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
});

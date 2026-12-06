import { IconBell, IconCreditCard, IconUser } from "@tabler/icons-react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Accordion } from "./Accordion";

const meta = preview.meta({
  title: "Components/Accordions",
  component: Accordion,
  subcomponents: {
    "Accordion.Item": Accordion.Item,
    "Accordion.Summary": Accordion.Summary,
    "Accordion.Content": Accordion.Content,
  },
  render: (args) => (
    <Accordion {...args}>
      <Accordion.Item>
        <Accordion.Summary icon={IconUser}>Account</Accordion.Summary>
        <Accordion.Content>
          Name, email, <a href="#account">password</a>.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Summary icon={IconBell}>Notifications</Accordion.Summary>
        <Accordion.Content>Email digests, push, in-app banners.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Summary icon={IconCreditCard}>Billing</Accordion.Summary>
        <Accordion.Content>Plan, payment methods, invoices.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
});

export const Default = meta.story();

export const TogglesFromTheKeyboard = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const item = canvas.getByText("Notifications").closest("details")!;
    const content = canvas.getByText("Email digests, push, in-app banners.");
    // Closed: the panel has no height and is out of the accessibility tree.
    await expect(item).not.toHaveAttribute("open");
    await expect(content).not.toBeVisible();

    await keys.tab();
    await keys.tab();
    await expect(canvas.getByText("Notifications")).toHaveFocus();
    await expect(canvas.getByText("Notifications").matches(":focus-visible")).toBe(true);

    await keys.keyboard("{Enter}");
    await expect(item).toHaveAttribute("open");
    // ::details-content animates height from 0 to auto.
    await waitFor(() => expect(content).toBeVisible());
    await waitFor(() => expect(content.getBoundingClientRect().height).toBeGreaterThan(20));

    await keys.keyboard(" ");
    await expect(item).not.toHaveAttribute("open");
    await waitFor(() => expect(content).not.toBeVisible());
  },
});

export const ClosedContentLeavesTheTabOrder = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const link = canvas.getByText("password");
    await keys.tab();
    await expect(canvas.getByText("Account")).toHaveFocus();
    // The link sits in the closed first item, so Tab goes straight to the next summary.
    await keys.tab();
    await expect(link).not.toHaveFocus();
    await expect(canvas.getByText("Notifications")).toHaveFocus();

    await keys.keyboard("{Shift>}{Tab}{/Shift}");
    await keys.keyboard("{Enter}");
    await waitFor(() => expect(link).toBeVisible());
    await keys.tab();
    await expect(link).toHaveFocus();
  },
});

export const OnlyOneItemOpenWithAName = meta.story({
  render: (args) => (
    <Accordion {...args}>
      <Accordion.Item name="faq" open>
        <Accordion.Summary>First</Accordion.Summary>
        <Accordion.Content>First answer.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item name="faq">
        <Accordion.Summary>Second</Accordion.Summary>
        <Accordion.Content>Second answer.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByText("First").closest("details")!;
    const second = canvas.getByText("Second").closest("details")!;
    await expect(first).toHaveAttribute("open");
    await userEvent.click(canvas.getByText("Second"));
    await waitFor(() => expect(second).toHaveAttribute("open"));
    await waitFor(() => expect(first).not.toHaveAttribute("open"));
    await waitFor(() => expect(canvas.getByText("First answer.")).not.toBeVisible());
  },
});

export const ChevronRotatesWhenOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    const summary = canvas.getByText("Billing");
    await expect(getComputedStyle(summary, "::after").rotate).toBe("none");
    await userEvent.click(summary);
    await waitFor(() => expect(getComputedStyle(summary, "::after").rotate).toBe("180deg"));
  },
});

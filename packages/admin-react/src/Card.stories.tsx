import { IconDots, IconX } from "@tabler/icons-react";
import { expect } from "storybook/test";
import { iconControl } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Button } from "./Button";
import { Card } from "./Card";

const meta = preview.meta({
  title: "Components/Cards",
  component: Card,
  subcomponents: { "Card.Container": Card.Container, "Card.Body": Card.Body },
  args: {
    title: "Welcome",
    description: "A short description sits here.",
    actions: (
      <>
        <Button variant="primary" size="sm">
          Get started
        </Button>
        <Button variant="ghost" size="sm">
          Maybe later
        </Button>
      </>
    ),
  },
  argTypes: {
    icon: iconControl,
    variant: {
      control: "select",
      options: ["default", "muted", "primary", "info", "success", "warning", "danger"],
    },
  },
});

export const Default = meta.story();

export const ToolbarSitsAtHeaderEnd = meta.story({
  args: {
    toolbar: <Button size="sm" variant="ghost" icon={IconX} aria-label="Close" />,
    actions: undefined,
  },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { name: "Welcome" });
    const close = canvas.getByRole("button", { name: "Close" });
    const header = heading.parentElement!;
    const h = header.getBoundingClientRect();
    const t = close.getBoundingClientRect();
    await expect(t.right).toBeCloseTo(h.right, 0);
    await expect(heading.getBoundingClientRect().left).toBeCloseTo(h.left, 0);
    // The toolbar centres on the title's first line instead of making the header taller.
    await expect(t.top + t.height / 2).toBeLessThan(h.top + 24);
  },
});

export const ActionsPinnedToBottom = meta.story({
  render: (args) => <Card {...args} style={{ height: "16rem" }} data-testid="card" />,
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("card").getBoundingClientRect();
    const actions = canvas.getByRole("button", { name: "Get started" }).getBoundingClientRect();
    const title = canvas.getByRole("heading", { name: "Welcome" }).getBoundingClientRect();
    await expect(card.height).toBeCloseTo(256, 0);
    await expect(card.bottom - actions.bottom).toBeLessThan(24);
    await expect(actions.top).toBeGreaterThan(title.bottom + 40);
  },
});

export const ContainerComposesFreely = meta.story({
  render: () => (
    <Card.Container data-testid="card">
      <Card.Body>
        <Card.Header>
          <Card.Title>Team</Card.Title>
          <Card.Toolbar>
            <Button size="sm" variant="ghost" icon={IconDots} aria-label="More" />
          </Card.Toolbar>
        </Card.Header>
      </Card.Body>
      <Card.Body>
        <Card.Description>Second body, below the first.</Card.Description>
      </Card.Body>
    </Card.Container>
  ),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("card");
    const [first, second] = Array.from(card.children) as HTMLElement[];
    await expect(card.children).toHaveLength(2);
    await expect(first!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      second!.getBoundingClientRect().top + 1,
    );
    await expect(getComputedStyle(card).display).toBe("flex");
    await expect(getComputedStyle(card).flexDirection).toBe("column");
  },
});

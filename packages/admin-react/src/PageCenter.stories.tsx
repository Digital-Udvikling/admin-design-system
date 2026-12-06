import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "./Button";
import { Card } from "./Card";
import { Field } from "./Field";
import { Input } from "./Input";
import { PageCenter } from "./PageCenter";

const meta = preview.meta({
  title: "Modules/Standalone page",
  component: PageCenter,
  parameters: { padded: false },
  argTypes: { size: { control: "inline-radio", options: ["md", "lg"] } },
  render: (args) => (
    <PageCenter {...args}>
      <Card.Container render={<form method="post" action="/login" />}>
        <Card.Body>
          <Card.Title>Sign in</Card.Title>
          <Field name="email" label="Email">
            <Input type="email" autoComplete="username" required />
          </Field>
          <Field name="password" label="Password">
            <Input type="password" autoComplete="current-password" required />
          </Field>
          <Button variant="primary" fullWidth type="submit">
            Sign in
          </Button>
        </Card.Body>
      </Card.Container>
    </PageCenter>
  ),
});

export const Default = meta.story();

export const CentresItsChildInTheViewport = meta.story({
  play: async ({ canvas }) => {
    const main = canvas.getByRole("main");
    const child = main.firstElementChild!.getBoundingClientRect();
    await expect(main.getBoundingClientRect().height).toBeGreaterThanOrEqual(window.innerHeight);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    // Capped at 24rem and centred on both axes.
    await expect(child.width).toBeCloseTo(24 * rem, 0);
    await expect(child.left + child.width / 2).toBeCloseTo(window.innerWidth / 2, 0);
    await expect(
      Math.abs(child.top + child.height / 2 - main.getBoundingClientRect().height / 2),
    ).toBeLessThan(2);
  },
});

export const LargeSizeWidensTheCap = meta.story({
  args: { size: "lg" },
  play: async ({ canvas }) => {
    const child = canvas.getByRole("main").firstElementChild!.getBoundingClientRect();
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    await expect(child.width).toBeCloseTo(32 * rem, 0);
  },
});

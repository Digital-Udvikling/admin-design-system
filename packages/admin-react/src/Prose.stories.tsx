import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Prose } from "./Prose";

const meta = preview.meta({
  title: "Components/Prose",
  component: Prose,
  subcomponents: { "Prose.Exclude": Prose.Exclude },
  args: {
    children: (
      <>
        <h2>Refund policy</h2>
        <p>
          Refunds return to the original payment method within <strong>5–7 business days</strong>.
          Partial refunds are prorated against the unused term.
        </p>
        <h3>Eligibility</h3>
        <ul>
          <li>Annual plans, within 30 days of renewal</li>
          <li>Monthly plans, within 48 hours of the charge</li>
        </ul>
        <p>
          See the full <a href="#billing">billing terms</a> or run{" "}
          <code>aortl billing refund &lt;invoice-id&gt;</code>.
        </p>
      </>
    ),
  },
  argTypes: { size: { control: "inline-radio", options: ["md", "lg"] } },
});

export const Default = meta.story();

export const TypographicRhythm = meta.story({
  play: async ({ canvas }) => {
    const px = (el: Element, prop: "fontSize" | "marginBottom") =>
      Number.parseFloat(getComputedStyle(el)[prop]);
    const h2 = canvas.getByRole("heading", { level: 2 });
    const h3 = canvas.getByRole("heading", { level: 3 });
    const p = canvas.getByText(/Refunds return/);
    await expect(px(h2, "fontSize")).toBeGreaterThan(px(h3, "fontSize"));
    await expect(px(h3, "fontSize")).toBeGreaterThan(px(p, "fontSize"));
    await expect(Number.parseInt(getComputedStyle(h2).fontWeight)).toBeGreaterThanOrEqual(600);
    const list = canvas.getByRole("list");
    await expect(getComputedStyle(list).listStyleType).toBe("disc");
    await expect(Number.parseFloat(getComputedStyle(list).paddingInlineStart)).toBeGreaterThan(0);
    await expect(getComputedStyle(canvas.getByRole("link")).textDecorationLine).toBe("underline");
    // Block margins the global reset would have removed.
    await expect(px(p, "marginBottom")).toBeGreaterThan(0);
  },
});

export const LargeSize = meta.story({
  args: { size: "lg" },
  play: async ({ canvas }) => {
    const p = canvas.getByText(/Refunds return/);
    await expect(Number.parseFloat(getComputedStyle(p).fontSize)).toBeCloseTo(16, 0);
  },
});

export const ExcludeKeepsOwnStyle = meta.story({
  render: (args) => (
    <Prose {...args}>
      <p>The invoice this refund applies to:</p>
      <Prose.Exclude>
        <ul>
          <li>INV-2041</li>
        </ul>
      </Prose.Exclude>
    </Prose>
  ),
  play: async ({ canvas }) => {
    // Inside the excluded subtree the list gets no prose markers.
    await expect(getComputedStyle(canvas.getByRole("list")).listStyleType).not.toBe("disc");
  },
});

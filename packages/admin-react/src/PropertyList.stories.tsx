import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { PropertyList } from "./PropertyList";

const meta = preview.meta({
  title: "Components/Property list",
  component: PropertyList,
  subcomponents: { "PropertyList.Item": PropertyList.Item },
  args: { title: "Status & ansvar" },
  render: (args) => (
    <PropertyList {...args}>
      <PropertyList.Item label="Lifecyklus" value="A" />
      <PropertyList.Item label="Status" value="20" />
      <PropertyList.Item label="Auto-oprettet" value="Nej" />
      <PropertyList.Item label="Vareansvarlig" value="LUI" />
    </PropertyList>
  ),
});

export const Default = meta.story();

export const ColumnsLineUp = meta.story({
  args: { striped: true },
  render: (args) => (
    <PropertyList {...args}>
      <PropertyList.Item label="Varenummer" value="745325250" />
      <PropertyList.Item label="Leverandørnummer" value="SUP-00123" />
      <PropertyList.Item label="Lager (CL)" value="248" numeric />
      <PropertyList.Item label="Reol" />
    </PropertyList>
  ),
  play: async ({ canvas }) => {
    const labels = canvas.getAllByRole("term");
    const values = canvas.getAllByRole("definition");
    await expect(labels).toHaveLength(4);
    const left = (el: HTMLElement) => Math.round(el.getBoundingClientRect().left);
    const top = (el: HTMLElement) => Math.round(el.getBoundingClientRect().top);
    for (const label of labels) await expect(left(label)).toBe(left(labels[0]!));
    for (const value of values) await expect(left(value)).toBe(left(values[0]!));
    await expect(left(values[0]!)).toBeGreaterThan(left(labels[0]!));
    // Each label shares its row with its value.
    for (const [i, label] of labels.entries()) await expect(top(label)).toBe(top(values[i]!));
    // Numeric values end on the cell edge; the auto em-dash is muted.
    await expect(canvas.getByText("248").getBoundingClientRect().right).toBeCloseTo(
      values[2]!.getBoundingClientRect().right,
      0,
    );
    await expect(getComputedStyle(canvas.getByText("—")).color).not.toBe(
      getComputedStyle(canvas.getByText("SUP-00123")).color,
    );
  },
});

export const CopyButtonRevealsOnHover = meta.story({
  render: (args) => (
    <PropertyList {...args}>
      <PropertyList.Item label="Varenummer" value="745325250" copyable />
      <PropertyList.Item label="EAN-nummer" value="4005176923197" copyable />
    </PropertyList>
  ),
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const [first, second] = canvas.getAllByRole("button", { name: "Copy" }) as [
      HTMLElement,
      HTMLElement,
    ];
    await expect(getComputedStyle(first).opacity).toBe("0");
    await keys.hover(canvas.getByText("745325250"));
    await waitFor(() => expect(getComputedStyle(first).opacity).toBe("1"));
    await expect(getComputedStyle(second).opacity).toBe("0");
    await keys.unhover(canvas.getByText("745325250"));
    // Keyboard focus reveals it too.
    first.focus();
    await waitFor(() => expect(getComputedStyle(first).opacity).toBe("1"));
  },
});

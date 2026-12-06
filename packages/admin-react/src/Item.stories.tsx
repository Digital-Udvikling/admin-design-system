import { IconDots } from "@tabler/icons-react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Button } from "./Button";
import { Item, ItemGroup } from "./Item";

const meta = preview.meta({
  title: "Components/List",
  component: ItemGroup,
  subcomponents: { Item },
  args: { bordered: true },
  render: (args) => (
    <ItemGroup {...args} data-testid="group">
      <Item
        title="Two-factor authentication"
        description="Add a second step when signing in."
        actions={<Button size="sm">Configure</Button>}
      />
      <Item
        title="Active sessions"
        description="3 devices."
        actions={<Button size="sm">Manage</Button>}
      />
      <Item
        title="API tokens"
        description="2 active."
        actions={<Button size="sm">Manage</Button>}
      />
    </ItemGroup>
  ),
});

export const Default = meta.story();

export const GroupDividers = meta.story({
  play: async ({ canvas }) => {
    const group = canvas.getByTestId("group");
    const items = Array.from(group.children) as HTMLElement[];
    await expect(items).toHaveLength(3);
    await expect(getComputedStyle(group).borderTopWidth).toBe("1px");
    await expect(getComputedStyle(items[0]!).borderBottomWidth).toBe("1px");
    await expect(getComputedStyle(items[1]!).borderBottomWidth).toBe("1px");
    await expect(getComputedStyle(items[2]!).borderBottomWidth).toBe("0px");
    // Actions pin to the row's end.
    const row = items[1]!.getBoundingClientRect();
    const button = canvas.getAllByRole("button", { name: "Manage" })[0]!.getBoundingClientRect();
    await expect(button.right).toBeGreaterThan(row.right - 24);
  },
});

const linkRow = () => (
  <ItemGroup bordered>
    <Item
      asLink
      data-testid="row"
      title={<a href="#ada">Ada Lovelace</a>}
      description="ada@example.com"
      actions={<Button size="sm" variant="ghost" icon={IconDots} aria-label="More" />}
    />
  </ItemGroup>
);

export const LinkRowFocus = meta.story({
  render: linkRow,
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Ada Lovelace" });
    const row = canvas.getByTestId("row");
    // The link's overlay covers the whole row.
    const overlay = getComputedStyle(link, "::before");
    await expect(overlay.position).toBe("absolute");
    await expect(parseFloat(overlay.width)).toBeCloseTo(row.getBoundingClientRect().width, 0);

    await userEvent.tab();
    await expect(link).toHaveFocus();
    // The ring is on the row, not the link text.
    await expect(getComputedStyle(row).outlineStyle).not.toBe("none");
    await expect(getComputedStyle(link).outlineStyle).toBe("none");
  },
});

export const LinkRowHover = meta.story({
  render: linkRow,
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const row = canvas.getByTestId("row");
    await expect(getComputedStyle(row).backgroundImage).toBe("none");
    await keys.hover(canvas.getByRole("link", { name: "Ada Lovelace" }));
    await waitFor(() => expect(getComputedStyle(row).backgroundImage).not.toBe("none"));
    await keys.unhover(canvas.getByRole("link", { name: "Ada Lovelace" }));
  },
});

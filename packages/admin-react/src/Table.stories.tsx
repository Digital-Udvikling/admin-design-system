import { IconAlertTriangle, IconCircleCheck, IconCircleX } from "@tabler/icons-react";
import { useState } from "react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { StatusIcon } from "./StatusIcon";
import { Table, type TableDensity, type TableSort } from "./Table";

const people = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Admin", amount: "1,204.50" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor", amount: "98.00" },
  { name: "Alan Turing", email: "alan@example.com", role: "Viewer", amount: "7,310.25" },
];

const meta = preview.meta({
  title: "Components/Tables",
  component: Table,
  subcomponents: { "Table.Row": Table.Row, "Table.Cell": Table.Cell },
  render: (args) => (
    <Table {...args}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Name</Table.HeaderCell>
          <Table.HeaderCell>Email</Table.HeaderCell>
          <Table.HeaderCell>Role</Table.HeaderCell>
          <Table.HeaderCell align="end">Amount</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {people.map((p) => (
          <Table.Row key={p.email}>
            <Table.Cell>{p.name}</Table.Cell>
            <Table.Cell>{p.email}</Table.Cell>
            <Table.Cell>{p.role}</Table.Cell>
            <Table.Cell numeric>{p.amount}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
});

export const Default = meta.story();

export const DensityChangesRowHeight = meta.story({
  render: () => {
    const densities: TableDensity[] = ["compact", "default", "relaxed"];
    return (
      <>
        {densities.map((density) => (
          <Table key={density} density={density} aria-label={density}>
            <Table.Body>
              <Table.Row>
                <Table.Cell>Ada Lovelace</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
        ))}
      </>
    );
  },
  play: async ({ canvas }) => {
    const height = (name: string) =>
      canvas.getByRole("table", { name }).querySelector("tr")!.getBoundingClientRect().height;
    await expect(height("compact")).toBeLessThan(height("default"));
    await expect(height("default")).toBeLessThan(height("relaxed"));
  },
});

export const NumericAlignment = meta.story({
  play: async ({ canvas }) => {
    const right = (el: HTMLElement) => el.getBoundingClientRect().right;
    const header = canvas.getByRole("columnheader", { name: "Amount" });
    const cells = canvas.getAllByRole("cell", { name: /\d,?\d*\.\d\d/ });
    await expect(cells).toHaveLength(people.length);
    for (const cell of cells) {
      await expect(getComputedStyle(cell).textAlign).toBe("right");
      await expect(getComputedStyle(cell).fontVariantNumeric).toContain("tabular-nums");
      await expect(right(cell)).toBeCloseTo(right(header), 0);
    }
    await expect(getComputedStyle(canvas.getByRole("cell", { name: "Admin" })).textAlign).toBe(
      "left",
    );
  },
});

export const StickyHeader = meta.story({
  render: () => (
    <Table.Scroll aria-label="Orders" style={{ maxHeight: "10rem" }}>
      <Table sticky>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Order</Table.HeaderCell>
            <Table.HeaderCell>Customer</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {Array.from({ length: 30 }, (_, i) => (
            <Table.Row key={i}>
              <Table.Cell>#{1000 + i}</Table.Cell>
              <Table.Cell>{people[i % people.length]!.name}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Scroll>
  ),
  play: async ({ canvas }) => {
    const scroller = canvas.getByRole("region", { name: "Orders" });
    const header = canvas.getByRole("columnheader", { name: "Order" });
    const before = header.getBoundingClientRect().top;
    scroller.scrollTop = 200;
    await waitFor(() => expect(scroller.scrollTop).toBeGreaterThan(100));
    await expect(header.getBoundingClientRect().top).toBeCloseTo(before, 0);
    const first = canvas.getByRole("cell", { name: "#1000" }).getBoundingClientRect();
    await expect(first.bottom).toBeLessThan(before);
  },
});

export const HorizontalScroll = meta.story({
  render: () => (
    <Table.Scroll aria-label="Wide" style={{ width: "20rem" }}>
      <Table stickyStart>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            {Array.from({ length: 8 }, (_, i) => (
              <Table.HeaderCell key={i}>Column number {i + 1}</Table.HeaderCell>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Ada Lovelace</Table.Cell>
            {Array.from({ length: 8 }, (_, i) => (
              <Table.Cell key={i}>Value {i + 1}</Table.Cell>
            ))}
          </Table.Row>
        </Table.Body>
      </Table>
    </Table.Scroll>
  ),
  play: async ({ canvas }) => {
    const scroller = canvas.getByRole("region", { name: "Wide" });
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
    const pinned = canvas.getByRole("cell", { name: "Ada Lovelace" });
    const before = pinned.getBoundingClientRect().left;
    scroller.scrollLeft = 300;
    await waitFor(() => expect(scroller.scrollLeft).toBeGreaterThan(100));
    await expect(pinned.getBoundingClientRect().left).toBeCloseTo(before, 0);
  },
});

const certifications = [
  "Electrical safety",
  "Working at height",
  "Gas fitting",
  "Refrigerants",
  "First aid",
  "Asbestos awareness",
  "Confined spaces",
  "Forklift",
];
const states = [
  { icon: IconCircleCheck, variant: "success", label: "Valid" },
  { icon: IconAlertTriangle, variant: "warning", label: "Expires soon" },
  { icon: IconCircleX, variant: "danger", label: "Expired" },
  null,
] as const;

/** The first column stays put while the item columns scroll under it, and nothing shows through. */
export const MatrixScrollsUnderItsStickyColumn = meta.story({
  render: () => (
    <Table.Scroll aria-label="Certifications" style={{ width: "22rem" }}>
      <Table stickyStart matrix striped>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Person</Table.HeaderCell>
            {certifications.map((c) => (
              <Table.HeaderCell key={c} align="center">
                {c}
              </Table.HeaderCell>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {people.map((p, row) => (
            <Table.Row key={p.email} selected={row === 1}>
              <Table.Cell>{p.name}</Table.Cell>
              {certifications.map((c, i) => {
                const state = states[(row + i) % states.length];
                return (
                  <Table.Cell key={c} align="center">
                    {state ? <StatusIcon {...state} /> : "–"}
                  </Table.Cell>
                );
              })}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Scroll>
  ),
  play: async ({ canvas }) => {
    const scroller = canvas.getByRole("region", { name: "Certifications" });
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
    const sticky = [
      canvas.getByRole("columnheader", { name: "Person" }),
      ...people.map((p) => canvas.getByRole("cell", { name: p.name })),
    ];
    const before = sticky.map((cell) => cell.getBoundingClientRect().left);
    const edge = getComputedStyle(sticky[1]!, "::after").backgroundImage;
    scroller.scrollLeft = 160;
    await waitFor(() => expect(scroller.scrollLeft).toBeGreaterThan(100));
    for (const [i, cell] of sticky.entries()) {
      const box = cell.getBoundingClientRect();
      await expect(box.left).toBeCloseTo(before[i]!, 0);
      // The cell's own box is on top just inside its end edge, where the columns pass under it.
      const hit = document.elementFromPoint(box.right - 2, box.top + box.height / 2);
      await expect(hit === cell || cell.contains(hit)).toBe(true);
      await expect(getComputedStyle(cell).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    }
    // The header corner sits above the scrolled header cells, which wrap onto several lines.
    const corner = sticky[0]!;
    const box = corner.getBoundingClientRect();
    for (const y of [box.top + 4, box.top + box.height / 2]) {
      for (const x of [box.left + box.width / 2, box.right - 4]) {
        const hit = document.elementFromPoint(x, y);
        await expect(hit === corner || corner.contains(hit), `corner at ${x},${y}`).toBe(true);
      }
    }
    // The separator's shadow follows the scroll: none at rest, there once content is under it.
    await waitFor(() =>
      expect(getComputedStyle(sticky[1]!, "::after").backgroundImage).not.toBe(edge),
    );
  },
});

export const NowrapOverflowsItsScroll = meta.story({
  args: { nowrap: true },
  decorators: [
    (Story) => (
      <Table.Scroll aria-label="People" style={{ width: "16rem" }}>
        <Story />
      </Table.Scroll>
    ),
  ],
  play: async ({ canvas }) => {
    const scroller = canvas.getByRole("region", { name: "People" });
    // One line box per cell: the table overflows instead of wrapping its text.
    for (const cell of canvas.getAllByRole("cell")) {
      const range = document.createRange();
      range.selectNodeContents(cell);
      await expect(range.getClientRects()).toHaveLength(1);
    }
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
    // The edge shadows follow the scroll position: the end one at rest, the start one at the end.
    const atStart = getComputedStyle(scroller).backgroundImage;
    scroller.scrollLeft = scroller.scrollWidth;
    await waitFor(() => expect(getComputedStyle(scroller).backgroundImage).not.toBe(atStart));
  },
});

const FixedTable = ({
  label,
  names,
  email,
}: {
  label: string;
  names: string[];
  email?: string;
}) => (
  <Table fixed aria-label={label}>
    <colgroup>
      <col style={{ width: "50%" }} />
      <col />
      <col style={{ width: "6rem" }} />
    </colgroup>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Name</Table.HeaderCell>
        <Table.HeaderCell>Roles</Table.HeaderCell>
        <Table.HeaderCell align="end">Amount</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      {names.map((name) => (
        <Table.Row key={name}>
          <Table.Cell>
            {name}
            <Table.Description>
              {email ?? `${name.toLowerCase().replaceAll(" ", ".")}@example.com`}
            </Table.Description>
          </Table.Cell>
          <Table.Cell>
            <Table.List>
              <li>Admin</li>
              <li>Editor</li>
            </Table.List>
          </Table.Cell>
          <Table.Cell numeric>1.00</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table>
);

export const FixedKeepsColumnWidths = meta.story({
  render: () => (
    <>
      <FixedTable label="Short" names={["Ada"]} />
      <FixedTable label="Long" names={["Annelise Hansen-Christoffersen of the Northern Office"]} />
      <FixedTable label="Unbroken" names={["Ada"]} email={`${"a".repeat(80)}@example.com`} />
      <Table.Scroll aria-label="Narrow" style={{ width: "16rem" }}>
        <FixedTable label="Scrolled" names={["Ada"]} />
      </Table.Scroll>
    </>
  ),
  play: async ({ canvas }) => {
    const widths = (label: string) =>
      Array.from(
        canvas.getByRole("table", { name: label }).querySelectorAll("thead th"),
        (th) => th.getBoundingClientRect().width,
      );
    // The rows' content doesn't move the columns.
    await expect(widths("Long")).toEqual(widths("Short"));
    // A long unbroken value wraps inside its column instead of spilling into the next one.
    const table = canvas.getByRole("table", { name: "Unbroken" });
    const cell = table.querySelector("tbody th, tbody td") as HTMLElement;
    await expect(cell.scrollWidth).toBeLessThanOrEqual(cell.clientWidth);
    // In a scroll region narrower than its floor, the table scrolls instead of squeezing.
    const scroller = canvas.getByRole("region", { name: "Narrow" });
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
  },
});

export const SortableHeader = meta.story({
  render: function Sortable() {
    const [sort, setSort] = useState<TableSort>("none");
    return (
      <Table>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell
              sort={sort}
              onSort={() => setSort(sort === "ascending" ? "descending" : "ascending")}
            >
              Name
            </Table.HeaderCell>
            <Table.HeaderCell>Role</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Ada Lovelace</Table.Cell>
            <Table.Cell>Admin</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const header = canvas.getByRole("columnheader", { name: "Name" });
    await expect(header).not.toHaveAttribute("aria-sort");
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Name" });
    await expect(button).toHaveFocus();
    await expect(button.matches(":focus-visible")).toBe(true);
    await userEvent.keyboard("{Enter}");
    await expect(header).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(button);
    await expect(header).toHaveAttribute("aria-sort", "descending");
  },
});

export const EmptyStateSpansColumns = meta.story({
  render: () => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Name</Table.HeaderCell>
          <Table.HeaderCell>Email</Table.HeaderCell>
          <Table.HeaderCell>Role</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Empty colSpan={3}>No results</Table.Empty>
      </Table.Body>
    </Table>
  ),
  play: async ({ canvas }) => {
    const empty = canvas.getByRole("cell", { name: "No results" });
    const table = canvas.getByRole("table").getBoundingClientRect();
    await expect(empty.getBoundingClientRect().width).toBeCloseTo(table.width, 0);
    await expect(getComputedStyle(empty).textAlign).toBe("center");
  },
});

export const RowHover = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    const cell = canvas.getByRole("cell", { name: "Grace Hopper" });
    const rest = getComputedStyle(cell).backgroundImage;
    await keys.hover(cell);
    await waitFor(() => expect(cell.closest("tr")!.matches(":hover")).toBe(true));
    await expect(getComputedStyle(cell).backgroundImage).not.toBe(rest);
    await keys.unhover(cell);
  },
});

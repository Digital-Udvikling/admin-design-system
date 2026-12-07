import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { iconControl, setByRender } from "../.storybook/controls";
import preview from "../.storybook/preview";
import { Pagination } from "./Pagination";

const meta = preview.meta({
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 1, total: 20, onPageChange: fn() },
  argTypes: {
    previousIcon: iconControl,
    nextIcon: iconControl,
    ...setByRender("page"),
  },
  // Holds the page so a click moves the current marker.
  render: function PaginationDemo({ page: initial, onPageChange, ...args }) {
    const [page, setPage] = useState(initial);
    return (
      <Pagination
        {...args}
        page={page}
        onPageChange={(next) => {
          setPage(next);
          onPageChange(next);
        }}
      />
    );
  },
});

export const Default = meta.story();

export const KeyboardActivation = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole("button", { name: "Page 1" });
    await expect(first).toHaveAttribute("aria-current", "page");

    // Previous is disabled on the first page but stays in the tab order.
    const previous = canvas.getByRole("button", { name: "Previous page" });
    await userEvent.tab();
    await expect(previous).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onPageChange).not.toHaveBeenCalled();

    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Page 2" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onPageChange).toHaveBeenLastCalledWith(2);
    await expect(canvas.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(first).not.toHaveAttribute("aria-current");
  },
});

export const DisabledEnds = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const previous = canvas.getByRole("button", { name: "Previous page" });
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await expect(getComputedStyle(previous).pointerEvents).toBe("none");
    await expect(Number(getComputedStyle(previous).opacity)).toBeLessThan(1);

    // The last page disables Next the same way.
    await userEvent.click(canvas.getByRole("button", { name: "Page 20" }));
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Next page" })).toHaveAttribute(
        "aria-disabled",
        "true",
      ),
    );
    await expect(previous).not.toHaveAttribute("aria-disabled");
    await expect(args.onPageChange).toHaveBeenCalledTimes(1);
  },
});

export const EllipsisInTheMiddle = meta.story({
  args: { page: 10 },
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    // previous, 1, …, 9, 10, 11, …, 20, next
    await expect(items).toHaveLength(9);
    await expect(canvas.getByRole("button", { name: "Page 10" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    // Ellipses are hidden from assistive tech and not interactive.
    await expect(items.filter((item) => item.textContent === "…")).toHaveLength(2);
    await expect(canvas.queryAllByRole("button")).toHaveLength(7);
  },
});

export const ItemsSitInOneRow = meta.story({
  play: async ({ canvas }) => {
    const tops = canvas
      .getAllByRole("listitem")
      .map((item) => Math.round(item.getBoundingClientRect().top));
    await expect(new Set(tops).size).toBe(1);
    const link = canvas.getByRole("button", { name: "Page 1" });
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(32);
  },
});

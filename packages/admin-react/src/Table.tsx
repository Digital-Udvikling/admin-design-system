import type { ComponentProps, MouseEventHandler } from "react";
import { cn } from "./cn";

export type TableAlign = "start" | "center" | "end";
export type TableDensity = "compact" | "default" | "relaxed";
export type TableSort = "ascending" | "descending" | "none";

export interface TableProps extends ComponentProps<"table"> {
  /** Alternating row backgrounds. Default `false`. */
  striped?: boolean;
  /** Outer border and vertical rules between columns. Default `false`. */
  bordered?: boolean;
  /** Cell padding. Default `"default"`. */
  density?: TableDensity;
  /** Pins `<thead>`; requires a scrolling ancestor such as `Table.Scroll` with a `max-height`. */
  sticky?: boolean;
  /**
   * Keeps the first cell of every row in view when the table scrolls sideways, with a shadow on its
   * edge once content scrolls under it; requires an overflow-x ancestor such as `Table.Scroll`.
   * An `asLink` row's hit area leaves out the sticky cell, and a link in the sticky cell covers only that cell.
   */
  stickyStart?: boolean;
  /** @deprecated Use `stickyStart`; renders the same column under the old class `table-pin-col`. */
  pinCol?: boolean;
  /**
   * One column per item: header cells align to the bottom and wrap between words, never inside one.
   * Centre the item cells with `align="center"`.
   */
  matrix?: boolean;
  /** Keeps every cell on one line, so a wide table overflows its `Table.Scroll` instead of squeezing its text. */
  nowrap?: boolean;
  /**
   * Columns keep the widths their `<col>` elements set, whatever the rows hold; long text wraps
   * inside its column. In a `Table.Scroll` the table is at least `--table-min-width` (`40rem`) wide.
   */
  fixed?: boolean;
}

function TableRoot({
  striped,
  bordered,
  density = "default",
  sticky,
  stickyStart,
  pinCol,
  matrix,
  nowrap,
  fixed,
  className,
  ...rest
}: TableProps) {
  return (
    <table
      className={cn(
        [
          "table",
          striped && "table-striped",
          bordered && "table-bordered",
          density === "compact" && "table-compact",
          density === "relaxed" && "table-relaxed",
          sticky && "table-sticky",
          stickyStart && "table-sticky-start",
          pinCol && "table-pin-col",
          matrix && "table-matrix",
          nowrap && "table-nowrap",
          fixed && "table-fixed",
        ],
        className,
      )}
      {...rest}
    />
  );
}

export type TableHeadProps = ComponentProps<"thead">;
function TableHead({ className, ...rest }: TableHeadProps) {
  return <thead className={className} {...rest} />;
}

export type TableBodyProps = ComponentProps<"tbody">;
function TableBody({ className, ...rest }: TableBodyProps) {
  return <tbody className={className} {...rest} />;
}

export type TableFootProps = ComponentProps<"tfoot">;
/** Footer rows are semibold by default; the first row gets a strong top divider against the body. */
function TableFoot({ className, ...rest }: TableFootProps) {
  return <tfoot className={className} {...rest} />;
}

export interface TableRowProps extends ComponentProps<"tr"> {
  /** Programmatic selection highlight — independent of the CSS rule tinting rows with a checked checkbox. */
  selected?: boolean;
  /** Applies `.table-row-link`: the row's first `<a>` fills it; other controls stay clickable. */
  asLink?: boolean;
}
function TableRow({ selected, asLink, className, ...rest }: TableRowProps) {
  return (
    <tr
      className={cn(asLink && "table-row-link", className)}
      data-selected={selected || undefined}
      {...rest}
    />
  );
}

export interface TableHeaderCellProps extends Omit<ComponentProps<"th">, "align"> {
  align?: TableAlign;
  /** Narrow first-column gutter, mirroring the body cell `gutter` so the column lines up. */
  gutter?: boolean;
  /**
   * Makes the column sortable: wraps the children in a `table-sort` button whose indicator
   * shows this direction, and sets `aria-sort` unless `"none"`. Ordering the rows is yours.
   */
  sort?: TableSort;
  /** Click handler for the `sort` button. */
  onSort?: MouseEventHandler<HTMLButtonElement>;
}
/** Column header by default; `scope="row"` renders a row header styled as a body cell (`table-cell`). */
function TableHeaderCell({
  align,
  gutter,
  sort,
  onSort,
  className,
  scope,
  children,
  ...rest
}: TableHeaderCellProps) {
  return (
    <th
      className={cn(
        [scope === "row" ? "table-cell" : "table-header-cell", gutter && "table-cell-gutter"],
        className,
      )}
      data-align={align && align !== "start" ? align : undefined}
      scope={scope ?? "col"}
      aria-sort={sort && sort !== "none" ? sort : undefined}
      {...rest}
    >
      {sort ? (
        <button type="button" className={cn("table-sort", undefined)} onClick={onSort}>
          {children}
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export interface TableCellProps extends Omit<ComponentProps<"td">, "align"> {
  /** Horizontal alignment of the cell's content. */
  align?: TableAlign;
  /** Narrow first-column gutter for row-level status icons. */
  gutter?: boolean;
  /** `text-right` + `tabular-nums` for currency/totals columns. */
  numeric?: boolean;
  /** Trailing row-actions column: shrinks to its controls, right-aligned, no block padding. */
  actions?: boolean;
}
function TableCell({ align, gutter, numeric, actions, className, ...rest }: TableCellProps) {
  return (
    <td
      className={cn(
        [
          "table-cell",
          gutter && "table-cell-gutter",
          numeric && "table-cell-numeric",
          actions && "table-cell-actions",
        ],
        className,
      )}
      data-align={align && align !== "start" ? align : undefined}
      {...rest}
    />
  );
}

export interface TableEmptyProps extends ComponentProps<"td"> {
  /** Columns to span — set to the table's column count. */
  colSpan?: number;
}
/** A centered "no results" row; renders its own `<tr>`, so drop it inside `<Table.Body>`. */
function TableEmpty({ colSpan, className, children, ...rest }: TableEmptyProps) {
  return (
    <tr>
      <td className={cn("table-empty", className)} colSpan={colSpan} {...rest}>
        {children}
      </td>
    </tr>
  );
}

export type TableDescriptionProps = ComponentProps<"span">;
/** A muted second line in a cell, under its main value. */
function TableDescription({ className, ...rest }: TableDescriptionProps) {
  return <span className={cn("table-description", className)} {...rest} />;
}

export interface TableListProps extends ComponentProps<"ul"> {
  /** Indent the items without a leading `StatusDot` to the words of those with one. */
  indent?: boolean;
}
/**
 * A list in a cell, one `<li>` per line; an item may lead with a `StatusDot`, and its wrapped
 * lines start under its words.
 */
function TableList({ indent, className, ...rest }: TableListProps) {
  return <ul className={cn(["table-list", indent && "table-list-indent"], className)} {...rest} />;
}

/** A name is required: a screen reader announces the focusable region. */
export type TableScrollProps = ComponentProps<"section"> &
  ({ "aria-label": string } | { "aria-labelledby": string });
/**
 * Scroll region for wide tables, and the scrolling ancestor `sticky` (with a `max-height`) and
 * `stickyStart` need. A `<section>` with `tabIndex={0}`, so it scrolls by keyboard.
 */
function TableScroll({ className, ...rest }: TableScrollProps) {
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container must be focusable to scroll by keyboard (WCAG 2.1.1)
    <section tabIndex={0} className={cn("table-scroll", className)} {...rest} />
  );
}

export const Table = Object.assign(TableRoot, {
  Head: TableHead,
  Body: TableBody,
  Foot: TableFoot,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
  Empty: TableEmpty,
  Description: TableDescription,
  List: TableList,
  Scroll: TableScroll,
});

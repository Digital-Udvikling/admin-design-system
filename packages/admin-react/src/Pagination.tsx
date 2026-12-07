import type { ComponentProps, ReactNode } from "react";
import { cn, type SlotClasses } from "./cn";
import { renderIcon, type IconProp } from "./icon";

export type PaginationItem =
  | { type: "page"; page: number; selected: boolean }
  | { type: "previous"; page: number; disabled: boolean }
  | { type: "next"; page: number; disabled: boolean }
  | { type: "ellipsis"; key: "start" | "end" };

/** What the default renderer spreads onto an item: `_ao-` classes plus `classNames`, ARIA, and its content. */
export interface PaginationItemProps {
  className: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-current"?: "page";
  "aria-disabled"?: true;
  "aria-hidden"?: true;
}

export interface PaginationProps extends Omit<ComponentProps<"nav">, "onChange"> {
  /** Current page, 1-based. */
  page: number;
  /** Total number of pages. */
  total: number;
  /** Fires with the page a control asks for. */
  onPageChange: (page: number) => void;
  /** Pages shown either side of `page`. Default 1. */
  siblingCount?: number;
  /** Pages always shown at the start and end. Default 1. */
  boundaryCount?: number;
  /** Icon for the previous-page control. Defaults to a built-in chevron. */
  previousIcon?: IconProp;
  /** Icon for the next-page control. Defaults to a built-in chevron. */
  nextIcon?: IconProp;
  /**
   * Custom renderer per item, such as a router link. Spread `props` onto the element to keep
   * the default classes, ARIA and content.
   */
  renderItem?: (item: PaginationItem, props: PaginationItemProps) => ReactNode;
  /** Per-slot class overrides. `className` targets the root; these target inner slots. */
  classNames?: SlotClasses<"item" | "link" | "ellipsis">;
}

/** Pure (safe during render): previous, numbers/ellipses (`boundaryCount` at each end, `siblingCount` around `page`), next. */
export function getPaginationItems({
  page,
  total,
  siblingCount = 1,
  boundaryCount = 1,
}: {
  page: number;
  total: number;
  siblingCount?: number;
  boundaryCount?: number;
}): PaginationItem[] {
  if (total <= 0) {
    return [
      { type: "previous", page: 1, disabled: true },
      { type: "next", page: 1, disabled: true },
    ];
  }
  const clampedPage = Math.min(Math.max(1, page), total);
  const items: PaginationItem[] = [];
  items.push({ type: "previous", page: clampedPage - 1, disabled: clampedPage === 1 });

  const startPages = range(1, Math.min(boundaryCount, total));
  const endPages = range(Math.max(total - boundaryCount + 1, boundaryCount + 1), total);

  const siblingsStart = Math.max(
    Math.min(clampedPage - siblingCount, total - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(clampedPage + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? (endPages[0] as number) - 2 : total - 1,
  );

  const middle: (number | "ellipsis-start" | "ellipsis-end")[] = [];
  // Start ellipsis (or extra page when gap is exactly 1)
  if (siblingsStart > boundaryCount + 2) {
    middle.push("ellipsis-start");
  } else if (boundaryCount + 1 < total - boundaryCount) {
    middle.push(boundaryCount + 1);
  }

  middle.push(...range(siblingsStart, siblingsEnd));

  // End ellipsis (or extra page when gap is exactly 1)
  if (siblingsEnd < total - boundaryCount - 1) {
    middle.push("ellipsis-end");
  } else if (total - boundaryCount > boundaryCount) {
    middle.push(total - boundaryCount);
  }

  const seen = new Set<number>();
  const pushNumber = (n: number) => {
    if (n < 1 || n > total || seen.has(n)) return;
    seen.add(n);
    items.push({ type: "page", page: n, selected: n === clampedPage });
  };

  for (const n of startPages) pushNumber(n);
  for (const entry of middle) {
    if (entry === "ellipsis-start") {
      items.push({ type: "ellipsis", key: "start" });
    } else if (entry === "ellipsis-end") {
      items.push({ type: "ellipsis", key: "end" });
    } else {
      pushNumber(entry);
    }
  }
  for (const n of endPages) pushNumber(n);

  items.push({ type: "next", page: clampedPage + 1, disabled: clampedPage === total });
  return items;
}

function range(start: number, end: number): number[] {
  if (end < start) return [];
  const out: number[] = [];
  for (let i = start; i <= end; i++) out.push(i);
  return out;
}

export function Pagination({
  page,
  total,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  previousIcon,
  nextIcon,
  renderItem,
  className,
  classNames,
  "aria-label": ariaLabel = "Pagination",
  ...rest
}: PaginationProps) {
  const items = getPaginationItems({ page, total, siblingCount, boundaryCount });
  const prev = previousIcon !== undefined ? renderIcon(previousIcon) : <ChevronLeftIcon />;
  const next = nextIcon !== undefined ? renderIcon(nextIcon) : <ChevronRightIcon />;
  return (
    <nav aria-label={ariaLabel} className={cn("pagination", className)} {...rest}>
      <ul>
        {items.map((item, i) => {
          const props = paginationItemProps(item, prev, next, classNames);
          return (
            <li
              key={paginationItemKey(item, i)}
              className={cn("pagination-item", classNames?.item)}
            >
              {renderItem ? renderItem(item, props) : defaultRender(item, props, onPageChange)}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function paginationItemKey(item: PaginationItem, index: number): string {
  switch (item.type) {
    case "previous":
      return "previous";
    case "next":
      return "next";
    case "ellipsis":
      return `ellipsis-${item.key}`;
    case "page":
      return `page-${item.page}`;
    default:
      return `${index}`;
  }
}

function paginationItemProps(
  item: PaginationItem,
  prev: ReactNode,
  next: ReactNode,
  classNames: SlotClasses<"item" | "link" | "ellipsis"> | undefined,
): PaginationItemProps {
  switch (item.type) {
    case "previous":
    case "next":
      return {
        className: cn("pagination-link", classNames?.link),
        "aria-label": item.type === "previous" ? "Previous page" : "Next page",
        "aria-disabled": item.disabled || undefined,
        children: item.type === "previous" ? prev : next,
      };
    case "ellipsis":
      return {
        className: cn("pagination-ellipsis", classNames?.ellipsis),
        "aria-hidden": true,
        children: "…",
      };
    case "page":
      return {
        className: cn("pagination-link", classNames?.link),
        "aria-label": `Page ${item.page}`,
        "aria-current": item.selected ? "page" : undefined,
        children: item.page,
      };
  }
}

function defaultRender(
  item: PaginationItem,
  props: PaginationItemProps,
  onPageChange: (n: number) => void,
): ReactNode {
  if (item.type === "ellipsis") return <span {...props} />;
  // aria-disabled without `disabled`: disabling the focused button would drop focus to <body>.
  const disabled = item.type !== "page" && item.disabled;
  return (
    <button
      type="button"
      {...props}
      onClick={() => {
        if (!disabled) onPageChange(item.page);
      }}
    />
  );
}

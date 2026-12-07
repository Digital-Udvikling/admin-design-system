import type { ComponentProps, ReactNode } from "react";
import type { CardVariant } from "./Card";
import { cn, type SlotClasses } from "./cn";
import { renderIcon, type IconProp } from "./icon";
import { hasNode } from "./slot";

export type StatCardTrendDirection = "up" | "down" | "flat";
export type StatCardTrendIntent = "positive" | "negative" | "neutral";

export interface StatCardTrend {
  /** Delta text, e.g. "+12.4%" or "+1,204 this week". */
  value: ReactNode;
  /** Caret direction. Default `"up"`. */
  direction?: StatCardTrendDirection;
  /** Tone, independent of direction (a falling error rate is good). Derived from direction when omitted. */
  intent?: StatCardTrendIntent;
}

function trendIntent(direction: StatCardTrendDirection): StatCardTrendIntent {
  if (direction === "down") return "negative";
  if (direction === "flat") return "neutral";
  return "positive";
}

export interface StatCardProps extends ComponentProps<"div"> {
  /** Tinted surface + matching border, shared with `<Card>`. The value picks up the accent (except `warning`). Defaults to the neutral surface. */
  variant?: CardVariant;
  /** Small annotation above the value (e.g. "Total generations"). */
  label?: ReactNode;
  /** The headline metric. Rendered with `tabular-nums` so digits don't shift between values. */
  value?: ReactNode;
  /** Subordinate line under the value (e.g. "42 completed / 12 pending"). */
  detail?: ReactNode;
  /** Directional delta line under the value. Tone is independent of direction. */
  trend?: StatCardTrend;
  /** Per-slot class overrides. `className` targets the root; these target inner slots. */
  classNames?: SlotClasses<"label" | "value" | "trend" | "detail">;
  /** Leading icon in the label row. */
  icon?: IconProp;
  /** Tighter body padding and gaps, as on `<Card>`. Default `false`. */
  compact?: boolean;
  /** Stronger border, as on `<Card>`. Default `false`. */
  bordered?: boolean;
}

/**
 * Compact KPI tile (label / value / detail) on a `.card` shell, so it shares
 * every card modifier — `compact`/`bordered` map to `.card-compact`/`.card-bordered`.
 * Free-form tiles: `<Card>`; label/value tables: `<PropertyList>`.
 */
export function StatCard({
  variant = "default",
  label,
  value,
  detail,
  trend,
  icon,
  compact,
  bordered,
  className,
  classNames,
  children,
  ...rest
}: StatCardProps) {
  // Vanilla-bundle parity: an icon alone never emits a label-less row.
  const hasLabel = hasNode(label);
  return (
    <div
      className={cn(
        [
          "card",
          "stat-card",
          variant !== "default" && `card-${variant}`,
          compact && "card-compact",
          bordered && "card-bordered",
        ],
        className,
      )}
      {...rest}
    >
      {hasLabel ? (
        <p className={cn("stat-card-label", classNames?.label)}>
          {renderIcon(icon)}
          {label}
        </p>
      ) : null}
      {hasNode(value) ? <p className={cn("stat-card-value", classNames?.value)}>{value}</p> : null}
      {trend && hasNode(trend.value) ? (
        <p
          className={cn("stat-card-trend", classNames?.trend)}
          data-trend={trend.direction ?? "up"}
          data-intent={trend.intent ?? trendIntent(trend.direction ?? "up")}
        >
          {trend.value}
        </p>
      ) : null}
      {hasNode(detail) ? (
        <p className={cn("stat-card-detail", classNames?.detail)}>{detail}</p>
      ) : null}
      {children}
    </div>
  );
}

import type { ComponentProps } from "react";
import { ChartLegend } from "./ChartLegend";
import { cn } from "./cn";
import {
  type ChartDatum,
  buildAriaLabel,
  datumTitle,
  mergeStyle,
  seriesColor,
} from "./chart-internal";

export type StackedBarTrackProps = ComponentProps<"div">;

/** The bare proportion track — compose `<StackedBar.Segment>` children by hand. */
function Track({ className, ...rest }: StackedBarTrackProps) {
  return <div className={cn("chart-stack", className)} {...rest} />;
}

export interface StackedBarSegmentProps extends Omit<ComponentProps<"div">, "color"> {
  /** Auto-fills value / title / colour from a datum. */
  datum?: ChartDatum;
  /** Index into the SERIES palette (used when the datum has no `color`). */
  index?: number;
  /** Raw value when composing without a datum. */
  value?: number;
  /** Explicit segment colour (`--chart-segment-color`). */
  color?: string;
}

/** One proportion segment, sized by `flex: var(--chart-value)`; SERIES-cycle colours by default. */
function Segment({
  datum,
  index = 0,
  value,
  color,
  className,
  style,
  ...rest
}: StackedBarSegmentProps) {
  const v = datum?.value ?? value ?? 0;
  const segColor = datum !== undefined ? seriesColor(datum, index) : color;
  const vars: Record<string, string | number> = { "--chart-value": v };
  if (segColor !== undefined) vars["--chart-segment-color"] = segColor;
  const title = datum !== undefined ? datumTitle(datum) : undefined;
  return (
    <div
      className={cn("chart-segment", className)}
      style={mergeStyle(vars, style)}
      title={title}
      {...rest}
    />
  );
}

export interface StackedBarProps extends Omit<ComponentProps<"div">, "color"> {
  /** One segment per datum. */
  data: ChartDatum[];
  /** Render a legend from the data labels. */
  legend?: boolean;
  /** Text-sized chart that sits in a line of text. Default `false`. */
  inline?: boolean;
}

/** Single horizontal proportion bar. Segments size by flex ratio — no max needed. */
function StackedBarRoot({
  data,
  legend,
  inline,
  className,
  "aria-label": ariaLabel,
  ...rest
}: StackedBarProps) {
  return (
    <div
      // A chart is a single composite image — role="img" + aria-label, with no <img> to prefer.
      // eslint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="img"
      className={cn(["chart", inline && "chart-inline"], className)}
      aria-label={ariaLabel ?? buildAriaLabel("stack", data)}
      {...rest}
    >
      <Track>
        {data.map((d, i) => (
          <Segment key={d.label ?? i} datum={d} index={i} />
        ))}
      </Track>
      {legend ? <ChartLegend data={data} /> : null}
    </div>
  );
}

export const StackedBar = Object.assign(StackedBarRoot, {
  Track,
  Segment,
  Legend: ChartLegend,
});

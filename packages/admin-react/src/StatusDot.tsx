import type { ComponentProps } from "react";
import { cn } from "./cn";

export type StatusDotVariant = "neutral" | "info" | "success" | "warning" | "danger" | "primary";

export interface StatusDotProps extends ComponentProps<"span"> {
  /** Dot colour. Default: `"neutral"`. */
  variant?: StatusDotVariant;
}

/**
 * Standalone `.indicator-dot`. With `aria-label` it renders `role="status"`, as a labelled
 * `Indicator` does; without one it is `aria-hidden`, and adjacent text must carry the status.
 * With children it renders `.indicator-status`: the dot and the words, whose wrapped lines start
 * under the first word; the words carry the status and `aria-label` is ignored.
 */
export function StatusDot({
  variant = "neutral",
  className,
  children,
  "aria-label": ariaLabel,
  ...rest
}: StatusDotProps) {
  const dot = ["indicator-dot", variant !== "neutral" && `indicator-dot-${variant}`];
  if (children != null && children !== false) {
    return (
      <span className={cn("indicator-status", className)} {...rest}>
        <span className={cn(dot, undefined)} aria-hidden />
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(dot, className)}
      {...(ariaLabel !== undefined
        ? { role: "status", "aria-label": ariaLabel }
        : { "aria-hidden": true })}
      {...rest}
    />
  );
}

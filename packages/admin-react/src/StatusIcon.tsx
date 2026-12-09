import type { ComponentProps } from "react";
import { cn } from "./cn";
import { renderIcon, type IconProp } from "./icon";

export type StatusIconVariant = "neutral" | "info" | "success" | "warning" | "danger";

export interface StatusIconProps extends Omit<ComponentProps<"span">, "children"> {
  /** The glyph: a component reference such as `IconCircleCheck`, or an element. */
  icon: IconProp;
  /** Icon colour. Default: `"neutral"`. */
  variant?: StatusIconVariant;
  /**
   * The status in words: the icon's accessible name (`role="img"`) and its `title`. Without it
   * the icon is `aria-hidden`, and adjacent text must carry the status.
   */
  label?: string;
}

/**
 * `.indicator-icon`: a status glyph sized and aligned on the text like a standalone `StatusDot`,
 * for a cell or a line that shows one of a few known states.
 */
export function StatusIcon({
  icon,
  variant = "neutral",
  label,
  className,
  ...rest
}: StatusIconProps) {
  return (
    <span
      className={cn(
        ["indicator-icon", variant !== "neutral" && `indicator-icon-${variant}`],
        className,
      )}
      {...(label !== undefined
        ? { role: "img", "aria-label": label, title: label }
        : { "aria-hidden": true })}
      {...rest}
    >
      {renderIcon(icon)}
    </span>
  );
}

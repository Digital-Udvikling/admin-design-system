import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { SlotClasses } from "./cn";
import { TooltipPopup } from "./Tooltip.client";

export type TooltipProviderProps = ComponentProps<typeof BaseTooltip.Provider>;

function TooltipProvider(props: TooltipProviderProps) {
  return <BaseTooltip.Provider {...props} />;
}

export type TooltipRootProps = ComponentProps<typeof BaseTooltip.Root>;

function TooltipRoot(props: TooltipRootProps) {
  return <BaseTooltip.Root {...props} />;
}

export type TooltipTriggerProps = ComponentProps<typeof BaseTooltip.Trigger>;

function TooltipTrigger(props: TooltipTriggerProps) {
  return <BaseTooltip.Trigger {...props} />;
}

export type TooltipSize = "sm" | "md";

type TooltipPositionerProps = ComponentProps<typeof BaseTooltip.Positioner>;

export interface TooltipPopupProps extends ComponentProps<typeof BaseTooltip.Popup> {
  /** Popup size. */
  size?: TooltipSize;
  /** Side of the trigger the popup opens on. */
  side?: TooltipPositionerProps["side"];
  /** Edge of the trigger the popup lines up with. */
  align?: TooltipPositionerProps["align"];
  /** Gap between the trigger and the popup, in px. */
  sideOffset?: TooltipPositionerProps["sideOffset"];
}

export interface TooltipProps extends Omit<TooltipRootProps, "children"> {
  /** Popup content. */
  content: ReactNode;
  /** Side of the trigger the popup opens on. Default `"top"`. */
  side?: TooltipPopupProps["side"];
  /** Edge of the trigger the popup lines up with. Default `"center"`. */
  align?: TooltipPopupProps["align"];
  /** Gap between the trigger and the popup, in px. Default `6`. */
  sideOffset?: TooltipPopupProps["sideOffset"];
  /** Popup size. Default `"md"`. */
  size?: TooltipSize;
  /** Open delay in ms. When unset, a surrounding `Tooltip.Provider`'s `delay` applies, else 600. */
  delay?: TooltipTriggerProps["delay"];
  /** Close delay in ms. When unset, a surrounding `Tooltip.Provider`'s `closeDelay` applies, else 0. */
  closeDelay?: TooltipTriggerProps["closeDelay"];
  /** Per-slot class overrides for the popup. */
  classNames?: SlotClasses<"popup">;
  /** The trigger element. Must be a single React element so Base UI can merge trigger props/refs into it. */
  children: ReactElement;
}

function TooltipShorthand({
  content,
  side,
  align,
  sideOffset,
  size,
  delay,
  closeDelay,
  classNames,
  children,
  ...rootProps
}: TooltipProps) {
  return (
    <TooltipRoot {...rootProps}>
      <BaseTooltip.Trigger render={children} delay={delay} closeDelay={closeDelay} />
      <TooltipPopup
        side={side}
        align={align}
        sideOffset={sideOffset}
        size={size}
        className={classNames?.popup}
      >
        {content}
      </TooltipPopup>
    </TooltipRoot>
  );
}

export const Tooltip = Object.assign(TooltipShorthand, {
  Provider: TooltipProvider,
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Popup: TooltipPopup,
});

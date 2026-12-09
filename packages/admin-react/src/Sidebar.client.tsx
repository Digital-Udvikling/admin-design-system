"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";
import { useAppShell } from "./AppShell.client";
import { CloseIcon } from "./close-icon";
import { cn } from "./cn";
import { PortalContainerContext } from "./portal-context";
import type { SidebarCollapseToggleProps, SidebarCollapsibleProps, SidebarProps } from "./Sidebar";

interface SidebarContextValue {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

interface SidebarDrawerValue {
  closeLabel: string;
  /** Registers a close button in a `Sidebar.Header`; returns its unregister. */
  claimClose: () => () => void;
}

/** Set inside the mobile drawer only, so the rail renders no close button. */
const SidebarDrawerContext = createContext<SidebarDrawerValue | null>(null);

function DrawerCloseButton({ label }: { label: string }) {
  return (
    <BaseDialog.Close className={cn("dialog-close", undefined)} aria-label={label}>
      <CloseIcon />
    </BaseDialog.Close>
  );
}

/** The close button that `Sidebar.Header` ends with; nothing outside the mobile drawer. */
export function SidebarDrawerClose() {
  const drawer = useContext(SidebarDrawerContext);
  useLayoutEffect(() => drawer?.claimClose(), [drawer]);
  return drawer ? <DrawerCloseButton label={drawer.closeLabel} /> : null;
}

export function SidebarRoot({
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  drawerLabel = "Navigation",
  drawerCloseLabel = "Close menu",
  className,
  classNames,
  children,
  ...rest
}: SidebarProps) {
  const shell = useAppShell();
  const drawerOpen = shell?.mobileDrawerOpen ?? false;
  const portalContainer = useContext(PortalContainerContext);
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed ?? false);
  const isCollapsed = collapsed ?? internalCollapsed;
  // A drawer whose children have no Sidebar.Header gets a header holding only the close button.
  const [headerCloses, setHeaderCloses] = useState(0);
  const drawerValue = useMemo<SidebarDrawerValue>(
    () => ({
      closeLabel: drawerCloseLabel,
      claimClose: () => {
        setHeaderCloses((n) => n + 1);
        return () => setHeaderCloses((n) => n - 1);
      },
    }),
    [drawerCloseLabel],
  );
  const setCollapsed = (next: boolean) => {
    if (collapsed === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  return (
    <SidebarContext.Provider value={{ collapsed: isCollapsed, setCollapsed }}>
      {/* `data-collapsed` collapses the rail without a CollapseToggle; the toggle mirrors it. */}
      <aside
        className={cn("sidebar", className)}
        data-collapsed={isCollapsed ? "" : undefined}
        {...rest}
      >
        {drawerOpen ? null : children}
      </aside>
      {shell ? (
        <BaseDialog.Root open={drawerOpen} onOpenChange={(open) => shell.setMobileDrawerOpen(open)}>
          <BaseDialog.Portal container={portalContainer ?? undefined}>
            <BaseDialog.Backdrop
              className={cn("sidebar-drawer-backdrop", classNames?.drawerBackdrop)}
            />
            <BaseDialog.Popup
              className={cn("sidebar-drawer", classNames?.drawer)}
              aria-label={drawerLabel}
              onClick={(event) => {
                const target = event.target as HTMLElement;
                if (target.closest("a, [data-drawer-close]")) {
                  shell.setMobileDrawerOpen(false);
                }
              }}
            >
              <SidebarDrawerContext.Provider value={drawerValue}>
                {headerCloses === 0 ? (
                  <div className={cn("sidebar-header", undefined)}>
                    <DrawerCloseButton label={drawerCloseLabel} />
                  </div>
                ) : null}
                {children}
              </SidebarDrawerContext.Provider>
            </BaseDialog.Popup>
          </BaseDialog.Portal>
        </BaseDialog.Root>
      ) : null}
    </SidebarContext.Provider>
  );
}

/** `Sidebar.Collapsible` with its trigger pre-rendered by Sidebar.tsx, so Server Components can pass `icon={IconUsers}`. */
export type SidebarCollapsibleBaseProps = Omit<SidebarCollapsibleProps, "icon" | "label">;

export function SidebarCollapsibleBase({
  trigger,
  children,
  className,
  classNames,
  open,
  defaultOpen,
  onOpenChange,
  ...rest
}: SidebarCollapsibleBaseProps) {
  const isControlled = open !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const isOpen = isControlled ? open : internalOpen;

  return (
    <details
      className={cn("sidebar-collapsible", className)}
      open={isOpen}
      onToggle={(event) => {
        const next = (event.currentTarget as HTMLDetailsElement).open;
        if (!isControlled) setInternalOpen(next);
        // Skips the echo of a controlled `open` update; still reports toggles React didn't make.
        if (next !== isOpen) onOpenChange?.(next);
      }}
      {...rest}
    >
      <summary
        className={cn("sidebar-collapsible-trigger", classNames?.trigger)}
        // Controlled: cancel the native toggle so the DOM can't drift from `open`. Capture
        // phase, since happy-dom toggles <details> before the click bubbles to React's root.
        onClickCapture={(event) => {
          if (!isControlled) return;
          const nested = (event.target as Element).closest("a, button, input, select, textarea");
          if (nested !== null && event.currentTarget.contains(nested)) return;
          event.preventDefault();
          onOpenChange?.(!isOpen);
        }}
      >
        {trigger}
      </summary>
      <div className={cn("sidebar-collapsible-panel", classNames?.panel)}>{children}</div>
    </details>
  );
}

export function SidebarCollapseToggle({
  "aria-label": ariaLabel = "Toggle sidebar",
  className,
  classNames,
  children,
  ...rest
}: SidebarCollapseToggleProps) {
  const ctx = useContext(SidebarContext);

  return (
    <label className={cn("sidebar-collapse-toggle", className)} {...rest}>
      <input
        type="checkbox"
        className={cn("sidebar-toggle", classNames?.input)}
        aria-label={ariaLabel}
        // Outside a Sidebar the checkbox holds the state itself, as in vanilla markup.
        {...(ctx
          ? {
              checked: ctx.collapsed,
              onChange: (event) => ctx.setCollapsed(event.currentTarget.checked),
            }
          : {})}
      />
      {children}
    </label>
  );
}

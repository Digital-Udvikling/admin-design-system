import type { UserEvent } from "vitest/browser";

/**
 * Input the browser itself receives, so native behavior runs: Escape closes a `<dialog>`,
 * `:hover` matches, Tab follows the real order. The play function's own `userEvent` dispatches
 * synthetic events, which reach React handlers and nothing below them.
 *
 * Only the Vitest run can send it. In the Storybook UI this resolves to `null`; a play function
 * that needs it returns early there and leaves the story for the reader to drive.
 */
export async function trustedInput(): Promise<UserEvent | null> {
  // Storybook's dev server and static build. Under Vitest a failed import throws, so a test
  // can't pass by skipping its trusted steps.
  if (import.meta.env.MODE !== "test") return null;
  const { userEvent } = await import("vitest/browser");
  return userEvent;
}

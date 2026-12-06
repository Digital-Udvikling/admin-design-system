import { createElement } from "react";
import { Button } from "storybook/internal/components";
import { addons, types, useStorybookApi, useStorybookState } from "storybook/manager-api";

// Written into the manager's <head> by main.ts.
declare global {
  interface Window {
    ADMIN_DOCS?: { root: string; pages: { prefix: string; path: string }[] };
  }
}

/**
 * Toolbar link from a story to the docs page its title names. No JSX: Storybook bundles the
 * manager with the classic transform, which needs a `React` in scope.
 */
function DocsLink() {
  // The state hook re-renders the tool when the selected story changes.
  useStorybookState();
  const title = useStorybookApi().getCurrentStoryData()?.title;
  const docs = window.ADMIN_DOCS;
  const page = docs?.pages.find((p) => title === p.prefix || title?.startsWith(`${p.prefix}/`));
  if (!docs || !page) return null;
  return createElement(
    Button,
    { asChild: true, ariaLabel: false, variant: "ghost", size: "small" },
    createElement("a", { href: `${docs.root}${page.path}`, target: "_top" }, "Docs"),
  );
}

addons.register("admin/docs-link", () => {
  addons.add("admin/docs-link/tool", {
    type: types.TOOL,
    title: "Docs page",
    match: ({ viewMode }) => viewMode === "story",
    render: DocsLink,
  });
});

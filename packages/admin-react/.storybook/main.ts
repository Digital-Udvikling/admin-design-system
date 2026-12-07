import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";
import { docsPages } from "../../../apps/docs/scripts/lib/storybook.mjs";

export default defineMain({
  framework: {
    name: "@storybook/react-vite",
    options: {
      // Its own config: the package's vite.config.ts carries the library build's plugins.
      builder: { viteConfigPath: ".storybook/vite.config.ts" },
    },
  },
  core: { disableTelemetry: true },
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-vitest", "@storybook/addon-a11y", "@storybook/addon-themes"],
  // Wraps the React docgen to pick a control for the prop types it can't place.
  experimental_docgenProvider: (existing = []) => [
    ...existing,
    { moduleSpecifier: fileURLToPath(new URL("./docgen-controls.mjs", import.meta.url)) },
  ],
  // For the toolbar's docs link (manager.ts). The built Storybook is published in `storybook/`
  // under the docs site, so the site root is one level up; `pnpm storybook` points at `pnpm dev`.
  managerHead: (head, { configType }) => {
    const docs = {
      root: configType === "DEVELOPMENT" ? "http://localhost:4321/admin-design-system/" : "../",
      pages: docsPages().map(({ prefix, path }) => ({ prefix, path })),
    };
    const json = JSON.stringify(docs).replaceAll("<", "\\u003c");
    return `${head ?? ""}\n<script>window.ADMIN_DOCS = ${json};</script>`;
  },
});

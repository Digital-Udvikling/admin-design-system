/**
 * Astro integration tying the docs to Storybook's static build
 * (packages/admin-react/storybook-static, from `pnpm build:storybook`):
 *
 * - `virtual:storybook` exports the story list and Storybook's URL, for the header link and each
 *   page's "Open in Storybook" link;
 * - a build copies the static Storybook into `dist/storybook/`, so it deploys with the site.
 *
 * Without a Storybook build the links are left out and the build warns; `check-docs
 * --require-build` is what fails on it.
 */
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { readStories, storybookStatic } from "../scripts/lib/storybook.mjs";

const VIRTUAL = "virtual:storybook";
const RESOLVED = `\0${VIRTUAL}`;

/** @returns {import("astro").AstroIntegration} */
export default function storybook() {
  return {
    name: "docs-storybook",
    hooks: {
      "astro:config:setup": ({ command, config, updateConfig }) => {
        // `pnpm dev` links to `pnpm storybook` on its default port.
        const href = command === "dev" ? "http://localhost:6006/" : `${config.base}storybook/`;
        updateConfig({
          vite: {
            plugins: [
              {
                name: "docs-storybook",
                resolveId: (id) => (id === VIRTUAL ? RESOLVED : undefined),
                load: (id) =>
                  id === RESOLVED
                    ? `export const stories = ${JSON.stringify(readStories())};\n` +
                      `export const href = ${JSON.stringify(href)};\n`
                    : undefined,
              },
            ],
          },
        });
      },
      "astro:build:done": ({ dir, logger }) => {
        const source = storybookStatic();
        if (!existsSync(source)) {
          logger.warn("no Storybook build to publish; run `pnpm build:storybook` first");
          return;
        }
        cpSync(source, fileURLToPath(new URL("storybook/", dir)), { recursive: true });
      },
    },
  };
}

// How docs pages and Storybook stories find each other. A story's title is its docs page's
// place in the navigation (`Components/Forms/Selects`), with the component as a last segment
// when the page holds several (`Components/Charts/Donut`). Shared by the docs site, check-docs
// and Storybook's own config, so nothing is listed by hand.

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const docsRoot = () => join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/** Storybook's static build, written by `pnpm build:storybook`. */
export const storybookStatic = () =>
  join(docsRoot(), "..", "..", "packages", "admin-react", "storybook-static");

const label = (dir) => dir.charAt(0).toUpperCase() + dir.slice(1).replaceAll("-", " ");

/**
 * The story title, or title prefix, of a docs page.
 *
 * @param {string} id Collection id: `components/forms/selects`.
 * @param {string} title The page's frontmatter title.
 */
export function storyPrefix(id, title) {
  return [...id.split("/").slice(0, -1).map(label), title].join("/");
}

/**
 * @param {{ title: string }} story
 * @param {string} prefix
 */
export const isUnder = (story, prefix) =>
  story.title === prefix || story.title.startsWith(`${prefix}/`);

/**
 * Every story in the static build, in sidebar order, or null when it hasn't been built.
 *
 * @returns {{ id: string; title: string; name: string }[] | null}
 */
export function readStories() {
  const file = join(storybookStatic(), "index.json");
  if (!existsSync(file)) return null;
  return Object.values(JSON.parse(readFileSync(file, "utf8")).entries)
    .filter((entry) => entry.type === "story")
    .map(({ id, title, name }) => ({ id, title, name }));
}

/**
 * Every docs page that can own stories, with its story prefix and site path, read from
 * frontmatter alone.
 *
 * @returns {{ id: string; title: string; prefix: string; path: string }[]}
 */
export function docsPages() {
  const dir = join(docsRoot(), "src", "content", "docs");
  const pages = [];
  const walk = (current) => {
    for (const entry of readdirSync(current).sort()) {
      const full = join(current, entry);
      if (statSync(full).isDirectory()) walk(full);
      // An `index.mdx` is a section overview; its prefix would claim the whole section's stories.
      else if (entry.endsWith(".mdx") && entry !== "index.mdx") {
        const title = readFileSync(full, "utf8")
          .match(/^title:\s*(.+)$/m)?.[1]
          ?.trim();
        if (!title) continue;
        const id = relative(dir, full)
          .replaceAll("\\", "/")
          .replace(/\.mdx$/, "");
        pages.push({ id, title, prefix: storyPrefix(id, title), path: `${id}/` });
      }
    }
  };
  walk(dir);
  return pages;
}

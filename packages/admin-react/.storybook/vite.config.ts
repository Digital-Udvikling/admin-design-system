import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import adminScoped from "../../admin-css/scripts/vite-scoped.mjs";

const SRC = join(import.meta.dirname, "../src");

/** Every `@base-ui/react/*` entry the components import. */
function baseUiEntries(): string[] {
  const entries = new Set<string>();
  for (const file of readdirSync(SRC)) {
    if (!/\.tsx?$/.test(file)) continue;
    for (const [, entry] of readFileSync(join(SRC, file), "utf8").matchAll(
      /from "(@base-ui\/react\/[^"]+)"/g,
    )) {
      if (entry) entries.add(entry);
    }
  }
  return [...entries].sort();
}

// Storybook and its Vitest projects. The scoped bundle compiles from admin-css source, so editing
// component CSS hot-reloads; nothing here reads admin-css/dist.
export default defineConfig({
  plugins: [react(), tailwindcss(), adminScoped()],
  // A dependency first met mid-run re-optimizes and reloads the page, which fails the story
  // tests already running. Listing them up front keeps the first run stable.
  optimizeDeps: {
    include: [...baseUiEntries(), "@tabler/icons-react", "clsx"],
  },
});

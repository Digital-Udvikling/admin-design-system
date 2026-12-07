import { readFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { dts } from "rolldown-plugin-dts";
import { defineConfig, type Plugin } from "vite";

const USE_CLIENT = /^\s*["']use client["'];?/;

/**
 * Fails the build unless every "use client" module is its own output file's entry and keeps the
 * directive, which Next.js reads per file and bundlers strip or merge away by default.
 */
function assertUseClient(): Plugin {
  return {
    name: "admin:assert-use-client",
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        // Declaration chunks list `.d.ts` module ids that exist only in the dts plugin.
        if (chunk.type !== "chunk" || !chunk.fileName.endsWith(".js")) continue;
        for (const id of chunk.moduleIds) {
          if (!isAbsolute(id) || !USE_CLIENT.test(readFileSync(id, "utf8"))) continue;
          if (id !== chunk.facadeModuleId || !USE_CLIENT.test(chunk.code)) {
            this.error(`${chunk.fileName} dropped the "use client" directive of ${id}`);
          }
        }
      }
    },
  };
}

export default defineConfig({
  // rolldown-plugin-dts sends `.d.ts` modules through the same graph as the source. Unless
  // Vite's transform and the React plugin skip them, every type export fails as MISSING_EXPORT.
  oxc: { exclude: [/\.js$/, /\.d\.[cm]?ts$/] },
  plugins: [
    react({ exclude: [/\.d\.[cm]?ts$/, /\/node_modules\//] }),
    // Declarations come from TypeScript's native compiler; tsconfig.json excludes the tests.
    dts({ tsconfig: "./tsconfig.json", generator: "tsgo", sourcemap: true }),
    assertUseClient(),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      // One file per source module, so each keeps its own "use client" boundary.
      fileName: (_format, name) => `${name}.js`,
    },
    rollupOptions: {
      external: (id) =>
        id === "react" ||
        id === "react-dom" ||
        id.startsWith("react/") ||
        id.startsWith("react-dom/") ||
        id === "clsx" ||
        id.startsWith("@base-ui/react"),
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
      },
    },
    sourcemap: true,
    minify: false,
  },
});

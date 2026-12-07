import { execFileSync } from "node:child_process";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig, type TestProjectConfiguration } from "vitest/config";

/**
 * The Chromium the story tests launch: `CHROME_PATH`, else one on PATH, else Playwright's own
 * download (undefined). Playwright's build doesn't run on NixOS, hence the lookup. CI skips it:
 * the runner image has a Chrome on PATH, and the tests should run in the pinned Playwright build.
 */
function findChrome(): string | undefined {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  if (process.env.CI) return undefined;
  for (const name of ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]) {
    try {
      return execFileSync("which", [name], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
    } catch {}
  }
  return undefined;
}

const executablePath = findChrome();

/** Every story as a test in Chromium, with the toolbar's theme global pinned. */
function stories(theme: "light" | "dark"): TestProjectConfiguration {
  return {
    extends: ".storybook/vite.config.ts",
    plugins: [storybookTest({ configDir: ".storybook", initialGlobals: { theme } })],
    test: {
      name: `stories-${theme}`,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright({ launchOptions: { executablePath } }),
        instances: [{ browser: "chromium" }],
      },
    },
  };
}

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [react()],
        test: {
          name: "unit",
          environment: "happy-dom",
          globals: false,
          setupFiles: ["./src/test-setup.ts"],
          include: ["src/**/*.test.{ts,tsx}"],
          css: false,
        },
      },
      stories("light"),
      stories("dark"),
    ],
  },
});

import addonA11y from "@storybook/addon-a11y";
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes";
import { definePreview } from "@storybook/react-vite";
import { AdminRoot } from "../src/AdminRoot";
import "../../admin-css/src/admin.css?scoped";

export default definePreview({
  addons: [addonA11y(), addonThemes()],
  parameters: {
    // AdminRoot paints the canvas edge to edge; `padded` below adds the gutter.
    layout: "fullscreen",
    padded: true,
    a11y: { test: "error" },
  },
  decorators: [
    (Story, { globals, parameters }) => (
      <AdminRoot
        theme={globals.theme === "dark" ? "dark" : "light"}
        style={{ minHeight: "100vh", padding: parameters.padded ? "1rem" : undefined }}
      >
        <Story />
      </AdminRoot>
    ),
    // Registers the toolbar's theme switch; the story tests pin it per Vitest project. The
    // tokens follow `data-theme` on AdminRoot.
    withThemeByDataAttribute({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
});
